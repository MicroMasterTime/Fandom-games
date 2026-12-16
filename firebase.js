// @ts-nocheck
const firebaseConfig = {
    apiKey: "AIzaSyB4Oar4pdzFGpnauJRSaSEin7yAyOM-anM",
    authDomain: "fandom-games.firebaseapp.com",
    databaseURL: "https://fandom-games-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "fandom-games",
    storageBucket: "fandom-games.firebasestorage.app",
    messagingSenderId: "963771772132",
    appId: "1:963771772132:web:0c06b8644de2b22142d0f1"
};
firebase.initializeApp(firebaseConfig);
window.db = firebase.database();

// Позывной игрока: спрашиваем один раз, потом помним
window.myName = function () {
    let n = null;
    try { n = localStorage.getItem('playerName'); } catch (e) { }
    if (!n) {
        n = prompt('Твой позывной в галактике (до 20 символов):', 'Путешественник') || 'Аноним';
        n = n.slice(0, 20);
        try { localStorage.setItem('playerName', n); } catch (e) { }
    }
    return n;
};
