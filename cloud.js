import config from './config.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js';
import { getFirestore, doc, setDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js';

const button = document.getElementById('glogin');
if (!config.apiKey) {
  button.onclick = () => say('Google sign-in is not set up yet. See README.txt.');
} else {
  const app = initializeApp(config), auth = getAuth(app), store = getFirestore(app);
  let user = null, stop = null;
  button.onclick = () => (user ? signOut(auth) : signInWithPopup(auth, new GoogleAuthProvider()))
    .catch(() => say('Sign-in did not finish. Allow pop-ups and try again.'));
  onAuthStateChanged(auth, current => {
    if (!current) {
      // reload so account data does not stay on screen after sign out
      if (user) location.reload();
      return;
    }
    user = current;
    button.textContent = 'Sign out ' + user.email;
    const target = doc(store, 'users', user.uid);
    ready = false;
    say('Loading your account…');
    if (stop) stop();
    stop = onSnapshot(target, snap => {
      if (!snap.exists() && snap.metadata.fromCache) return;
      ref = { set: data => setDoc(target, data) };
      if (saving) return;
      const first = !ready;
      ready = true;
      if (snap.exists()) {
        const v = snap.data();
        clean(v.habits, v.events, v.subjects); setName(v.name); setLinks(v.links);
        say('Saved online.');
      } else if (first) save();
      render();
    }, () => say('Could not load online data. Check your Firestore rules.'));
  });
}
