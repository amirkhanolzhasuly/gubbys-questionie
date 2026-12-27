# Gubby's Questionie

A quiz game for friends. English, Russian and Kazakh. Three modes: classic, zombie Gubbys, conveyor.

## Play online
Open the GitHub Pages link, host a quiz, send friends the invite link. The host keeps their tab open.

## Play over Radmin VPN or Wi-Fi
Host needs Python. Double-click `start-lan.bat`, host a quiz, send friends the `http://26.x.x.x:8000` link.
Allow Python through the Windows firewall when asked. Internet is still needed for fonts and the 3D model viewer.

Quizzes are stored in your browser. Use Export / Import to back them up or share them.

## Workshop (Google sign-in)
The workshop needs your own free Firebase project. Do this once:

1. https://console.firebase.google.com - create a project.
2. Authentication > Sign-in method > enable Google.
3. Authentication > Settings > Authorized domains > add `YOURNAME.github.io`.
4. Firestore Database > Create database, then paste `firestore.rules` into the Rules tab and publish.
5. Project settings > Your apps > Web app > copy the `firebaseConfig` object into `firebase-config.js`:
   `window.FIREBASE_CONFIG = { apiKey: "...", authDomain: "...", projectId: "...", appId: "..." };`

Google sign-in works on the GitHub Pages site and on `localhost`, not on a `26.x.x.x` Radmin address.
