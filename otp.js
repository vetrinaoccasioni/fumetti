// Conferma account con CODICE OTP via email — Fumetti Bisesi Gianluca.
//
// Flusso completo implementato qui:
//   1) l'utente registrato chiede il codice ("Invia il codice");
//   2) viene generato un codice a 6 cifre; sul database (Firestore) si salva
//      SOLO la sua impronta SHA-256, con scadenza (10 minuti) e contatore tentativi;
//   3) il codice viene consegnato all'indirizzo email tramite il servizio di invio
//      configurato in OTP_ENDPOINT (una funzione server del gestore che spedisce l'email);
//   4) l'utente inserisce il codice: se coincide ed è in tempo, l'account viene
//      attivato (utenti/<uid>.otpVerificato = true) e l'editor si sblocca.
//
// STATO INVIO REALE (dichiarato, nessuna simulazione):
//   OTP_ENDPOINT è vuoto finché il gestore non attiva il servizio di invio email
//   (funzione server + fornitore email). Senza quel servizio il codice NON può
//   partire e il sito lo dice chiaramente all'utente: il codice non viene mai
//   mostrato a schermo come se fosse stato spedito.
import { getApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, getDoc, setDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { auth, configurato } from "./auth.js";

// >>> DA COMPILARE A CURA DEL GESTORE: URL della funzione server che invia
// >>> l'email con il codice OTP (accetta POST JSON {email, codice}).
const OTP_ENDPOINT = "";

const DURATA_CODICE_MS = 10 * 60 * 1000; // 10 minuti
const MAX_TENTATIVI = 5;
const ATTESA_REINVIO_MS = 60 * 1000; // 1 minuto tra un invio e l'altro

let db = null;
if (configurato && auth) {
  try { db = getFirestore(getApp()); } catch (e) { db = null; }
}

function el(id) { return document.getElementById(id); }

function msgOtp(testo, ok) {
  const m = el("otp-msg");
  if (!m) return;
  m.textContent = testo;
  m.className = "auth-msg " + (ok ? "ok" : "errore");
  m.style.display = "block";
}

async function sha256(testo) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(testo));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function codiceCasuale() {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return String(arr[0] % 1000000).padStart(6, "0");
}

async function leggiStatoOtp(uid) {
  if (!db) return { verificato: false, erroreDb: true };
  try {
    const snap = await getDoc(doc(db, "utenti", uid));
    if (snap.exists() && snap.data().otpVerificato === true) return { verificato: true };
    return { verificato: false };
  } catch (e) {
    return { verificato: false, erroreDb: true };
  }
}

async function assicuraSchedaUtente(user) {
  if (!db) return;
  try {
    const rif = doc(db, "utenti", user.uid);
    const snap = await getDoc(rif);
    if (!snap.exists()) {
      let consenso = false;
      try { consenso = sessionStorage.getItem("fumetti-consenso") === "si"; } catch (e) {}
      await setDoc(rif, {
        email: user.email || "",
        otpVerificato: false,
        consensoEmail: consenso,
        creatoIl: Date.now(),
        sito: "fumetti"
      });
    }
  } catch (e) { /* le regole del database possono non essere ancora attive: lo stato lo segnala la UI */ }
}

async function richiediCodice(user) {
  if (!db) {
    msgOtp("Il servizio di conferma non è ancora attivo su questo sito (database non raggiungibile). Il gestore sta completando l'attivazione: riprova più tardi.", false);
    return;
  }
  const cons = el("otp-cons");
  if (cons && !cons.checked) {
    msgOtp("Per ricevere il codice devi prima spuntare la casella di autorizzazione all'uso della tua email per ricontatti e offerte.", false);
    return;
  }
  // Controllo attesa tra un invio e l'altro
  try {
    const prima = await getDoc(doc(db, "otp", user.uid));
    if (prima.exists() && Date.now() - (prima.data().creatoIl || 0) < ATTESA_REINVIO_MS) {
      msgOtp("Hai già chiesto un codice da poco: aspetta un minuto prima di chiederne un altro e controlla la tua casella email.", false);
      return;
    }
  } catch (e) { /* si prosegue comunque */ }

  const codice = codiceCasuale();
  const impronta = await sha256(codice + ":" + user.uid);
  try {
    await setDoc(doc(db, "otp", user.uid), {
      impronta: impronta,
      scadeIl: Date.now() + DURATA_CODICE_MS,
      tentativi: 0,
      creatoIl: Date.now(),
      email: user.email || ""
    });
    await setDoc(doc(db, "utenti", user.uid), { consensoEmail: true, email: user.email || "" }, { merge: true });
  } catch (e) {
    msgOtp("Non riesco a preparare il codice (il database non ha accettato la richiesta). Il gestore deve ancora completare l'attivazione del servizio: riprova più tardi.", false);
    return;
  }

  if (!OTP_ENDPOINT) {
    // Nessuna simulazione: il codice esiste ma NON può essere spedito.
    msgOtp("Il codice di conferma è stato preparato, ma l'invio via email non è ancora attivo su questo sito: manca il servizio di invio del gestore. Il tuo account è registrato e il codice resta valido 10 minuti dalla richiesta; appena l'invio sarà attivo potrai confermare e usare l'editor. Ci scusiamo per l'attesa.", false);
    return;
  }
  try {
    const r = await fetch(OTP_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: user.email, codice: codice, sito: "Fumetti Bisesi Gianluca" })
    });
    if (!r.ok) throw new Error("invio non riuscito");
    msgOtp("Codice inviato alla tua email: inseriscilo qui sotto entro 10 minuti. Se non lo vedi, controlla anche la cartella spam.", true);
  } catch (e) {
    msgOtp("Il servizio di invio email non ha risposto: riprova tra qualche minuto. Se il problema continua, contatta il gestore con il pulsante email in fondo alla pagina.", false);
  }
}

async function confermaCodice(user) {
  if (!db) {
    msgOtp("Il servizio di conferma non è ancora attivo su questo sito. Il gestore sta completando l'attivazione: riprova più tardi.", false);
    return;
  }
  const valore = (el("otp-codice").value || "").trim();
  if (!/^\d{6}$/.test(valore)) {
    msgOtp("Inserisci il codice a 6 cifre che hai ricevuto via email.", false);
    return;
  }
  let snap;
  try {
    snap = await getDoc(doc(db, "otp", user.uid));
  } catch (e) {
    msgOtp("Non riesco a leggere il codice richiesto (database non raggiungibile). Riprova più tardi.", false);
    return;
  }
  if (!snap.exists()) {
    msgOtp("Non risulta nessun codice attivo per il tuo account: premi «Invia il codice» per riceverne uno.", false);
    return;
  }
  const dati = snap.data();
  if (Date.now() > (dati.scadeIl || 0)) {
    msgOtp("Il codice è scaduto (vale 10 minuti): premi «Invia il codice» per riceverne uno nuovo.", false);
    return;
  }
  if ((dati.tentativi || 0) >= MAX_TENTATIVI) {
    msgOtp("Troppi tentativi sbagliati: chiedi un nuovo codice con «Invia il codice».", false);
    return;
  }
  const impronta = await sha256(valore + ":" + user.uid);
  if (impronta === dati.impronta) {
    try {
      await setDoc(doc(db, "utenti", user.uid), {
        otpVerificato: true,
        verificatoIl: Date.now(),
        email: user.email || ""
      }, { merge: true });
      await deleteDoc(doc(db, "otp", user.uid));
    } catch (e) {
      msgOtp("Il codice è giusto ma non riesco ad attivare l'account (il database non ha accettato la scrittura). Riprova tra poco.", false);
      return;
    }
    mostraAttivo(user);
    document.dispatchEvent(new CustomEvent("otp-verificato", { detail: { user: user } }));
  } else {
    const rimasti = MAX_TENTATIVI - (dati.tentativi || 0) - 1;
    try { await setDoc(doc(db, "otp", user.uid), { tentativi: (dati.tentativi || 0) + 1 }, { merge: true }); } catch (e) {}
    msgOtp("Codice non corretto. Ti restano " + Math.max(rimasti, 0) + " tentativi: ricontrolla l'email e riprova.", false);
  }
}

function mostraAttivo(user) {
  const stato = el("otp-stato");
  if (stato) {
    stato.innerHTML = "";
    const p = document.createElement("p");
    p.innerHTML = "<strong>✅ Account attivo!</strong> La tua email è confermata con il codice OTP: l'editor dei fumetti è sbloccato.";
    stato.appendChild(p);
  }
  const form = el("otp-form-wrap");
  if (form) form.style.display = "none";
  msgOtp("Account attivato: buona creazione! Vai all'editor dalla Home.", true);
}

// Inizializzazione nella pagina account.html (sezione OTP presente solo lì).
const sezioneOtp = el("sezione-otp");
if (sezioneOtp && auth) {
  onAuthStateChanged(auth, async (u) => {
    if (!u) return;
    await assicuraSchedaUtente(u);
    const stato = await leggiStatoOtp(u.uid);
    if (stato.verificato) {
      mostraAttivo(u);
    } else {
      const st = el("otp-stato");
      if (st) {
        st.innerHTML = "<p><strong>Email da confermare.</strong> Per attivare l'account e sbloccare l'editor, chiedi il codice OTP e inseriscilo qui sotto: è la «mail garantita da OTP», mai SMS.</p>";
      }
      if (stato.erroreDb) {
        msgOtp("Attenzione: il database degli account non è ancora raggiungibile (attivazione in corso da parte del gestore). La registrazione è salvata, ma la conferma con codice OTP sarà possibile appena il servizio sarà attivo.", false);
      }
    }
  });
  const bInvia = el("btn-otp-invia");
  if (bInvia) bInvia.addEventListener("click", () => { if (auth.currentUser) richiediCodice(auth.currentUser); });
  const bConf = el("btn-otp-conferma");
  if (bConf) bConf.addEventListener("click", () => { if (auth.currentUser) confermaCodice(auth.currentUser); });
  const inp = el("otp-codice");
  if (inp) inp.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); if (auth.currentUser) confermaCodice(auth.currentUser); } });
}
