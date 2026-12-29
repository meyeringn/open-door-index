// Every word the page's scripts write, in English and Spanish. js/render.js and js/app.js use these.
// Findings, sources, and dates live in data/bodies.js; their Spanish lives in data/es.js.
(function () {
const MONTHS = {
  en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  es: ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]
};
// Split "2026-11-01" by hand, so time zones never shift the day.
const parts = iso => iso.split("-").map(Number);
window.ODIStrings = {
  en: {
    longDate: iso => { const [y,m,d] = parts(iso); return `${MONTHS.en[m-1]} ${d}, ${y}`; },
    monthYear: iso => { const [y,m] = parts(iso); return `${MONTHS.en[m-1]} ${y}`; },
    sortLabel: {list:"in list order", az:"from A to Z"},
    of9: "of 9", practicesMet: "practices met", noStepFree: "; step-free access not described",
    found: (n, asl) => ({
      captions: `of ${n} bodies document live captions at their meetings.`,
      asl: `of ${n} document how to get an ASL interpreter${asl ? `: ${asl}` : ""}.`,
      venue: `of ${n} describe whether their meeting room is accessible.`,
      remote: `of ${n} let residents speak live from home, by video or phone. That's the good news.`
    }),
    checked: d => `Checked ${d}.`, source: "Source:",
    readOne: (practice, body) => `Read the ${practice.toLowerCase()} finding for ${body}`,
    readAll: body => `Read the nine findings for ${body}`,
    partials: p => `plus ${p} partial`,
    caption: (body, d) => `${body}: access practices, status, and evidence. Checked ${d}.`,
    practice: "Practice", status: "Status", whatWeFound: "What we found",
    print: "Print this report card", correct: "Send a correction",
    body: "Body", met: "Met", compareCaption: d => `Every body and every practice. Checked ${d}.`,
    archived: "archived copy", archivedOf: t => ` of ${t}`,
    allNine: "All nine practices", notListed: "A body not listed yet", anyPractice: "Any or several",
    onlyMsg: practice => `showing only ${practice.toLowerCase()}`, allMsg: "showing all nine practices",
    sortMsg: (n, sorted, what) => `${n} bodies sorted ${sorted}, ${what}.`,
    copied: "Copied. Paste it into your agenda template.",
    copyFailed: "Copy didn't work in this browser. Select the paragraph and copy it by hand.",
    tipEmpty: "Describe what you saw first, then write the email.", tipOpening: "Opening your email app.",
    tipSubject: body => `Open Door Index tip: ${body}`, tipBody: "Body", tipPractice: "Practice"
  },
  es: {
    longDate: iso => { const [y,m,d] = parts(iso); return `${d} de ${MONTHS.es[m-1]} de ${y}`; },
    monthYear: iso => { const [y,m] = parts(iso); return `${MONTHS.es[m-1]} de ${y}`; },
    sortLabel: {list:"en el orden de la lista", az:"de la A a la Z"},
    of9: "de 9", practicesMet: "prácticas cumplidas", noStepFree: "; no se describe un acceso sin escalones",
    found: (n, asl) => ({
      captions: `de ${n} organismos documentan subtítulos en vivo en sus reuniones.`,
      asl: `de ${n} ${asl ? "documenta" : "documentan"} cómo conseguir un intérprete de ASL (lengua de señas americana)${asl ? `: ${asl}` : ""}.`,
      venue: `de ${n} describen si su sala de reuniones es accesible.`,
      remote: `de ${n} permiten hablar en vivo desde casa, por video o por teléfono. Esa es la buena noticia.`
    }),
    checked: d => `Revisado el ${d}.`, source: "Fuente:",
    readOne: (practice, body) => `Lea el resultado de «${practice}» para: ${body}`,
    readAll: body => `Lea los nueve resultados de: ${body}`,
    partials: p => `más ${p} ${p === 1 ? "parcial" : "parciales"}`,
    caption: (body, d) => `${body}: prácticas de acceso, estado y evidencia. Revisado el ${d}.`,
    practice: "Práctica", status: "Estado", whatWeFound: "Qué encontramos",
    print: "Imprimir esta boleta", correct: "Enviar una corrección",
    body: "Organismo", met: "Cumple", compareCaption: d => `Todos los organismos y todas las prácticas. Revisado el ${d}.`,
    archived: "copia archivada", archivedOf: t => ` de ${t}`,
    allNine: "Las nueve prácticas", notListed: "Un organismo que aún no está en la lista", anyPractice: "Cualquiera o varias",
    onlyMsg: practice => `se muestra solo «${practice}»`, allMsg: "se muestran las nueve prácticas",
    sortMsg: (n, sorted, what) => `${n} organismos ordenados ${sorted}; ${what}.`,
    copied: "Copiado. Péguelo en su plantilla de agenda.",
    copyFailed: "No se pudo copiar en este navegador. Seleccione el párrafo y cópielo a mano.",
    tipEmpty: "Primero describa lo que vio y luego escriba el correo.", tipOpening: "Abriendo su aplicación de correo.",
    tipSubject: body => `Aviso para Open Door Index: ${body}`, tipBody: "Organismo", tipPractice: "Práctica",
    officialName: "Nombre en inglés:"
  }
};
})();
