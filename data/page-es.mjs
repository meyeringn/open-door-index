// Spanish for the hand-written parts of index.html. `npm run build:data` uses it to write es/index.html.
// Each pair is [exact English in index.html, Spanish]. If the English changes, the build stops and
// names the text that still needs a translation.
//   {date} and {month} fill in the check date in each language, so a re-check needs no new translation.
// "Your rights" (Sus derechos) describes the law. Have a fluent reader check any change to it.
const PHILA = 'https://www.phila.gov/services/diversity-inclusion-accessibility-immigration/accessibility-services';
const PHILA_ES = 'https://www.phila.gov/es/services/diversity-inclusion-accessibility-immigration/accessibility-services';

export const PAIRS = [
  // ---------- head ----------
  ['Open Door Index: Can every Philadelphian get in the room? Eleven rowhouse doors, one per public body, each open as wide as its count of nine access practices met.', 'Open Door Index: ¿Puede toda Filadelfia entrar en la sala? La imagen, con texto en inglés, muestra once puertas de casas adosadas, una por organismo público, cada una abierta según cuántas de las nueve prácticas de acceso cumple.'],
  ['Open Door Index: Can every Philadelphian get in the room?', 'Open Door Index: ¿Puede toda Filadelfia entrar en la sala?'],
  ['A nonpartisan, evidence-based scorecard of whether Disabled Philadelphians can take part in public meetings of City Council and 10 city boards and commissions.', 'Una evaluación no partidista, basada en evidencia, de si las personas discapacitadas de Filadelfia pueden participar en las reuniones públicas del Concejo Municipal y de 10 juntas y comisiones de la ciudad.'],
  ['Nine access practices. Eleven Philadelphia public bodies. Every finding sourced and dated.', 'Nueve prácticas de acceso. Once organismos públicos de Filadelfia. Cada resultado, con su fuente y su fecha.'],

  // ---------- top bar and hero ----------
  ['>Skip to main content<', '>Saltar al contenido principal<'],
  ['aria-label="Sections"', 'aria-label="Secciones"'],
  ['<a href="#scorecard">Scorecard</a>', '<a href="#scorecard">Resultados</a>'],
  ['<a href="#compare">Compare</a>', '<a href="#compare">Comparar</a>'],
  ['<a href="#rights">Your rights</a>', '<a href="#rights">Sus derechos</a>'],
  ['<a href="#standard">The standard</a>', '<a href="#standard">El modelo</a>'],
  ['<a href="#field">Field checklist</a>', '<a href="#field">Lista de observación</a>'],
  ['<a href="#method">Method</a>', '<a href="#method">Método</a>'],
  ['<a href="es/index.html" id="langLink" lang="es" hreflang="es">Español</a>', '<a href="../index.html" id="langLink" lang="en" hreflang="en">English</a>'],
  ['<strong>A public notice about public meetings.</strong> <span>Philadelphia, checked {date}.</span>', '<strong>Un aviso público sobre las reuniones públicas.</strong> <span>Filadelfia, revisado el {date}.</span>'],
  ['Can every Philadelphian <em>get in the room?</em>', '¿Puede toda Filadelfia <em>entrar en la sala?</em>'],
  ['Public meetings are where the city decides things. This index checks whether City Council and ten city boards tell Disabled residents how to take part, using only what each body publishes itself. <strong>Every finding is sourced and dated.</strong>', 'En las reuniones públicas se toman las decisiones de la ciudad. Este índice revisa si el Concejo Municipal y diez juntas de la ciudad les dicen a las personas discapacitadas cómo participar, usando solo lo que cada organismo publica. <strong>Cada resultado lleva su fuente y su fecha.</strong>'],
  ['aria-label="Each door is a public body. The wider it opens, the more access practices it documents. Select a door to read its scorecard."', 'aria-label="Cada puerta es un organismo público. Cuanto más se abre, más prácticas de acceso documenta. Seleccione una puerta para leer sus resultados."'],
  ["A door opens wider for every one of nine access practices a body documents. Partial findings don't move it, just as they don't count toward the score. Each door sits on a white marble step, like a Philadelphia rowhouse stoop, until the body says its meeting room is step-free. Then the step becomes a ramp.", 'La puerta se abre un poco más por cada una de las nueve prácticas de acceso que el organismo documenta. Los resultados parciales no la mueven, igual que no cuentan para el total. Cada puerta tiene un escalón de mármol blanco, como las casas adosadas de Filadelfia, hasta que el organismo diga que se puede llegar a su sala sin escalones. Entonces el escalón se convierte en rampa.'],

  // ---------- findings and scorecard ----------
  ['<h2 id="findings-h">What we found</h2>', '<h2 id="findings-h">Qué encontramos</h2>'],
  ["Checked {date}, against each body's own meeting pages and most recent meeting documents.", 'Revisado el {date}, con las páginas de reuniones de cada organismo y sus documentos más recientes.'],
  ['>The scorecard<', '>Los resultados<'],
  ["Each body is checked against the same nine practices. A practice counts as met only when the body's own published materials document it.", 'Cada organismo se revisa con las mismas nueve prácticas. Una práctica cuenta como cumplida solo cuando la documentan los materiales publicados por el propio organismo.'],
  ['aria-label="What each status means"', 'aria-label="Qué significa cada estado"'],
  ['</span>Met</span>: documented, with a source', '</span>Cumple</span>: está documentado, con su fuente'],
  ['</span>Partial</span>: part of the practice is documented', '</span>Parcial</span>: está documentada una parte de la práctica'],
  ['</span>Not found</span>: not in the materials we reviewed', '</span>No encontrado</span>: no está en los materiales que revisamos'],
  ["</span>Not yet audited</span>: we couldn't check it yet", '</span>Aún sin revisar</span>: todavía no pudimos comprobarlo'],
  ['>Sort bodies<', '>Ordenar los organismos<'],
  ['>In list order<', '>En el orden de la lista<'],
  ['>A to Z<', '>De la A a la Z<'],
  ['>Show practice<', '>Mostrar la práctica<'],
  ['>Download the data (CSV)<', '>Descargar los datos (CSV, en inglés)<'],
  ['>JSON data<', '>Datos JSON (en inglés)<'],
  ['Sorting, filtering, printing, and the tip form need JavaScript. Every finding is still below, and in the <a href="data/open-door-index.csv">CSV</a> and <a href="data/open-door-index.json">JSON</a> data.', 'Para ordenar, filtrar, imprimir y usar el formulario se necesita JavaScript. Todos los resultados están abajo, y también en los datos <a href="data/open-door-index.csv">CSV</a> y <a href="data/open-door-index.json">JSON</a> (en inglés).'],
  ['>Compare every body<', '>Comparar todos los organismos<'],
  ['Read across a row for one body, or down a column to see which practices the whole city is missing.', 'Lea una fila para ver un organismo, o una columna para ver qué prácticas le faltan a toda la ciudad.'],

  // ---------- your rights ----------
  ['>Your rights at a public meeting<', '>Sus derechos en una reunión pública<'],
  ['>You can see the agenda a day ahead<', '>Usted puede ver la agenda un día antes<'],
  [`Pennsylvania's Sunshine Act, as amended by <a href="https://www.pml.org/wp-content/uploads/2021/07/New-Public-Meeting-Requirements-Under-the-Sunshine-Law.pdf" rel="noopener">Act 65 of 2021</a>, requires agencies with a website to post meeting agendas there at least 24 hours before the meeting, and also at the meeting site and their main office. In October 2026, the legislature passed SB 1150 to close a loophole that let boards add items at the last minute by majority vote; <a href="https://www.spotlightpa.org/news/2026/10/pennsylvania-sunshine-act-loophole-closed-capitol/" rel="noopener">Spotlight PA reports</a> Governor Shapiro signed it.`,
   `La Ley de Reuniones Abiertas de Pensilvania (Sunshine Act), modificada por la <a href="https://www.pml.org/wp-content/uploads/2021/07/New-Public-Meeting-Requirements-Under-the-Sunshine-Law.pdf" rel="noopener">Ley 65 de 2021 (en inglés)</a>, exige que las agencias que tienen sitio web publiquen allí la agenda de cada reunión al menos 24 horas antes, y también en el lugar de la reunión y en su oficina principal. En octubre de 2026, la legislatura aprobó el proyecto SB 1150 para cerrar un vacío legal que permitía a las juntas agregar asuntos a última hora por mayoría de votos; <a href="https://www.spotlightpa.org/news/2026/10/pennsylvania-sunshine-act-loophole-closed-capitol/" rel="noopener">Spotlight PA informa (en inglés)</a> que el gobernador Shapiro lo firmó.`],
  ['>You can ask for an accommodation<', '>Usted puede pedir una adaptación<'],
  [`Under the Americans with Disabilities Act, City programs, including public meetings, must communicate as effectively with Disabled people as with everyone else. The City <a href="${PHILA}/submit-a-reasonable-modification-request/" rel="noopener">says</a> it provides reasonable modifications and effective communication free of charge. Requests go to the Director of ADA Compliance at <a href="mailto:ADA.Request@phila.gov">ADA.Request@phila.gov</a> or through the City's online form.`,
   `Según la Ley sobre Estadounidenses con Discapacidades (ADA, por sus siglas en inglés), los programas de la Ciudad, incluidas las reuniones públicas, deben comunicarse con las personas discapacitadas con la misma eficacia que con todas las demás. La Ciudad <a href="${PHILA_ES}/submit-a-reasonable-modification-request/" rel="noopener">dice</a> que ofrece modificaciones razonables y comunicación efectiva de forma gratuita. Las solicitudes se envían al Director de Cumplimiento de la ADA a <a href="mailto:ADA.Request@phila.gov">ADA.Request@phila.gov</a> o por el formulario en línea de la Ciudad.`],
  ['>City web pages must be accessible too<', '>Las páginas web de la Ciudad también deben ser accesibles<'],
  ['A 2024 U.S. Department of Justice rule under the ADA requires large local governments, including Philadelphia, to make their websites and the documents they post online meet the WCAG 2.1 AA accessibility standard. In April 2026 the Department moved the deadline for governments this size to April 26, 2027. <a href="https://www.ada.gov/title-ii-web-rule/" rel="noopener">Read the rule on ADA.gov</a>.',
   'Una norma de 2024 del Departamento de Justicia de EE. UU., basada en la ADA, exige que los gobiernos locales grandes, incluido el de Filadelfia, hagan que sus sitios web y los documentos que publican en línea cumplan con el estándar de accesibilidad WCAG 2.1 AA. En abril de 2026, el Departamento cambió la fecha límite para los gobiernos de este tamaño al 26 de abril de 2027. <a href="https://www.ada.gov/title-ii-web-rule/" rel="noopener">Lea la norma en ADA.gov (en inglés)</a>.'],
  ['>How to ask<', '>Cómo pedir una adaptación<'],
  ["Ask early, in writing, and name what you need: an ASL interpreter, CART live captions, large print, a step-free route, or a way to comment remotely. Copy the board's own contact if it publishes one.", 'Pídala con tiempo, por escrito, y diga qué necesita: un intérprete de ASL (lengua de señas americana), subtítulos en vivo (CART), letra grande, una ruta sin escalones o una manera de comentar de forma remota. Si la junta publica su propio contacto, envíele una copia.'],
  ['>If the answer is no<', '>Si le dicen que no<'],
  [`Ask for the reason in writing. Then <a href="${PHILA}/submit-an-ada-grievance-against-the-city/" rel="noopener">file an ADA grievance</a> with the Director of ADA Compliance at the City's Office for People with Disabilities: use the online form, email <a href="mailto:ADA.Request@phila.gov">ADA.Request@phila.gov</a>, or mail 1400 John F. Kennedy Blvd., Room 114, Philadelphia, PA 19107. Don't wait: the City's <a href="https://www.phila.gov/media/20190401102416/ADA_Grievance_and_Appeal_Policy.pdf" rel="noopener">2019 grievance policy</a> says to file within 14 days. Questions go to the <a href="https://www.phila.gov/departments/office-for-people-with-disabilities/" rel="noopener">Office for People with Disabilities</a> at <a href="tel:+12156862798">(215) 686-2798</a>. You can also send a tip to this index, so the next person finds out before they go.`,
   `Pida la razón por escrito. Luego <a href="${PHILA_ES}/submit-an-ada-grievance-against-the-city/" rel="noopener">presente una queja de la ADA</a> al Director de Cumplimiento de la ADA en la Oficina para Personas con Discapacidades de la Ciudad: use el formulario en línea, escriba a <a href="mailto:ADA.Request@phila.gov">ADA.Request@phila.gov</a> o envíela por correo postal a 1400 John F. Kennedy Blvd., Room 114, Philadelphia, PA 19107. No espere: la <a href="https://www.phila.gov/media/20190401102416/ADA_Grievance_and_Appeal_Policy.pdf" rel="noopener">política de quejas de 2019 de la Ciudad (en inglés)</a> dice que la queja se debe presentar en un plazo de 14 días. Si tiene preguntas, llame a la <a href="https://www.phila.gov/es/departments/office-for-people-with-disabilities/" rel="noopener">Oficina para Personas con Discapacidades</a> al <a href="tel:+12156862798">(215) 686-2798</a>. También puede enviar un aviso a este índice, para que la próxima persona lo sepa antes de ir.`],
  ['href="#tip">Send a tip or correction<', 'href="#tip">Enviar un aviso o una corrección<'],

  // ---------- the standard ----------
  ['>The Open Door standard<', '>El modelo Open Door<'],
  ['Every practice in this index is cheap to fix with one paragraph. Any board can paste this onto its agendas and meeting pages, fill in the brackets, and move up the index the same day.', 'Cada práctica de este índice se puede resolver a bajo costo con un párrafo. Cualquier junta puede pegar este texto en sus agendas y páginas de reuniones, llenar los corchetes y mejorar su resultado el mismo día.'],
  ['>Access paragraph for agendas<', '>Párrafo de acceso para las agendas<'],
  ['Everyone is welcome at this meeting. It is held at [address], which has [a step-free entrance at ___ / an accessible restroom on floor ___]. You can also join and speak live by video at [link] or by phone at [number].', 'Todas las personas son bienvenidas en esta reunión. Se celebra en [dirección], que tiene [una entrada sin escalones en ___ / un baño accesible en el piso ___]. También puede conectarse y hablar en vivo por video en [enlace] o por teléfono al [número].'],
  ['Live captions [are provided / can be requested]. To request an ASL interpreter, CART captioning, materials in large print or another format, or any other accommodation, contact [name] at [email] or [phone] by [day and time]. Requests after that time will still be met whenever possible.', 'Los subtítulos en vivo [están disponibles / se pueden solicitar]. Para pedir un intérprete de ASL (lengua de señas americana), subtítulos CART, materiales en letra grande o en otro formato, o cualquier otra adaptación, comuníquese con [nombre] a [correo electrónico] o al [teléfono] antes de [día y hora]. Las solicitudes que lleguen después también se atenderán siempre que sea posible.'],
  ['You can send written comments to [email] until [deadline]. A recording of this meeting will be posted at [link] within [number] days.', 'Puede enviar comentarios por escrito a [correo electrónico] hasta [fecha límite]. La grabación de esta reunión se publicará en [enlace] en un plazo de [número] días.'],
  ['>Copy the paragraph<', '>Copiar el párrafo<'],

  // ---------- field checklist ----------
  ['>Field checklist for meeting observers<', '>Lista para observar reuniones<'],
  ['For local documenters, journalists, and residents who attend meetings. Note what you see in the room or online, then send it to the index so the scorecard stays current.', 'Para quienes documentan las reuniones locales, periodistas y residentes que asisten. Anote lo que ve en la sala o en línea y envíelo al índice para mantener los resultados al día.'],
  ['<strong>Body:</strong>', '<strong>Organismo:</strong>'],
  ['<strong>Date:</strong>', '<strong>Fecha:</strong>'],
  ['<strong>In person / online</strong>', '<strong>En persona / en línea</strong>'],
  ['>Was the agenda online at least 24 hours before the meeting?<', '>¿Estaba la agenda en línea al menos 24 horas antes de la reunión?<'],
  ['>Did the agenda or meeting page explain how to request an accommodation, with a contact?<', '>¿Explicaba la agenda o la página de la reunión cómo pedir una adaptación, con un contacto?<'],
  ['>Could people speak live from home, by video or phone?<', '>¿Se podía hablar en vivo desde casa, por video o por teléfono?<'],
  ['>Were live captions on, on screen or online?<', '>¿Había subtítulos en vivo, en pantalla o en línea?<'],
  ['>Was an ASL interpreter present or offered?<', '>¿Había un intérprete de ASL, o se ofreció uno?<'],
  ['>Was there a step-free route from the street to the meeting room?<', '>¿Había una ruta sin escalones desde la calle hasta la sala?<'],
  ['>Was there accessible seating, and could speakers reach the microphone seated?<', '>¿Había asientos accesibles, y se podía alcanzar el micrófono desde una silla?<'],
  ['>Was the meeting recorded, with a note about where to find it?<', '>¿Se grabó la reunión, y se dijo dónde encontrar la grabación?<'],
  ['>Were handouts or slides available in another format, or online in advance?<', '>¿Estaban los folletos o las diapositivas en otro formato, o en línea con anticipación?<'],
  ['<strong>Notes:</strong>', '<strong>Notas:</strong>'],
  ['>Print the checklist<', '>Imprimir la lista<'],

  // ---------- tip form ----------
  ['<h2 id="tip-h">Send a tip or correction</h2>', '<h2 id="tip-h">Envíe un aviso o una corrección</h2>'],
  ['Saw something at a meeting, or found a page we missed? Every correction is checked and dated before it changes a score. Boards that update their pages can send the link, too.', '¿Vio algo en una reunión o encontró una página que no revisamos? Cada corrección se comprueba y se fecha antes de cambiar un resultado. Las juntas que actualicen sus páginas también pueden enviar el enlace.'],
  ['The tip form needs JavaScript. Email <a href="mailto:meyeringn@gmail.com">meyeringn@gmail.com</a> or <a href="https://github.com/meyeringn/open-door-index/issues/new/choose">open an issue</a> instead.', 'El formulario necesita JavaScript. Puede escribir a <a href="mailto:meyeringn@gmail.com">meyeringn@gmail.com</a> o <a href="https://github.com/meyeringn/open-door-index/issues/new/choose">abrir un reporte en GitHub (en inglés)</a>.'],
  ['>Which body?<', '>¿Qué organismo?<'],
  ['>Which practice?<', '>¿Qué práctica?<'],
  ['>What did you see, and where?<', '>¿Qué vio, y dónde?<'],
  ['A link to the page or document helps most. This opens an email in your own mail app; nothing is sent until you press send there.', 'Lo que más ayuda es un enlace a la página o al documento. Puede escribir en español. Esto abre un mensaje en su propia aplicación de correo; no se envía nada hasta que usted lo envíe desde allí.'],
  ['>Write the email<', '>Escribir el correo<'],

  // ---------- method ----------
  ['>How the index works<', '>Cómo funciona el índice<'],
  ['Open Door Index looks only at what each body publishes about its own meetings: its meeting page on phila.gov or its own site, and the instructions on its most recent agenda. That is what a resident sees before deciding whether to go. A body may do more in practice than it writes down; when it does, publishing it is the fix, and we will update the score as soon as we can see it.', 'Open Door Index mira solo lo que cada organismo publica sobre sus propias reuniones: su página de reuniones en phila.gov o en su propio sitio, y las instrucciones de su agenda más reciente. Eso es lo que ve una persona antes de decidir si va. Es posible que un organismo haga más de lo que escribe; en ese caso, la solución es publicarlo, y actualizaremos el resultado en cuanto podamos verlo.'],
  ['Each body gets a count of practices met out of nine. Partial findings are shown but not counted. There are no letter grades, because the point is a to-do list, not a ranking.', 'Para cada organismo se cuentan las prácticas cumplidas, de un total de nueve. Los resultados parciales se muestran, pero no se cuentan. No hay notas con letras, porque se trata de una lista de tareas pendientes, no de una clasificación.'],
  ["Where a phila.gov document's web address includes its upload time, we use that time to check whether an agenda went up at least 24 hours ahead. We say so in the finding. City Council's site doesn't show when an agenda was posted, so for Council we use the time an independent public log first saw it there. The agenda was up by then, and may have gone up earlier.", 'Cuando la dirección web de un documento de phila.gov incluye la hora en que se subió, usamos esa hora para comprobar si la agenda se publicó al menos 24 horas antes. Lo decimos en el resultado. El sitio del Concejo Municipal no muestra cuándo se publicó una agenda, así que para el Concejo usamos la hora en que un registro público independiente la detectó allí por primera vez. Para entonces la agenda ya estaba publicada, y es posible que se publicara antes.'],
  ["Where a phila.gov document's web address includes its upload time, we use that time to check whether an agenda went up at least 24 hours ahead. We say so in the finding.", 'Cuando la dirección web de un documento de phila.gov incluye la hora en que se subió, usamos esa hora para comprobar si la agenda se publicó al menos 24 horas antes. Lo decimos en el resultado.'],
  ['The SEPTA Board is regional rather than a City body and is not included. The index started with eleven bodies and will grow.', 'La Junta de SEPTA es regional, no es un organismo de la Ciudad, y no está incluida. El índice empezó con once organismos y va a crecer.'],
  ['The full dataset, one row per body and practice with its sources and check date, is free to reuse as <a href="data/open-door-index.csv">CSV</a> or <a href="data/open-door-index.json">JSON data</a> under <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>: share it or build on it, and credit Open Door Index.', 'Todos los datos, con una fila por organismo y práctica, sus fuentes y la fecha de revisión, se pueden reutilizar gratis en <a href="data/open-door-index.csv">CSV</a> o <a href="data/open-door-index.json">JSON</a> (en inglés) con la licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" rel="noopener">CC BY 4.0</a>: compártalos o úselos en otro proyecto, y dé crédito a Open Door Index.'],
  ['Every source in the list below also links to its nearest copy in the Internet Archive, so the evidence stays readable if a page moves. Every change to a finding is listed, with its date and source, in the <a href="https://github.com/meyeringn/open-door-index/blob/main/CORRECTIONS.md">corrections log</a>.', 'Cada fuente de la lista de abajo también enlaza a su copia más cercana en Internet Archive, para que la evidencia se pueda leer aunque una página cambie de lugar. Cada cambio en un resultado aparece, con su fecha y su fuente, en el <a href="https://github.com/meyeringn/open-door-index/blob/main/CORRECTIONS.md">registro de correcciones (en inglés)</a>.</p>\n    <p>Esta página es una traducción. Casi todas las fuentes están en inglés. Si algo no coincide con la versión en inglés, vale la versión en inglés; por favor, <a href="#tip">avísenos</a>.'],
  ["<strong>Disclosure.</strong> This index was built by Nico Meyering, who chairs the Mayor's Commission on People with Disabilities. That Commission was scored first, with the same rules as everyone else. This is an independent project. It is not affiliated with or endorsed by the City of Philadelphia or any body listed here.", '<strong>Aviso de transparencia.</strong> Este índice lo creó Nico Meyering, quien preside la Comisión de la Alcaldía sobre Personas con Discapacidades. Esa Comisión se calificó primero, con las mismas reglas que todas las demás. Este es un proyecto independiente. No está afiliado a la Ciudad de Filadelfia ni a ningún organismo de esta lista, ni cuenta con su respaldo.'],
  ['>Sources<', '>Fuentes<'],
  ['All sources were checked {date}, unless a finding shows a later date.', 'Todas las fuentes se revisaron el {date}, salvo que un resultado muestre una fecha posterior.'],
  ['All sources were checked {date}.', 'Todas las fuentes se revisaron el {date}.'],

  // ---------- footer ----------
  ['Free, open source, and nonpartisan. Built by <a href="https://github.com/meyeringn">Nico Meyering</a> in Philadelphia.', 'Gratuito, de código abierto y no partidista. Creado por <a href="https://github.com/meyeringn">Nico Meyering</a> en Filadelfia.'],
  ['aria-label="Project links"', 'aria-label="Enlaces del proyecto (en inglés)"'],
  ['>Source code and data<', '>Código fuente y datos<'],
  ['>Accessibility statement<', '>Declaración de accesibilidad<'],
  ['>Code: MIT License<', '>Código: licencia MIT<'],
  ['>Data: CC BY 4.0<', '>Datos: CC BY 4.0<'],
  ['>Corrections log<', '>Registro de correcciones<'],
  ['Data last verified: {month}. Page visits are counted anonymously with GoatCounter; no cookies.', 'Última verificación de los datos: {month}. Las visitas se cuentan de forma anónima con GoatCounter, sin cookies.'],
  ['One of Nico\'s free civic tools. <a href="https://meyeringn.github.io/">See them all</a>.', 'Una de las herramientas cívicas gratuitas de Nico. <a href="https://meyeringn.github.io/">Véalas todas (en inglés)</a>.'],
];

// Names that are the same in both languages.
export const SAME = ['Open Door', 'Index', 'Open Door Index'];
