'use strict';
// Workshop: quizzes shared through Firebase. Loaded before script.js, called only after it has run.
// A quiz with pictures and audio is bigger than one Firestore document, so it is stored in parts.

const PART_SIZE = 300000; // characters; stays under 1 MB even for Cyrillic text
const MAX_PARTS = 20;
let firebasePromise;

function firebase() {
  if (!window.FIREBASE_CONFIG) return Promise.resolve(null);
  firebasePromise ||= (async () => {
    const base = 'https://www.gstatic.com/firebasejs/10.14.1/firebase-';
    const [appMod, auth, fs] = await Promise.all(['app', 'auth', 'firestore'].map((m) => import(base + m + '.js')));
    const fbApp = appMod.initializeApp(window.FIREBASE_CONFIG);
    const session = auth.getAuth(fbApp);
    await session.authStateReady();
    return { auth, fs, session, db: fs.getFirestore(fbApp) };
  })();
  firebasePromise.catch(() => { firebasePromise = null; });
  return firebasePromise;
}

const signIn = (fb) => fb.auth.signInWithPopup(fb.session, new fb.auth.GoogleAuthProvider());

async function publishQuiz(quiz) {
  try {
    const fb = await firebase();
    if (!fb) return alert(t('noSetup'));
    // The popup must open straight from a click, so ask to sign in on the workshop page instead.
    if (!fb.session.currentUser) { alert(t('needSignIn')); return workshop(); }
    const user = fb.session.currentUser;
    const json = JSON.stringify(quiz);
    const parts = Math.ceil(json.length / PART_SIZE);
    if (parts > MAX_PARTS) return alert(t('tooLarge'));
    // The workshop is public, so never publish the real Google account name.
    const nick = prompt(t('nick'), '');
    if (nick === null) return;
    const id = `${user.uid}_${quiz.id}`;
    for (let i = 0; i < parts; i++) {
      await fb.fs.setDoc(fb.fs.doc(fb.db, 'quizzes', id, 'parts', String(i)), { data: json.slice(i * PART_SIZE, (i + 1) * PART_SIZE) });
    }
    // Written last, so a half-uploaded quiz never shows up in the list.
    await fb.fs.setDoc(fb.fs.doc(fb.db, 'quizzes', id), {
      title: quiz.title, owner: nick.trim().slice(0, 40) || 'Gubby fan', ownerId: user.uid,
      count: quiz.questions.length, parts, created: fb.fs.serverTimestamp(),
    });
    alert(t('published'));
  } catch (e) { alert(t('wsFail') + (e.code || e.message)); }
}

async function workshop() {
  rerender = workshop;
  const body = h('div', null, h('p', { class: 'hint' }, t('loading')));
  const account = h('span', { class: 'actions' });
  show(h('div', { class: 'editor' },
    h('div', { class: 'bar' }, h('button', { onclick: home }, t('back')), account),
    h('h1', null, t('workshop')), body));
  const failed = (e) => body.replaceChildren(h('p', null, t('wsFail') + (e.code || e.message)));
  try {
    const fb = await firebase();
    if (!fb) return body.replaceChildren(h('p', null, t('noSetup')));
    const user = fb.session.currentUser;
    account.replaceChildren(user
      ? h('button', { onclick: () => fb.auth.signOut(fb.session).then(workshop, failed) }, `${t('signOut')} (${user.displayName || user.email})`)
      : h('button', { class: 'primary', onclick: () => signIn(fb).then(workshop, failed) }, t('signIn')));
    const { collection, query, orderBy, limit, getDocs, doc, getDoc, deleteDoc } = fb.fs;
    const found = await getDocs(query(collection(fb.db, 'quizzes'), orderBy('created', 'desc'), limit(50)));
    if (found.empty) return body.replaceChildren(h('p', null, t('empty')));

    const fetchQuiz = async (entry) => {
      let json = '';
      for (let i = 0; i < Math.min(entry.data().parts, MAX_PARTS); i++) {
        json += (await getDoc(doc(fb.db, 'quizzes', entry.id, 'parts', String(i)))).data().data;
      }
      return cleanQuiz(JSON.parse(json));
    };
    body.replaceChildren(h('ol', { class: 'index' }, found.docs.map((entry, n) => {
      const meta = entry.data();
      return h('li', null,
        h('span', { class: 'mono num' }, String(n + 1).padStart(2, '0')),
        h('span', { class: 'qtitle' }, meta.title, h('small', { class: 'mono' }, ` ${meta.count} / ${t('by')} ${meta.owner}`)),
        h('span', { class: 'actions' },
          h('button', {
            class: 'primary', onclick: async (e) => {
              e.target.disabled = true;
              try { const quiz = await fetchQuiz(entry); await store('readwrite', (s) => s.put(quiz)); alert(t('downloaded')); } catch (err) { alert(t('wsFail') + err.message); }
              e.target.disabled = false;
            },
          }, t('download')),
          user?.uid === meta.ownerId && h('button', {
            onclick: async () => {
              if (!confirm(t('delSure'))) return;
              try {
                await deleteDoc(doc(fb.db, 'quizzes', entry.id));
                for (let i = 0; i < meta.parts; i++) await deleteDoc(doc(fb.db, 'quizzes', entry.id, 'parts', String(i)));
                workshop();
              } catch (err) { failed(err); }
            },
          }, t('unpublish'))));
    })));
  } catch (e) { failed(e); }
}
