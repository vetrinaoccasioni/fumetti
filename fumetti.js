"use strict";
/* Fumetti Bisesi Gianluca — editor di fumetti interamente nel browser.
   Personaggi, sfondi e oggetti sono disegni SVG originali creati per questo sito.
   I progetti si salvano solo sul dispositivo (localStorage). */

// ---------------------------------------------------------------- utility
function $(id) { return document.getElementById(id); }
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
function coloreValido(c, ripiego) {
  return /^#[0-9a-fA-F]{6}$/.test(c || "") ? c : ripiego;
}
var PELLE = "#ffcf9f";
var CONTORNO = "#263238";

// ---------------------------------------------------------------- sfondi (SVG originali)
var SFONDI = {
  cielo: "Cielo",
  mare: "Mare e spiaggia",
  montagna: "Montagna",
  citta: "Città",
  stanza: "Stanza di casa",
  aula: "Aula di scuola",
  bosco: "Bosco",
  spazio: "Spazio"
};

function svgSfondo(tipo) {
  var s = '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
  if (tipo === "cielo") {
    s += '<rect width="400" height="300" fill="#aee3ff"/>' +
      '<circle cx="332" cy="52" r="27" fill="#ffdf5e" stroke="#f2b705" stroke-width="3"/>' +
      '<g fill="#ffffff"><ellipse cx="80" cy="55" rx="42" ry="16"/><ellipse cx="112" cy="46" rx="30" ry="13"/><ellipse cx="215" cy="82" rx="36" ry="13"/><ellipse cx="240" cy="74" rx="24" ry="11"/></g>' +
      '<path d="M0 238 Q110 196 215 234 T400 226 V300 H0 Z" fill="#8fd45e"/>' +
      '<path d="M0 264 Q140 234 260 260 T400 256 V300 H0 Z" fill="#6fbb44"/>';
  } else if (tipo === "mare") {
    s += '<rect width="400" height="140" fill="#aee3ff"/>' +
      '<circle cx="52" cy="46" r="24" fill="#ffdf5e" stroke="#f2b705" stroke-width="3"/>' +
      '<g fill="#ffffff"><ellipse cx="250" cy="52" rx="40" ry="14"/><ellipse cx="280" cy="44" rx="26" ry="11"/></g>' +
      '<rect y="140" width="400" height="88" fill="#38a3d1"/>' +
      '<path d="M0 164 q25-10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#bfe9ff" stroke-width="4" fill="none"/>' +
      '<path d="M0 198 q25-10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#bfe9ff" stroke-width="4" fill="none" opacity=".7"/>' +
      '<rect y="228" width="400" height="72" fill="#ffe3a3"/>' +
      '<circle cx="330" cy="262" r="9" fill="#ffb7a5"/><circle cx="70" cy="276" r="7" fill="#f6c6c6"/>';
  } else if (tipo === "montagna") {
    s += '<rect width="400" height="300" fill="#cdeffd"/>' +
      '<circle cx="52" cy="44" r="22" fill="#ffdf5e" stroke="#f2b705" stroke-width="3"/>' +
      '<polygon points="0,238 110,95 220,238" fill="#8fa6b8"/>' +
      '<polygon points="86,134 110,95 136,134 122,124 110,138 98,124" fill="#ffffff"/>' +
      '<polygon points="140,242 265,80 390,242" fill="#71879a"/>' +
      '<polygon points="238,122 265,80 294,122 278,110 265,126 252,110" fill="#ffffff"/>' +
      '<path d="M0 244 Q200 220 400 244 V300 H0 Z" fill="#7ec850"/>';
  } else if (tipo === "citta") {
    s += '<rect width="400" height="300" fill="#ffe3c2"/>' +
      '<rect x="18" y="92" width="70" height="166" fill="#90a4ae"/>' +
      '<rect x="105" y="58" width="84" height="200" fill="#b0bec5"/>' +
      '<rect x="206" y="112" width="64" height="146" fill="#78909c"/>' +
      '<rect x="286" y="74" width="92" height="184" fill="#a7c0cd"/>' +
      '<g fill="#fff59d" opacity=".92">' +
      '<rect x="30" y="106" width="12" height="14"/><rect x="52" y="106" width="12" height="14"/><rect x="30" y="134" width="12" height="14"/><rect x="52" y="162" width="12" height="14"/>' +
      '<rect x="118" y="74" width="13" height="15"/><rect x="142" y="74" width="13" height="15"/><rect x="118" y="104" width="13" height="15"/><rect x="142" y="134" width="13" height="15"/><rect x="118" y="164" width="13" height="15"/>' +
      '<rect x="216" y="126" width="11" height="13"/><rect x="238" y="126" width="11" height="13"/><rect x="216" y="152" width="11" height="13"/>' +
      '<rect x="298" y="90" width="13" height="15"/><rect x="322" y="90" width="13" height="15"/><rect x="346" y="90" width="13" height="15"/><rect x="298" y="120" width="13" height="15"/><rect x="346" y="150" width="13" height="15"/></g>' +
      '<rect y="258" width="400" height="42" fill="#546e7a"/>' +
      '<line x1="0" y1="279" x2="400" y2="279" stroke="#ffffff" stroke-width="4" stroke-dasharray="26 20"/>';
  } else if (tipo === "stanza") {
    s += '<rect width="400" height="300" fill="#ffe9d6"/>' +
      '<rect y="216" width="400" height="84" fill="#d9a066"/>' +
      '<rect y="208" width="400" height="10" fill="#b57e46"/>' +
      '<rect x="36" y="36" width="112" height="118" fill="#bfe6f5" stroke="#8d6e63" stroke-width="8"/>' +
      '<line x1="92" y1="36" x2="92" y2="154" stroke="#8d6e63" stroke-width="6"/>' +
      '<line x1="36" y1="95" x2="148" y2="95" stroke="#8d6e63" stroke-width="6"/>' +
      '<circle cx="64" cy="60" r="11" fill="#ffdf5e"/>' +
      '<rect x="262" y="48" width="92" height="66" fill="#ffffff" stroke="#8d6e63" stroke-width="6"/>' +
      '<circle cx="292" cy="74" r="10" fill="#e4572e"/>' +
      '<path d="M268 108 L296 84 L318 100 L332 90 L348 108 Z" fill="#6fbb44"/>' +
      '<ellipse cx="205" cy="264" rx="118" ry="20" fill="#ef9a9a"/>' +
      '<ellipse cx="205" cy="264" rx="80" ry="13" fill="#f6c6c6"/>' +
      '<rect x="330" y="180" width="34" height="38" fill="#c96f4a"/>' +
      '<g fill="#43a047"><ellipse cx="347" cy="162" rx="10" ry="18"/><ellipse cx="332" cy="170" rx="8" ry="13"/><ellipse cx="362" cy="170" rx="8" ry="13"/></g>';
  } else if (tipo === "aula") {
    s += '<rect width="400" height="300" fill="#f1f8e9"/>' +
      '<rect y="228" width="400" height="72" fill="#bcaaa4"/>' +
      '<rect x="78" y="30" width="230" height="128" fill="#2e5e4e" stroke="#8d6e63" stroke-width="10"/>' +
      '<g stroke="#ffffff" stroke-width="4" opacity=".75"><line x1="102" y1="66" x2="240" y2="66"/><line x1="102" y1="92" x2="268" y2="92"/><line x1="102" y1="118" x2="210" y2="118"/></g>' +
      '<rect x="330" y="36" width="52" height="100" fill="#bfe6f5" stroke="#8d6e63" stroke-width="6"/>' +
      '<rect x="120" y="238" width="160" height="14" fill="#a1887f"/>' +
      '<rect x="132" y="252" width="12" height="30" fill="#8d6e63"/>' +
      '<rect x="256" y="252" width="12" height="30" fill="#8d6e63"/>' +
      '<rect x="176" y="222" width="34" height="16" fill="#e4572e"/>' +
      '<rect x="212" y="222" width="30" height="16" fill="#3f7fbf"/>';
  } else if (tipo === "bosco") {
    s += '<rect width="400" height="300" fill="#2e7d46"/>' +
      '<circle cx="350" cy="42" r="19" fill="#fff59d"/>' +
      '<g fill="#256b3a"><polygon points="18,246 62,118 106,246"/><polygon points="96,246 140,104 184,246"/><polygon points="286,246 330,112 374,246"/></g>' +
      '<g><rect x="196" y="176" width="12" height="66" fill="#6d4c2f"/><circle cx="202" cy="146" r="42" fill="#38a05a"/><circle cx="168" cy="168" r="28" fill="#38a05a"/><circle cx="238" cy="168" r="28" fill="#38a05a"/></g>' +
      '<path d="M0 248 Q200 228 400 248 V300 H0 Z" fill="#2f8f4e"/>' +
      '<g fill="#38a05a"><ellipse cx="52" cy="252" rx="30" ry="14"/><ellipse cx="352" cy="256" rx="34" ry="15"/></g>' +
      '<g><circle cx="120" cy="272" r="4" fill="#ffd93b"/><circle cx="150" cy="282" r="4" fill="#ff8fab"/><circle cx="268" cy="276" r="4" fill="#ffd93b"/><circle cx="300" cy="266" r="4" fill="#ff8fab"/></g>';
  } else if (tipo === "spazio") {
    s += '<rect width="400" height="300" fill="#101632"/>' +
      '<g fill="#ffffff"><circle cx="30" cy="30" r="2.4"/><circle cx="90" cy="70" r="1.8"/><circle cx="150" cy="26" r="2.8"/><circle cx="205" cy="86" r="1.6"/><circle cx="255" cy="34" r="2.2"/><circle cx="368" cy="120" r="1.8"/><circle cx="52" cy="130" r="2"/><circle cx="180" cy="140" r="1.5"/><circle cx="330" cy="170" r="1.6"/><circle cx="120" cy="180" r="1.8"/></g>' +
      '<circle cx="62" cy="52" r="16" fill="#e8eaf6"/><circle cx="55" cy="47" r="4" fill="#c5cae9"/><circle cx="68" cy="58" r="3" fill="#c5cae9"/>' +
      '<circle cx="312" cy="66" r="32" fill="#b39ddb"/>' +
      '<ellipse cx="312" cy="66" rx="54" ry="12" fill="none" stroke="#f5c542" stroke-width="5" transform="rotate(-14 312 66)"/>' +
      '<path d="M0 252 Q200 232 400 252 V300 H0 Z" fill="#3d4466"/>' +
      '<ellipse cx="90" cy="274" rx="26" ry="6" fill="#2c3350"/><ellipse cx="300" cy="284" rx="18" ry="5" fill="#2c3350"/>';
  }
  return s + "</svg>";
}

// ---------------------------------------------------------------- personaggi (SVG originali)
var PERSONAGGI = {
  uomo: "Uomo",
  donna: "Donna",
  bambino: "Bambino",
  bambina: "Bambina",
  nonno: "Nonno",
  nonna: "Nonna",
  cane: "Cane",
  gatto: "Gatto"
};

function faccia(cy) {
  return '<circle cx="51" cy="' + cy + '" r="2.8" fill="' + CONTORNO + '"/>' +
    '<circle cx="69" cy="' + cy + '" r="2.8" fill="' + CONTORNO + '"/>' +
    '<path d="M51 ' + (cy + 8) + ' q9 7 18 0" stroke="' + CONTORNO + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
}

function testaBase(capelliExtra) {
  return '<rect x="53" y="50" width="14" height="14" fill="' + PELLE + '"/>' +
    '<circle cx="35" cy="40" r="5" fill="' + PELLE + '"/><circle cx="85" cy="40" r="5" fill="' + PELLE + '"/>' +
    '<circle cx="60" cy="38" r="25" fill="' + PELLE + '"/>' + capelliExtra + faccia(40);
}

function svgPersonaggio(tipo, maglia, capelli) {
  maglia = coloreValido(maglia, "#e4572e");
  capelli = coloreValido(capelli, "#5b3a29");
  var gambeScure = '<rect x="42" y="112" width="13" height="50" rx="5" fill="#3b4a5a"/><rect x="65" y="112" width="13" height="50" rx="5" fill="#3b4a5a"/>' +
    '<ellipse cx="40" cy="164" rx="11" ry="5" fill="' + CONTORNO + '"/><ellipse cx="80" cy="164" rx="11" ry="5" fill="' + CONTORNO + '"/>';
  var braccia = '<rect x="20" y="66" width="13" height="46" rx="6" fill="' + maglia + '" transform="rotate(8 26 70)"/>' +
    '<rect x="87" y="66" width="13" height="46" rx="6" fill="' + maglia + '" transform="rotate(-8 94 70)"/>' +
    '<circle cx="17" cy="112" r="6" fill="' + PELLE + '"/><circle cx="103" cy="112" r="6" fill="' + PELLE + '"/>';
  var s = "";
  if (tipo === "uomo") {
    s = gambeScure + braccia +
      '<rect x="33" y="60" width="54" height="58" rx="14" fill="' + maglia + '"/>' +
      testaBase('<path d="M35 40 a25 25 0 0 1 50 0 Z" fill="' + capelli + '"/>');
  } else if (tipo === "donna") {
    s = '<rect x="47" y="146" width="10" height="16" fill="' + PELLE + '"/><rect x="63" y="146" width="10" height="16" fill="' + PELLE + '"/>' +
      '<ellipse cx="45" cy="165" rx="10" ry="5" fill="' + CONTORNO + '"/><ellipse cx="75" cy="165" rx="10" ry="5" fill="' + CONTORNO + '"/>' +
      braccia +
      '<polygon points="33,60 87,60 100,150 20,150" fill="' + maglia + '"/>' +
      testaBase('<rect x="30" y="32" width="11" height="54" rx="5" fill="' + capelli + '"/><rect x="79" y="32" width="11" height="54" rx="5" fill="' + capelli + '"/><path d="M35 40 a25 25 0 0 1 50 0 Z" fill="' + capelli + '"/>');
  } else if (tipo === "bambino") {
    s = '<rect x="43" y="112" width="12" height="50" rx="5" fill="' + PELLE + '"/><rect x="65" y="112" width="12" height="50" rx="5" fill="' + PELLE + '"/>' +
      '<ellipse cx="41" cy="164" rx="11" ry="5" fill="' + CONTORNO + '"/><ellipse cx="79" cy="164" rx="11" ry="5" fill="' + CONTORNO + '"/>' +
      '<rect x="39" y="106" width="42" height="24" rx="5" fill="#3b4a5a"/>' +
      braccia +
      '<rect x="33" y="60" width="54" height="52" rx="14" fill="' + maglia + '"/>' +
      testaBase('<path d="M35 40 a25 25 0 0 1 50 0 Z" fill="' + capelli + '"/><circle cx="60" cy="13" r="5" fill="' + capelli + '"/>');
  } else if (tipo === "bambina") {
    s = '<rect x="47" y="140" width="10" height="22" fill="' + PELLE + '"/><rect x="63" y="140" width="10" height="22" fill="' + PELLE + '"/>' +
      '<ellipse cx="45" cy="165" rx="10" ry="5" fill="' + CONTORNO + '"/><ellipse cx="75" cy="165" rx="10" ry="5" fill="' + CONTORNO + '"/>' +
      braccia +
      '<polygon points="33,60 87,60 97,144 23,144" fill="' + maglia + '"/>' +
      testaBase('<circle cx="27" cy="30" r="9" fill="' + capelli + '"/><circle cx="93" cy="30" r="9" fill="' + capelli + '"/><path d="M35 40 a25 25 0 0 1 50 0 Z" fill="' + capelli + '"/>');
  } else if (tipo === "nonno") {
    s = gambeScure + braccia +
      '<rect x="31" y="60" width="58" height="58" rx="16" fill="' + maglia + '"/>' +
      '<line x1="106" y1="92" x2="112" y2="162" stroke="#7a5230" stroke-width="5" stroke-linecap="round"/>' +
      testaBase('<rect x="33" y="28" width="7" height="18" rx="3" fill="' + capelli + '"/><rect x="80" y="28" width="7" height="18" rx="3" fill="' + capelli + '"/>') +
      '<ellipse cx="60" cy="54" rx="15" ry="11" fill="' + capelli + '"/>' +
      '<path d="M53 52 q7 5 14 0" stroke="' + CONTORNO + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  } else if (tipo === "nonna") {
    s = '<rect x="47" y="150" width="10" height="13" fill="' + PELLE + '"/><rect x="63" y="150" width="10" height="13" fill="' + PELLE + '"/>' +
      '<ellipse cx="45" cy="165" rx="10" ry="5" fill="' + CONTORNO + '"/><ellipse cx="75" cy="165" rx="10" ry="5" fill="' + CONTORNO + '"/>' +
      braccia +
      '<polygon points="33,60 87,60 101,156 19,156" fill="' + maglia + '"/>' +
      testaBase('<circle cx="60" cy="10" r="10" fill="' + capelli + '"/><path d="M35 40 a25 25 0 0 1 50 0 Z" fill="' + capelli + '"/>') +
      '<g fill="none" stroke="' + CONTORNO + '" stroke-width="2"><circle cx="51" cy="40" r="8"/><circle cx="69" cy="40" r="8"/><line x1="59" y1="40" x2="61" y2="40"/></g>';
  } else if (tipo === "cane") {
    // maglia = collare, capelli = orecchie
    s = '<path d="M34 62 q-20-8-17-27" stroke="' + capelli + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<g fill="' + capelli + '"><rect x="42" y="82" width="10" height="22" rx="5"/><rect x="60" y="82" width="10" height="22" rx="5"/><rect x="86" y="82" width="10" height="22" rx="5"/><rect x="102" y="82" width="10" height="22" rx="5"/></g>' +
      '<ellipse cx="72" cy="66" rx="44" ry="25" fill="#d9a066"/>' +
      '<ellipse cx="56" cy="57" rx="14" ry="9" fill="' + capelli + '" opacity=".55"/>' +
      '<rect x="99" y="42" width="11" height="28" rx="5" fill="' + maglia + '" transform="rotate(18 104 56)"/>' +
      '<circle cx="112" cy="44" r="21" fill="#d9a066"/>' +
      '<ellipse cx="102" cy="29" rx="8" ry="15" fill="' + capelli + '"/>' +
      '<ellipse cx="126" cy="53" rx="11" ry="8" fill="#f3d9b8"/>' +
      '<circle cx="134" cy="50" r="4" fill="' + CONTORNO + '"/>' +
      '<circle cx="116" cy="40" r="3.2" fill="' + CONTORNO + '"/>' +
      '<path d="M126 60 q5 5 10 1" stroke="' + CONTORNO + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + s + "</svg>";
  } else if (tipo === "gatto") {
    // maglia = collare, capelli = strisce e interno orecchie
    s = '<path d="M32 76 q-24 6-20-22" stroke="#9aa5ad" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<g fill="#9aa5ad"><rect x="42" y="84" width="9" height="18" rx="4"/><rect x="60" y="84" width="9" height="18" rx="4"/><rect x="86" y="84" width="9" height="18" rx="4"/><rect x="102" y="84" width="9" height="18" rx="4"/></g>' +
      '<ellipse cx="70" cy="70" rx="42" ry="22" fill="#b9c2c9"/>' +
      '<g stroke="' + capelli + '" stroke-width="4" opacity=".55"><line x1="52" y1="54" x2="52" y2="66"/><line x1="64" y1="51" x2="64" y2="63"/><line x1="76" y1="54" x2="76" y2="66"/></g>' +
      '<rect x="99" y="62" width="26" height="8" rx="4" fill="' + maglia + '"/>' +
      '<polygon points="99,37 96,15 114,28" fill="#b9c2c9"/><polygon points="125,28 128,15 125,37" fill="#b9c2c9"/>' +
      '<polygon points="101,33 100,22 109,28" fill="' + capelli + '" opacity=".65"/><polygon points="123,28 124,22 123,33" fill="' + capelli + '" opacity=".65"/>' +
      '<circle cx="112" cy="50" r="19" fill="#b9c2c9"/>' +
      '<ellipse cx="105" cy="48" rx="3" ry="4.4" fill="#2e7d32"/><ellipse cx="119" cy="48" rx="3" ry="4.4" fill="#2e7d32"/>' +
      '<polygon points="109,55 115,55 112,59" fill="#e57373"/>' +
      '<g stroke="' + CONTORNO + '" stroke-width="1.3"><line x1="122" y1="54" x2="135" y2="50"/><line x1="122" y1="58" x2="135" y2="59"/><line x1="102" y1="54" x2="89" y2="50"/><line x1="102" y1="58" x2="89" y2="59"/></g>';
    return '<svg viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + s + "</svg>";
  }
  return '<svg viewBox="0 0 120 170" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + s + "</svg>";
}

// ---------------------------------------------------------------- oggetti (SVG originali)
var OGGETTI = {
  sole: "Sole",
  albero: "Albero",
  casa: "Casa",
  auto: "Auto",
  fiore: "Fiore",
  cuore: "Cuore",
  stella: "Stella",
  pallone: "Pallone"
};

function svgOggetto(tipo) {
  var s = "";
  if (tipo === "sole") {
    s = '<g stroke="#e8a812" stroke-width="5" stroke-linecap="round"><line x1="50" y1="6" x2="50" y2="18"/><line x1="50" y1="82" x2="50" y2="94"/><line x1="6" y1="50" x2="18" y2="50"/><line x1="82" y1="50" x2="94" y2="50"/><line x1="19" y1="19" x2="27" y2="27"/><line x1="73" y1="73" x2="81" y2="81"/><line x1="81" y1="19" x2="73" y2="27"/><line x1="27" y1="73" x2="19" y2="81"/></g>' +
      '<circle cx="50" cy="50" r="21" fill="#ffcf3f" stroke="#e8a812" stroke-width="3"/>' +
      '<circle cx="43" cy="47" r="2.6" fill="' + CONTORNO + '"/><circle cx="57" cy="47" r="2.6" fill="' + CONTORNO + '"/>' +
      '<path d="M43 55 q7 6 14 0" stroke="' + CONTORNO + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  } else if (tipo === "albero") {
    s = '<rect x="45" y="54" width="11" height="38" rx="4" fill="#7a5230"/>' +
      '<circle cx="50" cy="36" r="23" fill="#3e9b4f"/><circle cx="31" cy="47" r="15" fill="#43a047"/><circle cx="69" cy="47" r="15" fill="#359451"/>' +
      '<circle cx="42" cy="32" r="3.4" fill="#e63950"/><circle cx="59" cy="42" r="3.4" fill="#e63950"/><circle cx="52" cy="24" r="3.4" fill="#e63950"/>';
  } else if (tipo === "casa") {
    s = '<rect x="22" y="46" width="56" height="42" fill="#ffe0b2" stroke="#b57e46" stroke-width="2"/>' +
      '<polygon points="13,48 50,20 87,48" fill="#c94f30"/>' +
      '<rect x="44" y="63" width="13" height="25" fill="#7a5230"/><circle cx="53" cy="76" r="1.8" fill="#ffd93b"/>' +
      '<rect x="27" y="55" width="12" height="12" fill="#bfe6f5" stroke="#b57e46" stroke-width="2"/>' +
      '<rect x="61" y="55" width="12" height="12" fill="#bfe6f5" stroke="#b57e46" stroke-width="2"/>' +
      '<rect x="63" y="26" width="9" height="14" fill="#90a4ae"/>';
  } else if (tipo === "auto") {
    s = '<path d="M22 50 L33 31 q2-4 7-4 h20 q5 0 8 4 L79 50 Z" fill="#6db3f2"/>' +
      '<rect x="38" y="31" width="10" height="15" fill="#dff3ff"/><rect x="52" y="31" width="12" height="15" fill="#dff3ff"/>' +
      '<rect x="7" y="48" width="86" height="21" rx="9" fill="#4a90d9"/>' +
      '<circle cx="80" cy="57" r="3.4" fill="#ffd93b"/>' +
      '<circle cx="27" cy="69" r="10" fill="' + CONTORNO + '"/><circle cx="73" cy="69" r="10" fill="' + CONTORNO + '"/>' +
      '<circle cx="27" cy="69" r="4.4" fill="#cfd8dc"/><circle cx="73" cy="69" r="4.4" fill="#cfd8dc"/>';
  } else if (tipo === "fiore") {
    s = '<path d="M50 56 q-2 20 0 38" stroke="#3e9b4f" stroke-width="4" fill="none"/>' +
      '<path d="M50 76 q-14-2-18-14 q13 0 18 8 Z" fill="#43a047"/>' +
      '<g fill="#ff7bac"><circle cx="50" cy="24" r="9"/><circle cx="35" cy="35" r="9"/><circle cx="65" cy="35" r="9"/><circle cx="40" cy="50" r="9"/><circle cx="60" cy="50" r="9"/></g>' +
      '<circle cx="50" cy="38" r="8" fill="#ffcf3f"/>';
  } else if (tipo === "cuore") {
    s = '<path d="M50 86 C18 61 13 39 27 26 C39 15 50 24 50 35 C50 24 61 15 73 26 C87 39 82 61 50 86 Z" fill="#e63950" stroke="#b71c34" stroke-width="3"/>' +
      '<ellipse cx="34" cy="36" rx="7" ry="10" fill="#ffffff" opacity=".35" transform="rotate(-18 34 36)"/>';
  } else if (tipo === "stella") {
    s = '<polygon points="50,5 61,37 95,37 67,57 77,90 50,69 23,90 33,57 5,37 39,37" fill="#ffcf3f" stroke="#e8a812" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="43" cy="46" r="2.4" fill="' + CONTORNO + '"/><circle cx="57" cy="46" r="2.4" fill="' + CONTORNO + '"/>' +
      '<path d="M44 54 q6 5 12 0" stroke="' + CONTORNO + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  } else if (tipo === "pallone") {
    s = '<circle cx="50" cy="50" r="35" fill="#ffffff" stroke="' + CONTORNO + '" stroke-width="3"/>' +
      '<polygon points="50,36 63,46 58,61 42,61 37,46" fill="' + CONTORNO + '"/>' +
      '<g stroke="' + CONTORNO + '" stroke-width="2.4"><line x1="50" y1="36" x2="50" y2="17"/><line x1="63" y1="46" x2="80" y2="39"/><line x1="58" y1="61" x2="68" y2="77"/><line x1="42" y1="61" x2="32" y2="77"/><line x1="37" y1="46" x2="20" y2="39"/></g>' +
      '<path d="M22 66 a35 35 0 0 0 12 12 l4-9 Z" fill="' + CONTORNO + '" opacity=".85"/>' +
      '<path d="M78 66 a35 35 0 0 1-12 12 l-4-9 Z" fill="' + CONTORNO + '" opacity=".85"/>';
  }
  return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + s + "</svg>";
}

// ---------------------------------------------------------------- stato
var contatoreId = 0;
function nuovoId() { contatoreId += 1; return "el" + Date.now().toString(36) + contatoreId; }

function mkElemento(tipo, kind, extra) {
  var e = {
    id: nuovoId(), tipo: tipo, kind: kind,
    x: 50, y: 55, scala: 100, specchio: false,
    testo: "", maglia: "#e4572e", capelli: "#5b3a29"
  };
  if (extra) { for (var k in extra) { e[k] = extra[k]; } }
  return e;
}
function mkPersonaggio(kind, extra) {
  var base = { x: 50, y: 64 };
  if (kind === "cane" || kind === "gatto") { base.y = 72; base.maglia = "#e4572e"; base.capelli = "#8a5a2b"; }
  if (extra) { for (var k in extra) { base[k] = extra[k]; } }
  return mkElemento("personaggio", kind, base);
}
function mkOggetto(kind, extra) { return mkElemento("oggetto", kind, extra || {}); }
function mkBolla(kind, testo, extra) {
  var base = { x: 50, y: 26, scala: 100, testo: testo };
  if (extra) { for (var k in extra) { base[k] = extra[k]; } }
  return mkElemento("bolla", kind, base);
}
function mkVignetta(bg, items, capTop, capBottom) {
  return { bg: bg || "cielo", captionTop: capTop || "", captionBottom: capBottom || "", items: items || [] };
}

function statoIniziale() {
  return {
    titolo: "Il mio fumetto",
    layout: "colonna",
    panels: [
      mkVignetta("cielo", [
        mkPersonaggio("uomo", { x: 27, y: 64 }),
        mkPersonaggio("donna", { x: 56, y: 64, maglia: "#3f7fbf", capelli: "#2b2b2b" }),
        mkBolla("parlato", "Ciao a tutti!", { x: 28, y: 25 }),
        mkOggetto("sole", { x: 87, y: 17, scala: 80 })
      ]),
      mkVignetta("stanza", [
        mkPersonaggio("gatto", { x: 48, y: 74 }),
        mkOggetto("fiore", { x: 80, y: 62, scala: 90 })
      ], "Intanto, a casa…"),
      mkVignetta("mare", [
        mkPersonaggio("bambino", { x: 38, y: 64, maglia: "#3fbf6f" }),
        mkOggetto("pallone", { x: 68, y: 52, scala: 95 }),
        mkBolla("pensiero", "Che bella giornata!", { x: 40, y: 24 })
      ])
    ]
  };
}

// ---------------------------------------------------------------- modelli pronti (storie originali)
var MODELLI = {
  mod1: function () {
    return {
      titolo: "Una giornata al mare", layout: "riga",
      panels: [
        mkVignetta("mare", [
          mkPersonaggio("bambino", { x: 30, y: 64, maglia: "#3fbf6f" }),
          mkPersonaggio("bambina", { x: 62, y: 64, maglia: "#ff7bac", capelli: "#7a4a21" }),
          mkOggetto("sole", { x: 88, y: 16, scala: 75 }),
          mkBolla("parlato", "Che bello, si va in acqua!", { x: 32, y: 24 })
        ], "Finalmente al mare!"),
        mkVignetta("mare", [
          mkPersonaggio("bambina", { x: 70, y: 64, maglia: "#ff7bac", capelli: "#7a4a21" }),
          mkOggetto("pallone", { x: 44, y: 48, scala: 100 }),
          mkBolla("parlato", "Attenta, arriva il pallone!", { x: 68, y: 24 })
        ]),
        mkVignetta("cielo", [
          mkPersonaggio("uomo", { x: 32, y: 64 }),
          mkPersonaggio("donna", { x: 64, y: 64, maglia: "#3f7fbf", capelli: "#2b2b2b" }),
          mkOggetto("cuore", { x: 50, y: 26, scala: 65 }),
          mkBolla("parlato", "Torniamo anche domani?", { x: 64, y: 48 })
        ], "", "Che giornata indimenticabile!")
      ]
    };
  },
  mod2: function () {
    return {
      titolo: "Il primo giorno di scuola", layout: "riga",
      panels: [
        mkVignetta("aula", [
          mkPersonaggio("donna", { x: 32, y: 62, maglia: "#3f7fbf", capelli: "#2b2b2b" }),
          mkBolla("parlato", "Benvenuti, bambini!", { x: 36, y: 22 })
        ], "Il primo giorno di scuola"),
        mkVignetta("aula", [
          mkPersonaggio("bambino", { x: 32, y: 64, maglia: "#e4572e" }),
          mkPersonaggio("bambina", { x: 66, y: 64, maglia: "#3fbf6f", capelli: "#7a4a21" }),
          mkBolla("parlato", "Io sono un po' emozionato…", { x: 32, y: 23 }),
          mkBolla("pensiero", "Sarà bellissimo!", { x: 68, y: 23 })
        ]),
        mkVignetta("aula", [
          mkPersonaggio("donna", { x: 24, y: 62, maglia: "#3f7fbf", capelli: "#2b2b2b" }),
          mkPersonaggio("bambino", { x: 55, y: 64, maglia: "#e4572e" }),
          mkPersonaggio("bambina", { x: 80, y: 64, maglia: "#3fbf6f", capelli: "#7a4a21" }),
          mkOggetto("stella", { x: 55, y: 22, scala: 70 })
        ], "", "E così iniziò un anno speciale.")
      ]
    };
  },
  mod3: function () {
    return {
      titolo: "Birillo e il tesoro", layout: "riga",
      panels: [
        mkVignetta("bosco", [
          mkPersonaggio("bambino", { x: 34, y: 64, maglia: "#3f7fbf" }),
          mkPersonaggio("cane", { x: 70, y: 74 }),
          mkBolla("parlato", "Andiamo a esplorare, Birillo!", { x: 36, y: 23 })
        ], "Nel bosco con Birillo"),
        mkVignetta("bosco", [
          mkPersonaggio("cane", { x: 36, y: 74 }),
          mkOggetto("cuore", { x: 63, y: 42, scala: 80 }),
          mkPersonaggio("bambino", { x: 80, y: 64, maglia: "#3f7fbf" }),
          mkBolla("urlo", "Birillo, hai trovato qualcosa?", { x: 76, y: 22 })
        ]),
        mkVignetta("stanza", [
          mkPersonaggio("bambino", { x: 36, y: 64, maglia: "#3f7fbf" }),
          mkPersonaggio("cane", { x: 68, y: 74 }),
          mkOggetto("cuore", { x: 52, y: 24, scala: 60 }),
          mkBolla("parlato", "Il tesoro sei tu, Birillo!", { x: 40, y: 42 })
        ], "", "Il tesoro più grande è un amico.")
      ]
    };
  }
};

// ---------------------------------------------------------------- variabili dell'editor
var state = statoIniziale();
var selPanel = 0;
var selItemId = null;

var LARGHEZZA_BASE = { personaggio: 32, oggetto: 22, bolla: 46 };
function larghezzaElemento(el) {
  var base = LARGHEZZA_BASE[el.tipo] || 30;
  if (el.tipo === "personaggio" && (el.kind === "cane" || el.kind === "gatto")) { base = 40; }
  return base * (el.scala / 100);
}
function nomeElemento(el) {
  if (el.tipo === "personaggio") { return PERSONAGGI[el.kind] || "Personaggio"; }
  if (el.tipo === "oggetto") { return OGGETTI[el.kind] || "Oggetto"; }
  return { parlato: "Nuvoletta (parlato)", pensiero: "Nuvoletta (pensiero)", urlo: "Nuvoletta (urlo)" }[el.kind] || "Nuvoletta";
}
function trovaElemento() {
  if (selItemId === null) { return null; }
  var items = state.panels[selPanel].items;
  for (var i = 0; i < items.length; i++) { if (items[i].id === selItemId) { return items[i]; } }
  return null;
}

function messaggio(testo, tipo) {
  var box = $("messaggi");
  if (!box) { return; }
  if (!testo) { box.innerHTML = ""; return; }
  var d = document.createElement("div");
  d.className = "msg " + (tipo || "info");
  d.textContent = testo;
  box.innerHTML = "";
  box.appendChild(d);
}

// ---------------------------------------------------------------- rendering
function renderStriscia() {
  var wrap = $("striscia");
  wrap.className = "striscia " + state.layout;
  wrap.innerHTML = "";
  state.panels.forEach(function (panel, pi) {
    var v = document.createElement("div");
    v.className = "vignetta" + (pi === selPanel ? " selezionata" : "");
    v.setAttribute("data-panel", pi);

    var sf = document.createElement("div");
    sf.className = "sfondo-svg";
    sf.innerHTML = svgSfondo(panel.bg);
    v.appendChild(sf);

    if (panel.captionTop) {
      var ct = document.createElement("div");
      ct.className = "didascalia alto";
      ct.textContent = panel.captionTop;
      v.appendChild(ct);
    }

    panel.items.forEach(function (el, ii) {
      var d = document.createElement("div");
      d.className = "elemento" + (el.id === selItemId && pi === selPanel ? " selezionato" : "");
      d.style.left = el.x + "%";
      d.style.top = el.y + "%";
      d.style.width = larghezzaElemento(el) + "%";
      d.style.zIndex = 3 + ii;
      d.setAttribute("data-id", el.id);
      var inner = document.createElement("div");
      inner.className = "el-inner" + (el.specchio ? " specchiato" : "");
      if (el.tipo === "personaggio") {
        inner.innerHTML = svgPersonaggio(el.kind, el.maglia, el.capelli);
      } else if (el.tipo === "oggetto") {
        inner.innerHTML = svgOggetto(el.kind);
      } else {
        var b = document.createElement("div");
        b.className = "bolla " + el.kind;
        var span = document.createElement("span");
        span.className = "testo-bolla";
        span.textContent = el.testo || "";
        b.appendChild(span);
        if (el.kind === "parlato") {
          var coda = document.createElement("span");
          coda.className = "coda";
          b.appendChild(coda);
        } else if (el.kind === "pensiero") {
          var c1 = document.createElement("span"); c1.className = "coda1";
          var c2 = document.createElement("span"); c2.className = "coda2";
          b.appendChild(c1); b.appendChild(c2);
        }
        inner.appendChild(b);
      }
      d.appendChild(inner);
      d.addEventListener("pointerdown", function (ev) { iniziaTrascinamento(ev, pi, el.id, d, v); });
      d.addEventListener("click", function (ev) { ev.stopPropagation(); });
      v.appendChild(d);
    });

    if (panel.captionBottom) {
      var cb = document.createElement("div");
      cb.className = "didascalia basso";
      cb.textContent = panel.captionBottom;
      v.appendChild(cb);
    }

    v.addEventListener("click", function () { selezionaVignetta(pi); });
    wrap.appendChild(v);
  });
}

function renderPalette() {
  var ps = $("palette-sfondi");
  ps.innerHTML = "";
  Object.keys(SFONDI).forEach(function (k) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "scelta scelta-sfondo" + (state.panels[selPanel].bg === k ? " attiva" : "");
    b.innerHTML = svgSfondo(k);
    var lab = document.createElement("span");
    lab.className = "etichetta";
    lab.textContent = SFONDI[k];
    b.appendChild(lab);
    b.addEventListener("click", function () {
      state.panels[selPanel].bg = k;
      renderStriscia(); renderPalette();
    });
    ps.appendChild(b);
  });

  var pp = $("palette-personaggi");
  pp.innerHTML = "";
  Object.keys(PERSONAGGI).forEach(function (k) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "scelta scelta-personaggio";
    b.innerHTML = svgPersonaggio(k, "#e4572e", k === "cane" ? "#8a5a2b" : "#5b3a29");
    var lab = document.createElement("span");
    lab.className = "etichetta";
    lab.textContent = PERSONAGGI[k];
    b.appendChild(lab);
    b.addEventListener("click", function () { aggiungiElemento(mkPersonaggio(k)); });
    pp.appendChild(b);
  });

  var po = $("palette-oggetti");
  po.innerHTML = "";
  Object.keys(OGGETTI).forEach(function (k) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "scelta scelta-oggetto";
    b.innerHTML = svgOggetto(k);
    var lab = document.createElement("span");
    lab.className = "etichetta";
    lab.textContent = OGGETTI[k];
    b.appendChild(lab);
    b.addEventListener("click", function () { aggiungiElemento(mkOggetto(k, { x: 50, y: 45 })); });
    po.appendChild(b);
  });
}

function aggiornaPannelloVignetta() {
  var p = state.panels[selPanel];
  $("didascalia-alto").value = p.captionTop || "";
  $("didascalia-basso").value = p.captionBottom || "";
  $("num-vignette").textContent = state.panels.length;
  $("btn-add-panel").disabled = state.panels.length >= 6;
  $("btn-del-panel").disabled = state.panels.length <= 1;
  $("layout-select").value = state.layout;
  $("titolo-fumetto").value = state.titolo;
}

function aggiornaSelezione() {
  var el = trovaElemento();
  var pannello = $("pannello-selezione");
  if (!el) { pannello.hidden = true; return; }
  pannello.hidden = false;
  $("sel-nome").textContent = nomeElemento(el);
  $("sel-testo-wrap").hidden = el.tipo !== "bolla";
  if (el.tipo === "bolla") { $("sel-testo").value = el.testo || ""; }
  $("sel-size").value = el.scala;
  $("sel-size-val").textContent = el.scala;
  $("sel-colori").hidden = el.tipo !== "personaggio";
  if (el.tipo === "personaggio") {
    $("sel-maglia").value = coloreValido(el.maglia, "#e4572e");
    $("sel-capelli").value = coloreValido(el.capelli, "#5b3a29");
  }
}

function renderTutto() {
  renderStriscia();
  renderPalette();
  aggiornaPannelloVignetta();
  aggiornaSelezione();
}

// ---------------------------------------------------------------- selezione e trascinamento
function selezionaVignetta(pi) {
  selPanel = pi;
  selItemId = null;
  renderTutto();
}
function aggiungiElemento(el) {
  state.panels[selPanel].items.push(el);
  selItemId = el.id;
  renderTutto();
  messaggio(el.tipo === "bolla" ? "Nuvoletta aggiunta: scrivi il testo nel riquadro «Elemento selezionato» qui sotto." : nomeElemento(el) + " aggiunto alla vignetta " + (selPanel + 1) + ": trascinalo dove vuoi.", "ok");
}

function iniziaTrascinamento(ev, pi, itemId, elNode, panelNode) {
  ev.preventDefault();
  ev.stopPropagation();
  if (selPanel !== pi || selItemId !== itemId) {
    selPanel = pi;
    selItemId = itemId;
    renderTutto();
    // dopo il re-render il nodo è cambiato: ritrova i nodi aggiornati
    panelNode = document.querySelector('.vignetta[data-panel="' + pi + '"]');
    elNode = panelNode ? panelNode.querySelector('.elemento[data-id="' + itemId + '"]') : null;
    if (!elNode || !panelNode) { return; }
  }
  var panel = state.panels[pi];
  var item = null;
  panel.items.forEach(function (it) { if (it.id === itemId) { item = it; } });
  if (!item) { return; }
  var rect = panelNode.getBoundingClientRect();
  var startX = ev.clientX, startY = ev.clientY;
  var ox = item.x, oy = item.y;
  try { elNode.setPointerCapture(ev.pointerId); } catch (e) {}
  function move(e) {
    item.x = clamp(ox + (e.clientX - startX) / rect.width * 100, 2, 98);
    item.y = clamp(oy + (e.clientY - startY) / rect.height * 100, 4, 96);
    elNode.style.left = item.x + "%";
    elNode.style.top = item.y + "%";
  }
  function up() {
    elNode.removeEventListener("pointermove", move);
    elNode.removeEventListener("pointerup", up);
    elNode.removeEventListener("pointercancel", up);
  }
  elNode.addEventListener("pointermove", move);
  elNode.addEventListener("pointerup", up);
  elNode.addEventListener("pointercancel", up);
}

// ---------------------------------------------------------------- salvataggio progetti (localStorage)
var CHIAVE_SALVATI = "fumetti-bisesi-progetti";
function leggiSalvati() {
  try {
    var v = JSON.parse(localStorage.getItem(CHIAVE_SALVATI));
    return Array.isArray(v) ? v : [];
  } catch (e) { return []; }
}
function scriviSalvati(lista) {
  localStorage.setItem(CHIAVE_SALVATI, JSON.stringify(lista));
}
function salvaProgetto() {
  var nome = window.prompt("Nome del progetto:", state.titolo || "Il mio fumetto");
  if (nome === null) { return; }
  nome = (nome || "").trim() || "Fumetto senza nome";
  var lista = leggiSalvati();
  lista.unshift({
    id: Date.now(),
    nome: nome,
    data: new Date().toLocaleString("it-IT"),
    stato: JSON.parse(JSON.stringify(state))
  });
  try {
    scriviSalvati(lista);
    messaggio("Progetto «" + nome + "» salvato su questo dispositivo.", "ok");
    renderSalvati(true);
  } catch (e) {
    messaggio("Non riesco a salvare: la memoria del browser è piena o bloccata. Prova a cancellare qualche progetto salvato.", "errore");
  }
}
function renderSalvati(mostra) {
  var box = $("elenco-salvati");
  var lista = leggiSalvati();
  if (mostra) { box.hidden = false; }
  box.innerHTML = "";
  if (!lista.length) {
    var p = document.createElement("p");
    p.className = "nota";
    p.textContent = "Non hai ancora salvato nessun fumetto su questo dispositivo.";
    box.appendChild(p);
    return;
  }
  lista.forEach(function (voce) {
    var riga = document.createElement("div");
    riga.className = "riga-salvato";
    var info = document.createElement("div");
    info.className = "info-salvato";
    var nm = document.createElement("div");
    nm.className = "nome-salvato";
    nm.textContent = voce.nome;
    var dt = document.createElement("div");
    dt.className = "data-salvato";
    dt.textContent = "Salvato il " + voce.data;
    info.appendChild(nm); info.appendChild(dt);
    var bApri = document.createElement("button");
    bApri.type = "button";
    bApri.className = "pulsante-piccolo accento";
    bApri.textContent = "Apri";
    bApri.addEventListener("click", function () {
      state = JSON.parse(JSON.stringify(voce.stato));
      selPanel = 0; selItemId = null;
      renderTutto();
      messaggio("Progetto «" + voce.nome + "» caricato nell'editor.", "ok");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    var bDel = document.createElement("button");
    bDel.type = "button";
    bDel.className = "pulsante-piccolo";
    bDel.textContent = "Elimina";
    bDel.addEventListener("click", function () {
      var nuova = leggiSalvati().filter(function (v) { return v.id !== voce.id; });
      try { scriviSalvati(nuova); } catch (e) {}
      renderSalvati(true);
      messaggio("Progetto «" + voce.nome + "» eliminato.", "info");
    });
    riga.appendChild(info); riga.appendChild(bApri); riga.appendChild(bDel);
    box.appendChild(riga);
  });
}

// ---------------------------------------------------------------- download PNG e stampa
function clonaStrisciaPulita() {
  var cont = document.createElement("div");
  cont.style.background = "#ffffff";
  cont.style.padding = "16px";
  var h = document.createElement("h1");
  h.textContent = state.titolo || "Il mio fumetto";
  h.style.textAlign = "center";
  h.style.fontFamily = "'Fredoka','Nunito Sans',Arial,sans-serif";
  h.style.color = "#1f4e79";
  h.style.margin = "0 0 12px";
  cont.appendChild(h);
  var clone = $("striscia").cloneNode(true);
  clone.removeAttribute("id");
  clone.querySelectorAll(".selezionata, .selezionato").forEach(function (n) {
    n.classList.remove("selezionata"); n.classList.remove("selezionato");
  });
  cont.appendChild(clone);
  return cont;
}
function scaricaPNG() {
  if (typeof window.html2canvas === "undefined") {
    messaggio("La libreria per creare l'immagine non si è caricata (forse manca la connessione a internet). Ricarica la pagina e riprova: intanto puoi usare «Stampa» oppure «Salva progetto».", "errore");
    return;
  }
  var selPrima = selItemId;
  selItemId = null;
  renderTutto();
  var contenitore = clonaStrisciaPulita();
  contenitore.style.position = "absolute";
  contenitore.style.left = "-10000px";
  contenitore.style.top = "0";
  contenitore.style.width = "900px";
  document.body.appendChild(contenitore);
  window.html2canvas(contenitore, { backgroundColor: "#ffffff", scale: 2 }).then(function (canvas) {
    document.body.removeChild(contenitore);
    selItemId = selPrima;
    renderTutto();
    var a = document.createElement("a");
    a.download = (state.titolo || "fumetto").replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").toLowerCase() + ".png";
    a.href = canvas.toDataURL("image/png");
    a.click();
    messaggio("Immagine PNG scaricata: la trovi tra i download del tuo dispositivo.", "ok");
  }).catch(function () {
    if (contenitore.parentNode) { document.body.removeChild(contenitore); }
    selItemId = selPrima;
    renderTutto();
    messaggio("Non sono riuscito a creare l'immagine. Prova con «Stampa» (puoi salvare anche come PDF dalla finestra di stampa) oppure ricarica la pagina.", "errore");
  });
}
function stampaFumetto() {
  var area = $("area-stampa");
  area.innerHTML = "";
  area.appendChild(clonaStrisciaPulita());
  window.print();
}

// ---------------------------------------------------------------- eventi
function collegaEventi() {
  $("titolo-fumetto").addEventListener("input", function () {
    state.titolo = this.value;
  });
  $("layout-select").addEventListener("change", function () {
    state.layout = this.value;
    renderStriscia();
  });
  $("btn-add-panel").addEventListener("click", function () {
    if (state.panels.length >= 6) { return; }
    state.panels.push(mkVignetta("cielo", []));
    selPanel = state.panels.length - 1;
    selItemId = null;
    renderTutto();
    messaggio("Vignetta " + state.panels.length + " aggiunta: scegli lo sfondo e aggiungi i personaggi.", "ok");
  });
  $("btn-del-panel").addEventListener("click", function () {
    if (state.panels.length <= 1) { return; }
    state.panels.splice(selPanel, 1);
    selPanel = Math.max(0, selPanel - 1);
    selItemId = null;
    renderTutto();
    messaggio("Vignetta tolta. Ora hai " + state.panels.length + (state.panels.length === 1 ? " vignetta." : " vignette."), "info");
  });
  $("didascalia-alto").addEventListener("input", function () {
    state.panels[selPanel].captionTop = this.value;
    renderStriscia();
  });
  $("didascalia-basso").addEventListener("input", function () {
    state.panels[selPanel].captionBottom = this.value;
    renderStriscia();
  });
  $("btn-bolla-parlato").addEventListener("click", function () {
    aggiungiElemento(mkBolla("parlato", "Scrivi qui la battuta!"));
  });
  $("btn-bolla-pensiero").addEventListener("click", function () {
    aggiungiElemento(mkBolla("pensiero", "Mmm, sto pensando…"));
  });
  $("btn-bolla-urlo").addEventListener("click", function () {
    aggiungiElemento(mkBolla("urlo", "AIUTO!"));
  });
  $("sel-testo").addEventListener("input", function () {
    var el = trovaElemento();
    if (el && el.tipo === "bolla") {
      el.testo = this.value;
      renderStriscia();
    }
  });
  $("sel-testo").addEventListener("dblclick", function () { this.select(); });
  $("sel-size").addEventListener("input", function () {
    var el = trovaElemento();
    if (!el) { return; }
    el.scala = parseInt(this.value, 10) || 100;
    $("sel-size-val").textContent = el.scala;
    renderStriscia();
  });
  $("sel-maglia").addEventListener("input", function () {
    var el = trovaElemento();
    if (el && el.tipo === "personaggio") { el.maglia = this.value; renderStriscia(); }
  });
  $("sel-capelli").addEventListener("input", function () {
    var el = trovaElemento();
    if (el && el.tipo === "personaggio") { el.capelli = this.value; renderStriscia(); }
  });
  $("btn-specchia").addEventListener("click", function () {
    var el = trovaElemento();
    if (!el) { return; }
    el.specchio = !el.specchio;
    renderStriscia();
  });
  $("btn-elimina").addEventListener("click", function () {
    var el = trovaElemento();
    if (!el) { return; }
    state.panels[selPanel].items = state.panels[selPanel].items.filter(function (it) { return it.id !== el.id; });
    selItemId = null;
    renderTutto();
    messaggio("Elemento eliminato.", "info");
  });
  $("btn-scarica").addEventListener("click", scaricaPNG);
  $("btn-stampa").addEventListener("click", stampaFumetto);
  $("btn-salva").addEventListener("click", salvaProgetto);
  $("btn-miei").addEventListener("click", function () {
    var box = $("elenco-salvati");
    var mostra = box.hidden;
    renderSalvati(mostra);
    box.hidden = !mostra;
  });
  $("btn-nuovo").addEventListener("click", function () {
    if (!window.confirm("Vuoi iniziare un fumetto nuovo? Le modifiche non salvate andranno perse.")) { return; }
    state = statoIniziale();
    selPanel = 0; selItemId = null;
    renderTutto();
    messaggio("Nuovo fumetto pronto: buon divertimento!", "ok");
  });
  ["mod-1", "mod-2", "mod-3"].forEach(function (id) {
    $(id).addEventListener("click", function () {
      state = MODELLI[id.replace("-", "")]();
      selPanel = 0; selItemId = null;
      renderTutto();
      messaggio("Modello caricato nell'editor: modificalo come vuoi.", "ok");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
  // Doppio tocco/clic su una nuvoletta: modifica rapida del testo con prompt
  $("striscia").addEventListener("dblclick", function (ev) {
    var nodo = ev.target.closest ? ev.target.closest(".elemento") : null;
    if (!nodo) { return; }
    var id = nodo.getAttribute("data-id");
    var items = state.panels[selPanel].items;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id && items[i].tipo === "bolla") {
        var nuovo = window.prompt("Testo della nuvoletta:", items[i].testo || "");
        if (nuovo !== null) {
          items[i].testo = nuovo;
          selItemId = id;
          renderTutto();
        }
        break;
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  collegaEventi();
  renderTutto();
});
