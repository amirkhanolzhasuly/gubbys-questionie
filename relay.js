'use strict';
// Internet multiplayer through Firestore. Every player has a mailbox under the room;
// messages are deleted once read. Big ones (pictures, audio) are split into parts.

const RELAY_PART = 300000;

async function relayLink(room, id, onMessage) {
  const fb = await firebase();
  const { collection, addDoc, deleteDoc, onSnapshot, query, orderBy } = fb.fs;
  const box = (owner) => collection(fb.db, 'rooms', room, 'boxes', owner, 'messages');
  const pending = new Map();
  let n = Date.now();
  let queue = Promise.resolve();

  const stop = onSnapshot(query(box(id), orderBy('n')), (snap) => {
    for (const change of snap.docChanges()) {
      if (change.type !== 'added') continue;
      const d = change.doc.data();
      const parts = pending.get(d.m) || [];
      parts[d.i] = d.data;
      pending.set(d.m, parts);
      deleteDoc(change.doc.ref).catch(() => {});
      if (parts.filter((p) => p !== undefined).length === d.of) {
        pending.delete(d.m);
        onMessage(d.from, JSON.parse(parts.join('')));
      }
    }
  }, (e) => console.error(e));

  return {
    send(to, msg) {
      const json = JSON.stringify(msg);
      const of = Math.ceil(json.length / RELAY_PART);
      const m = uid();
      queue = queue.then(async () => {
        for (let i = 0; i < of; i++) {
          await addDoc(box(to), { from: id, m, i, of, n: n++, data: json.slice(i * RELAY_PART, (i + 1) * RELAY_PART) });
        }
      }).catch((e) => console.error(e));
      return queue;
    },
    close: stop,
  };
}

async function relayHost(code, onMessage, onLeave) {
  const fb = await firebase();
  const room = fb.fs.doc(fb.db, 'rooms', code);
  await fb.fs.setDoc(room, { at: Date.now() });
  const link = await relayLink(code, 'host', (from, msg) => (msg.type === 'leave' ? onLeave(from) : onMessage(from, msg)));
  return { send: link.send, close: () => { link.close(); fb.fs.deleteDoc(room).catch(() => {}); } };
}

async function relayClient(code, onMessage, onLost) {
  const fb = await firebase();
  const room = fb.fs.doc(fb.db, 'rooms', code);
  if (!(await fb.fs.getDoc(room)).exists()) throw new Error('no such room');
  const link = await relayLink(code, uid(), (from, msg) => onMessage(msg));
  const watch = fb.fs.onSnapshot(room, (snap) => { if (!snap.exists() && !snap.metadata.fromCache) onLost(); });
  return {
    send: (msg) => link.send('host', msg),
    close: () => { link.send('host', { type: 'leave' }); watch(); link.close(); },
  };
}
