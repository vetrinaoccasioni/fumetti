// Sblocco dell'editor — Fumetti Bisesi Gianluca (pagina index.html).
// L'editor è GRATUITO ma si sblocca solo per utenti registrati con email
// confermata tramite codice OTP (vedi otp.js). Finché l'account non è attivo,
// al posto dell'editor compare il riquadro con i pulsanti Registrati/Accedi.
import { getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { auth, configurato } from "./auth.js";

const riquadro = document.getElementById("riquadro-accesso");
const editor = document.getElementById("editor-box");
const titolo = document.getElementById("accesso-titolo");
const testo = document.getElementById("accesso-testo");
const bottoni = document.getElementById("accesso-bottoni");
const rigaUtente = document.getElementById("accesso-utente");

function mostraRiquadro() {
  if (riquadro) riquadro.style.display = "block";
  if (editor) editor.hidden = true;
}
function sbloccaEditor() {
  if (riquadro) riquadro.style.display = "none";
  if (editor) editor.hidden = false;
}

if (!configurato || !auth) {
  if (titolo) titolo.textContent = "Registrazione in fase di attivazione";
  if (testo) testo.textContent = "L'editor è gratuito: la registrazione con email confermata sarà attiva a brevissimo. Intanto puoi contattarci con i pulsanti in fondo alla pagina.";
  mostraRiquadro();
} else {
  let db = null;
  try { db = getFirestore(getApp()); } catch (e) { db = null; }

  onAuthStateChanged(auth, async (u) => {
    if (!u) {
      if (titolo) titolo.textContent = "È gratis: registrati con la tua email, confermala e crea subito i tuoi fumetti";
      if (testo) testo.textContent = "L'editor di Fumetti Bisesi Gianluca è gratuito al 100%: per usarlo serve solo la registrazione con la tua email e la sua conferma tramite il link che ti arriva via email. Un minuto e crei la tua prima striscia.";
      if (rigaUtente) rigaUtente.textContent = "";
      mostraRiquadro();
      return;
    }
    let verificato = u.emailVerified === true;
    if (db && !verificato) {
      try {
        const snap = await getDoc(doc(db, "utenti", u.uid));
        verificato = snap.exists() && snap.data().otpVerificato === true;
      } catch (e) { verificato = false; }
    }
    if (verificato) {
      sbloccaEditor();
    } else {
      if (titolo) titolo.textContent = "Ti manca solo la conferma dell'email";
      if (testo) testo.textContent = "Hai effettuato l'accesso come " + u.email + ", ma l'account non è ancora attivo: apri l'email di conferma che ti abbiamo inviato e clicca il link di verifica per sbloccare l'editor. Se non la trovi, dalla pagina del tuo account puoi fartela rimandare.";
      if (bottoni) {
        bottoni.innerHTML = "";
        const a = document.createElement("a");
        a.className = "pulsante";
        a.href = "account.html";
        a.textContent = "Vai al tuo account";
        bottoni.appendChild(a);
        const b = document.createElement("button");
        b.type = "button";
        b.className = "pulsante pulsante-secondario";
        b.textContent = "Esci";
        b.addEventListener("click", async () => { await signOut(auth); });
        bottoni.appendChild(b);
      }
      if (rigaUtente) rigaUtente.textContent = "";
      mostraRiquadro();
    }
  });
}
