/* JUMA Duaca · sitio independiente. Sin framework. Firebase solo si lo configuras en js/firebase-config.js */
import * as misioneros from './misioneros.js';
const CFG = globalThis.JUMA_FIREBASE || {};
const FB_ON = !!CFG.apiKey && !/REEMPLAZA/i.test(CFG.apiKey);
const ADMIN = String(CFG.adminEmail || 'jumaduaca@gmail.com').toLowerCase();
const V = '10.14.1';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (t) => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad2 = (n) => String(n).padStart(2, '0');
const reduced = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

/* ---------- iconos vectoriales (los mismos del prototipo v2). Los emojis de contenido se quedan; los de botones y menús son estos. ---------- */
const P = {
  home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  calendar:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  calcheck:'<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  cap:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  book:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  news:'<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
  msg:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  userplus:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6"/><path d="M22 11h-6"/>',
  login:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="m10 17 5-5-5-5"/><path d="M15 12H3"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', down:'<path d="m6 9 6 6 6-6"/>',
  menu:'<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>', x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  cake:'<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/>',
  pin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  idcard:'<path d="M16 10h2"/><path d="M16 14h2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/><circle cx="9" cy="11" r="2"/><rect x="2" y="5" width="20" height="14" rx="2"/>',
  send:'<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  like:'<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>',
  comment:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/>',
  megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  heart:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  gamepad:'<path d="M6 12h4M8 10v4"/><path d="M15 13h.01M18 11h.01"/><rect width="20" height="12" x="2" y="6" rx="4"/>',
  library:'<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>',
  grid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  phone:'<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  drop:'<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
  shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
  sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  edit:'<path d="M12 20h9"/><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"/>',
  church:'<path d="M10 9h4"/><path d="M12 7v5"/><path d="M14 22v-4a2 2 0 0 0-4 0v4"/><path d="M18 22V5.618a1 1 0 0 0-.553-.894l-4.553-2.277a2 2 0 0 0-1.788 0L6.553 4.724A1 1 0 0 0 6 5.618V22"/><path d="m18 7 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-10.382a1 1 0 0 1 .553-.894L6 7"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  expand:'<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  play:'<path d="M6 3v18l15-9z"/>', pause:'<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  vol:'<path d="M3 9.5v5h4l5 4.5v-14L7 9.5H3z" fill="currentColor"/><path d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4"/><path d="M18.3 6a8.5 8.5 0 0 1 0 12"/>',
  mute:'<path d="M3 9.5v5h4l5 4.5v-14L7 9.5H3z" fill="currentColor"/><path d="m16 9.5 5 5"/><path d="m21 9.5-5 5"/>'
};
/* Iconos extra, del mismo juego de trazos (Lucide), para botones que el prototipo no tenía */
Object.assign(P, {
  up:'<path d="m18 15-6-6-6 6"/>',
  download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  settings:'<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  qr:'<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  shirt:'<path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/>',
  vote:'<path d="m9 12 2 2 4-4"/><path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z"/><path d="M22 19H2"/>',
  chart:'<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
  trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  map:'<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  route:'<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'
});
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
/* Botón de sonido de los videos de noticias */
const SND_ON = ic('vol') + '<span>Con sonido</span>';
const SND_OFF = ic('mute') + '<span>Activar sonido</span>';

let cfg = {};      // contenido publicado (contenido.json) o el borrador del editor
let pub = {};      // contenido publicado tal como está en GitHub
let fb = null;      // módulos de firebase
/* Rol con permisos especiales del usuario con sesión iniciada. Solo se toma de Firestore
   (roles/{correo}) o de la cuenta maestra verificada; nunca del perfil propio ni del navegador.
   'admin' | 'coordinador' | 'asesor' | '' */
let privRole = '';
const ROLES_SIN_PERMISO = ['participante', 'visitante', 'colaborador'];
const rolSinPermiso = (r) => (ROLES_SIN_PERMISO.includes(String(r || '').toLowerCase()) ? String(r).toLowerCase() : 'participante');
/* Coordinadores y asesores que ya existían antes de roles/{correo} (los asignó la Cuenta Maestra en la versión anterior):
   las listas coordinadoresEmails / asesoresEmails de site/config, el rol guardado en la planilla y la cuenta de Gabriel Gómez.
   Las reglas de Firestore reconocen exactamente lo mismo. */
const GABRIEL_CORREO = 'gabrielg739@gmail.com';
const rolConPermiso = (r) => { const x = String(r || '').trim().toLowerCase(); return x === 'coordinador' || x === 'asesor' ? x : ''; };
let listasRoles = { coord: [], ases: [], cargadas: false };
function tomarListasRoles(d) {
  const lista = (l) => (Array.isArray(l) ? l : []).map((x) => String(x || '').trim().toLowerCase()).filter(Boolean);
  listasRoles = { coord: lista(d && d.coordinadoresEmails), ases: lista(d && d.asesoresEmails), cargadas: true };
}
function rolAntiguo(email, rec) {
  const em = String(email || '').trim().toLowerCase();
  if (em && em === GABRIEL_CORREO) return 'coordinador';
  if (em && listasRoles.coord.includes(em)) return 'coordinador';
  if (em && listasRoles.ases.includes(em)) return 'asesor';
  return rolConPermiso(rec && rec.rol);
}

/* ===================== datos por defecto: años de formación ===================== */
const T = (arr) => arr.map((t, i) => ({ n: String(i + 1).padStart(2, '0'), t }));
const YEARS = [
  { ord: 'Año 1', name: 'Oceanía', eje: 'Eje IMC', color: '#2A5FE6', ink: '#FFFFFF', title: 'Conocer nuestros orígenes',
    text: 'Un año para conocer los orígenes y la identidad del movimiento. A través de la historia y el carisma del Instituto Misioneros de la Consolata, los jóvenes se adentran en la vida de San José Allamano y en la obra misionera en Venezuela y el mundo.',
    topics: T(['Biografía de Allamano, primera parte','Biografía de Allamano, segunda parte','Historia de la Consolata, primera parte','Historia de la Consolata, segunda parte','Historia de la Consolata en Venezuela','Presencia misionera (Venezuela y mundo)','Carisma y misión ad gentes','Espiritualidad allamaniana','Figuras importantes para el instituto','Estructura del instituto','Características de los misioneros de la Consolata']) },
  { ord: 'Año 2', name: 'Asia', eje: 'Eje espiritualidad', color: '#F5C518', ink: '#061536', title: 'La vida interior',
    text: 'Un año centrado en la relación personal con Dios. Los jóvenes exploran la oración, la Eucaristía y la figura de la Virgen María, y aprenden a manejar la Biblia y la apologética para compartir su fe con claridad.',
    topics: T(['Encuentro conmigo','Encuentro con el otro','Encuentro con Dios','La misión de Jesucristo en los evangelios','La oración y las formas de orar','La Eucaristía','Espiritualidad mariana','Estudio y manejo de la Biblia, parte 1','Estudio y manejo de la Biblia, parte 2','Apologética, parte 1','Apologética, parte 2']) },
  { ord: 'Año 3', name: 'África', eje: 'Eje pastoral', color: '#17824A', ink: '#FFFFFF', title: 'La acción misionera',
    text: 'Un año para pasar a la acción. Los jóvenes se capacitan en pastoral juvenil y en los fundamentos de la evangelización: qué, cómo, cuándo, dónde y por qué, descubriendo su vocación como discípulos misioneros de Cristo.',
    topics: T(['Vocación misionera y discípulo','Juventud en el mundo: carisma, desafío y doctrina','Documentos y calendario de la misión','Qué es la evangelización','Cómo es una evangelización','Cuándo hacer una evangelización','Dónde y en qué espacios evangelizar','Por qué se debe evangelizar','Estructura de la pastoral juvenil, servicios y apostolado','Creatividad para dinámicas, actividades pastorales y espiritualidad','Nuevos modelos de evangelización: redes sociales, revistas digitales, páginas web']) },
  { ord: 'Año 4', name: 'América', eje: 'Eje humano', color: '#C8322D', ink: '#FFFFFF', title: 'Crecer como personas',
    text: 'Un año para el autoconocimiento y las habilidades humanas: identidad, control emocional, autoestima y proyecto de vida, además de liderazgo, comunicación y relaciones, incluido el noviazgo.',
    topics: T(['Identidad: ¿quién soy?','Control de emociones','Autoestima','Proyecto de vida','Estructura familiar','Liderazgo transformacional','Comunicación y oratoria','Perdón','Reconciliación','Uso adecuado de las tecnologías','Noviazgo santo']) },
  { ord: 'Año 5', name: 'Europa', eje: 'Eje social e intercultural', color: '#FFFFFF', ink: '#061536', title: 'Servir con el corazón abierto',
    text: 'El último año se dedica a la dimensión social e intercultural de la misión: trabajo en equipo, metodología para las comunidades y respeto a la diversidad cultural y religiosa, con servicio a niños, jóvenes y adultos mayores.',
    topics: T(['Disposición misionera','Trabajo en equipo (sinodalidad)','Metodología del trabajo en las comunidades','Conociendo las diferentes culturas','Respeto a los demás','Ecumenismo y tolerancia religiosa','Dignidad de la persona','Derecho de la minoría','Servicio social con niños','Servicio social con jóvenes','Servicio social con adultos mayores']) }
];
const FOTOS = [
  { foto: 'img/parque.jpg', pos: '30% 50%', alt: 'Grupo de JUMA reunido en el Parque La Aparición' },
  { foto: 'img/new-lectura-palabra.jpg', pos: '50% 40%', alt: 'Jóvenes de JUMA leyendo la Palabra en grupo' },
  { foto: 'img/cruz.jpg', pos: '40% 40%', alt: 'Joven de JUMA con la cruz misionera por las calles de Duaca' },
  { foto: 'img/circulo.jpg', pos: '70% 55%', alt: 'Misionero guiando una dinámica con jóvenes en círculo' },
  { foto: 'img/comunidad.jpg', pos: '28% 50%', alt: 'Misioneros de JUMA junto a niños y familias de una comunidad' }
];
const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const DIAS_SEM = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];

/* ===================== pintar contenido editable ===================== */
let yearSel = 0;
let showAllEnc = false;
let showAllActs = false;
function renderAll() {
  renderAviso(); renderDomingos(); renderActs(); renderFormacion(); renderPosts(); renderGalExtra(); renderGalFija(); renderGalOrden(); renderTes(); renderComunidadView();
  /* Si se acaba de abrir un enlace directo (#testimonios…), el contenido nuevo no debe dejarlo fuera de la vista */
  requestAnimationFrame(reajustarDestino);
}
function renderAviso() {
  const el = $('#aviso'); const t = String(cfg.aviso || '').trim();
  /* La persona puede cerrar el aviso; vuelve a salir solo si cambia el texto */
  let cerrado = ''; try { cerrado = localStorage.getItem('juma-aviso-cerrado') || ''; } catch (e) {}
  const oculto = !t || cerrado === t;
  el.replaceChildren();
  const tx = document.createElement('span'); tx.textContent = t; el.appendChild(tx);
  const x = document.createElement('button'); x.type = 'button'; x.className = 'aviso-x'; x.setAttribute('aria-label', 'Cerrar aviso'); x.textContent = '✕';
  x.addEventListener('click', () => { try { localStorage.setItem('juma-aviso-cerrado', t); } catch (e) {} el.classList.add('hide'); });
  el.appendChild(x);
  el.classList.toggle('hide', oculto);
}
function hora() { return cfg.hora || 'Hora por confirmar'; }
function lugar() { const l = cfg.lugar; return l ? l + (/duaca/i.test(l) ? '' : ', Duaca') : 'Lugar por confirmar, Duaca'; }
function mapsUrl() {
  const u = String((cfg && cfg.mapsUrl) || '').trim();
  if (u && (/^https?:\/\//i.test(u) || /^geo:/i.test(u))) return u;
  if (u && /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/.test(u)) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(u);
  }
  const l = lugar();
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(l);
}
function todayIso() { const n = new Date(); return n.getFullYear() + '-' + pad2(n.getMonth() + 1) + '-' + pad2(n.getDate()); }
function max3MonthsIso() { const n = new Date(); n.setDate(n.getDate() + 92); return n.getFullYear() + '-' + pad2(n.getMonth() + 1) + '-' + pad2(n.getDate()); }

/* Genera los domingos de los próximos 3 meses (13 semanas) */
function domingos(count = 13, src = cfg) {
  const now = new Date(); const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const base = new Date(today.getTime()); base.setDate(base.getDate() + ((7 - base.getDay()) % 7));
  const out = [];
  for (let i = 0; i < count; i++) {
    const x = new Date(base.getFullYear(), base.getMonth(), base.getDate() + 7 * i);
    const key = x.getFullYear() + '-' + pad2(x.getMonth() + 1) + '-' + pad2(x.getDate());
    const isToday = x.getTime() === today.getTime();
    const sin = ((src && src.sinReunion) || {})[key];
    const customTema = String(((src && src.temas) || {})[key] || '').trim();
    out.push({
      key,
      dia: x.getDate(),
      mes: MESES[x.getMonth()],
      diaSem: 'Domingo',
      isSunday: true,
      isToday,
      hasCustom: !!customTema || !!sin,
      badge: isToday ? 'Hoy' : 'Domingo',
      tema: sin ? 'Sin reunión' : (customTema || 'Encuentro JUMA')
    });
  }
  return out;
}

/* Une los domingos + los días adicionales (lunes a sábado) en un rango de hasta 3 meses */
function encuentrosProgramados(src = cfg) {
  const hoyKey = todayIso();
  const maxKey = max3MonthsIso();
  const sun = domingos(13, src);
  const extras = ((src && src.encuentrosExtra) || []).filter((e) => e && e.fecha && e.fecha >= hoyKey && e.fecha <= maxKey).map((e) => {
    const dt = new Date(e.fecha + 'T00:00:00');
    const diaSem = isNaN(dt.getTime()) ? 'Encuentro' : DIAS_SEM[dt.getDay()];
    const isToday = e.fecha === hoyKey;
    return {
      key: e.fecha,
      dia: isNaN(dt.getTime()) ? e.fecha.slice(-2) : dt.getDate(),
      mes: isNaN(dt.getTime()) ? '' : MESES[dt.getMonth()],
      diaSem,
      isSunday: dt.getDay() === 0,
      isToday,
      isExtra: true,
      hasCustom: true,
      badge: isToday ? 'Hoy · ' + diaSem : diaSem,
      tema: String(e.tema || '').trim() || ('Encuentro (' + diaSem + ')')
    };
  });
  const byKey = new Map();
  sun.forEach((s) => byKey.set(s.key, s));
  extras.forEach((x) => byKey.set(x.key, x));
  const list = Array.from(byKey.values()).sort((a, b) => a.key.localeCompare(b.key));
  list.forEach((item, idx) => {
    item.first = idx === 0;
    if (idx === 0) item.badge = item.isToday ? 'Hoy' : (item.isSunday ? 'Este domingo' : 'Próximo · ' + item.diaSem);
  });
  return list;
}

/* ===================== Vinculación con Google Calendar, .ics y Recordatorios ===================== */
function parseJumaTime(str) {
  const s = String(str || hora() || '').toLowerCase();
  const m = s.match(/(\d{1,2})(?:\s*[:.]\s*(\d{2}))?\s*(a\.?\s*m\.?|p\.?\s*m\.?)?/i);
  if (!m) return { h: 14, m: 30 };
  let hh = parseInt(m[1], 10);
  const mm = m[2] ? parseInt(m[2], 10) : 0;
  const ampm = (m[3] || '').replace(/[\s.]/g, '');
  if (ampm === 'pm' && hh < 12) hh += 12;
  else if (ampm === 'am' && hh === 12) hh = 0;
  else if (!ampm && hh >= 1 && hh <= 6) hh += 12;
  return { h: Math.min(23, Math.max(0, hh)), m: Math.min(59, Math.max(0, mm)) };
}
function parseSpanishDateToIso(str) {
  const s = String(str || '').trim().toLowerCase();
  if (!s) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const dmy = s.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
  if (dmy) return `${dmy[3]}-${pad2(dmy[2])}-${pad2(dmy[1])}`;
  const mIdx = MESES.findIndex((mes) => s.includes(mes) || s.includes(mes.slice(0, 3)));
  const dayM = s.match(/\b(\d{1,2})\b/);
  if (mIdx >= 0 && dayM) {
    const now = new Date();
    const yrM = s.match(/\b(20\d{2})\b/);
    let yr = yrM ? parseInt(yrM[1], 10) : now.getFullYear();
    const dNum = parseInt(dayM[1], 10);
    if (!yrM && new Date(yr, mIdx, dNum) < new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)) yr += 1;
    return `${yr}-${pad2(mIdx + 1)}-${pad2(dNum)}`;
  }
  return '';
}
function googleCalUrl({ title, dateIso, timeStr, desc, loc }) {
  const cleanTitle = String(title || 'Encuentro JUMA Duaca').trim();
  const cleanLoc = String(loc || lugar() || 'Parroquia San Juan Bautista, Duaca, Estado Lara').trim();
  const cleanDesc = String(desc || 'Actividad de la Juventud Misionera Allamaniana de Duaca (JUMA Duaca). Hora: ' + hora() + ' · Lugar: ' + lugar()).trim();
  const iso = parseSpanishDateToIso(dateIso);
  let datesParam = '';
  if (iso) {
    const { h, m } = parseJumaTime(timeStr || hora());
    const ymd = iso.replace(/-/g, '');
    const endH = Math.min(23, h + 2);
    datesParam = `&dates=${ymd}T${pad2(h)}${pad2(m)}00/${ymd}T${pad2(endH)}${pad2(m)}00&ctz=America/Caracas`;
  }
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(cleanTitle)}${datesParam}&details=${encodeURIComponent(cleanDesc)}&location=${encodeURIComponent(cleanLoc)}`;
}
function allUpcomingCalendarEvents() {
  const evs = [];
  const loc = lugar();
  const hr = hora();
  encuentrosProgramados(cfg).forEach((s) => {
    if (s.tema === 'Sin reunión') return;
    evs.push({
      uid: `juma-enc-${s.key}@jumaduaca.org`,
      title: `JUMA Duaca · ${s.tema}`,
      dateIso: s.key,
      badge: `${s.dia} de ${s.mes} (${s.diaSem})`,
      desc: `Encuentro de formación y comunidad de la Juventud Misionera Allamaniana de Duaca (JUMA Duaca).\nTema: ${s.tema}\nHora: ${hr}\nLugar: ${loc}`,
      loc
    });
  });
  (cfg.actividades || []).filter((x) => x && x.t).forEach((x, idx) => {
    const iso = parseSpanishDateToIso(x.f);
    evs.push({
      uid: `juma-act-${iso || idx}@jumaduaca.org`,
      title: `JUMA Duaca · ${x.t}`,
      dateIso: iso,
      badge: x.f || 'Próximamente',
      desc: `${x.d ? x.d + '\n' : ''}Actividad de la Juventud Misionera Allamaniana de Duaca (JUMA Duaca).\nFecha: ${x.f || 'Por confirmar'}\nLugar: ${loc}`,
      loc
    });
  });
  return evs;
}
function downloadIcsCalendar() {
  const evs = allUpcomingCalendarEvents().filter((e) => e.dateIso);
  if (!evs.length) return;
  const { h, m } = parseJumaTime(hora());
  const endH = Math.min(23, h + 2);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const icsEsc = (t) => String(t || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//JUMA Duaca//Juventud Misionera Allamaniana//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:JUMA Duaca · Actividades y Formación',
    'X-WR-TIMEZONE:America/Caracas'
  ];
  evs.forEach((e) => {
    const ymd = e.dateIso.replace(/-/g, '');
    lines.push(
      'BEGIN:VEVENT',
      `UID:${e.uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${ymd}T${pad2(h)}${pad2(m)}00`,
      `DTEND:${ymd}T${pad2(endH)}${pad2(m)}00`,
      `SUMMARY:${icsEsc(e.title)}`,
      `DESCRIPTION:${icsEsc(e.desc)}`,
      `LOCATION:${icsEsc(e.loc)}`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${icsEsc('Mañana: ' + e.title + ' (' + hora() + ')')}`,
      'END:VALARM',
      'BEGIN:VALARM',
      'TRIGGER:-PT2H',
      'ACTION:DISPLAY',
      `DESCRIPTION:${icsEsc('En 2 horas: ' + e.title + ' en ' + e.loc)}`,
      'END:VALARM',
      'END:VEVENT'
    );
  });
  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Calendario-JUMA-Duaca.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
function remindersEnabled() {
  try { return localStorage.getItem('juma-reminders-on') === '1'; } catch (e) { return false; }
}
async function notifyDevice(title, body) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return false;
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.ready;
      if (reg && reg.showNotification) {
        await reg.showNotification(title, { body, icon: './icons/icon-192.png', badge: './icons/icon-192.png' });
        return true;
      }
    }
    new Notification(title, { body, icon: './icons/icon-192.png' });
    return true;
  } catch (e) { return false; }
}
async function toggleReminders() {
  const currentlyOn = remindersEnabled();
  if (currentlyOn) {
    try { localStorage.removeItem('juma-reminders-on'); } catch (e) {}
    renderDomingos();
    if ($('#au-t')) repaintAuth();
    return;
  }
  try { localStorage.setItem('juma-reminders-on', '1'); } catch (e) {}
  if ('Notification' in window && Notification.permission !== 'granted') {
    try { await Notification.requestPermission(); } catch (e) {}
  }
  /* Avisos del servidor al teléfono: solo para miembros con sesión (tokens/{uid}) */
  if ('Notification' in window && Notification.permission === 'granted') await registrarTokenPush(false);
  const nextEv = allUpcomingCalendarEvents().find((e) => e.dateIso);
  await notifyDevice(
    '🔔 Recordatorios de JUMA Duaca activados',
    nextEv ? `Próxima cita: ${nextEv.title} (${nextEv.badge} · ${hora()})` : `Te avisaremos de tus próximos encuentros y actividades (${hora()}).`
  );
  checkUpcomingReminders(true);
  renderDomingos();
  if ($('#au-t')) repaintAuth();
}
function checkUpcomingReminders(forceBanner = false) {
  if (!remindersEnabled()) return;
  const now = new Date();
  const hoyIso = todayIso();
  const man = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const manIso = man.getFullYear() + '-' + pad2(man.getMonth() + 1) + '-' + pad2(man.getDate());
  const evs = allUpcomingCalendarEvents().filter((e) => e.dateIso);
  if (!evs.length) return;
  const todayEv = evs.find((e) => e.dateIso === hoyIso);
  const tomEv = evs.find((e) => e.dateIso === manIso);
  const target = todayEv || tomEv || (forceBanner ? evs[0] : null);
  if (!target) return;
  const labelWhen = todayEv ? '¡HOY!' : (tomEv ? 'MAÑANA' : target.badge);
  const seenKey = 'juma-rem-sent-' + target.dateIso + '-' + (todayEv ? 'hoy' : 'man');
  if ((todayEv || tomEv) && !localStorage.getItem(seenKey)) {
    try { localStorage.setItem(seenKey, '1'); } catch (e) {}
    notifyDevice(`📅 ${labelWhen}: ${target.title}`, `Hora: ${hora()} · Lugar: ${lugar()}`);
  }
  let banner = $('#juma-rem-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'juma-rem-banner';
    banner.style.cssText = 'position:fixed;bottom:18px;left:18px;z-index:85;max-width:390px;background:var(--navy);color:#fff;border:2px solid var(--sky);border-radius:16px;padding:14px 16px;box-shadow:0 16px 38px rgba(6,21,54,.42);font-size:13.5px;line-height:1.45';
    document.body.appendChild(banner);
  }
  const gUrl = googleCalUrl(target);
  banner.innerHTML = `<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px"><b style="color:var(--sky);font-size:14px">🔔 Recordatorio JUMA · ${esc(labelWhen)}</b><button type="button" aria-label="Cerrar recordatorio" style="background:none;border:0;color:#fff;cursor:pointer;font-size:15px;line-height:1;padding:0 2px" onclick="this.closest('#juma-rem-banner').remove()">✕</button></div><p style="margin:5px 0 10px;color:#E8F1FF"><b>${esc(target.title)}</b><br><span style="font-size:12.5px;color:var(--muted-lt)">${esc(target.badge)} · ${esc(hora())} · ${esc(lugar())}</span></p><div style="display:flex;flex-wrap:wrap;gap:8px"><a class="btn btn-blue btn-sm" style="padding:6px 12px;font-size:12px" target="_blank" rel="noopener" href="${esc(gUrl)}">📅 Abrir en Google Calendar</a><button type="button" class="btn btn-sm" style="padding:6px 12px;font-size:12px;background:rgba(255,255,255,0.15);color:#fff;border:1.5px solid rgba(255,255,255,0.4)" data-dl-ics>📲 Guardar todo (.ics)</button></div>`;
}

function canUseGoogleCalendar() {
  return !!(typeof currentUser !== 'undefined' && currentUser) || !!(typeof myProfile !== 'undefined' && myProfile);
}

function renderDomingos() {
  $('#f-hora').textContent = hora(); $('#f-lugar').textContent = lugar();
  const mapsLnk = $('#lnk-maps-lugar');
  if (mapsLnk) {
    mapsLnk.href = mapsUrl();
    mapsLnk.setAttribute('title', 'Ver en Google Maps cómo llegar a: ' + lugar());
  }
  const all = encuentrosProgramados(cfg);
  const visible = showAllEnc ? all : all.slice(0, 4);
  const canCal = canUseGoogleCalendar();
  const mUrl = mapsUrl();
  $('#tags').innerHTML = visible.map((s) => {
    const canAgendar = canCal && s.tema !== 'Sin reunión';
    const gUrl = canAgendar ? googleCalUrl({
      title: `JUMA Duaca · ${s.tema}`,
      dateIso: s.key,
      desc: `Encuentro de formación y comunidad de la Juventud Misionera Allamaniana de Duaca (JUMA Duaca).\nTema: ${s.tema}\nHora: ${hora()}\nLugar: ${lugar()}\nUbicación en Google Maps: ${mUrl}`
    }) : '';
    return `<li class="dtag"><i aria-hidden="true"></i><div class="dcard${s.first ? ' first' : ''}"><span class="flag" style="${!s.first ? 'background:var(--mist);color:var(--royal)' : ''}">${esc(s.badge)}</span><span class="d num">${s.dia}</span><span class="m">${s.mes}</span><span class="t">${esc(s.tema)}</span><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">${canAgendar ? `<a class="gcal-chip" target="_blank" rel="noopener" href="${esc(gUrl)}" title="Agregar este encuentro a Google Calendar" style="display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:99px;background:${s.first ? 'rgba(6,21,54,.14)' : 'var(--mist)'};color:${s.first ? 'var(--navy)' : 'var(--royal)'};font-size:11.5px;font-weight:800;text-decoration:none">📅 Agendar</a>` : ''}<a class="gcal-chip" target="_blank" rel="noopener" href="${esc(mUrl)}" title="Ver cómo llegar en Google Maps" style="display:inline-flex;align-items:center;gap:4px;padding:4px 9px;border-radius:99px;background:${s.first ? 'rgba(6,21,54,.14)' : 'var(--mist)'};color:${s.first ? 'var(--navy)' : 'var(--royal)'};font-size:11.5px;font-weight:800;text-decoration:none">📍 Cómo llegar</a></div></div></li>`;
  }).join('');
  let moreBtn = $('#btn-more-enc');
  if (all.length > 4) {
    if (!moreBtn) {
      moreBtn = document.createElement('div');
      moreBtn.id = 'btn-more-enc';
      moreBtn.style.cssText = 'margin-top:20px;text-align:center';
      $('.cord-row').insertAdjacentElement('afterend', moreBtn);
    }
    moreBtn.innerHTML = `<button type="button" class="btn btn-outline btn-sm" data-toggle-enc>${showAllEnc ? 'Mostrar solo los 4 próximos encuentros' : `Ver programación de 3 meses (${all.length} fechas)`}</button>`;
  } else if (moreBtn) {
    moreBtn.remove();
  }
  const oldSyncBar = $('#cal-sync-bar');
  if (oldSyncBar) oldSyncBar.remove();
}

function renderActs() {
  const a = (cfg.actividades || []).filter((x) => x && x.t);
  $('#acts-wrap').classList.toggle('hide', !a.length);
  const visible = showAllActs ? a : a.slice(0, 4);
  const canCal = canUseGoogleCalendar();
  $('#acts').innerHTML = visible.map((x) => {
    const gUrl = canCal ? googleCalUrl({
      title: `JUMA Duaca · ${x.t}`,
      dateIso: x.f || '',
      desc: `${x.d ? x.d + '\n' : ''}Actividad de la Juventud Misionera Allamaniana de Duaca (JUMA Duaca).\nFecha: ${x.f || 'Por confirmar'}\nLugar: ${lugar()}`
    }) : '';
    return `<li><b>${esc(x.t)}</b><span class="f">${esc(x.f || '')}</span><p>${esc(x.d || '')}</p>${canCal ? `<div style="margin-top:14px"><a class="btn btn-outline btn-sm" style="padding:6px 12px;font-size:12px;color:var(--sky);border-color:rgba(142,201,255,.4)" target="_blank" rel="noopener" href="${esc(gUrl)}">📅 Agendar en Google Calendar</a></div>` : ''}</li>`;
  }).join('');
  let moreActBtn = $('#btn-more-acts');
  if (a.length > 4) {
    if (!moreActBtn) {
      moreActBtn = document.createElement('div');
      moreActBtn.id = 'btn-more-acts';
      moreActBtn.style.cssText = 'margin-top:20px;text-align:center';
      $('#acts').insertAdjacentElement('afterend', moreActBtn);
    }
    moreActBtn.innerHTML = `<button type="button" class="btn btn-outline btn-sm" data-toggle-acts>${showAllActs ? 'Mostrar solo 4 actividades' : `Ver todas las actividades (${a.length} en total)`}</button>`;
  } else if (moreActBtn) {
    moreActBtn.remove();
  }
}
function yearData(i) {
  const y = Object.assign({}, YEARS[i], { foto: FOTOS[i].foto, pos: FOTOS[i].pos, alt: FOTOS[i].alt });
  const o = (cfg.formacion || {})[String(i)];
  if (o) {
    if (o.title) y.title = o.title; if (o.text) y.text = o.text;
    if (o.topicsText) y.topics = T(String(o.topicsText).split('\n').map((l) => l.trim()).filter(Boolean));
  }
  return y;
}
function renderFormacion() {
  const wrap = $('#pennants');
  wrap.innerHTML = YEARS.map((y, i) => `<button type="button" class="pennant tail" data-y="${i}" aria-pressed="${i === yearSel}" style="background:${y.color};color:${y.ink};transform:translateY(${i === yearSel ? 0 : -46}px)"><span class="yr">${y.ord}</span><span class="cn">${y.name}</span><span class="ej">${y.eje}</span></button>`).join('');
  const y = yearData(yearSel);
  $('#fpanel').style.borderTop = '6px solid ' + YEARS[yearSel].color;
  $('#fp-title').textContent = y.title; $('#fp-text').textContent = y.text;
  $('#fp-topics').innerHTML = y.topics.map((x) => `<li><span>${x.n}</span>${esc(x.t)}</li>`).join('');
  const im = $('#fp-img'); im.src = y.foto; im.alt = y.alt; im.style.objectPosition = y.pos;
}
$('#pennants').addEventListener('click', (e) => {
  const b = e.target.closest('[data-y]'); if (!b) return;
  const i = +b.dataset.y; if (i === yearSel) return;
  yearSel = i; renderFormacion();
  const el = $('#fpanel');
  if (el.animate) el.animate(reduced() ? [{ opacity: .4 }, { opacity: 1 }] : [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: reduced() ? 200 : 300, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
});
function fmtF(iso) { const d = new Date(iso); return isNaN(d.getTime()) ? '' : d.getDate() + ' de ' + MESES[d.getMonth()] + ' de ' + d.getFullYear(); }
const DEFAULT_POSTS = [
  {
    id: 'doblete-amor-2026',
    t: '¡Los dobletes no siempre son de catástrofes, esta vez venimos con uno de puro AMOR y CONSOLACIÓN! ❤️🔥✨',
    x: 'Este sábado 31 de octubre nos activamos para caminar juntos en la misión, llevando esperanza, sonrisas y el amor de Cristo a donde más se necesita. 🤝🔥 Porque cuando caminamos unidos, ¡cada gesto transforma vidas!\n\n📍 Ruta: Metro Nuevo Circo ➡️ Av. Bolívar ➡️ Parque Los Caobos.\n📅 Fecha: Sábado, 31 de octubre.\n⏰ Hora: 8:00 a. m.\n\n¡Es hora de salir al encuentro y ser testigos del amor! 👟✝️💛\n\nY tú... ¿cuál será doblete de amor?',
    fecha: '2026-10-12T23:35:00.000Z',
    foto: '',
    video: 'img/caminata-misionera-2026.mp4'
  }
];
function getPostsList(src = cfg) {
  const custom = ((src && src.posts) || []).filter((p) => p && (p.t || p.x)).map((p) => {
    if (p.id === 'doblete-amor-2026') return Object.assign({}, p, { foto: '' });
    return p;
  });
  const hiddenIds = new Set((src && src.postsOcultos) || []);
  const seenIds = new Set(custom.map((p) => p.id).filter(Boolean));
  const defaults = DEFAULT_POSTS.filter((d) => !hiddenIds.has(d.id) && !seenIds.has(d.id));
  return custom.concat(defaults);
}
const postVideoFileCache = new Map();
const postVideoBlobUrlCache = new Map();
const postVideoPromiseCache = new Map();
const postMediaFileCache = new Map();

function dataUrlToFile(dataUrl, filename = 'Noticia-JUMA.jpg') {
  try {
    const s = String(dataUrl || '');
    const parts = s.split(',');
    if (parts.length < 2) return null;
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = (mimeMatch && mimeMatch[1]) || 'image/jpeg';
    const ext = mime.includes('png') ? 'png' : (mime.includes('webp') ? 'webp' : 'jpg');
    const safeName = filename.endsWith('.' + ext) ? filename : (filename.replace(/\.[^.]+$/, '') + '.' + ext);
    const byteString = atob(parts[1]);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ia], { type: mime });
    return new File([blob], safeName, { type: mime });
  } catch (e) {
    return null;
  }
}

function u8ToB64(u8) {
  let s = '';
  for (let i = 0; i < u8.length; i += 0x8000) {
    s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
  }
  return btoa(s);
}
function b64ToU8(b64) {
  const bin = atob(String(b64 || '').replace(/\s/g, ''));
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return u8;
}
async function resolveCloudVideo(vidRef) {
  if (!vidRef || !String(vidRef).startsWith('juma-vid:')) return vidRef;
  if (postVideoBlobUrlCache.has(vidRef)) return postVideoBlobUrlCache.get(vidRef);
  if (postVideoPromiseCache.has(vidRef)) return postVideoPromiseCache.get(vidRef);

  const p = (async () => {
    const vidId = String(vidRef).slice(9);
    const cacheKey = 'https://juma.local/cloud-video/' + encodeURIComponent(vidId);
    try {
      if ('caches' in globalThis) {
        const c = await caches.open('juma-cloud-videos-v1');
        const hit = await c.match(cacheKey);
        if (hit) {
          const blob = await hit.blob();
          const url = URL.createObjectURL(blob);
          postVideoBlobUrlCache.set(vidRef, url);
          if ('File' in globalThis) {
            postVideoFileCache.set(vidRef, new File([blob], 'Noticia-JUMA.mp4', { type: blob.type || 'video/mp4' }));
          }
          return url;
        }
      }
    } catch (e) {}

    for (let w = 0; w < 25 && !(fb && fb.db); w++) {
      await new Promise((r) => setTimeout(r, 200));
    }
    if (!fb || !fb.db) return '';

    const metaSnap = await fb.getDoc(fb.doc(fb.db, 'site', 'vid_' + vidId));
    if (!metaSnap.exists()) return '';
    const meta = metaSnap.data() || {};
    const total = Number(meta.chunks || 0);
    if (!total) return '';

    const snaps = await Promise.all(
      Array.from({ length: total }, (_, idx) => fb.getDoc(fb.doc(fb.db, 'site', `vid_${vidId}_${idx}`)))
    );
    const parts = snaps.map((s) => (s.exists() && s.data() && s.data().d ? b64ToU8(s.data().d) : new Uint8Array(0)));
    const mime = meta.mime || 'video/mp4';
    const blob = new Blob(parts, { type: mime });
    const url = URL.createObjectURL(blob);
    postVideoBlobUrlCache.set(vidRef, url);
    if ('File' in globalThis) {
      postVideoFileCache.set(vidRef, new File([blob], meta.name || 'Noticia-JUMA.mp4', { type: mime }));
    }
    try {
      if ('caches' in globalThis) {
        const c = await caches.open('juma-cloud-videos-v1');
        await c.put(cacheKey, new Response(blob, { headers: { 'Content-Type': mime } }));
      }
    } catch (e) {}
    return url;
  })();

  postVideoPromiseCache.set(vidRef, p);
  try {
    return await p;
  } finally {
    postVideoPromiseCache.delete(vidRef);
  }
}

function mediaHtml(p, idx) {
  const yt = p.video && String(p.video).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{11})/);
  if (yt) return `<div class="post-media"><iframe class="yt" loading="lazy" src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="${esc(p.t)}" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
  if (p.video) {
    const isCloud = String(p.video).startsWith('juma-vid:');
    const readySrc = isCloud ? (postVideoBlobUrlCache.get(p.video) || '') : p.video;
    return `<div class="post-media is-reel" data-post-media="${idx}" ${isCloud ? `data-cloud-vid="${esc(p.video)}"` : ''}>
      <button type="button" class="post-sound-btn" data-toggle-post-sound="${idx}">${SND_ON}</button>
      <video controls preload="auto" playsinline loop ${readySrc ? `src="${esc(readySrc)}"` : ''} data-post-video="${idx}"></video>
    </div>`;
  }
  if (p.foto) return `<div class="post-media"><img class="photo" loading="lazy" src="${esc(p.foto)}" alt="${esc(p.t)}"></div>`;
  return '';
}
let postMediaObserver = null;
let audioGestureBound = false;

function stopAndMuteVideo(box) {
  const vid = box ? box.querySelector('video') : null;
  const sndBtn = box ? box.querySelector('[data-toggle-post-sound]') : null;
  if (!vid) return;
  vid.muted = true;
  if (!vid.paused) {
    try { vid.pause(); } catch (e) {}
  }
  if (sndBtn) sndBtn.innerHTML = SND_OFF;
}

function playWithSound(box) {
  const vid = box ? box.querySelector('video') : null;
  const sndBtn = box ? box.querySelector('[data-toggle-post-sound]') : null;
  if (!vid || !vid.getAttribute('src')) return;
  /* Silencia y pausa cualquier otro video para que solo suene el que se está viendo */
  $$('[data-post-media]').forEach((other) => {
    if (other !== box) stopAndMuteVideo(other);
  });
  vid.muted = false;
  vid.volume = 1;
  if (sndBtn) sndBtn.innerHTML = SND_ON;
  vid.play().then(() => {
    if (box.dataset.inView !== '1') {
      stopAndMuteVideo(box);
      return;
    }
    vid.muted = false;
    vid.volume = 1;
    if (sndBtn) sndBtn.innerHTML = SND_ON;
  }).catch(() => {
    /* Si el navegador aún no ha recibido el primer toque en la página, inicia el video de inmediato y enciende el audio al primer toque o deslizamiento */
    if (box.dataset.inView !== '1') return;
    vid.muted = true;
    vid.play().catch(() => {});
  });
}

function bindGlobalAudioUnlock() {
  if (audioGestureBound) return;
  audioGestureBound = true;
  const onUserGesture = () => {
    $$('[data-post-media]').forEach((b) => {
      const vid = b.querySelector('video');
      const sndBtn = b.querySelector('[data-toggle-post-sound]');
      if (!vid || !vid.getAttribute('src')) return;
      if (b.dataset.inView === '1') {
        if (b.dataset.userMuted !== '1') {
          vid.muted = false;
          vid.volume = 1;
          if (sndBtn) sndBtn.innerHTML = SND_ON;
        }
        if (vid.paused) vid.play().catch(() => {});
      } else if (!vid.dataset.unlocked) {
        /* Desbloquea el canal de audio del elemento de video en segundo plano durante el primer toque del usuario */
        vid.dataset.unlocked = '1';
      }
    });
  };
  ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'].forEach((ev) => {
    document.addEventListener(ev, onUserGesture, { capture: true, passive: true });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      $$('[data-post-media]').forEach((b) => stopAndMuteVideo(b));
    } else {
      $$('[data-post-media]').forEach((b) => {
        if (b.dataset.inView === '1') playWithSound(b);
      });
    }
  });
}

async function postMediaToFile(p) {
  if (!p) return null;
  const cacheKey = p.id || String(p.t || '');
  if (postMediaFileCache.has(cacheKey)) {
    const hit = postMediaFileCache.get(cacheKey);
    if (hit instanceof File) return hit;
  }
  if (p.foto) {
    if (postMediaFileCache.has(p.foto)) {
      const hit = postMediaFileCache.get(p.foto);
      if (hit instanceof File) return hit;
    }
    const slug = (p.t || 'Noticia-JUMA').replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ]+/g, '-').slice(0, 30) || 'Noticia-JUMA';
    if (String(p.foto).startsWith('data:')) {
      const f = dataUrlToFile(p.foto, `${slug}.jpg`);
      if (f) {
        postMediaFileCache.set(cacheKey, f);
        postMediaFileCache.set(p.foto, f);
        return f;
      }
    }
    try {
      const res = await fetch(p.foto, { mode: 'cors' });
      if (res.ok) {
        const blob = await res.blob();
        const mime = blob.type || 'image/jpeg';
        const ext = mime.includes('png') ? 'png' : (mime.includes('webp') ? 'webp' : 'jpg');
        const f = new File([blob], `${slug}.${ext}`, { type: mime });
        postMediaFileCache.set(cacheKey, f);
        postMediaFileCache.set(p.foto, f);
        return f;
      }
    } catch (e) {
      try {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = p.foto;
        });
        const cv = document.createElement('canvas');
        cv.width = img.naturalWidth || img.width || 800;
        cv.height = img.naturalHeight || img.height || 600;
        cv.getContext('2d').drawImage(img, 0, 0);
        const dataUrl = cv.toDataURL('image/jpeg', 0.85);
        const f = dataUrlToFile(dataUrl, `${slug}.jpg`);
        if (f) {
          postMediaFileCache.set(cacheKey, f);
          postMediaFileCache.set(p.foto, f);
          return f;
        }
      } catch (e2) {}
    }
  }
  if (p.video) {
    const cachedVid = postVideoFileCache.get(p.video);
    if (cachedVid instanceof File) return cachedVid;
  }
  return null;
}

function preloadPostMediaFiles(list) {
  (list || []).forEach((p, idx) => {
    if (!p) return;
    const cacheKey = p.id || String(idx);

    // Pre-cargar archivo de imagen para compartir al instante en WhatsApp
    if (p.foto && !postMediaFileCache.has(cacheKey) && !postMediaFileCache.has(p.foto)) {
      if (String(p.foto).startsWith('data:')) {
        const slug = (p.t || 'Noticia-JUMA').replace(/[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑ]+/g, '-').slice(0, 30) || 'Noticia-JUMA';
        const f = dataUrlToFile(p.foto, `${slug}.jpg`);
        if (f) {
          postMediaFileCache.set(cacheKey, f);
          postMediaFileCache.set(p.foto, f);
        }
      } else if ('fetch' in globalThis) {
        fetch(p.foto).then((r) => (r.ok ? r.blob() : null)).then((blob) => {
          if (blob) {
            const ext = blob.type.includes('png') ? 'png' : (blob.type.includes('webp') ? 'webp' : 'jpg');
            const f = new File([blob], `Noticia-JUMA.${ext}`, { type: blob.type || 'image/jpeg' });
            postMediaFileCache.set(cacheKey, f);
            postMediaFileCache.set(p.foto, f);
          }
        }).catch(() => {});
      }
    }

    // Pre-cargar video
    const v = p.video;
    if (!v || /^(https?:)?\/\/(?:www\.)?(?:youtube\.com|youtu\.be)/i.test(v)) return;
    if (String(v).startsWith('juma-vid:')) {
      resolveCloudVideo(v).catch(() => {});
      return;
    }
    if (!('File' in globalThis) || !navigator.canShare || postVideoFileCache.has(v)) return;
    postVideoFileCache.set(v, 'loading');
    fetch(v).then((r) => (r.ok ? r.blob() : null)).then((blob) => {
      if (blob) {
        const vidFile = new File([blob], 'Doblete-de-Amor-JUMA.mp4', { type: blob.type || 'video/mp4' });
        postVideoFileCache.set(v, vidFile);
        postMediaFileCache.set(cacheKey, vidFile);
      } else {
        postVideoFileCache.delete(v);
      }
    }).catch(() => { postVideoFileCache.delete(v); });
  });
}

/* Videos de las noticias: carga los videos de la nube y los reproduce solo cuando se ven en pantalla.
   (Se había borrado por error en una actualización y la página dejaba de arrancar.) */
function setupPostVideos() {
  bindGlobalAudioUnlock();
  if (postMediaObserver) { try { postMediaObserver.disconnect(); } catch (e) {} postMediaObserver = null; }
  const boxes = $$('[data-post-media]');
  if (!boxes.length) return;
  boxes.forEach((b) => {
    const cloudRef = b.dataset.cloudVid;
    if (cloudRef) {
      resolveCloudVideo(cloudRef).then((url) => {
        const vid = b.querySelector('video');
        if (vid && url && vid.getAttribute('src') !== url) {
          vid.src = url;
          if (b.dataset.inView === '1') playWithSound(b);
        }
      }).catch(() => {});
    }
  });
  if ('IntersectionObserver' in globalThis) {
    postMediaObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const box = en.target;
        const vid = box.querySelector('video');
        if (!vid) return;
        const visibleNow = en.isIntersecting && en.intersectionRatio >= 0.08;
        box.dataset.inView = visibleNow ? '1' : '0';
        if (visibleNow) {
          box.dataset.userMuted = '0';
          playWithSound(box);
        } else {
          stopAndMuteVideo(box);
        }
      });
    }, { threshold: [0, 0.08, 0.2, 0.5] });
    boxes.forEach((b) => postMediaObserver.observe(b));
  } else {
    boxes.forEach((b) => { b.dataset.inView = '1'; playWithSound(b); });
  }
}

function showPostShareModal(p, file, fullText) {
  const modal = document.createElement('div');
  modal.className = 'overlay';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.style.zIndex = '999999';

  const imgSrc = p.foto;
  const title = p.t || 'Noticia JUMA Duaca';
  const slug = (p.t || 'Noticia-JUMA').replace(/[^a-zA-Z0-9]+/g, '-').slice(0, 30) || 'Noticia-JUMA';

  modal.innerHTML = `
    <div class="sheet" style="max-width:480px;background:#061536;color:#fff;border:2.5px solid #F5C518;border-radius:24px;box-shadow:0 24px 70px rgba(0,0,0,0.85)">
      <div style="padding:16px 20px;border-bottom:1.5px solid rgba(245,197,24,0.3);display:flex;align-items:center;justify-content:space-between">
        <div>
          <b style="font-size:16px;color:#F5C518;display:flex;align-items:center;gap:8px">${ic('news')}Compartir Noticia con Foto</b>
          <span style="font-size:12.5px;color:#DCE7F8">${esc(title.slice(0, 40))}${title.length > 40 ? '…' : ''}</span>
        </div>
        <button type="button" class="jchat-x" data-close-post-modal aria-label="Cerrar" style="color:#fff;border-color:rgba(255,255,255,0.4)">${ic('x')}</button>
      </div>

      <div style="padding:20px;text-align:center;overflow-y:auto;max-height:75vh">
        <div style="border-radius:14px;overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.5);border:1.5px solid rgba(255,255,255,0.2);margin-bottom:16px;max-width:320px;margin-left:auto;margin-right:auto">
          <img src="${esc(imgSrc)}" alt="${esc(title)}" style="width:100%;height:auto;display:block;max-height:260px;object-fit:cover">
        </div>

        <p style="font-size:13.5px;color:#DCE7F8;line-height:1.5;margin:0 0 16px">
          ¡El texto de la noticia ya se copió automáticamente al portapapeles! Puedes descargar la foto y adjuntarla en tu grupo o chat de WhatsApp.
        </p>

        <div style="display:flex;flex-direction:column;gap:10px">
          ${file && navigator.canShare && navigator.canShare({ files: [file] }) ? `
          <button type="button" class="btn btn-sm" data-action-share-native-post-img style="min-height:44px;font-size:14px;font-weight:800;background:#25D366;color:#fff;border:0;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 6px 18px rgba(37,211,102,0.4);border-radius:14px;cursor:pointer">
            ${ic('share')}Compartir Foto directamente en WhatsApp
          </button>` : ''}
          <button type="button" class="btn btn-sm" data-action-download-post-img style="min-height:44px;font-size:14px;font-weight:800;background:#F5C518;color:#061536;border:0;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 6px 18px rgba(245,197,24,0.4);border-radius:14px;cursor:pointer">
            ${ic('download')}Descargar Foto de la Noticia
          </button>

          <a class="btn btn-blue" href="https://wa.me/?text=${encodeURIComponent(fullText)}" target="_blank" rel="noopener" style="min-height:44px;font-size:14px;font-weight:800;background:#17824A;color:#fff;border:0;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 6px 16px rgba(23,130,74,0.4);border-radius:14px;text-decoration:none">
            ${ic('msg')}Abrir WhatsApp con el Texto
          </a>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeFn = () => modal.remove();
  modal.querySelectorAll('[data-close-post-modal]').forEach((b) => b.addEventListener('click', closeFn));
  modal.addEventListener('click', (e) => { if (e.target === modal) closeFn(); });

  const shareImgBtn = modal.querySelector('[data-action-share-native-post-img]');
  if (shareImgBtn && file) {
    shareImgBtn.addEventListener('click', async () => {
      try {
        await navigator.share({ files: [file], title: title });
      } catch (err) {}
    });
  }

  const dlBtn = modal.querySelector('[data-action-download-post-img]');
  if (dlBtn) {
    dlBtn.addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = imgSrc;
      a.download = `${slug}.jpg`;
      a.click();
    });
  }
}

async function sharePostWhatsApp(idx, btnEl) {
  const list = getPostsList();
  const p = list[idx];
  if (!p) return;
  const fullText = [p.t, p.x].filter((s) => String(s || '').trim()).join('\n\n');
  const origHtml = btnEl ? btnEl.innerHTML : '';
  if (btnEl) btnEl.innerHTML = '<span>⏳ Preparando…</span>';

  /* 1. Siempre copia el texto al portapapeles como respaldo */
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullText).catch(() => {});
    }
  } catch (e) {}

  /* 2. Obtiene el archivo multimedia (foto o video) */
  let fileToShare = await postMediaToFile(p);

  /* 3. En teléfonos móviles: comparte el ARCHIVO (foto o video) a través de la interfaz nativa del teléfono */
  if (fileToShare && navigator.share && navigator.canShare) {
    try {
      if (navigator.canShare({ files: [fileToShare] })) {
        if (btnEl) btnEl.innerHTML = origHtml;
        try {
          /* En WhatsApp Android, si se pasa "text" y "files" a la vez, WhatsApp a veces omite la foto.
             Compartiendo primero el archivo (o con texto como respaldo) WhatsApp abre la pantalla de la imagen */
          await navigator.share({
            files: [fileToShare],
            title: p.t || 'Noticia JUMA Duaca'
          });
          return;
        } catch (shareErr) {
          if (shareErr && shareErr.name === 'AbortError') return;
          await navigator.share({
            files: [fileToShare],
            title: p.t || 'Noticia JUMA',
            text: fullText
          });
          return;
        }
      }
    } catch (err) {
      if (btnEl) btnEl.innerHTML = origHtml;
      if (err && err.name === 'AbortError') return;
      console.warn('navigator.share con archivo falló, usando método alternativo:', err);
    }
  }

  if (btnEl) btnEl.innerHTML = origHtml;

  /* 4. Si tiene foto: muestra modal interactivo para descargar la foto o abrir WhatsApp */
  if (p.foto && !p.video) {
    showPostShareModal(p, fileToShare, fullText);
    return;
  }

  /* 5. Apertura directa en WhatsApp (para publicaciones solo de texto o enlaces a video) */
  const isCloud = p.video && String(p.video).startsWith('juma-vid:');
  const videoAbsUrl = p.video ? (isCloud ? (location.origin + location.pathname + '#novedades') : new URL(p.video, location.href).href) : location.href;
  const waMsg = fullText + (p.video ? '\n\n🎥 Ver video aquí: ' + videoAbsUrl : '');
  if (btnEl) {
    btnEl.innerHTML = '<span>✔ Abriendo WhatsApp…</span>';
    setTimeout(() => { btnEl.innerHTML = origHtml; }, 2200);
  }
  window.open('https://wa.me/?text=' + encodeURIComponent(waMsg), '_blank', 'noopener');
}

/* Noticias: se ven 3 y «Cargar más noticias» muestra 3 más (las demás ya están en la página, solo ocultas) */
let postsVisibles = 3;
function aplicarPaginaNoticias(enfocar) {
  const arts = $$('#posts > .post');
  arts.forEach((a, i) => a.classList.toggle('hide', i >= postsVisibles));
  let box = $('#posts-more');
  const posts = $('#posts');
  if (!box && posts) { box = document.createElement('div'); box.id = 'posts-more'; box.className = 'list-more'; posts.insertAdjacentElement('afterend', box); }
  if (!box) return;
  const quedan = arts.length - postsVisibles;
  box.innerHTML = quedan > 0 ? `<button type="button" class="btn btn-ghost" data-more-posts>${ic('down')}Cargar más noticias <small style="font-weight:400;color:var(--muted)">(${quedan} más)</small></button>` : '';
  if (enfocar) {
    const nuevo = arts[postsVisibles - 3];
    if (nuevo) { const t = nuevo.querySelector('.post-lead'); if (t) { t.setAttribute('tabindex', '-1'); try { t.focus({ preventScroll: true }); } catch (e) {} } nuevo.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' }); }
  }
}
function renderPosts() {
  const list = getPostsList();
  preloadPostMediaFiles(list);
  $('#novedades').classList.toggle('hide', !list.length);
  const navNov = $('#nav-nov'); if (navNov) navNov.classList.toggle('hide', !list.length);
  $('#posts').innerHTML = list.map((p, idx) => {
    const hasMore = !!String(p.x || '').trim();
    return `<article class="post">
      ${mediaHtml(p, idx)}
      <div class="post-body">
        ${p.fecha ? `<time>${ic('calendar')} ${esc(fmtF(p.fecha))}</time>` : ''}
        <p class="post-lead">${esc(p.t)}</p>
        ${hasMore ? `<div class="post-more-wrap">
          <button type="button" class="post-more-btn" data-toggle-post-more="${idx}" aria-expanded="false">Ver más ▾</button>
          <div class="post-more-txt hide" id="post-more-${idx}">${esc(p.x)}</div>
        </div>` : ''}
        <div class="post-actions">
          <button type="button" class="btn-wa-share" data-share-post="${idx}">
            ${ic('share')}<span>Compartir por WhatsApp</span>
          </button>
        </div>
      </div>
    </article>`;
  }).join('');
  aplicarPaginaNoticias(false);
  setupPostVideos();
}
/* Fotos fijas de la galería: se pueden ocultar o cambiar su pie desde el editor. */
const GAL_FIJA = Array.from(document.querySelectorAll('#galeria figure.gal')).filter((f) => !f.closest('#gal-extra')).map((f) => {
  const im = f.querySelector('img'); const cap = f.querySelector('figcaption');
  return { el: f, src: im ? im.getAttribute('src') : '', cap: cap ? cap.textContent : '', capEl: cap };
});
function renderGalFija() {
  const ocultas = new Set(cfg.ocultas || []); const pies = cfg.pies || {};
  GAL_FIJA.forEach((g) => {
    g.el.style.display = ocultas.has(g.src) ? 'none' : '';
    if (g.capEl) g.capEl.textContent = pies[g.src] != null && String(pies[g.src]).trim() ? pies[g.src] : g.cap;
  });
}
function renderTes() {
  const sec = $('#testimonios'); if (!sec) return;
  const list = (cfg.testimonios || []).filter((t) => t && String(t.x || '').trim());
  sec.classList.toggle('hide', !list.length);
  $('#testimonios-list').innerHTML = list.map((t) => `<figure class="tes">${t.foto ? `<img src="${esc(t.foto)}" alt="" loading="lazy">` : ''}<blockquote>“${esc(t.x)}”</blockquote><figcaption><b>${esc(t.n || '')}</b>${t.r ? ' · ' + esc(t.r) : ''}</figcaption></figure>`).join('');
}
function renderGalExtra() {
  const box = $('#galeria .gallery'); if (!box) return;
  $$('figure[data-extra]', box).forEach((f) => f.remove());
  (cfg.galeria || []).filter((g) => g && g.url).forEach((g) => {
    const f = document.createElement('figure'); f.className = 'gal'; f.setAttribute('data-extra', '1');
    f.innerHTML = `<img class="photo" loading="lazy" src="${esc(g.url)}" alt="${esc(g.cap || 'Foto de JUMA')}"><figcaption>${esc(g.cap || '')}</figcaption>`;
    box.appendChild(f);
  });
}
/* Orden de la galería: primero las fotos en el orden elegido en el editor, luego el resto en su orden original. */
function galKey(f) { const im = f.querySelector('img'); return im ? im.getAttribute('src') : ''; }
function renderGalOrden() {
  const box = $('#galeria .gallery'); if (!box) return;
  const figs = GAL_FIJA.map((g) => g.el).concat($$('figure[data-extra]', box));
  const pos = new Map((cfg.orden || []).map((k, i) => [k, i]));
  figs.map((f, i) => ({ f, i, p: pos.has(galKey(f)) ? pos.get(galKey(f)) : 1e6 + i }))
    .sort((a, b) => a.p - b.p).forEach((x) => box.appendChild(x.f));
  paginarGaleria(false);
}
/* Galería: se ven 9 fotos y «Cargar más fotos» muestra 9 más (las ocultas desde el editor no cuentan) */
let fotosVisibles = 9;
function paginarGaleria(enfocar) {
  const box = $('#galeria .gallery'); if (!box) return;
  const figs = $$('figure.gal', box).filter((f) => f.style.display !== 'none');
  figs.forEach((f, i) => f.classList.toggle('gal-mas', i >= fotosVisibles));
  let more = $('#gal-more');
  if (!more) { more = document.createElement('div'); more.id = 'gal-more'; more.className = 'list-more'; box.insertAdjacentElement('afterend', more); }
  const quedan = figs.length - fotosVisibles;
  more.innerHTML = quedan > 0 ? `<button type="button" class="btn btn-ghost" data-more-gal>${ic('image')}Cargar más fotos <small style="font-weight:400;color:var(--muted)">(${quedan} más)</small></button>` : '';
  if (enfocar) { const f = figs[fotosVisibles - 9]; if (f) f.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); if (unrollCheck) unrollCheck(); }
}

/* ===================== desenrollar al entrar en pantalla ===================== */
function setupUnroll() {
  try {
    const root = $('#root');
    if (reduced()) return;
    const els = $$('[data-unroll]');
    root.setAttribute('data-motion', '1');
    /* Una foto dentro de un bloque todavía escondido (inicio con «Cargar más») tiene medidas en cero: se desenrolla cuando aparece */
    const visible = (el) => el.getClientRects().length > 0;
    const check = () => {
      const h = window.innerHeight || 800;
      els.forEach((el) => { if (el.hasAttribute('data-in') || !visible(el)) return; const r = el.getBoundingClientRect(); if (r.top < h * 0.92 && r.bottom > 0) el.setAttribute('data-in', '1'); });
    };
    let tick = 0;
    const on = () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; check(); }); };
    window.addEventListener('scroll', on, { passive: true, capture: true }); window.addEventListener('resize', on);
    unrollCheck = on;
    check(); setTimeout(check, 400); setTimeout(check, 1200);
    /* Respaldo: si algo visible no llegó a desenrollarse (por ejemplo, sin desplazamiento), se muestra igual */
    const resp = setInterval(() => {
      els.forEach((el) => { if (!el.hasAttribute('data-in') && visible(el)) { const r = el.getBoundingClientRect(); if (r.bottom < (window.innerHeight || 800) * 1.5) el.setAttribute('data-in', '1'); } });
      if (els.every((el) => el.hasAttribute('data-in'))) clearInterval(resp);
    }, 2500);
  } catch (e) {}
}

/* ===================== ventanas ===================== */
const modalRoot = $('#modal-root');
let modalKey = null;
function lock(on) {
  document.documentElement.style.overflow = on ? 'hidden' : '';
  document.body.style.overflow = on ? 'hidden' : '';
}
let closeTimer = 0;
let focoAntesModal = null;
function openModal(html, onKey) {
  /* Si una ventana se estaba cerrando, se cancela ese cierre para no borrar la ventana nueva */
  clearTimeout(closeTimer); closeTimer = 0;
  /* Al cerrar, el foco vuelve al botón que abrió la primera ventana */
  if (!modalRoot.firstChild && document.activeElement && !modalRoot.contains(document.activeElement)) focoAntesModal = document.activeElement;
  modalRoot.innerHTML = html; lock(true); modalKey = onKey || null;
  /* La ventana empieza arriba: el enfoque automático no debe bajarla (sin preventScroll el perfil se abría cortado) */
  const arriba = () => modalRoot.querySelectorAll('.sheet').forEach((s) => { s.scrollTop = 0; });
  arriba();
  setTimeout(() => { const f = modalRoot.querySelector('input,textarea'); if (f) f.focus({ preventScroll: true }); arriba(); }, 260);
}
function closeModal() {
  if (modalKey === 'force-photo') return;
  if (typeof form !== 'undefined' && form.sending) return;
  if (typeof stopQrCamera === 'function') stopQrCamera();
  if (typeof stopSelfieCamera === 'function') stopSelfieCamera();
  const ov = $('.overlay', modalRoot);
  const done = () => {
    closeTimer = 0; modalRoot.innerHTML = ''; lock(false); modalKey = null;
    const f = focoAntesModal; focoAntesModal = null;
    if (f && document.contains(f) && f.offsetParent !== null) { try { f.focus({ preventScroll: true }); } catch (e) {} }
  };
  clearTimeout(closeTimer);
  if (!ov || reduced()) return done();
  ov.classList.add('is-out'); closeTimer = setTimeout(done, 180);
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modalRoot.firstChild && modalKey !== 'force-photo') closeModal(); });
modalRoot.addEventListener('click', (e) => {
  if (modalKey === 'force-photo') return;
  if (e.target.closest('[data-close]') || e.target.classList.contains('overlay') || e.target === modalRoot) closeModal();
});
let touchModalStartY = 0;
modalRoot.addEventListener('touchstart', (e) => {
  const head = e.target.closest('.sheet-head, .chat-top, .notif-head');
  if (head && e.touches && e.touches[0]) {
    touchModalStartY = e.touches[0].clientY;
  } else {
    touchModalStartY = 0;
  }
}, { passive: true });
modalRoot.addEventListener('touchend', (e) => {
  if (touchModalStartY > 0 && e.changedTouches && e.changedTouches[0]) {
    const diffY = e.changedTouches[0].clientY - touchModalStartY;
    if (diffY > 60 && modalRoot.firstChild && modalKey !== 'force-photo') {
      closeModal();
    }
  }
  touchModalStartY = 0;
}, { passive: true });
const closeBtn = '<button type="button" class="btn btn-soft btn-sm" data-close aria-label="Cerrar ventana" style="min-height:44px;min-width:44px;padding:0;border-radius:12px;display:inline-flex;align-items:center;justify-content:center;border:1.5px solid rgba(255,255,255,.35);background:rgba(255,255,255,.14);color:#fff;cursor:pointer;flex:0 0 auto">' + ic('x') + '</button>';
const sheetHead = (kicker, title, id) => `<div class="sheet-head"><div class="ribbon" aria-hidden="true" style="position:absolute;top:0;left:0;right:0"></div><div style="display:flex;align-items:center;gap:16px"><div style="flex:1 1 auto;min-width:0"><div style="font-size:13px;color:var(--muted-lt)">${esc(kicker)}</div><h2 id="${id}" class="h-display" style="margin-top:4px;font-size:clamp(28px,4vw,38px)">${esc(title)}</h2></div>${closeBtn}</div></div>`;
const sheetHeadNoClose = (kicker, title, id) => `<div class="sheet-head"><div class="ribbon" aria-hidden="true" style="position:absolute;top:0;left:0;right:0"></div><div style="display:flex;align-items:center;gap:16px"><div style="flex:1 1 auto;min-width:0"><div style="font-size:13px;color:var(--muted-lt)">${esc(kicker)}</div><h2 id="${id}" class="h-display" style="margin-top:4px;font-size:clamp(28px,4vw,38px)">${esc(title)}</h2></div></div></div>`;

/* ===================== estado de usuario, registro y planilla ===================== */
let currentUser = null;   // usuario real de Firebase Auth (lo único que da acceso)
let myProfile = null;     // perfil (inscripciones/{uid}) del usuario con sesión; el navegador solo lo guarda como copia para mostrarlo rápido
let perfilEnNube = false; // true cuando el perfil existe en Firestore en inscripciones/{uid}
let allInscripciones = []; // planillas completas: SOLO se cargan para coordinadores y la cuenta maestra
let miembros = [];        // directorio mínimo (miembros/{uid}) visible para miembros con sesión
/* Limpieza: versiones anteriores guardaban en cada teléfono las planillas y los chats de TODOS
   (datos personales y mensajes privados) y banderas que daban permisos sin iniciar sesión. */
try {
  ['juma-inscripciones-local', 'juma-chat-cache', 'juma-ultimo-perfil', 'juma-master-device', 'juma-custom-master'].forEach((k) => localStorage.removeItem(k));
} catch (e) {}
let allMensajes = [];
let insQuery = '';
let authTab = 'user'; // 'user' | 'master'
let authErr = '', authOk = '', authBusy = false;
let authEmailPrev = ''; // conserva el correo escrito si hay que repetir el intento

const form = { step: 1, d: {}, consent: false, done: false, err: '', isUpdate: false };
const FLD = {
  1: [['nombres','Nombres *','text','given-name'],['apellidos','Apellidos *','text','family-name'],['cedula','Cédula de identidad (para tu carnet)','text','','','Ej.: 28.429.102'],['nac','Fecha de nacimiento','date','bday'],['@edad'],['celular','Celular *','tel','tel'],['madre','Nombre de la madre'],['padre','Nombre del padre'],['hermano','Hermano/a'],['ocupacion','Ocupación'],['direccion','Dirección','text','street-address','w'],['parroquia','Parroquia','text','','w']],
  2: [['repNombre','Nombre completo','text','','w'],['repCedula','Cédula'],['repCelular','Celular','tel'],['repOcupacion','Ocupación','text','','w']]
};
function edadDe(src) {
  const d = src || form.d; if (!d.nac) return '';
  const b = new Date(d.nac + 'T00:00:00'); if (isNaN(b.getTime())) return '';
  const n = new Date(); let a = n.getFullYear() - b.getFullYear(); const m = n.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && n.getDate() < b.getDate())) a--;
  return a >= 0 && a < 120 ? String(a) : '';
}
const esMenor = (src) => { const e = edadDe(src); return e !== '' && parseInt(e, 10) < 18; };
function inputHtml(k, label, type, ac, cls, ph) {
  return `<div class="fld ${cls || ''}"><label for="f-${k}">${label}</label><input id="f-${k}" data-k="${k}" type="${type || 'text'}" value="${esc(form.d[k] || '')}" autocomplete="${ac || 'off'}" ${ph ? `placeholder="${esc(ph)}"` : ''}></div>`;
}
const chips = (k, vals) => vals.map((v) => { const on = form.d[k] === v; return `<button type="button" class="chip" data-chip="${k}" data-v="${esc(v)}" aria-pressed="${on}" style="border:2px solid ${on ? '#2452C8' : '#B9C8E4'};background:${on ? '#2452C8' : '#FFFFFF'};color:${on ? '#FFFFFF' : '#0A1B3F'}">${esc(v)}</button>`; }).join('');
function summaryRows(src) {
  const d = src || form.d, e = edadDe(d);
  return [
    ['Nombre', ((d.nombres || '') + ' ' + (d.apellidos || '')).trim()], ['Cédula', d.cedula], ['Sexo', d.sexo], ['Fecha de nacimiento', d.nac ? d.nac.split('-').reverse().join('/') : ''], ['Edad', e ? e + ' años' : ''],
    ['Celular', d.celular], ['Correo', d.correo], ['Madre', d.madre], ['Padre', d.padre], ['Hermano/a', d.hermano], ['Ocupación', d.ocupacion], ['Dirección', d.direccion], ['Parroquia', d.parroquia],
    ['Representante', d.repNombre], ['Cédula del representante', d.repCedula], ['Celular del representante', d.repCelular], ['Ocupación del representante', d.repOcupacion],
    ['Grupo sanguíneo', d.sangre], ['Enfermedad', d.enf ? (d.enf === 'Sí' ? 'Sí: ' + (d.enfCual || 'sin especificar') : 'No') : ''], ['Medicamento', d.med ? (d.med === 'Sí' ? 'Sí: ' + (d.medCual || 'sin especificar') : 'No') : ''],
    ['Alergia a medicamentos', d.alMed], ['Alergia a alimentos', d.alAli], ['Otras alergias', d.alOtros], ['Observaciones', d.obs]
  ].filter((r) => r[1]);
}
function validate(st) {
  const d = form.d;
  if (d.tipoRegistro === 'visitante') {
    if (!d.foto || !String(d.foto).trim()) return '⚠️ La foto de perfil es obligatoria para tu identificación en la comunidad JUMA. Tómate una foto o sube una de tu galería.';
    if (!(d.nombres || '').trim() || !(d.apellidos || '').trim()) return 'Escribe tus nombres y apellidos completos.';
    if (!(d.cedula || '').trim()) return 'Escribe tu número de cédula de identidad.';
    if (!(d.correo || '').trim() && !(d.celular || '').trim()) return 'Escribe tu correo electrónico o celular de contacto.';
    if (!currentUser && !form.isUpdate && d.correo && String(d.password || '').length < 6) return 'Crea una contraseña de al menos 6 caracteres para tu acceso.';
    return '';
  }
  if (st === 1) {
    if (!d.foto || !String(d.foto).trim()) return '⚠️ La foto de perfil es obligatoria para generar tu carnet misionero. Tómate una foto o elige una de tu galería para continuar.';
    if (!(d.nombres || '').trim() || !(d.apellidos || '').trim()) return 'Escribe tus nombres y apellidos.';
    if (!(d.celular || '').trim()) return 'Escribe un número de celular para contactarte.';
    if (!(d.correo || '').trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo.trim())) return 'Escribe un correo electrónico válido para tu cuenta en la app.';
    if (!currentUser && !form.isUpdate && String(d.password || '').length < 6) return 'Crea una contraseña de al menos 6 caracteres para poder ingresar a la app.';
  }
  if (st === 2 && esMenor() && (!(d.repNombre || '').trim() || !(d.repCelular || '').trim())) return 'Como eres menor de edad, escribe el nombre y el celular de tu representante.';
  if (st === 4 && !form.consent) return 'Marca la casilla de confirmación para guardar tu registro.';
  return '';
}
const WA_DEFAULT = '584120545307,584125667767';
function waNums() { return String(cfg.whatsapp || WA_DEFAULT).split(/[,;\n]+/).map((x) => x.replace(/\D/g, '')).map((x) => (x.startsWith('0') ? '58' + x.slice(1) : x)).filter((x) => x.length >= 10).slice(0, 4); }
function waLabel(n) { const d = n.startsWith('58') ? '0' + n.slice(2) : n; return d.length === 11 ? d.slice(0, 4) + '-' + d.slice(4, 7) + '-' + d.slice(7) : d; }
function planillaTexto(src) { return 'PLANILLA DE INSCRIPCIÓN · JUMA Duaca\n\n' + summaryRows(src).map((r) => r[0] + ': ' + r[1]).join('\n'); }
async function shrinkAvatarDataUrl(file) {
  try {
    if (typeof createImageBitmap === 'function') {
      const bmp = await createImageBitmap(file);
      const s = Math.min(bmp.width, bmp.height);
      const sx = Math.round((bmp.width - s) / 2), sy = Math.round((bmp.height - s) / 2);
      const cv = document.createElement('canvas'); cv.width = 500; cv.height = 500;
      cv.getContext('2d').drawImage(bmp, sx, sy, s, s, 0, 0, 500, 500);
      return cv.toDataURL('image/jpeg', 0.86);
    }
  } catch (e) {}
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const s = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
        const sx = Math.round(((img.naturalWidth || img.width) - s) / 2);
        const sy = Math.round(((img.naturalHeight || img.height) - s) / 2);
        const cv = document.createElement('canvas'); cv.width = 500; cv.height = 500;
        cv.getContext('2d').drawImage(img, sx, sy, s, s, 0, 0, 500, 500);
        resolve(cv.toDataURL('image/jpeg', 0.86));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ===================== Cámara en vivo para foto de perfil y Alerta Obligatoria (Lismar y Juli) ===================== */
let selfieStream = null;
let selfieFacing = 'user';
let selfieTarget = ''; // 'form' | 'force' | 'auth'
let forcePhotoTemp = '';
let forceCedulaTemp = '';
let forceSexoTemp = '';
let forceSaving = false;
let forceErr = '';

function stopSelfieCamera() {
  if (selfieStream) {
    try { selfieStream.getTracks().forEach((t) => t.stop()); } catch (e) {}
    selfieStream = null;
  }
  selfieTarget = '';
}

async function startSelfieCamera(target = 'form', flip = false) {
  if (flip) selfieFacing = selfieFacing === 'user' ? 'environment' : 'user';
  else selfieFacing = 'user';
  if (selfieStream) {
    try { selfieStream.getTracks().forEach((t) => t.stop()); } catch (e) {}
    selfieStream = null;
  }
  selfieTarget = target;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    selfieTarget = '';
    const camIn = document.getElementById(target === 'force' ? 'fp-cam-in' : (target === 'auth' ? 'au-cam-in' : 'f-avatar-cam'));
    if (camIn) camIn.click();
    return;
  }
  try {
    selfieStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: selfieFacing }, width: { ideal: 720 }, height: { ideal: 720 } },
      audio: false
    });
    if (target === 'force') repaintForcePhoto();
    else if (target === 'auth') repaintAuth();
    else repaintForm();
    const v = document.getElementById('selfie-live-video');
    if (v) {
      v.srcObject = selfieStream;
      await v.play().catch(() => {});
    }
  } catch (err) {
    stopSelfieCamera();
    const camIn = document.getElementById(target === 'force' ? 'fp-cam-in' : (target === 'auth' ? 'au-cam-in' : 'f-avatar-cam'));
    if (camIn) camIn.click();
  }
}

async function captureSelfieFromVideo() {
  const v = document.getElementById('selfie-live-video');
  const target = selfieTarget || 'form';
  if (!v || !v.videoWidth) return;
  const s = Math.min(v.videoWidth, v.videoHeight);
  const sx = Math.round((v.videoWidth - s) / 2);
  const sy = Math.round((v.videoHeight - s) / 2);
  const cv = document.createElement('canvas');
  cv.width = 420;
  cv.height = 420;
  const ctx = cv.getContext('2d');
  if (selfieFacing === 'user') {
    ctx.translate(420, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(v, sx, sy, s, s, 0, 0, 420, 420);
  const dataUrl = cv.toDataURL('image/jpeg', 0.85);
  stopSelfieCamera();
  if (target === 'force') {
    forcePhotoTemp = dataUrl;
    forceErr = '';
    repaintForcePhoto();
  } else if (target === 'auth') {
    await cambiarFotoPerfil(() => dataUrl);
  } else {
    form.d.foto = dataUrl;
    form.err = '';
    repaintForm();
  }
}

function selfieBoxHtml(target) {
  if (selfieTarget !== target || !selfieStream) return '';
  return `<div style="width:100%;margin-top:12px;padding:14px;border-radius:14px;background:#061536;color:#fff;text-align:center">
    <div style="width:210px;height:210px;margin:0 auto 12px;border-radius:50%;overflow:hidden;border:3.5px solid var(--sky);background:#000;position:relative">
      <video id="selfie-live-video" autoplay playsinline muted style="width:100%;height:100%;object-fit:cover;${selfieFacing === 'user' ? 'transform:scaleX(-1)' : ''}"></video>
    </div>
    <p style="margin:0 0 10px;font-size:13px;color:#CFE2FF">Ubica tu rostro en el círculo y pulsa «Capturar foto»</p>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px">
      <button type="button" class="btn btn-white btn-sm" data-capture-selfie style="min-height:40px;padding:0 16px">${ic('camera')}Capturar foto</button>
      <button type="button" class="btn btn-sm" data-flip-selfie="${esc(target)}" style="min-height:38px;padding:0 12px;background:rgba(255,255,255,.16);color:#fff;border:1.5px solid rgba(255,255,255,.45)">${ic('back')}Voltear cámara</button>
      <button type="button" class="btn btn-danger btn-sm" data-cancel-selfie style="min-height:38px;padding:0 12px">Cancelar</button>
    </div>
  </div>`;
}

async function saveNewProfilePhoto(url, extraFields = {}) {
  if (!currentUser) { authErr = 'Inicia sesión para guardar tu foto de perfil.'; openAuthModal(); return 'error'; }
  let resultado = 'ok';
  const esNuevo = !myProfile || !perfilEnNube;
  if (!myProfile) {
    const email = String(currentUser.email || '').trim().toLowerCase();
    const uidNew = currentUser.uid;
    myProfile = { id: uidNew, uid: uidNew, correo: email, nombre: currentUser.displayName || 'Joven Misionero', foto: url, datos: { correo: email, foto: url } };
  } else {
    myProfile.foto = url;
    myProfile.datos = myProfile.datos || {};
    myProfile.datos.foto = url;
  }
  if (extraFields.cedula) {
    myProfile.cedula = extraFields.cedula;
    myProfile.datos.cedula = extraFields.cedula;
  }
  if (extraFields.sexo) {
    myProfile.sexo = extraFields.sexo;
    myProfile.datos.sexo = extraFields.sexo;
  }
  myProfile.fotoCarnetOk = true;
  myProfile.actualizado = new Date().toISOString();
  const uid = currentUser.uid;
  myProfile.uid = uid;
  if (!myProfile.id) myProfile.id = uid;
  guardarPerfilLocal();
  const ix = allInscripciones.findIndex((x) => x && (x.id === uid || x.uid === uid));
  if (ix >= 0) allInscripciones[ix] = Object.assign({}, allInscripciones[ix], { foto: url, datos: myProfile.datos });
  if (fb && fb.db) {
    /* Se actualizan solo estos campos (merge). Si el perfil aún no existe en la nube se crea como participante. */
    const campos = { foto: url, fotoCarnetOk: true, datos: myProfile.datos, actualizado: myProfile.actualizado };
    if (extraFields.cedula) campos.cedula = extraFields.cedula;
    if (extraFields.sexo) campos.sexo = extraFields.sexo;
    if (esNuevo) Object.assign(campos, { id: uid, uid, correo: myProfile.correo || '', nombre: myProfile.nombre || '', rol: 'participante', tipoRegistro: 'participante' });
    try {
      await withTimeout(fb.setDoc(fb.doc(fb.db, 'inscripciones', uid), campos, { merge: true }), 4500);
      perfilEnNube = true;
      upsertMiembro();
      if (esNuevo) iniciarEscuchasDeMiembro();
    } catch (e) { resultado = e && e.message === 'timeout' ? 'lento' : 'error'; }
  } else resultado = 'error';
  updateAuthUI();
  return resultado;
}

/* Copia del perfil propio en este teléfono (solo para mostrar nombre y foto al instante). */
function guardarPerfilLocal() {
  if (!currentUser || !myProfile) return;
  try { localStorage.setItem('juma-perfil-' + currentUser.uid, JSON.stringify(myProfile)); } catch (e) {}
}
function leerPerfilLocal(uid) {
  try { const s = localStorage.getItem('juma-perfil-' + uid); return s ? JSON.parse(s) : null; } catch (e) { return null; }
}

function needsMandatoryPhoto(rec) {
  if (!rec) return false;
  const isGoogle = currentUser && currentUser.providerData && currentUser.providerData.some((p) => p.providerId === 'google.com');
  if (isGoogle) return false;
  const foto = (rec && (rec.foto || (rec.datos && rec.datos.foto))) || '';
  return !foto || !String(foto).trim();
}

function forcePhotoModalHtml() {
  const d = (myProfile && myProfile.datos) || {};
  const nombre = (myProfile && myProfile.nombre) || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || 'Misionero(a)';
  const primerNombre = nombre.split(/\s+/)[0] || 'Misionero(a)';
  const previewFoto = forcePhotoTemp || (myProfile && (myProfile.foto || d.foto)) || '';
  const curSexo = forceSexoTemp || d.sexo || detectGender(myProfile);
  const curCed = forceCedulaTemp || d.cedula || '';
  const tempRec = Object.assign({}, myProfile || {}, {
    foto: previewFoto,
    datos: Object.assign({}, d, { foto: previewFoto, cedula: curCed, sexo: curSexo })
  });
  return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="fp-t"><div class="sheet" style="max-width:620px">${sheetHead('Carnet Misionero · JUMA Duaca', 'Foto para tu Carnet Misionero', 'fp-t')}<div style="padding:clamp(22px,4vw,36px)">
    <div style="padding:16px 18px;border-radius:14px;background:#FFF8E1;border:2px solid #F5C518;color:#5C4300;margin-bottom:20px;line-height:1.55;font-size:15px">
      <b style="display:block;font-size:16.5px;color:#7A5200;margin-bottom:4px">⚠️ ¡Hola, ${esc(primerNombre)}! Falta tu foto de perfil para tu Carnet</b>
      Como ya estás registrada en <b>JUMA Duaca</b>, necesitamos tu foto de perfil para generar tu <b>Carnet Misionero Digital con Código QR</b>.<br>
      <b>Para poder continuar usando la aplicación, tómate una foto ahora o súbela desde tu galería.</b>
    </div>

    <div style="padding:18px;border-radius:16px;background:#fff;border:1.5px solid var(--royal);margin-bottom:18px">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px">
        <div style="width:92px;height:92px;border-radius:50%;background:var(--mist);border:3px solid var(--royal);overflow:hidden;display:flex;align-items:center;justify-content:center;flex:0 0 auto;margin:0 auto">
          ${previewFoto ? `<img src="${esc(previewFoto)}" alt="Vista previa" style="width:100%;height:100%;object-fit:cover">` : `<span style="color:var(--royal)">${ic('camera', 'ic-xl')}</span>`}
        </div>
        <div style="flex:1 1 220px">
          <b style="display:block;font-size:16px;color:var(--ink)">1. Coloca tu foto de perfil *</b>
          <p style="margin:4px 0 12px;font-size:13.5px;color:var(--muted)">Elige una foto donde se vea bien tu rostro para tu carnet de JUMA.</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            <button type="button" class="btn btn-blue btn-sm" data-start-selfie="force" style="min-height:40px;padding:0 14px">${ic('camera')}Tomarme una foto</button>
            <label class="btn btn-soft btn-sm" style="min-height:40px;padding:0 14px;cursor:pointer;margin:0">${ic('image')}<span>Elegir de la galería</span><input type="file" accept="image/*" id="fp-gal-in" style="display:none"></label>
            <input type="file" accept="image/*" capture="user" id="fp-cam-in" style="display:none">
          </div>
        </div>
      </div>
      ${selfieBoxHtml('force')}
      <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:16px;padding-top:14px;border-top:1px solid var(--line)">
        <div class="fld" style="flex:1 1 180px">
          <label for="fp-cedula">Cédula de identidad (para tu carnet)</label>
          <input id="fp-cedula" type="text" value="${esc(curCed)}" placeholder="Ej.: 30.123.456">
        </div>
        <div class="fld" style="flex:1 1 180px">
          <span class="flabel">Diseño de carnet</span>
          <div style="display:flex;gap:8px">
            <button type="button" class="chip" data-fp-sexo="Mujer" aria-pressed="${curSexo === 'Mujer'}" style="flex:1;min-height:44px;border:2px solid ${curSexo === 'Mujer' ? '#2452C8' : '#B9C8E4'};background:${curSexo === 'Mujer' ? '#2452C8' : '#fff'};color:${curSexo === 'Mujer' ? '#fff' : '#0A1B3F'}">👧 Mujer</button>
            <button type="button" class="chip" data-fp-sexo="Hombre" aria-pressed="${curSexo === 'Hombre'}" style="flex:1;min-height:44px;border:2px solid ${curSexo === 'Hombre' ? '#2452C8' : '#B9C8E4'};background:${curSexo === 'Hombre' ? '#2452C8' : '#fff'};color:${curSexo === 'Hombre' ? '#fff' : '#0A1B3F'}">👦 Hombre</button>
          </div>
        </div>
      </div>
    </div>

    ${previewFoto ? `<div style="margin-bottom:18px;padding:16px;border-radius:16px;background:#F2F7FF;border:1.5px solid #B9C8E4;text-align:center">
      <b style="display:flex;align-items:center;gap:6px;font-size:14.5px;color:var(--navy);margin-bottom:10px">${ic('idcard')}Así quedará tu Carnet Misionero JUMA:</b>
      ${carnetCardOnlyHtml(tempRec)}
    </div>` : ''}

    ${forceErr ? `<p role="alert" style="margin:0 0 14px;padding:12px 16px;border-radius:10px;background:#FCE8E7;color:#8A1C1C;font-size:14.5px;font-weight:700">${esc(forceErr)}</p>` : ''}

    <button type="button" class="btn btn-blue" data-save-force-photo ${!previewFoto || forceSaving ? 'disabled' : ''} style="width:100%;min-height:52px;font-size:16px;opacity:${previewFoto ? '1' : '.55'}">
      ${forceSaving ? '⏳ Guardando tu foto y generando tu carnet…' : (previewFoto ? ic('check') + 'Guardar mi foto y continuar a la App' : ic('lock') + 'Coloca tu foto arriba para desbloquear la App')}
    </button>
  </div></div></div>`;
}

function openForcePhotoModal() {
  const d = (myProfile && myProfile.datos) || {};
  forcePhotoTemp = (myProfile && (myProfile.foto || d.foto)) || '';
  forceCedulaTemp = d.cedula || '';
  forceSexoTemp = d.sexo || detectGender(myProfile);
  forceErr = '';
  forceSaving = false;
  openModal(forcePhotoModalHtml(), 'force-photo');
}
function repaintForcePhoto() {
  if (modalKey !== 'force-photo') return;
  modalRoot.innerHTML = forcePhotoModalHtml();
  const ov = $('.overlay', modalRoot);
  if (ov) { ov.style.animation = 'none'; const sh = $('.sheet', modalRoot); if (sh) sh.style.animation = 'none'; }
}
function checkMandatoryPhotoGate() {
  if (needsMandatoryPhoto(myProfile)) {
    if (modalKey !== 'force-photo') openForcePhotoModal();
    return true;
  }
  return false;
}

/* ===================== Generador de Carnet Misionero y Mockup (Hombre / Mujer) ===================== */
let carnetViewMode = 'carnet'; // 'carnet' | 'mockup'
let carnetGenderOverride = ''; // '' | 'Hombre' | 'Mujer'
const generatedMockups = new Set();
const mockupGenderMap = new Map();

function detectGender(rec) {
  const d = (rec && rec.datos) || {};
  const explicit = String(rec?.sexo || d.sexo || '').trim().toLowerCase();
  if (explicit === 'mujer' || explicit === 'femenino' || explicit === 'f') return 'Mujer';
  if (explicit === 'hombre' || explicit === 'masculino' || explicit === 'm') return 'Hombre';
  const full = String(rec?.nombre || d.nombres || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const first = full.split(/\s+/)[0] || '';
  const femNames = ['juli', 'julieth', 'lismar', 'clara', 'maria', 'ana', 'carmen', 'luisa', 'valeria', 'sofia', 'gabriela', 'daniela', 'paola', 'andrea', 'genesis', 'mariana', 'camila', 'isabella', 'alejandra', 'fernanda', 'victoria', 'natalia', 'veronica', 'karen', 'laura', 'rosa', 'elena', 'patricia', 'carolina', 'estefania', 'oriadna', 'yulimar', 'anyeli', 'leidymar', 'milagros', 'valentina', 'lucia', 'paula', 'sara', 'nicole', 'genesis', 'barbara', 'genesis', 'karla', 'fabiana', 'mariangel', 'mariangela', 'mariale', 'genesis'];
  const mascNames = ['jesus', 'angel', 'gabriel', 'carlos', 'jose', 'juan', 'luis', 'pedro', 'miguel', 'alejandro', 'daniel', 'david', 'rafael', 'andres', 'diego', 'santiago', 'samuel', 'leonardo', 'manuel', 'francisco', 'antonio', 'jorge', 'ricardo', 'eduardo', 'fernando', 'roberto', 'moises', 'elias', 'matias', 'sebastian', 'nicolas', 'adrian', 'victor', 'hector', 'oscar', 'cesar', 'julio', 'marco', 'marcos', 'pablo', 'sergio'];
  if (femNames.includes(first)) return 'Mujer';
  if (mascNames.includes(first)) return 'Hombre';
  if (first.endsWith('a') && first !== 'luca' && first !== 'josua') return 'Mujer';
  return 'Hombre';
}

function formatCedula(raw) {
  const clean = String(raw || '').trim();
  if (!clean) return '';
  const digits = clean.replace(/\D/g, '');
  if (digits.length >= 6 && digits.length <= 10) {
    return 'C.I. ' + digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  return /^c\.?i\.?/i.test(clean) ? clean.toUpperCase() : ('C.I. ' + clean);
}

function getCarnetDisplayData(rec) {
  const d = (rec && rec.datos) || {};
  const fullNom = String(rec?.nombre || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || 'JOVEN MISIONERO').trim();
  const parts = fullNom.split(/\s+/).filter(Boolean);
  let shortNom = fullNom;
  if (parts.length >= 4) shortNom = parts[0] + ' ' + parts[2];
  else if (parts.length === 3) shortNom = parts[0] + ' ' + parts[1];
  const rol = userRole(rec);
  const gender = detectGender(rec);
  const rolUpper = rol === 'coordinador' ? (gender === 'Mujer' ? 'COORDINADORA' : 'COORDINADOR') : (rol === 'asesor' ? (gender === 'Mujer' ? 'ASESORA' : 'ASESOR') : 'PARTICIPANTE');
  const cedulaTxt = formatCedula(rec?.cedula || d.cedula || '');
  const subTxt = cedulaTxt || (d.parroquia ? d.parroquia.toUpperCase() : 'JUMA DUACA');
  const foto = (rec && (rec.foto || d.foto)) || '';
  const qrPayload = qrPayloadFor(rec || {});
  const qrUrl = qrImgUrl(qrPayload, 260);
  return { fullNom, shortNom: shortNom.toUpperCase(), rolUpper, cedulaTxt, subTxt, foto, qrPayload, qrUrl, gender };
}

function carnetCardOnlyHtml(rec, compact = false) {
  const info = getCarnetDisplayData(rec);
  return `<div class="j-carnet" style="${compact ? 'max-width:100%;width:100%;height:100%;border-radius:6px;box-shadow:none' : ''}">
    <div class="ribbon" style="position:absolute;top:0;left:0;right:0;height:${compact ? '3px' : '5px'};z-index:3"></div>
    <img class="j-carnet-wm" src="img/logo.png" alt="" aria-hidden="true">
    <div class="j-carnet-top" style="${compact ? 'padding:6% 5% 1%' : ''}">
      <img class="j-carnet-logo" src="img/logo.png" alt="JUMA" style="${compact ? 'width:40%' : ''}">
    </div>
    <div class="j-carnet-pic" style="${compact ? 'width:46%;border-width:2px;margin-top:2%' : ''}">
      ${info.foto ? `<img src="${esc(info.foto)}" alt="${esc(info.fullNom)}">` : `<span style="font-size:${compact ? '18px' : '42px'};font-weight:900;color:var(--royal)">${esc(info.shortNom.charAt(0))}</span>`}
    </div>
    <div class="j-carnet-info" style="${compact ? 'padding:3% 4% 1%;gap:0' : ''}">
      <span class="j-carnet-rol" style="${compact ? 'font-size:5.2px;letter-spacing:.08em' : ''}">${esc(info.rolUpper)}</span>
      <b class="j-carnet-nom" style="${compact ? 'font-size:9px;margin-top:1px' : ''}">${esc(info.shortNom)}</b>
      <span class="j-carnet-ci" style="${compact ? 'font-size:6px;margin-top:1px' : ''}">${esc(info.subTxt)}</span>
    </div>
    <div class="j-carnet-foot" style="${compact ? 'padding:7% 6% 5%;gap:5px;border-top-left-radius:50% 10px;border-top-right-radius:50% 10px' : ''}">
      <div class="j-carnet-qr" style="${compact ? 'width:26px;height:26px;padding:1.5px;border-radius:4px' : ''}">
        <img src="${esc(info.qrUrl)}" alt="QR">
      </div>
      <div class="j-carnet-ftxt">
        <b style="${compact ? 'font-size:5px;letter-spacing:.03em' : ''}">FAMILIA CONSOLATA</b>
        <span style="${compact ? 'font-size:4.5px;margin-top:1px' : ''}">- VENEZUELA -</span>
        ${!compact ? `<span style="font-size:9.5px;color:#8EC9FF;margin-top:2px">JUMA DUACA</span>` : ''}
      </div>
    </div>
  </div>`;
}

function carnetMockupHtml(rec, forcedGender) {
  const info = getCarnetDisplayData(rec);
  const g = forcedGender || carnetGenderOverride || info.gender;
  const isMujer = g === 'Mujer';
  const bgSrc = isMujer ? 'img/mockup-mujer.jpg' : 'img/mockup-hombre.jpg';
  const slotStyle = isMujer
    ? 'left:42.22%;top:54.88%;width:17.08%;height:21.63%'
    : 'left:42.36%;top:54.25%;width:16.94%;height:18.78%';
  return `<div class="j-mockup-wrap">
    <img class="j-mockup-bg" src="${bgSrc}" alt="Mockup de Carnet JUMA (${esc(g)})">
    <div class="j-mockup-slot" style="${slotStyle}">
      ${carnetCardOnlyHtml(rec, true)}
      <div class="j-mockup-gloss"></div>
    </div>
  </div>`;
}

const mockupPreviewDataUrlMap = new Map();

async function generateMockupDataUrl(rec, forcedGender) {
  const targetRec = rec || myProfile || { datos: form.d, foto: form.d.foto };
  const info = getCarnetDisplayData(targetRec);
  const uid = String((targetRec && (targetRec.id || targetRec.uid)) || 'me');
  const g = forcedGender || mockupGenderMap.get(uid) || carnetGenderOverride || info.gender;
  const cacheKey = `${uid}__${g}`;
  if (mockupPreviewDataUrlMap.has(cacheKey)) {
    return mockupPreviewDataUrlMap.get(cacheKey);
  }
  try {
    const isMujer = g === 'Mujer';
    const bgImg = await loadImageSafe(isMujer ? 'img/mockup-mujer.jpg' : 'img/mockup-hombre.jpg');
    const carnetCv = await renderCarnetToCanvas(targetRec);
    if (bgImg && carnetCv) {
      const mCv = document.createElement('canvas');
      mCv.width = bgImg.width;
      mCv.height = bgImg.height;
      const mCtx = mCv.getContext('2d');
      mCtx.drawImage(bgImg, 0, 0);

      const bx = Math.round(bgImg.width * (isMujer ? 0.4222 : 0.4236));
      const by = Math.round(bgImg.height * (isMujer ? 0.5488 : 0.5425));
      const bw = Math.round(bgImg.width * (isMujer ? 0.1708 : 0.1694));
      const bh = Math.round(bgImg.height * (isMujer ? 0.2163 : 0.1878));

      mCtx.save();
      roundRectPath(mCtx, bx, by, bw, bh, 10);
      mCtx.clip();
      mCtx.drawImage(carnetCv, bx, by, bw, bh);
      const gloss = mCtx.createLinearGradient(bx, by, bx + bw, by + bh);
      gloss.addColorStop(0, 'rgba(255,255,255,0.22)');
      gloss.addColorStop(0.45, 'rgba(255,255,255,0)');
      gloss.addColorStop(1, 'rgba(255,255,255,0.08)');
      mCtx.fillStyle = gloss;
      mCtx.fillRect(bx, by, bw, bh);
      mCtx.restore();

      const dataUrl = mCv.toDataURL('image/png');
      mockupPreviewDataUrlMap.set(cacheKey, dataUrl);
      return dataUrl;
    }
  } catch (e) {
    console.warn('Error generando imagen de mockup', e);
  }
  return null;
}

function carnetInteractiveSectionHtml(rec, contextKey = 'profile') {
  const info = getCarnetDisplayData(rec);
  const uid = String((rec && (rec.id || rec.uid)) || 'me');
  const g = mockupGenderMap.get(uid) || carnetGenderOverride || info.gender;
  const isMockupReady = generatedMockups.has(uid);
  const cacheKey = `${uid}__${g}`;
  const previewDataUrl = mockupPreviewDataUrlMap.get(cacheKey);

  return `<div style="padding:18px;margin-bottom:6px;border-radius:18px;background:linear-gradient(180deg,#F2F7FF 0%,#FFFFFF 100%);border:2px solid var(--royal);box-shadow:0 10px 30px rgba(36,82,200,0.08)">
    <div style="margin-bottom:14px;text-align:left">
      <b style="display:flex;align-items:center;gap:8px;font-size:17.5px;color:var(--navy)">${ic('idcard')}Carnet Misionero Digital JUMA</b>
      <p style="margin:4px 0 0;font-size:13.5px;color:var(--muted)">Tu carnet oficial con código QR y opción de generar el mockup realista en la franela misionera.</p>
    </div>

    <!-- 1. VISTA DEL CARNET -->
    <div style="padding:10px 0 16px;text-align:center">
      ${carnetCardOnlyHtml(rec, false)}
    </div>

    <div style="display:flex;justify-content:center;margin-bottom:20px">
      <button type="button" class="btn btn-blue btn-sm" data-dl-carnet-png="${esc(uid)}" style="min-height:44px;font-size:14px;font-weight:800;padding:0 24px">
        ${ic('download')}Descargar Carnet (PNG HD)
      </button>
    </div>

    <!-- 2. SECCIÓN DEL MOCKUP CON BOTÓN GENERAR -->
    <div style="padding:18px;border-radius:16px;background:${isMockupReady ? '#FFFFFF' : '#EBF3FF'};border:${isMockupReady ? '2px solid var(--royal)' : '1.5px dashed var(--royal)'};text-align:center">
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px">
        <div>
          <b style="font-size:15px;color:var(--navy);display:flex;align-items:center;gap:6px;text-align:left">${ic('shirt')}Mockup en Franela Oficial JUMA (${esc(g)})</b>
          <span style="font-size:12.5px;color:var(--muted);display:block;text-align:left">${isMockupReady ? '¡Mockup generado con éxito! Revísalo abajo y descárgalo cuando quieras.' : 'Toca «Generar» para ver el diseño en pantalla primero sin tener que descargarlo.'}</span>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="chip" data-toggle-mock-gender="${esc(uid)}:Hombre" aria-pressed="${g === 'Hombre'}" style="min-height:32px;padding:0 10px;font-size:12px;border:1.5px solid ${g === 'Hombre' ? '#2452C8' : '#B9C8E4'};background:${g === 'Hombre' ? '#2452C8' : '#fff'};color:${g === 'Hombre' ? '#fff' : '#0A1B3F'}">👦 Hombre</button>
          <button type="button" class="chip" data-toggle-mock-gender="${esc(uid)}:Mujer" aria-pressed="${g === 'Mujer'}" style="min-height:32px;padding:0 10px;font-size:12px;border:1.5px solid ${g === 'Mujer' ? '#2452C8' : '#B9C8E4'};background:${g === 'Mujer' ? '#2452C8' : '#fff'};color:${g === 'Mujer' ? '#fff' : '#0A1B3F'}">👧 Mujer</button>
        </div>
      </div>

      ${!isMockupReady ? `
        <div style="padding:22px 14px;background:#fff;border-radius:12px;border:1px solid #D2E3FC;margin-bottom:6px">
          <span class="ico-big" aria-hidden="true">${ic('shirt')}</span>
          <b style="font-size:15px;color:var(--navy);display:block">¿Quieres ver cómo queda en la franela oficial?</b>
          <p style="font-size:13.5px;color:var(--muted);margin:4px 0 16px">Al darle a Generar, se muestra primero aquí en pantalla y luego podrás descargarlo.</p>
          <button type="button" class="btn btn-blue" data-action-generate-mockup="${esc(uid)}" style="min-height:46px;font-size:14.5px;font-weight:800;padding:0 26px">
            ${ic('sparkles')}Generar Mockup (${esc(g)})
          </button>
        </div>
      ` : `
        <!-- SE MUESTRA EL MOCKUP EN PANTALLA PRIMERO -->
        <div style="margin-bottom:16px;box-shadow:0 8px 24px rgba(6,21,54,0.14);border-radius:14px;overflow:hidden;background:#0A1B3F;max-width:360px;margin-left:auto;margin-right:auto">
          ${previewDataUrl ? `<img src="${previewDataUrl}" alt="Mockup en Franela Oficial JUMA (${esc(g)})" style="width:100%;height:auto;display:block">` : carnetMockupHtml(rec, g)}
        </div>
        <!-- SOLO ASI LUEGO DE MOSTRARSE APARECE LA OPCION DE DESCARGAR -->
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
          <button type="button" class="btn btn-blue" data-dl-mockup-png="${esc(uid)}" data-gender="${esc(g)}" style="min-height:46px;font-size:14.5px;font-weight:800;padding:0 26px">
            ${ic('download')}Descargar Mockup (${esc(g)}) (PNG HD)
          </button>
        </div>
      `}
    </div>
  </div>`;
}

async function loadImageSafe(src) {
  if (!src) return null;
  try {
    if (src.startsWith('data:')) {
      const res = await fetch(src);
      const blob = await res.blob();
      return await createImageBitmap(blob);
    }
    const res = await fetch(src, { mode: 'cors', credentials: 'omit' });
    if (res.ok) {
      const blob = await res.blob();
      return await createImageBitmap(blob);
    }
  } catch (e) {}
  return new Promise((resolve) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = src;
  });
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawQrOnCanvas(ctx, payload, x, y, size) {
  try {
    if (typeof window !== 'undefined' && window.qrcode) {
      const qr = window.qrcode(0, 'M');
      qr.addData(payload);
      qr.make();
      const count = qr.getModuleCount();
      const cellSize = size / count;
      ctx.fillStyle = '#000000';
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.isDark(r, c)) {
            ctx.fillRect(Math.round(x + c * cellSize), Math.round(y + r * cellSize), Math.ceil(cellSize), Math.ceil(cellSize));
          }
        }
      }
      return true;
    }
  } catch (e) {}
  return false;
}

async function renderCarnetToCanvas(rec) {
  const info = getCarnetDisplayData(rec);
  const W = 900, H = 1420;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');

  /* Fondo degradado con esquinas redondeadas */
  ctx.save();
  roundRectPath(ctx, 0, 0, W, H, 56);
  ctx.clip();

  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, '#FFFFFF');
  bgGrad.addColorStop(0.36, '#FFFFFF');
  bgGrad.addColorStop(0.70, '#DCEBFF');
  bgGrad.addColorStop(1, '#7BAEF6');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  /* Cinta misionera de 5 colores en el borde superior */
  const cols = ['#D62828', '#1B8A4B', '#F1F5FB', '#F4B400', '#1849B6'];
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = cols[i];
    ctx.fillRect(i * (W / 5), 0, Math.ceil(W / 5), 14);
  }

  /* Cargar recursos gráficos (logo, foto de perfil, QR) */
  const [logoImg, avatarImg, qrImg] = await Promise.all([
    loadImageSafe('img/logo.png'),
    info.foto ? loadImageSafe(info.foto) : Promise.resolve(null),
    loadImageSafe(info.qrUrl)
  ]);

  /* Marca de agua central del logo JUMA */
  if (logoImg) {
    ctx.save();
    ctx.globalAlpha = 0.075;
    const wmW = 680;
    const wmH = wmW * (logoImg.height / logoImg.width);
    ctx.drawImage(logoImg, (W - wmW) / 2, 330, wmW, wmH);
    ctx.restore();

    /* Logo principal superior */
    const lgW = 350;
    const lgH = lgW * (logoImg.height / logoImg.width);
    ctx.drawImage(logoImg, (W - lgW) / 2, 48, lgW, lgH);
  }

  /* Foto circular del participante en el centro */
  const cx = W / 2, cy = 575, r = 205;
  ctx.save();
  ctx.shadowColor = 'rgba(8, 31, 92, 0.24)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 14, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#E8F1FF';
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  if (avatarImg) {
    const s = Math.min(avatarImg.width, avatarImg.height);
    const sx = (avatarImg.width - s) / 2;
    const sy = (avatarImg.height - s) / 2;
    ctx.drawImage(avatarImg, sx, sy, s, s, cx - r, cy - r, r * 2, r * 2);
  } else {
    ctx.fillStyle = '#1849B6';
    ctx.font = '900 160px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(info.shortNom.charAt(0), cx, cy);
  }
  ctx.restore();

  /* Textos: ROL, NOMBRE, C.I. */
  ctx.textAlign = 'center';
  ctx.fillStyle = '#123478';
  ctx.font = '800 35px "Segoe UI", Arial, sans-serif';
  ctx.fillText(info.rolUpper, W / 2, 855);

  ctx.fillStyle = '#071E54';
  let fontSize = 68;
  ctx.font = `900 ${fontSize}px "Segoe UI", Arial, sans-serif`;
  while (ctx.measureText(info.shortNom).width > W - 90 && fontSize > 38) {
    fontSize -= 3;
    ctx.font = `900 ${fontSize}px "Segoe UI", Arial, sans-serif`;
  }
  ctx.fillText(info.shortNom, W / 2, 935);

  ctx.fillStyle = '#123478';
  ctx.font = '700 41px "Segoe UI", Arial, sans-serif';
  ctx.fillText(info.subTxt, W / 2, 998);

  /* Onda azul real inferior */
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 1125);
  ctx.quadraticCurveTo(W * 0.52, 1185, W, 1085);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  const footGrad = ctx.createLinearGradient(0, 1085, W, H);
  footGrad.addColorStop(0, '#0F56C8');
  footGrad.addColorStop(1, '#083282');
  ctx.fillStyle = footGrad;
  ctx.fill();
  ctx.restore();

  /* Caja blanca con el Código QR abajo a la izquierda */
  const qrBoxX = 68, qrBoxY = 1142, qrBoxS = 224;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.25)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  roundRectPath(ctx, qrBoxX, qrBoxY, qrBoxS, qrBoxS, 28);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();

  const qrMargin = 16;
  const qrDrawn = drawQrOnCanvas(ctx, info.qrPayload, qrBoxX + qrMargin, qrBoxY + qrMargin, qrBoxS - qrMargin * 2);
  if (!qrDrawn && qrImg) {
    ctx.drawImage(qrImg, qrBoxX + 14, qrBoxY + 14, qrBoxS - 28, qrBoxS - 28);
  }

  /* Texto FAMILIA CONSOLATA - VENEZUELA abajo a la derecha */
  const rightCenterX = qrBoxX + qrBoxS + (W - (qrBoxX + qrBoxS)) / 2 - 10;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 38px "Segoe UI", Arial, sans-serif';
  ctx.fillText('FAMILIA CONSOLATA', rightCenterX, 1236);
  ctx.font = '800 35px "Segoe UI", Arial, sans-serif';
  ctx.fillText('- VENEZUELA -', rightCenterX, 1286);
  ctx.fillStyle = '#9ECAFF';
  ctx.font = '800 27px "Segoe UI", Arial, sans-serif';
  ctx.fillText('JUMA DUACA', rightCenterX, 1332);

  ctx.restore();
  return cv;
}

async function downloadCarnetPng(rec, mode = 'carnet', forcedGender = '') {
  const targetRec = rec || myProfile || { datos: form.d, foto: form.d.foto };
  const rol = userRole(targetRec);
  if (rol !== 'coordinador' && rol !== 'asesor' && rol !== 'participante') {
    showToast('Los visitantes y colaboradores no poseen carnet misionero.');
    return;
  }
  const info = getCarnetDisplayData(targetRec);
  const slug = info.shortNom.replace(/[^A-Z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'Misionero';
  const carnetCv = await renderCarnetToCanvas(targetRec);

  if (mode === 'mockup') {
    const g = forcedGender || carnetGenderOverride || info.gender;
    const isMujer = g === 'Mujer';
    const bgImg = await loadImageSafe(isMujer ? 'img/mockup-mujer.jpg' : 'img/mockup-hombre.jpg');
    if (bgImg) {
      const mCv = document.createElement('canvas');
      mCv.width = bgImg.width;
      mCv.height = bgImg.height;
      const mCtx = mCv.getContext('2d');
      mCtx.drawImage(bgImg, 0, 0);

      const bx = Math.round(bgImg.width * (isMujer ? 0.4222 : 0.4236));
      const by = Math.round(bgImg.height * (isMujer ? 0.5488 : 0.5425));
      const bw = Math.round(bgImg.width * (isMujer ? 0.1708 : 0.1694));
      const bh = Math.round(bgImg.height * (isMujer ? 0.2163 : 0.1878));

      mCtx.save();
      roundRectPath(mCtx, bx, by, bw, bh, 10);
      mCtx.clip();
      mCtx.drawImage(carnetCv, bx, by, bw, bh);
      const gloss = mCtx.createLinearGradient(bx, by, bx + bw, by + bh);
      gloss.addColorStop(0, 'rgba(255,255,255,0.22)');
      gloss.addColorStop(0.45, 'rgba(255,255,255,0)');
      gloss.addColorStop(1, 'rgba(255,255,255,0.08)');
      mCtx.fillStyle = gloss;
      mCtx.fillRect(bx, by, bw, bh);
      mCtx.restore();

      const a = document.createElement('a');
      a.href = mCv.toDataURL('image/png');
      a.download = `Mockup-Carnet-JUMA-${slug}.png`;
      a.click();
      return;
    }
  }

  const a = document.createElement('a');
  a.href = carnetCv.toDataURL('image/png');
  a.download = `Carnet-JUMA-${slug}.png`;
  a.click();
}

function sixMonthsAgoIso() {
  const n = new Date(); n.setDate(n.getDate() - 183);
  return n.getFullYear() + '-' + pad2(n.getMonth() + 1) + '-' + pad2(n.getDate());
}
/* Rol que se MUESTRA como etiqueta de una planilla. No da ningún permiso: los permisos
   vienen solo de roles/{correo} en Firestore (privRole) y de las reglas del servidor. */
function userRole(rec) {
  if (!rec) return 'participante';
  const em = String(rec.correo || (rec.datos && rec.datos.correo) || '').trim().toLowerCase();
  if (em && isMasterEmail(em)) return 'coordinador';
  const r = String(rec.rol || (rec.datos && rec.datos.rol) || (rec.datos && rec.datos.tipoRegistro) || '').trim().toLowerCase();
  if (r === 'coordinador' || r === 'asesor' || r === 'participante' || r === 'visitante' || r === 'colaborador') return r;
  return 'participante';
}
/* Rol del usuario con sesión iniciada: el privilegiado viene de Firestore; si no, el de su planilla sin permisos. */
function myRole() {
  if (privRole === 'admin') return 'coordinador';
  if (privRole === 'coordinador' || privRole === 'asesor') return privRole;
  return rolSinPermiso(myProfile ? userRole(myProfile) : 'participante');
}
function roleLabel(rol) {
  if (rol === 'coordinador') return 'Coordinador(a)';
  if (rol === 'asesor') return 'Asesor(a)';
  if (rol === 'visitante') return 'Visitante / Oyente';
  if (rol === 'colaborador') return 'Colaborador(a)';
  return 'Participante';
}
function roleBadgeHtml(rol) {
  if (rol === 'coordinador') return '<span style="display:inline-block;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:800;background:#E8F1FF;color:#0C2D74;border:1px solid #2452C8">★ Coordinador(a)</span>';
  if (rol === 'asesor') return '<span style="display:inline-block;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:800;background:#FFF3CD;color:#7A5200;border:1px solid #F5C518">◆ Asesor(a)</span>';
  if (rol === 'visitante') return '<span style="display:inline-block;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:800;background:#F1F5F9;color:#334155;border:1px solid #94A3B8">👁 Visitante</span>';
  if (rol === 'colaborador') return '<span style="display:inline-block;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:800;background:#FDF4FF;color:#86198F;border:1px solid #C084FC">🤝 Colaborador(a)</span>';
  return '<span style="display:inline-block;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:800;background:#E4F5EA;color:#14532D;border:1px solid #17824A">● Participante</span>';
}
function qrPayloadFor(rec) {
  const id = (rec && (rec.uid || rec.id)) || (currentUser && currentUser.uid) || ('juma-' + sha256(String((rec && rec.correo) || 'juma')).slice(0, 16));
  return 'JUMA:' + id;
}
/* ---------- QR de asistencia a pantalla completa (como en el prototipo v2) ----------
   El contenido del QR es siempre qrPayloadFor(rec): el mismo que lee el escáner del coordinador. */
function qrSVG(text) {
  try {
    const q = window.qrcode(0, 'M'); q.addData(text); q.make();
    const n = q.getModuleCount(); let r = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) r += `M${x} ${y}h1v1h-1z`;
    return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="Código QR de asistencia" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${r}" fill="#061536"/></svg>`;
  } catch (e) {
    return `<img src="${esc(qrImgUrl(text, 300))}" alt="Código QR de asistencia" style="display:block;width:100%;height:100%">`;
  }
}
function qrCardHtml(rec) {
  const info = getCarnetDisplayData(rec || {});
  return `<div class="qr-card">
    <div><b>Tu QR de asistencia</b><p>Tócalo para verlo en grande y que el coordinador lo escanee el domingo.</p></div>
    <button type="button" class="qr-btn" id="qr-btn" data-qr-open data-qr="${esc(info.qrPayload)}" data-qr-n="${esc(info.fullNom)}" data-qr-s="${esc(info.rolUpper + (info.subTxt ? ' · ' + info.subTxt : ''))}" aria-label="Ver mi código QR en grande">${qrSVG(info.qrPayload)}<span>${ic('expand')}Toca para ampliar</span></button>
  </div>`;
}
let qrWake = null, qrOrigen = null;
function qrPedirPantallaEncendida() {
  try { if (navigator.wakeLock && navigator.wakeLock.request) navigator.wakeLock.request('screen').then((w) => { qrWake = w; }).catch(() => {}); } catch (e) {}
}
function qrSoltarPantalla() { try { if (qrWake) qrWake.release(); } catch (e) {} qrWake = null; }
function qrFlip(desde, hasta) {
  const a = desde.getBoundingClientRect(), b = hasta.getBoundingClientRect();
  if (!a.width || !b.width) return 'none';
  return `translate(${a.left + a.width / 2 - (b.left + b.width / 2)}px, ${a.top + a.height / 2 - (b.top + b.height / 2)}px) scale(${a.width / b.width})`;
}
function openQR(btn, origen) {
  if (!btn) return;
  let ov = $('#qr-full');
  if (!ov) {
    ov = document.createElement('section');
    ov.id = 'qr-full'; ov.className = 'qr-full';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Código QR de asistencia');
    ov.addEventListener('click', (e) => { if (e.target.closest('[data-qr-close]')) closeQR(); });
    document.body.appendChild(ov);
  }
  qrOrigen = origen || btn.querySelector('svg, img') || btn;
  ov.innerHTML = `<button type="button" class="icon-btn x x-btn" data-qr-close aria-label="Cerrar código QR">${ic('x')}</button>
    <div><div class="qr-big">${qrSVG(btn.dataset.qr || '')}</div>
    <h2>${esc(btn.dataset.qrN || '')}</h2>
    <p>${esc(btn.dataset.qrS || '')}</p>
    <p><b style="color:var(--ink)">Muéstralo al coordinador para marcar tu asistencia.</b></p>
    <span class="tip">${ic('sun')}Sube el brillo de tu pantalla</span></div>`;
  ov.classList.add('on');
  const big = $('.qr-big', ov);
  if (!reduced() && big && big.animate && qrOrigen) {
    big.animate([{ transform: qrFlip(qrOrigen, big) }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.23,1,.32,1)' });
    ov.animate([{ backgroundColor: 'rgba(255,255,255,0)' }, { backgroundColor: '#fff' }], { duration: 260, easing: 'ease-out' });
  }
  qrPedirPantallaEncendida();
  setTimeout(() => { const x = $('[data-qr-close]', ov); if (x) x.focus(); }, 50);
}
function closeQR() {
  const ov = $('#qr-full'); if (!ov || !ov.classList.contains('on')) return;
  const volver = $('#qr-btn') || (qrOrigen && document.contains(qrOrigen) ? qrOrigen : null);
  const done = () => { ov.classList.remove('on'); ov.innerHTML = ''; qrSoltarPantalla(); if (volver && volver.focus) { try { volver.focus({ preventScroll: true }); } catch (e) {} } };
  const big = $('.qr-big', ov); const destino = qrOrigen && document.contains(qrOrigen) ? qrOrigen : null;
  if (!reduced() && big && destino && big.animate) {
    const an = big.animate([{ transform: 'none' }, { transform: qrFlip(destino, big) }], { duration: 240, easing: 'cubic-bezier(.4,0,1,1)' });
    ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-in' });
    an.onfinish = done;
  } else done();
}
/* Esc cierra primero el QR (sin cerrar el perfil que está debajo) y el foco no se escapa de la pantalla del QR */
window.addEventListener('keydown', (e) => {
  const ov = $('#qr-full'); if (!ov || !ov.classList.contains('on')) return;
  if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeQR(); }
  else if (e.key === 'Tab') { e.preventDefault(); const x = $('[data-qr-close]', ov); if (x) x.focus(); }
}, true);
document.addEventListener('visibilitychange', () => { const ov = $('#qr-full'); if (document.visibilityState === 'visible' && ov && ov.classList.contains('on')) qrPedirPantallaEncendida(); });
modalRoot.addEventListener('click', (e) => {
  const b = e.target.closest('[data-qr-open]');
  if (b) { e.preventDefault(); openQR(b); return; }
  const mini = e.target.closest('.j-carnet-qr');
  if (mini) { const qb = $('#qr-btn'); if (qb) { e.preventDefault(); openQR(qb, mini); } }
});
function qrImgUrl(payload, size = 260) {
  try {
    if (typeof window !== 'undefined' && window.qrcode) {
      const qr = window.qrcode(0, 'M');
      qr.addData(payload);
      qr.make();
      return qr.createDataURL(Math.max(3, Math.floor(size / 30)), 4);
    }
  } catch (e) {}
  return 'https://api.qrserver.com/v1/create-qr-code/?size=' + size + 'x' + size + '&margin=10&ecc=M&data=' + encodeURIComponent(payload);
}
function asistenciasUltimos6Meses(rec) {
  const corte = sixMonthsAgoIso();
  const arr = Array.isArray(rec && rec.asistencias) ? rec.asistencias : [];
  return arr.filter((a) => a && a.fecha && String(a.fecha) >= corte).sort((a, b) => String(b.fecha || '').localeCompare(String(a.fecha || '')));
}

function downloadPlanillaHtml(src, recFull) {
  const d = src || form.d;
  const rec = recFull || myProfile || { datos: d, correo: d.correo };
  const qrData = qrPayloadFor(rec);
  const qrSrc = qrImgUrl(qrData, 220);
  const rolTxt = roleLabel(userRole(rec));
  const fotoHtml = d.foto ? `<img src="${esc(d.foto)}" alt="Foto de perfil" style="width:96px;height:96px;border-radius:50%;object-fit:cover;border:3px solid #2452C8;display:block">` : '';
  const html = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Planilla JUMA</title><style>body{font-family:Arial,sans-serif;max-width:720px;margin:32px auto;color:#0A1B3F;padding:0 16px}h1{color:#0C2D74;margin-bottom:4px}h2{font-size:14px;color:#3A4F75;margin-top:0;font-weight:normal}.top{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;padding-bottom:16px;border-bottom:2px solid #2452C8}table{width:100%;border-collapse:collapse;margin-top:20px}td{padding:10px 8px;border-bottom:1px solid #D3DEF0;font-size:15px}td:first-child{width:38%;font-weight:bold;color:#2452C8}.qrbox{text-align:center;padding:10px;border:1.5px solid #D3DEF0;border-radius:12px}</style></head><body><div class="top"><div style="display:flex;align-items:center;gap:16px">' + fotoHtml + '<div><h1>Perfil de inscripción misionero</h1><h2>Instituto Misioneros de la Consolata Barquisimeto · JUMA Duaca</h2><p style="margin:6px 0 0;font-weight:bold;color:#2452C8">Rol: ' + esc(rolTxt) + '</p></div></div><div class="qrbox"><img src="' + esc(qrSrc) + '" alt="QR Asistencia" width="130" height="130"><div style="font-size:11px;color:#3A4F75;margin-top:4px">QR de Asistencia JUMA</div></div></div><table>' + summaryRows(d).map((r) => '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>').join('') + '</table></body></html>';
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = 'Planilla-JUMA-' + ((d.apellidos || d.nombres || 'inscripcion').trim().replace(/[^A-Za-z0-9]+/g, '-')) + '.html'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function formHtml() {
  const st = form.step, d = form.d;
  if (form.done) {
    const isVis = d.tipoRegistro === 'visitante';
    if (isVis) {
      return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="pl-t">
        <div class="sheet">
          ${sheetHead('Instituto Misioneros de la Consolata · Barquisimeto', 'Registro de Visitante / Colaborador', 'pl-t')}
          <div style="padding:clamp(24px,4vw,44px);text-align:center">
            <div class="u-badge" style="background:#E4F5EA;color:#14532D;margin-bottom:14px">✔ Registro completado con éxito</div>
            <div style="display:flex;justify-content:center;margin-bottom:14px">
              ${d.foto ? `<img src="${esc(d.foto)}" alt="" style="width:84px;height:84px;border-radius:50%;object-fit:cover;border:3px solid var(--royal)">` : ''}
            </div>
            <h3 class="h-display h-lg" style="margin:0 0 10px">¡Bienvenido(a) a la comunidad, ${esc((d.nombres || '').trim().split(' ')[0] || 'amigo(a)')}!</h3>
            <p class="body" style="margin:0 auto 20px;max-width:54ch">Tu registro como <b>${esc(d.categoriaVisitante || 'Visitante / Colaborador')}</b> ha quedado guardado. Ya puedes interactuar en el chat y estar al tanto de las actividades de JUMA Duaca.</p>
            <div style="display:flex;justify-content:center;gap:12px;margin-top:20px;flex-wrap:wrap">
              <button type="button" class="btn btn-blue" data-go-profile>Ir a mi perfil</button>
              <button type="button" class="btn btn-soft" data-open-chat>${ic('msg')}Abrir chat</button>
              <button type="button" class="btn btn-soft" data-close>Cerrar</button>
            </div>
          </div>
        </div>
      </div>`;
    }
    const wa = waNums();
    const recDone = myProfile || { datos: d, foto: d.foto, correo: d.correo, nombre: ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() };
    return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="pl-t"><div class="sheet">${sheetHead('Instituto Misioneros de la Consolata · Barquisimeto', 'Registro y Carnet Misionero', 'pl-t')}<div style="padding:clamp(24px,4vw,44px)"><div class="u-badge" style="background:#E4F5EA;color:#14532D;margin-bottom:12px">✔ Cuenta, planilla y carnet listos</div><div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:16px">${d.foto ? `<img src="${esc(d.foto)}" alt="" style="width:72px;height:72px;border-radius:50%;object-fit:cover;border:3px solid var(--royal)">` : ''}<h3 class="h-display h-lg" style="margin:0">¡Bienvenido(a) a JUMA, ${esc((d.nombres || '').trim().split(' ')[0] || 'misionero')}!</h3></div><p class="body" style="margin:0 0 18px;max-width:58ch">${form.saved ? 'Tu registro, tu planilla y tu Carnet Misionero con Código QR ya quedaron guardados en la nube de JUMA. ' : '<b>Atención:</b> no se pudo confirmar el guardado en la nube (revisa tu internet). Envía tu planilla por WhatsApp con los botones de abajo para que no se pierda. '}Aquí puedes ver cómo queda tu carnet en el mockup y descargarlo en alta calidad:</p>${carnetInteractiveSectionHtml(recDone, 'done')}<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:22px"><button type="button" class="btn btn-blue" data-go-profile>Ir a mi perfil misionero</button>${wa.map((n) => `<a class="btn btn-soft" target="_blank" rel="noopener" href="https://wa.me/${n}?text=${encodeURIComponent(planillaTexto())}">Enviar planilla por WhatsApp (${esc(waLabel(n))})</a>`).join('')}<button type="button" class="btn btn-soft" data-dl>Descargar planilla</button><button type="button" class="btn btn-soft" data-close>Cerrar</button></div></div></div></div>`;
  }
  const isVisitante = d.tipoRegistro === 'visitante';
  const names = isVisitante ? ['Visitante / Colaborador'] : ['Cuenta y datos', 'Representante', 'Salud', 'Confirmar'];
  const prog = isVisitante
    ? `<div class="on"><i aria-hidden="true"></i><span>Registro de Visitante / Colaborador</span></div>`
    : names.map((l, i) => `<div class="${i + 1 === st ? 'on' : (i + 1 < st ? 'ok' : '')}"><i aria-hidden="true"></i><span>${l}</span></div>`).join('');
  let body = '';
  if (st === 1) {
    const loginBanner = !currentUser ? `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 16px;margin-bottom:20px;border-radius:12px;background:var(--mist);font-size:14.5px"><span>¿Ya te registraste antes en la app?</span><button type="button" class="btn btn-soft btn-sm" data-switch-login style="min-height:36px;padding:0 14px;background:#fff">Iniciar sesión</button></div>` : `<div style="padding:12px 16px;margin-bottom:20px;border-radius:12px;background:#E4F5EA;color:#14532D;font-size:14.5px;font-weight:700">Sesión activa como ${esc(currentUser.email)} · Actualizando tu planilla</div>`;
    const googleQuickBtn = !currentUser ? `<div style="margin-bottom:14px"><button type="button" class="btn btn-soft btn-sm" data-google-form style="width:100%;background:#fff;border:1.5px solid var(--line);display:flex;align-items:center;justify-content:center;gap:10px"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg><span>Conectar con mi cuenta de Google</span></button></div>` : '';
    const tipoSelector = !form.isUpdate ? `
      <div style="margin-bottom:18px;padding:12px 14px;border-radius:14px;background:#F0F4FA;border:1.5px solid var(--line)">
        <span style="display:block;font-size:12.5px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:var(--navy);margin-bottom:8px">¿Cómo deseas registrarte?</span>
        <div style="display:flex;gap:10px;flex-wrap:wrap">
          <button type="button" class="chip" data-chip="tipoRegistro" data-v="participante" aria-pressed="${!isVisitante}" style="flex:1 1 140px;min-height:42px;border:2px solid ${!isVisitante ? '#2452C8' : '#B9C8E4'};background:${!isVisitante ? '#2452C8' : '#fff'};color:${!isVisitante ? '#fff' : '#0A1B3F'};font-weight:700">👦 Joven Misionero</button>
          <button type="button" class="chip" data-chip="tipoRegistro" data-v="visitante" aria-pressed="${isVisitante}" style="flex:1 1 140px;min-height:42px;border:2px solid ${isVisitante ? '#2452C8' : '#B9C8E4'};background:${isVisitante ? '#2452C8' : '#fff'};color:${isVisitante ? '#fff' : '#0A1B3F'};font-weight:700">🤝 Visitante / Colaborador</button>
        </div>
      </div>
    ` : '';
    const accountFields = `<div style="width:100%;padding:16px 18px;margin-bottom:14px;border-radius:14px;background:#fff;border:1.5px solid var(--line)"><div style="font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--royal);margin-bottom:12px">Datos de tu cuenta en la App</div>${googleQuickBtn}<div style="display:flex;flex-wrap:wrap;gap:16px">${inputHtml('correo', 'Correo electrónico *', 'email', 'email', '', 'tucorreo@ejemplo.com')}${!currentUser ? inputHtml('password', 'Contraseña para la app * (mín. 6 caracteres)', 'password', 'new-password', '', 'Mínimo 6 caracteres') : ''}</div></div>`;
    const photoField = `<div style="width:100%;padding:16px 18px;margin-bottom:14px;border-radius:14px;background:${d.foto ? '#F2FAF5' : '#FFFDF5'};border:2px solid ${d.foto ? '#17824A' : '#F5C518'};display:flex;flex-wrap:wrap;align-items:center;gap:16px">
      <div style="width:82px;height:82px;border-radius:50%;background:var(--mist);border:3px solid ${d.foto ? '#17824A' : 'var(--royal)'};display:flex;align-items:center;justify-content:center;overflow:hidden;flex:0 0 auto">
        ${d.foto ? `<img src="${esc(d.foto)}" alt="Tu foto de perfil" style="width:100%;height:100%;object-fit:cover">` : `<span style="color:var(--royal)" aria-hidden="true">${ic('camera', 'ic-xl')}</span>`}
      </div>
      <div style="flex:1 1 220px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
          <b style="font-size:16px;color:var(--ink)">Foto para tu Perfil e Identificación * (Obligatoria)</b>
          <span style="padding:2px 9px;border-radius:99px;font-size:11.5px;font-weight:800;background:${d.foto ? '#E4F5EA;color:#14532D' : '#FCE8E7;color:#8A1C1C'}">${d.foto ? '✔ Foto cargada' : 'Requerida para continuar'}</span>
        </div>
        <p style="margin:4px 0 10px;font-size:13.5px;color:var(--muted)">Esta foto identificará tu perfil en la comunidad JUMA. Puedes tomarte una foto en vivo o elegir una de tu galería.</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
          <button type="button" class="btn btn-blue btn-sm" data-start-selfie="form" style="min-height:40px;padding:0 14px">${ic('camera')}Tomarme una foto</button>
          <label class="btn btn-soft btn-sm" style="min-height:38px;padding:0 14px;cursor:pointer;margin:0">${ic('image')}<span>${d.foto ? 'Cambiar de galería' : 'Usar de la galería'}</span><input type="file" accept="image/*" id="f-avatar" style="display:none"></label>
          <input type="file" accept="image/*" capture="user" id="f-avatar-cam" style="display:none">
          ${d.foto ? `<button type="button" class="btn btn-danger btn-sm" data-rm-avatar style="min-height:38px;padding:0 12px">Quitar</button>` : ''}
        </div>
      </div>
      ${selfieBoxHtml('form')}
    </div>`;

    if (isVisitante) {
      const catChips = ['Hermana Religiosa', 'Representante / Familiar', 'Sacerdote / Asesor', 'Colaborador(a)', 'Visitante / Oyente'];
      body = loginBanner + tipoSelector + `
        <h3 class="h-display h-md">Registro de Visitante / Colaborador</h3>
        <p class="body" style="margin:8px 0 16px;font-size:15px">Registro simplificado para hermanas religiosas, sacerdotes, representantes y miembros que acompañan a JUMA Duaca.</p>
        ${accountFields}
        ${photoField}
        <div style="width:100%;padding:14px 16px;margin-bottom:14px;border-radius:14px;background:#fff;border:1.5px solid var(--line)">
          <span class="flabel" style="margin-bottom:8px">¿Cuál es tu rol o vínculo con la comunidad?</span>
          <div style="display:flex;flex-wrap:wrap;gap:8px">${chips('categoriaVisitante', catChips)}</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:16px">
          ${inputHtml('nombres', 'Nombres *', 'text', 'given-name')}
          ${inputHtml('apellidos', 'Apellidos *', 'text', 'family-name')}
          ${inputHtml('cedula', 'Cédula de identidad *', 'text', '', '', 'Ej.: 12.345.678')}
          ${inputHtml('nac', 'Fecha de nacimiento (opcional)', 'date', 'bday')}
          ${inputHtml('celular', 'Teléfono / Celular de contacto', 'tel', 'tel')}
        </div>
      `;
    } else {
      const sexoField = `<div class="fld" style="flex:1 1 220px"><span class="flabel">Sexo (para el diseño del mockup de tu carnet) *</span><div style="display:flex;gap:10px">${chips('sexo', ['Hombre', 'Mujer'])}</div></div>`;
      body = loginBanner + tipoSelector + '<h3 class="h-display h-md">Tus datos personales y foto de carnet</h3><p class="body" style="margin:8px 0 18px;font-size:15px">Con estos datos creamos tu perfil, tu planilla y tu Carnet Misionero en JUMA. Los campos con * son obligatorios.</p>' + accountFields + photoField + '<div style="display:flex;flex-wrap:wrap;gap:18px;margin-top:14px">' + sexoField + FLD[1].map((f) => f[0] === '@edad' ? `<div class="fld"><span class="flabel">Edad</span><div class="fake num" id="edad-box">${edadDe() ? edadDe() + ' años' : 'Se calcula sola'}</div></div>` : inputHtml(f[0], f[1], f[2], f[3], f[4], f[5])).join('') + '</div>';
    }
  } else if (st === 2) {
    const intro = `<h3 class="h-display h-md">Representante</h3><p class="body" style="margin:8px 0 24px;font-size:15px">${esMenor() ? 'Eres menor de edad: necesitamos los datos de tu representante.' : 'Si eres menor de edad, completa los datos de tu representante.'}</p>`;
    body = intro + '<div style="display:flex;flex-wrap:wrap;gap:18px">' + FLD[2].map((f) => inputHtml(f[0], f[1], f[2], f[3], f[4])).join('') + '</div>';
  } else if (st === 3) {
    body = `<h3 class="h-display h-md">Perfil de salud</h3><p class="body" style="margin:8px 0 24px;font-size:15px">Para cuidarte en retiros y actividades. Esta información es confidencial.</p>
<div class="qlabel">Grupo sanguíneo</div><div style="display:flex;flex-wrap:wrap;gap:10px;margin:10px 0 26px">${chips('sangre', ['A+','A-','B+','B-','AB+','AB-','O+','O-'])}</div>
<div class="qlabel">¿Padeces alguna enfermedad?</div><div style="display:flex;gap:10px;margin:10px 0 14px">${chips('enf', ['Sí','No'])}</div>${d.enf === 'Sí' ? `<div style="margin-bottom:22px">${inputHtml('enfCual', '¿Cuál?')}</div>` : ''}
<div class="qlabel" style="margin-top:14px">¿Tomas algún medicamento?</div><div style="display:flex;gap:10px;margin:10px 0 14px">${chips('med', ['Sí','No'])}</div>${d.med === 'Sí' ? `<div style="margin-bottom:22px">${inputHtml('medCual', '¿Cuál?')}</div>` : ''}
<div class="qlabel" style="margin:14px 0 12px">Alergias</div><div style="display:flex;flex-wrap:wrap;gap:18px">${inputHtml('alMed', 'Medicamentos')}${inputHtml('alAli', 'Alimentos')}${inputHtml('alOtros', 'Otras')}<div class="fld w"><label for="f-obs">Observaciones</label><textarea id="f-obs" data-k="obs" rows="3">${esc(d.obs || '')}</textarea></div></div>`;
  } else {
    const previewRec = { datos: d, foto: d.foto, correo: d.correo, nombre: ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() };
    body = `<h3 class="h-display h-md">Revisa tu Carnet y confirma tu registro</h3><p class="body" style="margin:8px 0 18px;font-size:15px">Verifica cómo luce tu Carnet Misionero y que todos tus datos estén bien antes de guardar.</p>
    <div style="margin-bottom:20px;padding:16px;border-radius:16px;background:#F2F7FF;border:1.5px solid #B9C8E4;text-align:center">
      <b style="display:flex;align-items:center;gap:6px;font-size:14.5px;color:var(--navy);margin-bottom:10px">${ic('idcard')}Vista previa de tu Carnet Misionero:</b>
      ${carnetCardOnlyHtml(previewRec, false)}
    </div>
    <dl style="margin:0;background:#fff;border:1px solid var(--line);border-radius:14px;padding:6px 22px">${summaryRows().map((r) => `<div style="display:flex;flex-wrap:wrap;gap:4px 18px;padding:12px 0;border-bottom:1px solid var(--mist)"><dt style="flex:0 0 190px;font-size:14px;font-weight:700;color:var(--royal)">${esc(r[0])}</dt><dd style="margin:0;flex:1 1 200px;min-width:0;font-size:15px;overflow-wrap:anywhere">${esc(r[1])}</dd></div>`).join('')}</dl>
<label style="display:flex;gap:14px;align-items:flex-start;margin-top:22px;padding:18px 20px;border-radius:14px;background:var(--mist);font-size:15px;line-height:1.55;cursor:pointer"><input type="checkbox" id="f-consent" ${form.consent ? 'checked' : ''} style="flex:0 0 auto;width:22px;height:22px;margin:2px 0 0"><span>Confirmo que los datos son verdaderos y, si soy menor de edad, que mi representante conoce y autoriza mi participación en JUMA.</span></label>
<div style="margin-top:16px;padding:14px 18px;border-radius:12px;background:#FFF8E1;border:1.5px solid #F5C518;color:#5C4300;font-size:14.5px;line-height:1.5"><b>⏳ Importante:</b> Al pulsar el botón de registro, este proceso puede tardar un momento según tu conexión a internet. <b>Por favor espera y no cierres la planilla</b> hasta ver la confirmación.</div>`;
  }
  const sendingBanner = form.sending ? `<div role="status" style="margin:18px 0 0;padding:16px 18px;border-radius:12px;background:#E8F1FF;border:1.5px solid var(--royal);color:var(--navy);font-size:15px;font-weight:700;line-height:1.5">⏳ Guardando tu registro en JUMA… Este proceso puede tardar unos momentos, por favor espera y no cierres la planilla.</div>` : '';
  const bottomActionButtons = isVisitante ? `
    <div style="display:flex;justify-content:flex-end;gap:12px;margin-top:30px">
      <button type="button" class="btn btn-blue" data-submit ${form.sending ? 'disabled' : ''}>${form.sending ? 'Guardando… Por favor espera' : ic('check') + 'Guardar mi registro de Visitante / Colaborador'}</button>
    </div>
  ` : `
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:30px">
      <div>${st > 1 && !form.sending ? '<button type="button" class="btn btn-soft" data-back>Atrás</button>' : ''}</div>
      <div>${st < 4 ? '<button type="button" class="btn btn-blue" data-next>Siguiente</button>' : `<button type="button" class="btn btn-blue" data-submit ${form.sending ? 'disabled' : ''}>${form.sending ? 'Guardando… Por favor espera' : (form.isUpdate ? 'Guardar cambios' : 'Registrarme y generar mi carnet')}</button>`}</div>
    </div>
  `;
  return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="pl-t"><div class="sheet">${sheetHead('Instituto Misioneros de la Consolata · Barquisimeto', form.isUpdate ? 'Actualizar mi planilla' : (isVisitante ? 'Registro de Visitante / Colaborador' : 'Registro e inscripción misionera'), 'pl-t')}<div style="padding:clamp(22px,4vw,40px)">${prog}${body}${sendingBanner}${form.err ? `<p role="alert" style="margin:20px 0 0;padding:14px 18px;border-radius:10px;background:#FCE8E7;color:#8A1C1C;font-size:15px;font-weight:700">${esc(form.err)}</p>` : ''}${bottomActionButtons}</div></div></div>`;
}

function openForm(editExisting = false) {
  form.step = 1; form.done = false; form.err = ''; form.consent = false; form.saved = false;
  if (editExisting && myProfile && myProfile.datos) {
    form.d = clone(myProfile.datos);
    if (!form.d.foto && myProfile.foto) form.d.foto = myProfile.foto;
    form.isUpdate = true;
    form.consent = true;
  } else if (currentUser && perfilEnNube && myProfile && myProfile.datos && !editExisting) {
    openAuthModal(); return;
  } else {
    form.isUpdate = false;
    if (currentUser && currentUser.email) form.d.correo = currentUser.email;
  }
  openModal(formHtml());
}
function repaintForm() { modalRoot.innerHTML = formHtml(); const ov = $('.overlay', modalRoot); if (ov) { ov.style.animation = 'none'; const sh = $('.sheet', modalRoot); if (sh) sh.style.animation = 'none'; } }

/* Utilidad para evitar esperas largas si la señal de internet está lenta */
const withTimeout = (p, ms = 5000) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

/* Guardar y leer planilla en Firestore + LocalStorage (respuesta instantánea) */
async function saveRegistration() {
  const d = clone(form.d);
  const email = String(d.correo || '').trim().toLowerCase();
  const pass = String(d.password || '');
  delete d.password;
  if (d.correo) d.correo = email;

  if (fb && fb.auth && !currentUser && email && pass) {
    try {
      const cred = await withTimeout(fb.au.createUserWithEmailAndPassword(fb.auth, email, pass), 8000);
      currentUser = cred.user;
    } catch (err) {
      if (err && (err.code === 'auth/email-already-in-use' || /already-in-use/i.test(err.message || ''))) {
        try {
          const cred = await withTimeout(fb.au.signInWithEmailAndPassword(fb.auth, email, pass), 8000);
          currentUser = cred.user;
        } catch (e2) {
          throw new Error('Ese correo ya está registrado. Escribe tu contraseña correcta o entra en «Iniciar sesión».');
        }
      } else if (err && /weak-password/i.test(err.code || '')) {
        throw new Error('La contraseña debe tener al menos 6 caracteres.');
      } else if (err && /invalid-email/i.test(err.code || '')) {
        throw new Error('El correo electrónico no es válido.');
      } else {
        throw new Error('No se pudo crear tu cuenta en este momento. Revisa tu conexión a internet e intenta de nuevo.');
      }
    }
    if (currentUser) {
      try { localStorage.removeItem('juma-is-logged-out'); } catch (e) {}
      if (fb.au.updateProfile) fb.au.updateProfile(currentUser, { displayName: ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() }).catch(() => {});
      if (fb.au.sendEmailVerification && !currentUser.emailVerified) fb.au.sendEmailVerification(currentUser).catch(() => {});
    }
  }
  /* Con sesión: la planilla se guarda en inscripciones/{uid} (uid real de Firebase).
     Sin sesión (sin correo/contraseña): se guarda como registro nuevo con id «juma-…», como antes. */
  const uid = currentUser ? currentUser.uid : ('juma-' + sha256(email || ((d.nombres || '') + (d.celular || ''))).slice(0, 20));
  /* Con sesión, el correo de la planilla es siempre el de la cuenta (las reglas lo exigen) */
  const correoCuenta = currentUser && currentUser.email ? String(currentUser.email).trim().toLowerCase() : email;
  d.correo = correoCuenta || d.correo;
  const isVisitante = d.tipoRegistro === 'visitante';
  const esActualizacion = !!(currentUser && perfilEnNube && myProfile && (myProfile.uid === uid || myProfile.id === uid));

  const rec = {
    id: uid,
    uid,
    correo: correoCuenta,
    nombre: ((d.nombres || '') + ' ' + (d.apellidos || '')).trim(),
    cedula: d.cedula || '',
    sexo: d.sexo || detectGender({ datos: d }),
    foto: d.foto || '',
    fotoCarnetOk: true,
    tipoRegistro: isVisitante ? 'visitante' : 'participante',
    categoriaVisitante: d.categoriaVisitante || '',
    celular: d.celular || '',
    edad: edadDe(d),
    esMenor: esMenor(d),
    parroquia: d.parroquia || '',
    sangre: d.sangre || '',
    repNombre: d.repNombre || '',
    repCelular: d.repCelular || '',
    datos: d,
    resumen: summaryRows(d).map((r) => r[0] + ': ' + r[1]).join('\n'),
    actualizado: new Date().toISOString()
  };
  /* El rol y las asistencias nunca se escriben desde la planilla (las reglas lo impiden): solo al crear
     se pone un rol SIN permisos; coordinador/asesor lo asigna la cuenta maestra en roles/{correo} y las
     asistencias las registran los coordinadores con el QR. */
  if (!esActualizacion) {
    rec.rol = isVisitante ? (d.categoriaVisitante === 'Colaborador(a)' ? 'colaborador' : 'visitante') : 'participante';
  }
  const local = Object.assign({}, myProfile || {}, rec);
  if (currentUser) {
    myProfile = local;
    guardarPerfilLocal();
  }

  let cloudSaved = false;
  if (fb && fb.db) {
    try {
      const datosNube = Object.assign({}, rec);
      if (!esActualizacion) datosNube.creado = fb.serverTimestamp();
      await withTimeout(fb.setDoc(fb.doc(fb.db, 'inscripciones', uid), datosNube, { merge: true }), 6000);
      cloudSaved = true;
      if (currentUser) {
        perfilEnNube = true;
        upsertMiembro();
        iniciarEscuchasDeMiembro();
      }
    } catch (e) {
      cloudSaved = false;
    }
  }
  if (currentUser) {
    /* handleUser (lanzado al crear la cuenta) puede borrar el perfil recién guardado: se espera y se restaura */
    try { await handlePromise; } catch (e) {}
    if (!myProfile) { myProfile = local; guardarPerfilLocal(); }
    if (cloudSaved) perfilEnNube = true;
    try { if (cloudSaved) localStorage.removeItem('juma-pendiente-' + currentUser.uid); else localStorage.setItem('juma-pendiente-' + currentUser.uid, '1'); } catch (e) {}
  }
  updateAuthUI();
  return cloudSaved;
}
/* Si la planilla se llenó sin internet (o falló el envío), se sube sola cuando haya conexión */
async function subirPerfilPendiente(u) {
  if (!u || perfilEnNube || !fb || !fb.db) return;
  let pend = false; try { pend = localStorage.getItem('juma-pendiente-' + u.uid) === '1'; } catch (e) {}
  const loc = leerPerfilLocal(u.uid);
  if (!pend || !loc) return;
  try {
    const datos = Object.assign({}, loc, { id: u.uid, uid: u.uid, correo: String(u.email || loc.correo || '').trim().toLowerCase(), creado: fb.serverTimestamp() });
    datos.rol = ['visitante', 'colaborador'].includes(loc.rol) ? loc.rol : 'participante';
    await withTimeout(fb.setDoc(fb.doc(fb.db, 'inscripciones', u.uid), datos, { merge: true }), 6000);
    perfilEnNube = true; myProfile = Object.assign({}, loc, { id: u.uid });
    localStorage.removeItem('juma-pendiente-' + u.uid);
    upsertMiembro(); iniciarEscuchasDeMiembro();
  } catch (e) {}
}

/* Busca una planilla ya cargada (solo coordinadores tienen la lista completa) o la copia propia. */
function findProfileRecord(uid, email) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanUid = String(uid || '').trim();
  const match = (allInscripciones || []).find((x) => {
    if (!x) return false;
    if (cleanUid && (x.id === cleanUid || x.uid === cleanUid)) return true;
    const xEmail = String(x.correo || (x.datos && x.datos.correo) || '').trim().toLowerCase();
    return !!(cleanEmail && xEmail && xEmail === cleanEmail && x.uid === cleanUid);
  });
  if (match) return match;
  if (cleanUid) return leerPerfilLocal(cleanUid);
  return null;
}

/* Carga el perfil propio desde inscripciones/{uid}. Si no existe pero hay una planilla antigua con el
   mismo correo (ids «juma-…»), la copia a inscripciones/{uid} sin tocar la antigua. */
async function loadUserProfile(user) {
  if (!user) return null;
  const uid = user.uid;
  const email = String(user.email || '').trim().toLowerCase();
  const local = leerPerfilLocal(uid);
  if (local && !myProfile) { myProfile = local; updateAuthUI(); }
  if (!fb || !fb.db) return myProfile;
  try {
    const snap = await withTimeout(fb.getDoc(fb.doc(fb.db, 'inscripciones', uid)), 6000);
    if (snap.exists()) {
      myProfile = Object.assign({ id: snap.id }, snap.data());
      myProfile.uid = myProfile.uid || uid;
      perfilEnNube = true;
      guardarPerfilLocal();
      return myProfile;
    }
  } catch (e) {
    return myProfile; // sin conexión: se usa la copia local solo para mostrar
  }
  perfilEnNube = false;
  myProfile = null;
  if (email && user.emailVerified) {
    try {
      const q = fb.query(fb.collection(fb.db, 'inscripciones'), fb.where('correo', '==', email), fb.limit(1));
      const qs = await withTimeout(fb.getDocs(q), 6000);
      if (!qs.empty) {
        const legacy = Object.assign({}, qs.docs[0].data());
        const legacyId = qs.docs[0].id;
        const copia = Object.assign({}, legacy, {
          id: uid,
          uid,
          correo: email,
          rol: rolSinPermiso(legacy.rol || (legacy.datos && legacy.datos.tipoRegistro)),
          asistencias: Array.isArray(legacy.asistencias) ? legacy.asistencias : [],
          migradoDe: legacyId,
          migradoEn: new Date().toISOString(),
          actualizado: new Date().toISOString()
        });
        await withTimeout(fb.setDoc(fb.doc(fb.db, 'inscripciones', uid), copia, { merge: true }), 6000);
        myProfile = copia;
        perfilEnNube = true;
        guardarPerfilLocal();
        return myProfile;
      }
    } catch (e) {}
  }
  return null;
}

/* Lee el rol con permisos desde Firestore: roles/{correo}. Solo cuentas con correo verificado. */
async function loadPrivRole(user) {
  privRole = '';
  if (!user || !user.email) return '';
  const email = String(user.email).trim().toLowerCase();
  if (user.emailVerified && email === ADMIN) { privRole = 'admin'; return privRole; }
  if (!user.emailVerified || !fb || !fb.db) return '';
  try {
    const snap = await withTimeout(fb.getDoc(fb.doc(fb.db, 'roles', email)), 6000);
    if (snap.exists()) {
      const r = String((snap.data() || {}).rol || '').toLowerCase();
      if (r === 'coordinador' || r === 'asesor') privRole = r;
    }
  } catch (e) {}
  return privRole;
}

/* Vigila roles/{correo} en vivo: si la Cuenta Maestra habilita a alguien con la sesión abierta,
   el rango y el menú de coordinador aparecen al instante (sin cerrar sesión). */
let rolUnsub = null;
function vigilarRol(user) {
  if (rolUnsub) { try { rolUnsub(); } catch (e) {} rolUnsub = null; }
  if (!user || !user.email || !user.emailVerified || !fb || !fb.db || !fb.onSnapshot) return;
  const email = String(user.email).trim().toLowerCase();
  if (email === ADMIN) return;
  const uidAct = user.uid;
  try {
    rolUnsub = fb.onSnapshot(fb.doc(fb.db, 'roles', email), (snap) => {
      if (!currentUser || currentUser.uid !== uidAct) return;
      let r = '';
      if (snap.exists()) {
        const v = String((snap.data() || {}).rol || '').toLowerCase();
        if (v === 'coordinador' || v === 'asesor') r = v;
      }
      if (!r && privRole && privRole !== 'admin' && !snap.exists()) {
        /* rol quitado por la Cuenta Maestra: respetar el rol antiguo si lo hay */
        r = rolAntiguo(email, perfilEnNube ? myProfile : null) || '';
      }
      if (r === privRole) return;
      privRole = r;
      updateAuthUI();
      if (isMemberUI()) { iniciarEscuchasDeMiembro(); upsertMiembro(); }
      if (coordUI()) { showFab(); loadAllInscripciones(); if (typeof syncEncuestaCoordVotos === 'function') syncEncuestaCoordVotos(); }
      else if (typeof pararEncuestaCoordVotos === 'function') pararEncuestaCoordVotos();
      try { if (document.querySelector('.p-modal')) openAuthModal(); } catch (e) {}
      try { refreshBadges(); } catch (e) {}
      if (currentSection === 'encuestas' && typeof renderEncuestasView === 'function') renderEncuestasView();
      if (currentSection === 'adviento' && typeof renderAdvientoView === 'function') renderAdvientoView();
    }, () => {});
  } catch (e) {}
}

/* ===================== presencia: punto verde cuando la app está abierta ===================== */
let presenciaMap = new Map(); // uid -> ms del último latido con la app abierta
let presenciaTimer = 0, presenciaUnsub = null;
const PRESENCIA_MAX_MS = 4 * 60 * 1000;
function estaEnLinea(uid) { const t = presenciaMap.get(uid); return !!t && Date.now() - t < PRESENCIA_MAX_MS; }
/* Pinta el punto verde en los elementos con data-pres, sin volver a dibujar la lista */
function repintarEnLinea() {
  document.querySelectorAll('[data-pres]').forEach((el) => el.classList.toggle('en-linea', estaEnLinea(el.dataset.pres)));
}
async function latidoPresencia(activo) {
  if (!currentUser || !fb || !fb.db || !isMemberUI()) return;
  try { await withTimeout(fb.setDoc(fb.doc(fb.db, 'presencia', currentUser.uid), { uid: currentUser.uid, activo: !!activo, visto: fb.serverTimestamp() }, { merge: true }), 5000); } catch (e) {}
}
function iniciarPresencia() {
  if (presenciaTimer || !currentUser || !isMemberUI() || !fb || !fb.onSnapshot || !fb.db) return;
  if (!presenciaUnsub) {
    try {
      presenciaUnsub = fb.onSnapshot(fb.collection(fb.db, 'presencia'), (snap) => {
        const m = new Map();
        snap.forEach((d) => { const x = d.data() || {}; if (x.activo && x.visto && x.visto.toMillis) m.set(d.id, x.visto.toMillis()); });
        presenciaMap = m;
        repintarEnLinea();
      }, () => {});
    } catch (e) {}
  }
  latidoPresencia(document.visibilityState === 'visible');
  presenciaTimer = setInterval(() => { if (document.visibilityState === 'visible') latidoPresencia(true); }, 2 * 60 * 1000);
}
function pararPresencia() {
  if (presenciaTimer) { clearInterval(presenciaTimer); presenciaTimer = 0; }
  if (presenciaUnsub) { try { presenciaUnsub(); } catch (e) {} presenciaUnsub = null; }
  presenciaMap = new Map();
}
/* Con la app en segundo plano o minimizada, el punto se apaga al instante */
document.addEventListener('visibilitychange', () => {
  if (!currentUser || !presenciaTimer) return;
  latidoPresencia(document.visibilityState === 'visible');
});

async function refrescarListasRoles() {
  try {
    const s = await withTimeout(fb.getDoc(fb.doc(fb.db, 'site', 'config')), 6000);
    tomarListasRoles(s.exists() ? s.data() : {});
  } catch (e) {}
  return listasRoles.cargadas;
}
/* Coordinadores y asesores de antes: siguen siéndolo sin que nadie tenga que volver a asignarlos */
async function cargarRolAntiguo(user) {
  if (privRole || !user || !user.email || !user.emailVerified || !fb || !fb.db) return privRole;
  const email = String(user.email).trim().toLowerCase();
  if (email !== GABRIEL_CORREO) await refrescarListasRoles();
  let r = rolAntiguo(email, perfilEnNube ? myProfile : null);
  if (!r && perfilEnNube && myProfile && myProfile.migradoDe) {
    try {
      const s = await withTimeout(fb.getDoc(fb.doc(fb.db, 'inscripciones', String(myProfile.migradoDe))), 6000);
      if (s.exists()) {
        const d = s.data() || {};
        if (String(d.correo || '').trim().toLowerCase() === email) r = rolConPermiso(d.rol);
      }
    } catch (e) {}
  }
  if (r) privRole = r;
  return privRole;
}

/* Directorio mínimo para que los miembros se encuentren (sin datos personales): miembros/{uid}. */
async function miniaturaFoto(src) {
  const s = String(src || '');
  if (/^https?:\/\//i.test(s)) return s.slice(0, 1500);
  if (!/^data:image\//.test(s)) return '';
  try {
    const img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = s; });
    const cv = document.createElement('canvas'); cv.width = 96; cv.height = 96;
    const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height, m = Math.min(w, h);
    cv.getContext('2d').drawImage(img, (w - m) / 2, (h - m) / 2, m, m, 0, 0, 96, 96);
    const out = cv.toDataURL('image/jpeg', 0.7);
    return out.length < 24000 ? out : '';
  } catch (e) { return ''; }
}
let miembroSubido = '';
async function upsertMiembro() {
  if (!currentUser || !fb || !fb.db) return;
  const soyMaestra = isAdminUser();
  if (!soyMaestra && (!perfilEnNube || !myProfile)) return;
  const mp = myProfile || {};
  const d = mp.datos || {};
  const nombre = String(mp.nombre || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || currentUser.displayName || (soyMaestra ? 'Cuenta Maestra JUMA' : 'Misionero JUMA')).slice(0, 80);
  const nac = String(d.nac || mp.nac || '');
  const cumple = /^\d{4}-\d{2}-\d{2}$/.test(nac) ? nac.slice(5) : '';
  const foto = await miniaturaFoto(mp.foto || d.foto || currentUser.photoURL || '');
  const rec = {
    uid: currentUser.uid,
    nombre,
    primerNombre: (d.nombres ? d.nombres.trim().split(' ')[0] : nombre.split(' ')[0]) || 'Misionero',
    foto,
    rol: myRole(),
    parroquia: String(mp.parroquia || d.parroquia || '').slice(0, 80),
    cumple,
    sexo: String(mp.sexo || d.sexo || '').slice(0, 10),
    actualizado: new Date().toISOString()
  };
  const firma = JSON.stringify(Object.assign({}, rec, { actualizado: '' }));
  if (firma === miembroSubido) return;
  try {
    await withTimeout(fb.setDoc(fb.doc(fb.db, 'miembros', currentUser.uid), rec, { merge: true }), 6000);
    miembroSubido = firma;
  } catch (e) {}
}

/* Planillas completas: solo coordinadores, asesores y la cuenta maestra (las reglas lo exigen). */
/* Amigos misioneros: los coordinadores agregan al directorio (miembros/{id}) a todos los inscritos,
   también a los que aún no han entrado a la app. Solo nombre, foto pequeña, rol sin permisos, parroquia,
   día y mes de cumpleaños y sexo (nunca cédula, teléfono ni dirección). Lo que el dueño escribió no se toca. */
let planillasCopiadas = new Set();
let sincronizandoDirectorio = false;
async function sincronizarDirectorio() {
  if (sincronizandoDirectorio || !coordUI() || !fb || !fb.db || !fb.getDocs || !currentUser) return;
  sincronizandoDirectorio = true;
  try {
    const snap = await withTimeout(fb.getDocs(fb.collection(fb.db, 'miembros')), 8000);
    const existentes = new Map();
    snap.forEach((d) => existentes.set(d.id, d.data() || {}));
    for (const rec of allInscripciones.slice()) {
      const id = String((rec && rec.id) || '').trim();
      if (!id || id.includes('/')) continue;
      const ya = existentes.get(id);
      if (ya && !ya.sinCuenta) continue; // ya lo mantiene su dueño (o ya se agregó)
      const d = rec.datos || {};
      const nombre = String(rec.nombre || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      if (!nombre) continue;
      const nac = String(d.nac || rec.nac || '');
      const doc = {
        uid: id,
        nombre,
        primerNombre: ((d.nombres ? d.nombres.trim().split(' ')[0] : nombre.split(' ')[0]) || 'Misionero').slice(0, 40),
        foto: await miniaturaFoto(rec.foto || d.foto || ''),
        rol: rolSinPermiso(userRole(rec)),
        parroquia: String(rec.parroquia || d.parroquia || '').slice(0, 80),
        cumple: /^\d{4}-\d{2}-\d{2}$/.test(nac) ? nac.slice(5) : '',
        sexo: String(rec.sexo || d.sexo || '').slice(0, 10)
      };
      const sinCuenta = /^juma-/.test(id);
      if (sinCuenta) doc.sinCuenta = true;
      if (ya && ['nombre', 'primerNombre', 'foto', 'rol', 'parroquia', 'cumple', 'sexo'].every((k) => String(ya[k] || '') === String(doc[k] || ''))) continue;
      doc.actualizado = new Date().toISOString();
      try { await withTimeout(fb.setDoc(fb.doc(fb.db, 'miembros', id), doc), 6000); } catch (e) {}
      await new Promise((r) => setTimeout(r, 0)); // deja respirar la pantalla
    }
    /* Planillas antiguas que ya pasaron a una cuenta: se quita su entrada repetida «sin cuenta» */
    for (const id of planillasCopiadas) {
      const ya = existentes.get(id);
      if (ya && ya.sinCuenta && fb.deleteDoc) { try { await withTimeout(fb.deleteDoc(fb.doc(fb.db, 'miembros', id)), 6000); } catch (e) {} }
    }
  } catch (e) {}
  sincronizandoDirectorio = false;
}
async function loadAllInscripciones() {
  if (!coordUI() || !fb || !fb.db) return;
  try {
    const snap = await withTimeout(fb.getDocs(fb.collection(fb.db, 'inscripciones')), 8000);
    const arr = [];
    snap.docs.forEach((x) => arr.push(Object.assign({ id: x.id }, x.data())));
    /* Si una planilla antigua ya fue copiada a la cuenta nueva, se muestra solo la nueva */
    const migradas = new Set(arr.map((x) => x.migradoDe).filter(Boolean));
    planillasCopiadas = migradas;
    allInscripciones = arr.filter((x) => !migradas.has(x.id)).sort((a, b) => String(b.actualizado || '').localeCompare(String(a.actualizado || '')));
    sincronizarDirectorio();
    if (currentSection === 'comunidad') renderComunidadView();
    if (currentSection === 'encuestas' && encVistaTab === 'resultados') renderEncuestasView();
    if (fb.setDoc) fb.setDoc(fb.doc(fb.db, 'site', 'stats'), { inscritos: allInscripciones.length }, { merge: true }).catch(() => {});
  } catch (e) {}
}

/* ===================== Navegación v2: inicio con «Cargar más», menú lateral, barra inferior y avisos ===================== */
/* El inicio es una sola página hecha de bloques (#feed > .blk) que ya están en el HTML: «Cargar más» solo los
   muestra (quita la clase .blk-oculto), así los videos, animaciones y observadores siguen funcionando igual.
   Los enlaces #quienes, #domingos, #mapa, #fe, #testimonios… muestran los bloques hasta llegar a ese y bajan hasta él. */
let currentSection = 'inicio';

let toastTimer = 0;
function showToast(msg) {
  const existing = $('#juma-toast');
  if (existing) existing.remove();
  clearTimeout(toastTimer);
  const t = document.createElement('div');
  t.id = 'juma-toast';
  t.className = 'toast';
  t.setAttribute('role', 'status');
  t.setAttribute('aria-live', 'polite');
  t.textContent = msg;
  document.body.appendChild(t);
  toastTimer = setTimeout(() => { if (t.parentNode) t.remove(); }, 3200);
}

function timeAgo(iso) {
  const d = Date.parse(iso || '');
  if (!d) return 'Reciente';
  const diffSec = Math.floor((Date.now() - d) / 1000);
  if (diffSec < 60) return 'Hace un momento';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `Hace ${diffMin} min`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `Hace ${diffHr} hora${diffHr === 1 ? '' : 's'}`;
  const diffDay = Math.floor(diffHr / 24);
  return `Hace ${diffDay} día${diffDay === 1 ? '' : 's'}`;
}

/* ---------- bloques del inicio ---------- */
const bloques = () => $$('#feed > .blk');
const siguienteOculto = () => bloques().find((b) => b.classList.contains('blk-oculto')) || null;
let unrollCheck = null; // lo define setupUnroll: vuelve a mirar qué fotos se ven para desenrollarlas
function despuesDeRevelar() {
  if (unrollCheck) { unrollCheck(); setTimeout(unrollCheck, 120); }
  /* Algunas partes (videos, mapa, carrusel) miran el desplazamiento: se les avisa que hay contenido nuevo */
  try { window.dispatchEvent(new Event('scroll')); window.dispatchEvent(new Event('resize')); } catch (e) {}
}
function revelarHasta(blk) {
  const all = bloques(); const idx = all.indexOf(blk);
  if (idx < 0) return false;
  let cambio = false;
  all.slice(0, idx + 1).forEach((b) => { if (b.classList.contains('blk-oculto')) { b.classList.remove('blk-oculto'); cambio = true; } });
  if (cambio) despuesDeRevelar();
  actualizarMas();
  return cambio;
}
function actualizarMas() {
  const box = $('#feed-more'); if (!box) return;
  const nx = siguienteOculto();
  box.innerHTML = nx
    ? `<button type="button" class="more-btn" data-cargar-mas aria-describedby="feed-more-sig"><span>${ic('down')} Cargar más</span><small id="feed-more-sig">Siguiente página: ${esc(nx.dataset.blkT || '')}</small></button>`
    : `<div class="more-line">Llegaste al final</div><button type="button" class="more-top" data-view-target="inicio">${ic('up')}Volver al inicio</button>`;
}
function cargarMas() {
  const nx = siguienteOculto(); if (!nx) return;
  nx.classList.remove('blk-oculto');
  if (!reduced()) { nx.classList.add('blk-nuevo'); setTimeout(() => nx.classList.remove('blk-nuevo'), 450); }
  despuesDeRevelar(); actualizarMas();
  const first = nx.querySelector('section[id]');
  if (first) {
    currentSection = first.id;
    try { history.replaceState(null, '', '#' + first.id); } catch (e) {}
    marcarNav(first.id);
  }
  nx.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
  /* El foco pasa al título del bloque nuevo, para quien navega con teclado o lector de pantalla */
  const h = nx.querySelector('h1, h2');
  if (h) { if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) {} }
}

/* ---------- ir a una parte de la página ---------- */
let ajusteScroll = 0, tocoUsuario = false;
/* A dónde se pidió ir: si después llega contenido (noticias, testimonios, fotos) que empuja la página, se vuelve a ajustar */
let destinoPendiente = null;
['wheel', 'touchstart', 'keydown'].forEach((ev) => window.addEventListener(ev, () => { tocoUsuario = true; destinoPendiente = null; }, { passive: true }));
function elementoDestino(id) {
  const el = document.getElementById(id); if (!el) return null;
  if (el.getClientRects().length > 0) return el;
  const blk = el.closest('#feed > .blk'); return blk && blk.getClientRects().length ? blk : null;
}
function reajustarDestino() {
  const d = destinoPendiente;
  if (!d || tocoUsuario || Date.now() > d.hasta || VISTAS.includes(currentSection)) return;
  const el = elementoDestino(d.id); if (!el) return;
  const top = el.getBoundingClientRect().top;
  const esperado = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top-h')) || 64) + 12;
  if (Math.abs(top - esperado) > 40) el.scrollIntoView({ behavior: 'auto', block: 'start' });
}
function bajarA(id, smooth) {
  const el = elementoDestino(id);
  if (!el) return;
  tocoUsuario = false;
  destinoPendiente = { id, hasta: Date.now() + 6000 };
  el.scrollIntoView({ behavior: smooth && !reduced() ? 'smooth' : 'auto', block: 'start' });
  /* Si una foto de arriba terminó de cargar y empujó el contenido, se corrige */
  clearTimeout(ajusteScroll);
  ajusteScroll = setTimeout(() => { reajustarDestino(); setTimeout(reajustarDestino, 1200); }, 1000);
}
const VISTAS = ['comunidad', 'biblioteca', 'juegos', 'encuestas', 'adviento', 'musica', 'lecturas'];
function mostrarPagina(cual) {
  const feed = $('#feed');
  if (feed) feed.classList.toggle('hide', VISTAS.includes(cual));
  VISTAS.forEach((v) => { const el = $('#view-' + v); if (el) el.classList.toggle('hide', cual !== v); });
}
/* Devuelve el id al que se fue ('comunidad', 'inicio' o el id de la sección / ancla) */
function irA(destino, opt = {}) {
  let id = String(destino || '').replace(/^#\/?/, '').trim() || 'inicio';
  if (id === 'main' || id === 'contenido') id = 'inicio';
  /* Enlace de un aviso del teléfono (#mensajes): abre el chat en cuanto la sesión esté lista */
  if (id === 'mensajes') {
    chatPendiente = true;
    id = 'inicio';
    try { history.replaceState(null, '', location.pathname + location.search + '#inicio'); } catch (e) {}
    setTimeout(abrirChatPendiente, 0);
  }
  if (VISTAS.includes(id)) {
    mostrarPagina(id);
    currentSection = id;
    if (id === 'comunidad') renderComunidadView();
    else if (id === 'biblioteca') renderBibliotecaView();
    else if (id === 'encuestas') renderEncuestasView();
    else if (id === 'adviento') renderAdvientoView();
    else if (id === 'musica') renderMusicaView();
    else if (id === 'lecturas') renderLecturasView();
    else renderJuegosView();
    if (opt.scroll !== false) window.scrollTo({ top: 0, behavior: 'auto' });
    marcarNav(id);
    if (typeof musSyncUIState === 'function') musSyncUIState();
    return id;
  }
  const feed = $('#feed');
  let el = document.getElementById(id);
  if (!el || !feed || !feed.contains(el)) { id = 'inicio'; el = document.getElementById('inicio'); }
  mostrarPagina('inicio');
  const blk = el.closest('#feed > .blk');
  if (blk) revelarHasta(blk);
  currentSection = id;
  marcarNav(id);
  if (typeof musSyncUIState === 'function') musSyncUIState();
  if (opt.scroll !== false) {
    if (id === 'inicio') { destinoPendiente = null; window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }); }
    /* Una sección escondida (por ejemplo testimonios todavía sin contenido) lleva a su bloque, y se ajusta cuando aparezca */
    else requestAnimationFrame(() => bajarA(id, opt.smooth !== false));
  }
  return id;
}
let chatPendiente = false;
function abrirChatPendiente() {
  if (!chatPendiente || !currentUser || !isMemberUI()) return;
  chatPendiente = false;
  if (modalKey !== 'chat') openChatModal();
}
function switchSection(sectionId, updateHash = true) {
  if (modalRoot && modalRoot.firstChild && modalKey !== 'force-photo') closeModal();
  cerrarMenu(false);
  const id = irA(sectionId);
  if (updateHash && location.hash !== '#' + id) {
    try { history.pushState(null, '', '#' + id); } catch (e) {}
  }
}
/* Para js/fe.js (oraciones y mapa) y cualquier otro módulo de la página */
window.JUMA_NAV = {
  revelar(id) { const el = document.getElementById(String(id || '').replace(/^#/, '')); const blk = el && el.closest('#feed > .blk'); if (blk) { mostrarPagina('inicio'); revelarHasta(blk); } return !!el; },
  ir(id) { switchSection(id); }
};

/* ---------- Santos y beatos: los de la Consolata (los mismos de «Un misionero de JUMA es…») y los jóvenes ---------- */
(function pintarSantos() {
  const cons = document.getElementById('santos-consolata');
  if (cons && !cons.children.length) {
    $$('#identidad .patrons > details').forEach((d) => {
      const c = d.cloneNode(true);
      c.open = false;
      c.setAttribute('name', 'santos-c');
      c.querySelectorAll('img').forEach((im) => { im.setAttribute('loading', 'lazy'); im.setAttribute('decoding', 'async'); });
      cons.appendChild(c);
    });
  }
  const jov = document.getElementById('santos-jovenes');
  const lista = window.SANTOS_JOVENES || [];
  if (jov && !jov.children.length) {
    jov.innerHTML = lista.map((s) => {
      const img = 'juegos/' + s.img;
      const alt = 'Imagen de ' + s.nombre;
      return `<details class="patron-d" name="santos-j"><summary class="patron"><img src="${esc(img)}" alt="${esc(alt)}" loading="lazy" decoding="async"><div><b>${esc(s.nombre)}</b><span>${esc(s.titulo)}</span></div><i class="pd-ic" aria-hidden="true"></i></summary><div class="pd-body"><img class="pd-big" src="${esc(img)}" alt="${esc(alt)}" loading="lazy" decoding="async"><div class="pd-txt">${s.bio.map((p) => `<p>${p}</p>`).join('')}${s.fiesta ? `<p><b>Fiesta:</b> ${esc(s.fiesta)}.</p>` : ''}${s.credito ? `<p style="font-size:12px;opacity:.72">Imagen: <a href="${esc('https://' + 'commons.wikimedia.org/wiki/File:' + encodeURIComponent(String(s.fuente || '').replace(/ /g, '_')))}" target="_blank" rel="noopener">${esc(s.credito)}</a></p>` : ''}</div></div></details>`;
    }).join('');
  }
})();

/* ---------- menú lateral, barra inferior y hoja de secciones ---------- */
const NAV_CONOCENOS = [
  ['inicio', 'Inicio', 'home'],
  ['quienes', 'Quiénes somos', 'users'],
  ['vive', 'Así se vive', 'sparkles'],
  ['domingos', 'Domingos', 'calendar'],
  ['consolata', 'La Consolata', 'globe'],
  ['santos', 'Santos y beatos', 'star'],
  ['formacion', 'Formación', 'cap'],
  ['fe', 'Vida de fe', 'book'],
  ['novedades', 'Noticias', 'news'],
  ['galeria', 'Galería', 'image'],
  ['biblioteca', 'Biblioteca', 'library'],
  ['lecturas', 'Palabra Viva', 'book'],
  ['musica', 'Música Católica', 'music'],
  ['juegos', 'Juegos', 'gamepad'],
  ['encuestas', 'Encuestas y votaciones', 'vote'],
  ['adviento', 'Adviento', 'map'],
  ['unete', 'Únete a JUMA', 'userplus']
];
/* Qué entrada del menú se ilumina según la parte de la página que se está viendo */
const NAV_DE_SECCION = { biblioteca: 'biblioteca', lecturas: 'lecturas', musica: 'musica', juegos: 'juegos', encuestas: 'encuestas', adviento: 'adviento', inicio: 'inicio', quienes: 'quienes', vive: 'vive', domingos: 'domingos', pilares: 'domingos', consolata: 'consolata', mapa: 'consolata', identidad: 'consolata', santos: 'santos', formacion: 'formacion', fe: 'fe', areas: 'fe', novedades: 'novedades', testimonios: 'novedades', galeria: 'galeria', 'muro-sec': 'galeria', logo: 'unete', unete: 'unete', comunidad: 'comunidad' };
let navActual = 'inicio';
function seccionDeElemento(id) {
  if (NAV_DE_SECCION[id]) return NAV_DE_SECCION[id];
  const el = document.getElementById(id);
  const sec = el && el.closest('#feed section[id]');
  return sec ? (NAV_DE_SECCION[sec.id] || 'inicio') : 'inicio';
}
function marcarNav(id) {
  navActual = seccionDeElemento(id);
  $$('[data-nav]').forEach((a) => {
    if (a.dataset.nav === navActual) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  $$('#tabbar [data-tb]').forEach((t) => {
    const on = (t.dataset.tb === 'noticias' && navActual === 'novedades')
      || (t.dataset.tb === 'musica' && navActual === 'musica')
      || (t.dataset.tb === 'inicio' && navActual !== 'novedades' && navActual !== 'comunidad' && navActual !== 'biblioteca' && navActual !== 'juegos' && navActual !== 'encuestas' && navActual !== 'adviento' && navActual !== 'musica' && navActual !== 'lecturas');
    if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
  });
}
function navItem(k, t, i, extra = '') {
  const badge = k === 'encuestas' ? '<span class="num hide" id="side-enc-badge"></span>' : extra;
  return `<a class="nav-it" href="#${k}" data-nav="${k}" data-view-target="${k}"${k === 'novedades' ? ' id="nav-nov"' : ''}${k === 'comunidad' ? ' id="nav-comunidad"' : ''}>${ic(i)}<span>${esc(t)}</span>${badge}</a>`;
}
function datosCabecera() {
  const d = (myProfile && myProfile.datos) || {};
  const fullName = String(
    (myProfile && (myProfile.nombre || (d.nombres ? (d.nombres + ' ' + (d.apellidos || '')).trim() : ''))) ||
    (currentUser && currentUser.displayName) ||
    (currentUser && currentUser.email ? currentUser.email.split('@')[0] : '') ||
    'Mi perfil'
  ).trim();
  const nombreCorto = (d.nombres ? d.nombres.trim().split(' ')[0] : (fullName ? fullName.split(' ')[0] : 'Mi perfil')) || 'Mi perfil';
  const foto = (myProfile && (myProfile.foto || d.foto)) || (currentUser && currentUser.photoURL) || '';
  return { fullName, nombreCorto, foto };
}
/* Foto redonda con la inicial debajo: si la foto no carga, queda la inicial */
const avatarHtml = (foto, letra, cls = '') => `<span class="avatar ${cls}"><span aria-hidden="true">${esc(letra)}</span>${foto ? `<img src="${esc(foto)}" alt="" onerror="this.remove()">` : ''}</span>`;
function renderShell() {
  const side = $('#sidebar'); const tabs = $('#tabbar');
  const isAuth = !!currentUser;
  const coord = coordUI();
  const editor = typeof isEditor === 'function' && isEditor();
  const hayNoticias = getPostsList(cfg).length > 0;
  const conocenos = NAV_CONOCENOS.filter(([k]) => !(isAuth && k === 'novedades'));
  if (side) {
    const { fullName, nombreCorto, foto } = datosCabecera();
    const rolTxt = isAuth ? (privRole === 'admin' ? 'Cuenta maestra' : roleLabel(myRole())) : '';
    side.innerHTML = `
      <div class="side-top"><img src="img/logo.png" alt=""><b>JUMA Duaca</b><button type="button" class="icon-btn side-x" data-close-menu aria-label="Cerrar menú">${ic('x')}</button></div>
      <nav class="nav-group" aria-label="Conócenos"><h2>Conócenos</h2>${conocenos.map(([k, t, i]) => navItem(k, t, i)).join('')}</nav>
      ${isAuth ? `<nav class="nav-group" aria-label="Comunidad"><h2>Comunidad</h2>
        ${navItem('novedades', 'Noticias', 'news')}
        <button type="button" class="nav-it" data-open-chat>${ic('msg')}<span>Mensajes</span><span class="num hide" id="side-chat-badge"></span></button>
        <button type="button" class="nav-it" data-open-notifs>${ic('bell')}<span>Notificaciones</span><span class="num hide" id="side-notif-badge"></span></button>
        ${navItem('comunidad', 'Amigos', 'users')}
        <button type="button" class="nav-it" data-open-encuentros>${ic('calcheck')}<span>Eventos</span></button>
        <button type="button" class="nav-it" data-open-auth>${ic('user')}<span>Mi perfil</span></button>
      </nav>` : ''}
      ${coord || editor ? `<nav class="nav-group" aria-label="Coordinación"><h2>Coordinación</h2>
        ${coord ? `<button type="button" class="nav-it" data-coord-panel="ins">${ic('users')}<span>Inscritos</span></button>
        <button type="button" class="nav-it" data-coord-panel="qr">${ic('camera')}<span>Asistencia con QR</span></button>
        <button type="button" class="nav-it" data-coord-panel="cum">${ic('cake')}<span>Cumpleaños y flyers</span></button>
        <button type="button" class="nav-it" data-open-encuestas-admin>${ic('chart')}<span>Encuestas y resultados</span></button>
        <button type="button" class="nav-it" data-open-adviento-admin>${ic('map')}<span>Adviento y posadas</span></button>` : ''}
        <button type="button" class="nav-it" data-coord-panel="">${ic('edit')}<span>Editar la página</span></button>
      </nav>` : ''}
      ${isAuth
        ? `<div class="side-card"><div class="me">${avatarHtml(foto, nombreCorto.charAt(0).toUpperCase())}<div><b>${esc(fullName)}</b><span>${esc(rolTxt)}</span></div></div></div>`
        : `<div class="side-card"><b>¿Eres de JUMA?</b>Inicia sesión para ver mensajes, amigos, eventos y tu carnet.<button type="button" class="btn btn-primary" data-open-auth>${ic('login')}Iniciar sesión</button></div>`}`;
    const nn = $('#nav-nov'); if (nn) nn.classList.toggle('hide', !hayNoticias);
  }
  if (tabs) {
    const tb = (k, t, i, extra = '') => { const dest = k === 'noticias' ? 'novedades' : k; return `<a class="tb" href="#${dest}" data-tb="${k}" data-view-target="${dest}">${ic(i)}<span>${t}</span>${extra}</a>`; };
    tabs.innerHTML = isAuth
      ? tb('inicio', 'Inicio', 'home') +
        `<button type="button" class="tb" data-open-guest-menu aria-haspopup="dialog">${ic('grid')}<span>Secciones</span></button>` +
        tb('noticias', 'Noticias', 'news') +
        `<button type="button" class="tb" data-open-chat aria-label="Mensajes">${ic('msg')}<span>Mensajes</span><span class="dot hide" id="tab-chat-badge"></span></button>` +
        tb('musica', 'Música', 'music')
      : tb('inicio', 'Inicio', 'home') +
        `<button type="button" class="tb" data-open-guest-menu aria-haspopup="dialog">${ic('grid')}<span>Secciones</span></button>` +
        tb('musica', 'Música', 'music') +
        `<button type="button" class="tb" data-open-form>${ic('userplus')}<span>Únete</span></button>`;
  }
  marcarNav(currentSection);
}

/* Cajón del menú en tableta (y en teléfono si alguien lo abre) */
let focoAntesMenu = null;
function abrirMenu() {
  const side = $('#sidebar'); if (!side) return;
  focoAntesMenu = document.activeElement;
  side.classList.add('open'); $('#scrim').classList.add('on');
  const b = $('#menu-btn'); if (b) b.setAttribute('aria-expanded', 'true');
  setTimeout(() => { const f = side.querySelector('[aria-current="page"], .nav-it'); if (f) f.focus(); }, 40);
}
function cerrarMenu(volverFoco = true) {
  const side = $('#sidebar'); if (!side || !side.classList.contains('open')) return;
  side.classList.remove('open'); $('#scrim').classList.remove('on');
  const b = $('#menu-btn'); if (b) b.setAttribute('aria-expanded', 'false');
  if (volverFoco && focoAntesMenu && document.contains(focoAntesMenu)) { try { focoAntesMenu.focus(); } catch (e) {} }
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarMenu(); });
window.addEventListener('resize', () => { if (window.innerWidth >= 1024) cerrarMenu(false); }, { passive: true });

/* Mientras se baja por el inicio, el menú marca la sección que se está viendo */
(function espiaSecciones() {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => {
    if (currentSection === 'comunidad') return;
    es.forEach((e) => { if (e.isIntersecting) marcarNav(e.target.id); });
  }, { rootMargin: '-40% 0px -55% 0px' });
  $$('#feed section[id]').forEach((s) => io.observe(s));
})();

/* ---------- Marcas de lectura por usuario: lecturas/{uid} en Firestore + copia en este teléfono ----------
   Se comparan siempre con la hora del SERVIDOR de cada mensaje (creado), nunca con el reloj de otro teléfono. */
const LECTURAS_VACIAS = () => ({ chatGeneral: 0, chatCoord: 0, dm: {}, notifVistos: [] });
let lecturas = LECTURAS_VACIAS();
let lecturasTimer = 0;
let lecturasPendientes = false;
const lecturasKey = (uid) => 'juma-lecturas-' + uid;
function mezclarLecturas(a, b) {
  a = a || {}; b = b || {};
  const out = {
    chatGeneral: Math.max(+a.chatGeneral || 0, +b.chatGeneral || 0),
    chatCoord: Math.max(+a.chatCoord || 0, +b.chatCoord || 0),
    dm: Object.assign({}, a.dm || {}),
    notifVistos: []
  };
  Object.keys(b.dm || {}).forEach((k) => { out.dm[k] = Math.max(+out.dm[k] || 0, +b.dm[k] || 0); });
  out.notifVistos = Array.from(new Set([].concat(a.notifVistos || [], b.notifVistos || []))).slice(-300);
  return out;
}
async function cargarLecturas() {
  lecturas = LECTURAS_VACIAS();
  if (!currentUser) return;
  const uid = currentUser.uid;
  try { const s = localStorage.getItem(lecturasKey(uid)); if (s) lecturas = mezclarLecturas(lecturas, JSON.parse(s)); } catch (e) {}
  refreshBadges();
  if (fb && fb.db) {
    try {
      const snap = await withTimeout(fb.getDoc(fb.doc(fb.db, 'lecturas', uid)), 6000);
      if (snap.exists() && currentUser && currentUser.uid === uid) lecturas = mezclarLecturas(lecturas, snap.data());
    } catch (e) {}
  }
  refreshBadges();
}
function escribirLecturasNube(uid) {
  lecturasPendientes = false;
  if (!fb || !fb.db || !uid) return Promise.resolve();
  return fb.setDoc(fb.doc(fb.db, 'lecturas', uid), {
    chatGeneral: lecturas.chatGeneral,
    chatCoord: lecturas.chatCoord,
    dm: lecturas.dm,
    notifVistos: lecturas.notifVistos,
    actualizado: fb.serverTimestamp()
  }, { merge: true }).catch(() => {});
}
function guardarLecturas() {
  if (!currentUser) return;
  const uid = currentUser.uid;
  try { localStorage.setItem(lecturasKey(uid), JSON.stringify(lecturas)); } catch (e) {}
  lecturasPendientes = true;
  clearTimeout(lecturasTimer);
  lecturasTimer = setTimeout(() => { if (currentUser && currentUser.uid === uid) escribirLecturasNube(uid); }, 700);
}
function flushLecturas() {
  clearTimeout(lecturasTimer);
  if (lecturasPendientes && currentUser) return escribirLecturasNube(currentUser.uid);
  return Promise.resolve();
}

/* ---------- Mensajes: hora del servidor, dueño y canal ---------- */
function msgTime(m) {
  if (!m) return 0;
  const c = m.creado;
  if (c && typeof c.toMillis === 'function') return c.toMillis();
  if (c && typeof c.seconds === 'number') return c.seconds * 1000;
  return Date.parse(m.fecha || '') || 0;
}
function miUid() { return currentUser ? currentUser.uid : ''; }
function miCorreo() { return String((currentUser && currentUser.email) || '').trim().toLowerCase(); }
function esMio(m) {
  const uid = miUid(), email = miCorreo();
  return !!((uid && (m.uid === uid || m.deUid === uid)) || (email && m.correo && String(m.correo).toLowerCase() === email));
}
const canalDe = (m) => (m && m.canal) || 'general';
function dmKeyDe(m) { return (m && m.dmKey) || [(m && (m.deUid || m.uid)) || '', (m && m.paraUid) || ''].sort().join('_'); }
function dmKeyCon(targetUid) { return [miUid(), targetUid || ''].sort().join('_'); }
function esDmParaMi(m) {
  const uid = miUid(), email = miCorreo();
  return canalDe(m) === 'dm' && !!((uid && m.paraUid === uid) || (email && m.paraEmail && String(m.paraEmail).toLowerCase() === email));
}
function chatUnreadCounts() {
  const out = { general: 0, coord: 0, dm: 0, porDm: {}, total: 0 };
  if (!isMemberUI()) return out;
  const coord = coordUI();
  (chatMessages || []).forEach((m) => {
    if (!m || esMio(m)) return;
    const t = msgTime(m);
    const c = canalDe(m);
    if (c === 'general') { if (t > lecturas.chatGeneral) out.general++; }
    else if (c === 'coord') { if (coord && t > lecturas.chatCoord) out.coord++; }
    else if (c === 'dm' && esDmParaMi(m)) {
      const k = dmKeyDe(m);
      if (t > (+lecturas.dm[k] || 0)) { out.dm++; out.porDm[k] = (out.porDm[k] || 0) + 1; }
    }
  });
  out.total = out.general + out.coord + out.dm;
  return out;
}
function getUnreadChatCount() { return chatUnreadCounts().total; }
function maxTiempo(filtro) {
  let mx = 0;
  (chatMessages || []).forEach((m) => { if (m && filtro(m)) mx = Math.max(mx, msgTime(m)); });
  return mx;
}
/* Marca como leído lo que el usuario está viendo AHORA en el chat (canal o conversación abierta). */
function marcarVistaChatActual() {
  if (!currentUser || modalKey !== 'chat' || chatActiveTab !== 'chat') return false;
  let changed = false;
  if (chatChannel === 'general') {
    const t = maxTiempo((m) => canalDe(m) === 'general');
    if (t > lecturas.chatGeneral) { lecturas.chatGeneral = t; changed = true; }
  } else if (chatChannel === 'coord' && coordUI()) {
    const t = maxTiempo((m) => canalDe(m) === 'coord');
    if (t > lecturas.chatCoord) { lecturas.chatCoord = t; changed = true; }
  } else if (chatChannel === 'dm' && chatDmTarget) {
    const k = dmKeyCon(chatDmTarget.uid || chatDmTarget.id);
    const t = maxTiempo((m) => canalDe(m) === 'dm' && dmKeyDe(m) === k);
    if (t > (+lecturas.dm[k] || 0)) { lecturas.dm[k] = t; changed = true; }
  }
  if (changed) guardarLecturas();
  refreshBadges();
  return changed;
}

/* ---------- Notificaciones internas (campana) ----------
   Cada aviso tiene un id estable. Los «fijos» (próximo encuentro, carnet, recordatorio de chat) nunca
   cuentan para el punto rojo. Al abrir la campana o «Avisos y Novedades» se marcan todos como vistos. */
function idDePost(post) {
  return 'post-' + String(post.id || sha256(String(post.t || '') + '|' + String(post.fecha || '')).slice(0, 16));
}
function getInternalNotifications() {
  const notifs = [];
  if (!currentUser) return notifs;
  const hoy = todayIso();
  const mmdd = hoy.slice(5);

  // 1. Cumpleaños de hoy (registrados: directorio de miembros + planillas)
  const yaCumple = new Set();
  const fuentes = [];
  const insIds = new Set();
  (allInscripciones || []).forEach((r) => {
    if (!r) return;
    const rid = r.uid || r.id;
    if (rid) insIds.add(rid);
    const nac = String((r.datos && r.datos.nac) || r.nac || '');
    const rRol = userRole(r);
    const esPart = !(rRol === 'visitante' || rRol === 'colaborador' || r.tipoRegistro === 'visitante' || (r.datos && r.datos.tipoRegistro === 'visitante'));
    if (/^\d{4}-\d{2}-\d{2}$/.test(nac)) fuentes.push({ uid: rid, nombre: r.nombre || ((r.datos && ((r.datos.nombres || '') + ' ' + (r.datos.apellidos || '')).trim()) || ''), cumple: nac.slice(5), sexo: r.sexo || (r.datos && r.datos.sexo) || '', esParticipante: esPart });
  });
  (miembros || []).forEach((m) => {
    if (!m || !m.uid || insIds.has(m.uid)) return;
    const mRol = userRole(m);
    const esPart = mRol !== 'visitante' && mRol !== 'colaborador' && !(allInscripciones && allInscripciones.length);
    fuentes.push(Object.assign({}, m, { esParticipante: esPart }));
  });
  fuentes.forEach((p) => {
    if (!p || !p.uid || p.cumple !== mmdd || p.uid === miUid() || yaCumple.has(p.uid)) return;
    yaCumple.add(p.uid);
    const isF = p.sexo === 'Mujer';
    notifs.push({
      id: 'cumple-' + p.uid + '-' + hoy,
      icon: 'cake',
      iconBg: '#FEF3C7',
      iconColor: '#92400E',
      title: p.esParticipante ? (isF ? '¡Cumpleaños de una hermana misionera!' : '¡Cumpleaños de un hermano misionero!') : '¡Cumpleaños de un registrado en JUMA!',
      body: `Hoy <b>${esc(p.nombre)}</b> está de cumpleaños${p.esParticipante ? '' : ' <i>(No participante)</i>'}. ¡Felicítale en su día!`,
      time: 'Hoy',
      action: { type: 'dm', uid: p.uid, icon: 'msg', label: 'Felicitar por chat' }
    });
  });

  // 2. Próximo encuentro (fijo: no cuenta para el punto rojo)
  const prox = encuentrosProgramados()[0];
  notifs.push({
    id: 'encuentro-' + (prox ? prox.key : 'prox'),
    fijo: true,
    icon: 'pin',
    iconBg: '#E0E7FF',
    iconColor: '#2452C8',
    title: 'Próximo Encuentro de JUMA',
    body: `<b>${esc(prox ? prox.tema : 'Encuentro JUMA')}</b>${prox ? ' · ' + esc(prox.diaSem + ' ' + prox.dia + ' de ' + prox.mes) : ''} a las ${esc(hora())} en ${esc(lugar())}.`,
    time: prox && prox.isToday ? 'Hoy' : 'Próximamente',
    action: { type: 'maps', url: mapsUrl(), icon: 'pin', label: 'Cómo llegar en Google Maps' }
  });

  // 3. Noticias del muro (las 3 más recientes)
  getPostsList(cfg).slice(0, 3).forEach((post) => {
    if (!post) return;
    notifs.push({
      id: idDePost(post),
      icon: 'news',
      iconBg: '#E4F5EA',
      iconColor: '#17824A',
      title: post.t ? esc(post.t) : 'Novedad de JUMA Duaca',
      body: post.x ? esc(String(post.x).slice(0, 100)) + (String(post.x).length > 100 ? '…' : '') : 'Publicación en el muro de JUMA.',
      time: post.fecha ? timeAgo(post.fecha) : 'Reciente',
      action: { type: 'section', section: 'novedades', icon: 'news', label: 'Ver noticia' }
    });
  });

  // 4. Mensajes sin leer (fijo: ya tienen su propio globo en el botón de chat)
  const unreadChat = getUnreadChatCount();
  if (unreadChat > 0) {
    notifs.push({
      id: 'chat-unread',
      fijo: true,
      icon: 'msg',
      iconBg: '#FCE7F3',
      iconColor: '#9D174D',
      title: 'Mensajes sin leer',
      body: `Tienes <b>${unreadChat} mensaje${unreadChat === 1 ? '' : 's'} nuevo${unreadChat === 1 ? '' : 's'}</b> en la app.`,
      time: 'Ahora',
      action: { type: 'chat', icon: 'msg', label: 'Abrir chat' }
    });
  }

  // 5. Carnet Misionero (fijo)
  if (myProfile && perfilEnNube) {
    notifs.push({
      id: 'carnet-ok',
      fijo: true,
      icon: 'idcard',
      iconBg: '#E8F1FF',
      iconColor: '#0C2D74',
      title: 'Carnet Misionero Digital Activo',
      body: 'Tu Carnet Misionero oficial con Código QR está disponible para presentar o descargar.',
      time: 'Siempre activo',
      action: { type: 'profile', icon: 'idcard', label: 'Ver mi carnet' }
    });
  }
  return notifs;
}
function getUnreadNotifCount() {
  if (!currentUser) return 0;
  const vistos = new Set(lecturas.notifVistos || []);
  return getInternalNotifications().filter((n) => !n.fijo && !vistos.has(n.id)).length;
}
function marcarNotificacionesVistas() {
  if (!currentUser) return;
  const set = new Set(lecturas.notifVistos || []);
  let changed = false;
  getInternalNotifications().forEach((n) => { if (!n.fijo && !set.has(n.id)) { set.add(n.id); changed = true; } });
  if (changed) { lecturas.notifVistos = Array.from(set).slice(-300); guardarLecturas(); }
  refreshBadges();
}

/* ---------- Un solo lugar que actualiza TODOS los globos rojos ---------- */
function setBadge(sel, n) {
  const el = $(sel);
  if (!el) return;
  if (n > 0) {
    const estaba = el.classList.contains('hide');
    el.textContent = n > 99 ? '99+' : String(n); el.classList.remove('hide');
    if (estaba && !reduced()) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  }
  else { el.textContent = ''; el.classList.add('hide'); }
}
function refreshBadges() {
  const chat = getUnreadChatCount();
  const notif = getUnreadNotifCount();
  const encPend = typeof getPendingEncuestasCount === 'function' ? getPendingEncuestasCount() : 0;
  /* Barra superior, menú lateral, barra inferior del teléfono y botón de mensajes del perfil */
  ['#top-chat-badge', '#side-chat-badge', '#tab-chat-badge', '#profile-chat-badge'].forEach((b) => setBadge(b, chat));
  ['#top-notif-badge', '#side-notif-badge'].forEach((b) => setBadge(b, notif));
  ['#side-enc-badge', '#gm-enc-badge'].forEach((b) => setBadge(b, encPend));
  const bell = $('#btn-top-notif'); if (bell) bell.setAttribute('aria-label', notif ? `Notificaciones, ${notif} nueva${notif === 1 ? '' : 's'}` : 'Notificaciones');
  const msg = $('#btn-top-chat'); if (msg) msg.setAttribute('aria-label', chat ? `Mensajes, ${chat} sin leer` : 'Mensajes');
  try {
    if (navigator.setAppBadge) {
      if (chat + notif > 0) navigator.setAppBadge(chat + notif).catch(() => {});
      else if (navigator.clearAppBadge) navigator.clearAppBadge().catch(() => {});
    }
  } catch (e) {}
}
function updateNotifBadge() { refreshBadges(); }
function updateChatBadge() { refreshBadges(); }

function openNotificationsModal() {
  if (!currentUser) { openAuthModal(); return; }
  const notifs = getInternalNotifications();
  const vistos = new Set(lecturas.notifVistos || []);
  const html = `<div class="overlay overlay-pop" role="dialog" aria-modal="true" aria-labelledby="notif-t">
    <div class="sheet notif-sheet">
      <div class="chat-top notif-head">
        <div style="display:flex;align-items:center;gap:10px;min-width:0">
          <span class="ico-badge" aria-hidden="true">${ic('bell')}</span>
          <div style="min-width:0">
            <b id="notif-t" style="font-size:17px;display:block">Notificaciones</b>
            <small style="font-size:12.5px">Novedades internas de JUMA Duaca</small>
          </div>
        </div>
        <button type="button" class="x-btn" data-close aria-label="Cerrar notificaciones">${ic('x')}</button>
      </div>
      <div class="notif-list">
        ${!notifs.length ? `<div class="chat-empty">No hay notificaciones nuevas por ahora.</div>` : notifs.map((n) => {
          const nueva = !n.fijo && !vistos.has(n.id);
          return `
          <div class="notif-item${nueva ? ' new' : ''}">
            <div class="notif-icon" style="background:${n.iconBg};color:${n.iconColor || 'var(--royal)'}" aria-hidden="true">${ic(n.icon)}</div>
            <div style="flex:1 1 auto;min-width:0">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:2px">
                <b style="font-size:15px;color:var(--navy)">${n.title}${nueva ? '<span class="notif-new">Nuevo</span>' : ''}</b>
                <span style="font-size:12px;color:var(--muted);flex:0 0 auto">${n.time}</span>
              </div>
              <p style="margin:0 0 8px;font-size:14px;color:var(--ink);line-height:1.45">${n.body}</p>
              ${n.action ? (
                n.action.type === 'maps'
                  ? `<a class="btn btn-soft btn-sm" href="${esc(n.action.url)}" target="_blank" rel="noopener" style="min-height:36px;padding:0 12px;font-size:13px;background:#E8F1FF;color:var(--royal);font-weight:700">${ic(n.action.icon || 'pin')}${n.action.label}</a>`
                  : `<button type="button" class="btn btn-soft btn-sm" data-notif-act="${esc(n.action.type)}" data-notif-val="${esc(n.action.uid || n.action.section || '')}" style="min-height:36px;padding:0 12px;font-size:13px;background:#E8F1FF;color:var(--royal);font-weight:700">${n.action.icon ? ic(n.action.icon) : ''}${n.action.label}</button>`
              ) : ''}
            </div>
          </div>`;
        }).join('')}
      </div>
      <div class="notif-foot" style="padding:10px 16px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:10px">
        <span style="font-size:12.5px;color:var(--muted)">Notificaciones internas de la app</span>
        <button type="button" class="btn btn-primary btn-sm" data-close style="min-height:40px;padding:0 18px">Cerrar</button>
      </div>
    </div>
  </div>`;
  openModal(html, 'notifs');
  marcarNotificacionesVistas();
}

/* Hoja «Secciones» (barra inferior del teléfono): las mismas entradas del menú lateral */
function openGuestMenuModal() {
  const isAuth = !!currentUser;
  const item = (k, t, i) => `<button type="button" class="nav-it" data-guest-nav="${k}"${seccionDeElemento(currentSection) === k ? ' aria-current="page"' : ''}>${ic(i)}<span>${esc(t)}</span>${k === 'encuestas' ? '<span class="num hide" id="gm-enc-badge"></span>' : ''}</button>`;
  const html = `<div class="overlay overlay-sheet" role="dialog" aria-modal="true" aria-labelledby="gm-t">
    <div class="sheet sheet-auto" style="max-width:440px">
      <div class="chat-top notif-head">
        <div><b id="gm-t" style="font-size:19px;display:block">Secciones</b><small style="font-size:12.5px">JUMA Duaca · todo en una página</small></div>
        <button type="button" class="x-btn" data-close aria-label="Cerrar secciones">${ic('x')}</button>
      </div>
      <div style="padding:12px 14px 18px;display:flex;flex-direction:column;gap:4px">
        ${NAV_CONOCENOS.filter(([k]) => !(isAuth && k === 'novedades')).map(([k, t, i]) => item(k, t, i)).join('')}
        ${isAuth ? `<div class="nav-group" style="margin-top:10px"><h2>Comunidad</h2>
          ${item('novedades', 'Noticias', 'news')}
          ${item('comunidad', 'Amigos', 'users')}
          <button type="button" class="nav-it" data-open-notifs>${ic('bell')}<span>Notificaciones</span></button>
          <button type="button" class="nav-it" data-open-encuentros>${ic('calcheck')}<span>Eventos</span></button>
        </div>` : `<div style="margin-top:10px;padding-top:14px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:8px">
          <button type="button" class="btn btn-primary" data-open-form style="width:100%">${ic('userplus')}Quiero ser parte (Inscripción)</button>
          <button type="button" class="btn btn-ghost" data-open-auth style="width:100%">${ic('login')}Iniciar sesión</button>
        </div>`}
        ${coordUI() || isEditor() ? `<div class="nav-group" style="margin-top:10px"><h2>Coordinación</h2>
          ${coordUI() ? `<button type="button" class="nav-it" data-coord-panel="qr">${ic('camera')}<span>Asistencia con QR</span></button>
          <button type="button" class="nav-it" data-coord-panel="cum">${ic('cake')}<span>Cumpleaños y flyers</span></button>
          <button type="button" class="nav-it" data-open-encuestas-admin>${ic('chart')}<span>Encuestas y resultados</span></button>
        <button type="button" class="nav-it" data-open-adviento-admin>${ic('map')}<span>Adviento y posadas</span></button>` : ''}
          <button type="button" class="nav-it" data-coord-panel="">${ic('edit')}<span>Editar la página</span></button>
        </div>` : ''}
      </div>
    </div>
  </div>`;
  openModal(html, 'guest-menu');
  refreshBadges();
}

/* Busca a un miembro por uid en el directorio (o en las planillas si eres coordinador). */
function buscarMiembro(targetUid) {
  const members = getRegisteredMembersForDm(miUid(), miCorreo());
  let target = members.find((m) => m.uid === targetUid || m.id === targetUid);
  if (!target && coordUI()) {
    const rec = (allInscripciones || []).find((r) => r.id === targetUid || r.uid === targetUid);
    if (rec) target = normalizeMember(rec);
  }
  return target || null;
}
function openChatWithMember(targetUid) {
  if (!currentUser) { openAuthModal(); return; }
  const target = buscarMiembro(targetUid);
  if (target) {
    chatChannel = 'dm';
    chatDmTarget = target;
  }
  openChatModal('chat');
}

let comunidadFilter = 'todos';
let comunidadSearch = '';

let amigosVisibles = 12;
function renderComunidadMembersList(enfocar) {
  const container = $('#comunidad-members-list');
  if (!container) return;
  const members = getRegisteredMembersForDm(miUid(), miCorreo());

  const filtered = members.filter((m) => {
    if (!comunidadSearch) return true;
    const q = comunidadSearch.toLowerCase();
    return (m.nombre && m.nombre.toLowerCase().includes(q)) ||
      (m.primerNombre && m.primerNombre.toLowerCase().includes(q));
  });

  const countEl = $('#comunidad-members-count');
  if (countEl) countEl.textContent = `${filtered.length} amigo${filtered.length === 1 ? '' : 's'} en JUMA`;

  if (!filtered.length) {
    container.innerHTML = `
      <div style="text-align:center;padding:32px 14px;background:var(--paper);border-radius:14px;border:1px dashed var(--line-2)">
        <span class="ico-big" aria-hidden="true">${ic(members.length ? 'search' : 'users')}</span>
        <b style="font-size:15px;color:var(--navy);display:block">${members.length ? 'No se encontraron amigos' : 'Aún no hay amigos en el directorio'}</b>
        <p style="margin:4px 0 0;font-size:13.5px;color:var(--muted)">${members.length ? 'Intenta escribiendo otro nombre en la búsqueda.' : 'Aquí aparecen todos los inscritos en JUMA Duaca.'}</p>
      </div>`;
    return;
  }

  /* Se muestran 12 y «Ver más amigos» agrega 12 más */
  const visibles = filtered.slice(0, amigosVisibles);
  const quedan = filtered.length - visibles.length;
  container.innerHTML = visibles.map((m, i) => `
      <div class="person" data-amigo="${i}">
        <div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1">
          <div style="width:44px;height:44px;border-radius:50%;overflow:hidden;background:var(--mist);display:flex;align-items:center;justify-content:center;flex:0 0 auto;border:2px solid var(--royal)">
            ${m.foto ? `<img src="${esc(m.foto)}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<b style="font-size:17px;color:var(--royal)">${esc(m.primerNombre.charAt(0).toUpperCase())}</b>`}
          </div>
          <div style="min-width:0;flex:1">
            <b style="font-size:15px;color:var(--navy);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(m.nombre)}</b>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex:0 0 auto">
          ${m.sinCuenta ? '<span style="font-size:12.5px;color:var(--muted);text-align:right;line-height:1.25" title="Podrás escribirle cuando entre a la app con su correo">Aún no usa<br>la app</span>' : `<button type="button" class="btn btn-primary btn-sm" data-open-dm="${esc(m.uid)}" style="min-height:40px;padding:0 14px;font-size:13.5px" title="Escribir mensaje">${ic('msg')}Escribir</button>`}
        </div>
      </div>
    `).join('') + (quedan > 0 ? `<div class="list-more" style="margin-top:6px"><button type="button" class="btn btn-ghost" data-more-amigos>${ic('down')}Ver más amigos <small style="font-weight:400;color:var(--muted)">(${quedan} más)</small></button></div>` : '');
  if (enfocar) { const n = container.querySelector(`[data-amigo="${amigosVisibles - 12}"] [data-open-dm]`); if (n) n.focus(); }
}

/* ===================== Biblioteca (libros 3D y formato ebook EPUB/PDF) ===================== */
const LIBROS = [
  { id: 'biblia-catolica', titulo: 'Sagrada Biblia Católica', autor: 'Edición Platense · Mons. Juan Straubinger', desc: 'Los 73 libros canónicos completos (46 Antiguo Testamento incluidos Tobías, Judit, Sabiduría, Eclesiástico, Baruc y Macabeos + 27 Nuevo Testamento) con buscador por citas y palabras.', url: 'biblioteca/biblia-catolica.html', color: '#5B2333', portada: 'img/logo.png' },
  { id: 'manual-juma', titulo: 'Manual de identidad JUMA', autor: 'Juventud Misionera Allamaniana', desc: 'Quiénes somos, nuestra identidad, estructura y camino de formación. Libro interactivo con índice, buscador y descarga en formato ebook (EPUB).', url: 'biblioteca/manual-juma.html', epub: 'biblioteca/manual-juma.epub', color: '#0A235C', portada: 'img/logo.png' },
  { id: 'los-quiero-asi', titulo: 'Los quiero así', autor: 'José Allamano', desc: 'Espiritualidad y pedagogía misionera del beato José Allamano, fundador de los Misioneros y Misioneras de la Consolata, reunida a partir de sus conferencias y escritos.', url: 'biblioteca/los-quiero-asi.html', epub: 'biblioteca/los-quiero-asi.epub', pdf: 'biblioteca/los-quiero-asi.pdf', color: '#6b3d1e', portada: 'img/logo.png' },
  { id: 'cancionero-aguinaldos', titulo: 'Cancionero Venezolano · Aguinaldos', autor: 'José L. Rodríguez H. · JUMA Duaca', desc: '46 aguinaldos tradicionales venezolanos con acordes completos en todas sus estrofas, transpositor armónico de tono e incluye El Travolta de Petare.', url: 'biblioteca/cancionero-aguinaldos.html', epub: 'biblioteca/cancionero-aguinaldos.epub', pdf: 'biblioteca/cancionero-aguinaldos.pdf', color: '#9B2C2C', portada: 'img/logo.png' }
  /* Para agregar un libro: sube su archivo .html (y .epub/.pdf si tiene) a la carpeta biblioteca/ y añade una línea aquí. */
];
function renderBibliotecaView() {
  const el = $('#view-biblioteca'); if (!el) return;
  el.innerHTML = `<div class="wrap lib-wrap">
    <p class="eyebrow">Biblioteca JUMA</p>
    <h1 class="h-display h-lg">Libros para leer y crecer</h1>
    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin:10px 0 28px">
      <p class="body" style="max-width:56ch;margin:0">Aquí iremos cargando libros poco a poco. Puedes leerlos aquí mismo como un libro de verdad o descargarlos en formato ebook (EPUB).</p>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        <button type="button" class="btn btn-primary btn-sm" data-view-target="lecturas">${ic('book')}Palabra Viva (Lecturas de hoy)</button>
        <button type="button" class="btn btn-ghost btn-sm" data-view-target="musica">${ic('music')}Música Católica</button>
      </div>
    </div>
    <div class="lib-grid">
      ${LIBROS.map((b) => `<article class="lib-card">
        <div class="lib-cover" style="--bk:${b.color}"><img src="${esc(b.portada)}" alt="" width="72" height="72" decoding="async"><b>${esc(b.titulo)}</b></div>
        <div class="lib-info"><h2>${esc(b.titulo)}</h2><small>${esc(b.autor)}</small><p>${esc(b.desc)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto">
          <button type="button" class="btn btn-primary btn-sm" data-leer-libro="${esc(b.id)}">${ic('book')}Leer libro</button>
          ${b.epub ? `<a class="btn btn-ghost btn-sm" href="${esc(b.epub)}" download>${ic('download')}EPUB</a>` : ''}
          ${b.pdf ? `<a class="btn btn-ghost btn-sm" href="${esc(b.pdf)}" download>${ic('download')}PDF</a>` : ''}
        </div></div>
      </article>`).join('')}
      <article class="lib-card lib-soon"><div class="lib-cover lib-cover-empty" aria-hidden="true">${ic('library')}</div><div class="lib-info"><h2>Próximamente</h2><p>Nuevos libros se agregarán aquí.</p></div></article>
    </div></div>`;
}
function abrirLibro(id, hash = '') {
  const b = LIBROS.find((x) => x.id === id); if (!b) return;
  if ($('#lib-reader')) return;
  const r = document.createElement('div');
  r.id = 'lib-reader';
  r.setAttribute('role', 'dialog'); r.setAttribute('aria-modal', 'true'); r.setAttribute('aria-label', b.titulo);
  r.innerHTML = `<button type="button" class="lib-close" data-cerrar-libro aria-label="Cerrar libro">${ic('x')}<span>Cerrar</span></button><iframe title="${esc(b.titulo)}" src="${esc(b.url + (hash || ''))}" allow="fullscreen"></iframe>`;
  document.body.appendChild(r);
  document.documentElement.style.overflow = 'hidden';
}
window.addEventListener('online', () => { if (currentUser && !perfilEnNube) subirPerfilPendiente(currentUser); });
window.addEventListener('popstate', () => { if ($('#lib-reader')) cerrarLibro(true); });
function cerrarLibro(porAtras) {
  const r = $('#lib-reader'); if (r) r.remove();
  if (!porAtras && r && history.state && history.state.jumaJuego) { try { history.back(); } catch (e) {} }
  misioneros.terminarSesion();
  guardarPuntosMisioneros(misioneros.puntos(), true);
  document.documentElement.style.overflow = '';
}
document.addEventListener('click', (e) => {
  const l = e.target.closest('[data-leer-libro]'); if (l) { abrirLibro(l.dataset.leerLibro); return; }
  if (e.target.closest('[data-cerrar-libro]')) cerrarLibro();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#lib-reader')) cerrarLibro(); });

let rankingJuegoTab = 'misioneros';
let rankingMostrarTodos = false;
const CLAVE_JUEGOS_MAX = (uid) => 'juma-juego-max-' + uid;
function leerPuntajesLocal(uid) {
  if (!uid) return {};
  try { return JSON.parse(localStorage.getItem(CLAVE_JUEGOS_MAX(uid)) || '{}') || {}; } catch (e) { return {}; }
}
function listaRankingMiembros(modo) {
  const myUid = miUid();
  const base = [];
  const seen = new Set();
  const clave = (n) => String(n || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const conCuenta = new Set((miembros || []).filter((x) => x && !x.sinCuenta).map((x) => clave(x.nombre)));
  (miembros || []).forEach((rec) => {
    const m = normalizeMember(rec);
    if (!m || seen.has(m.uid)) return;
    if (m.sinCuenta && conCuenta.has(clave(m.nombre))) return;
    seen.add(m.uid);
    const ptsMis = m.uid === myUid ? Math.max(misioneros.puntos(), Number(rec.puntosMisioneros) || 0) : (Number(rec.puntosMisioneros) || 0);
    const localMax = m.uid === myUid ? leerPuntajesLocal(myUid) : {};
    const huirScore = Math.max(Number(rec.puntajesJuegos && rec.puntajesJuegos.huir) || 0, Number(localMax.huir) || 0);
    base.push({ uid: m.uid, nombre: m.nombre, foto: m.foto, ptsMis, huir: huirScore, mio: m.uid === myUid, sinCuenta: m.sinCuenta });
  });
  if (myUid && !seen.has(myUid)) {
    const localMax = leerPuntajesLocal(myUid);
    const nom = currentUser.displayName || (myProfile && (myProfile.nombres || myProfile.nombre)) || 'Tú';
    base.push({ uid: myUid, nombre: nom, foto: currentUser.photoURL || '', ptsMis: misioneros.puntos(), huir: Number(localMax.huir) || 0, mio: true, sinCuenta: false });
  }
  const key = modo === 'huir' ? 'huir' : 'ptsMis';
  return base
    .filter((x) => (modo === 'huir' ? x.huir > 0 : !x.sinCuenta || x.ptsMis > 0))
    .sort((a, b) => (b[key] - a[key]) || a.nombre.localeCompare(b.nombre, 'es'));
}
function openRankingModal() {
  if (!currentUser) { openAuthModal(); return; }
  const esHuir = rankingJuegoTab === 'huir';
  const lista = listaRankingMiembros(rankingJuegoTab);
  const tope = Math.max(1, lista.length ? (esHuir ? lista[0].huir : lista[0].ptsMis) : 1);
  const lim = rankingMostrarTodos ? lista.length : 15;
  const visibles = lista.slice(0, lim);
  const miPos = lista.findIndex((x) => x.mio);
  const medalla = (i) => (i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`);
  const filas = visibles.length ? visibles.map((x, i) => {
    const val = esHuir ? x.huir : x.ptsMis;
    const pct = Math.min(100, Math.round((val / tope) * 100));
    const sub = esHuir ? 'Récord en Huyendo del pecado (Navidad)' : misioneros.nivelDe(val).nombre;
    return `<div class="rank-row${x.mio ? ' mio' : ''}${i === 0 ? ' top1' : ''}">
      <div class="rank-pos">${medalla(i)}</div>
      <div class="rank-av">${avatarHtml(x.foto, x.nombre.charAt(0).toUpperCase())}</div>
      <div class="rank-meta"><b>${esc(x.nombre)}${x.mio ? ' (Tú)' : ''}</b><small>${esc(sub)}</small><div class="rank-bar"><i style="width:${pct}%"></i></div></div>
      <div class="rank-val">${val.toLocaleString('es-VE')}<small>${esHuir ? 'pts' : 'pts mis.'}</small></div>
    </div>`;
  }).join('') : `<p class="body" style="padding:18px;text-align:center">${esHuir ? 'Aún nadie ha registrado récord en Huyendo del pecado.' : 'Todavía no hay puntos misioneros registrados.'}</p>`;
  const miTexto = miPos >= 0 ? `Tu puesto actual: #${miPos + 1} de ${lista.length}` : (esHuir ? 'Juega una partida para entrar al top' : '');
  openModal(`<div class="overlay overlay-sheet" role="dialog" aria-modal="true" aria-labelledby="rk-t">
    <div class="sheet sheet-auto" style="max-width:540px">
      <div class="chat-top notif-head">
        <div><b id="rk-t" style="font-size:19px;display:block">🏆 Ranking de puntos</b><small style="font-size:12.5px">${esc(miTexto || 'Comparativa en vivo de JUMA')}</small></div>
        <button type="button" class="x-btn" data-close aria-label="Cerrar">${ic('x')}</button>
      </div>
      <div style="padding:14px 16px 20px">
        <div class="rank-tabs" role="tablist" style="width:100%;margin-bottom:14px">
          <button type="button" class="rank-tab${!esHuir ? ' on' : ''}" style="flex:1" data-rank-tab="misioneros" aria-selected="${!esHuir}">★ Puntos misioneros</button>
          <button type="button" class="rank-tab${esHuir ? ' on' : ''}" style="flex:1" data-rank-tab="huir" aria-selected="${esHuir}">🛷 Huyendo del pecado</button>
        </div>
        <div class="rank-list" style="max-height:54vh;overflow:auto;padding-right:2px">${filas}</div>
        ${lista.length > 15 ? `<div class="rank-foot"><span></span><button type="button" class="btn btn-soft btn-sm" data-rank-todos>${rankingMostrarTodos ? 'Ver top 15' : `Ver todos (${lista.length})`}</button></div>` : ''}
      </div>
    </div></div>`, 'ranking');
}
function renderJuegosView() {
  const el = $('#view-juegos'); if (!el) return;
  el.innerHTML = `<div class="wrap lib-wrap">
    <p class="eyebrow">Juegos JUMA</p>
    <h1 class="h-display h-lg">Juegos para compartir</h1>
    <p class="body" style="max-width:56ch;margin:10px 0 28px">Juega, aprende de la fe y de la misión, y suma puntos misioneros que aparecen en tu perfil.</p>
    <div class="lib-grid">
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#1F4FB0;background-image:url(juegos/portadas/camino.jpg)" role="img" aria-label="Portada de Camino del misionero"><b>Camino del misionero</b></div>
        <div class="lib-info"><h2>Camino del misionero</h2><small>Aventura en 3D · 8 rutas · 3 dificultades</small><p>Aventura en 3D con 8 rutas, 64 personajes, 3 dificultades, doble salto, estrellas de gracia y discernimiento.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/camino-del-misionero.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#6A3A10;background-image:url(juegos/portadas/sacristan.jpg)" role="img" aria-label="Portada de Sacristán"><b>Sacristán</b></div>
        <div class="lib-info"><h2>Sacristán</h2><small>La Misa y la misión · 20 Misas · rol de monaguillo</small><p>Prepara el altar, elige el color litúrgico y sirve como monaguillo en 20 Misas en 3D.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/sacristan.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#5A2A8E;background-image:url(juegos/portadas/bloques.jpg)" role="img" aria-label="Portada de Bloques de fe"><b>Bloques de fe</b></div>
        <div class="lib-info"><h2>Bloques de fe</h2><small>Bloques · ¡Nuevo!</small><p>Encaja bloques, despeja filas y columnas, descubre versículos palabra por palabra y sube de rango.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/bloques-de-fe.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#0A235C;background-image:url(juegos/portadas/palabras.jpg)" role="img" aria-label="Portada de Palabras JUMA"><b>Palabras JUMA</b></div>
        <div class="lib-info"><h2>Palabras JUMA</h2><small>Crucigrama y rueda de letras · 500 niveles · ¡Nuevo!</small><p>Forma palabras de la Biblia y la fe, completa crucigramas y arma cuadros de santos.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/palabras-juma.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#4A2A6E;background-image:url(juegos/portadas/memoria.jpg)" role="img" aria-label="Portada de Memoria de santos"><b>Memoria de santos</b></div>
        <div class="lib-info"><h2>Memoria de santos</h2><small>Juego de memoria · 215 niveles · santos jóvenes · ¡Nuevo!</small><p>Encuentra parejas de santos jóvenes y símbolos de la fe en 215 niveles de memoria.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/memoria-santos.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#7A2E5C;background-image:url(juegos/portadas/cuentas.jpg)" role="img" aria-label="Portada de Cuentas de gracia"><b>Cuentas de gracia</b></div>
        <div class="lib-info"><h2>Cuentas de gracia</h2><small>Tres en línea · símbolos de la fe</small><p>Une tres símbolos de la fe en línea y crea bendiciones especiales en 40 niveles.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/cuentas-de-gracia.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#2A1640;background-image:url(juegos/portadas/luz.jpg)" role="img" aria-label="Portada de Luz contra el pecado"><b>Luz contra el pecado</b></div>
        <div class="lib-info"><h2>Luz contra el pecado</h2><small>Acción en primera persona · San José Allamano · con amigos</small><p>Acción en primera persona con cuatro armas de fe contra los siete pecados capitales.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/luz-contra-el-pecado.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#3B2A5E;background-image:url(juegos/portadas/huyendo.jpg)" role="img" aria-label="Portada de Huyendo del pecado"><b>Huyendo del pecado</b></div>
        <div class="lib-info"><h2>Huyendo del pecado</h2><small>Edición Navidad · 6 corredores · patinetas · ¡Nuevo!</small><p>Corre bajo la nieve con los santos y Santa Claus, huye del Grinch, compra patinetas y recoge la gracia.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/huyendo-del-pecado.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#17675C;background-image:url(juegos/portadas/rueda.jpg)" role="img" aria-label="Portada de Rueda y pinta"><b>Rueda y pinta</b></div>
        <div class="lib-info"><h2>Rueda y pinta</h2><small>Puzle de caminos · 260 niveles · ¡Nuevo!</small><p>Desliza la esfera y pinta todo el camino con los menos movimientos posibles.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/rueda-y-pinta.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#3A1F5A;background-image:url(juegos/portadas/granpremio.jpg)" role="img" aria-label="Portada de Gran Premio de la Fe"><b>Gran Premio de la Fe</b></div>
        <div class="lib-info"><h2>Gran Premio de la Fe</h2><small>Carreras en 3D · poderes · santos al volante · con amigos · ¡Nuevo!</small><p>Carreras 3D con santos al volante, poderes especiales, siete mundos, cinco copas y modo con amigos.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/gran-premio-de-la-fe.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#3D7BC9;background-image:url(juegos/portadas/angel.jpg)" role="img" aria-label="Portada de Ángel que vuela"><b>Ángel que vuela</b></div>
        <div class="lib-info"><h2>Ángel que vuela</h2><small>Vuelo de un toque · ¡Nuevo!</small><p>Vuela con tu ángel de la guarda, esquiva columnas y recoge gracias doradas.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/angel-que-vuela.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#0A235C;background-image:url(juegos/portadas/piano.jpg)" role="img" aria-label="Portada de Piano Tiles JUMA"><b>Piano Tiles JUMA</b></div>
        <div class="lib-info"><h2>Piano Tiles JUMA</h2><small>Ritmo musical · 20 canciones · ¡Nuevo!</small><p>Toca las teclas al ritmo real de Hakuna, Siervas, Athenas, Alfareros, Son By Four y aguinaldos.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/piano-juma.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#06132b;background-image:url(juegos/portadas/uno.jpg)" role="img" aria-label="Portada de UNO JUMA"><b>UNO JUMA</b></div>
        <div class="lib-info"><h2>UNO JUMA</h2><small>Cartas clásico · hasta 12 jugadores · ¡Nuevo!</small><p>El UNO clásico para jugar solo con bots o con hasta 12 amigos por código/QR: regla 7-0, +2/+4 acumulables, reto trivia opcional y ¡JUMA!</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/uno-juma.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card">
        <div class="lib-cover con-img" style="--bk:#0a2a38;background-image:url(juegos/portadas/chinchon.jpg)" role="img" aria-label="Portada de Chinchón JUMA"><b>Chinchón JUMA</b></div>
        <div class="lib-info"><h2>Chinchón JUMA</h2><small>Baraja inglesa y española · 3 dificultades · 2 a 6 jugadores</small><p>Forma tríos y escaleras eligiendo entre baraja inglesa (52) o española (40/48), con animaciones, 3 niveles de dificultad, bots o sala con amigos.</p>
        <button type="button" class="btn btn-primary btn-sm" data-jugar-juego="juegos/chinchon.html">${ic('gamepad')}Jugar</button></div>
      </article>
      <article class="lib-card lib-soon"><div class="lib-cover lib-cover-empty" aria-hidden="true">${ic('gamepad')}</div><div class="lib-info"><h2>Próximamente</h2><p>Aquí aparecerán nuevos juegos.</p></div></article>
    </div></div>`;
}

/* ===================== Reproductor de Música Católica JUMA ===================== */
const MUS_CATALOGO = [
  { id: 'sencillamente', titulo: 'Sencillamente', artista: 'Hakuna', cat: 'Adoración', dur: 259, col1: '#17675C', col2: '#6EE7B7', mp3: 'juegos/piano/mp3/sencillamente-hakuna.mp3', verso: '«Venid a mí todos los que estáis cansados y agobiados» (Mt 11, 28)' },
  { id: 'dime-padre', titulo: 'Dime Padre', artista: 'Hakuna Group Music', cat: 'Adoración', dur: 324, col1: '#1D4ED8', col2: '#93C5FD', mp3: 'juegos/piano/mp3/dime-padre-hakuna.mp3', verso: '«Padre, en tus manos encomiendo mi espíritu» (Lc 23, 46)' },
  { id: 'derrama-gracia', titulo: 'Derrama Tu Gracia, Jesús', artista: 'Verónica Sanfilippo', cat: 'Adoración', dur: 224, col1: '#4F46E5', col2: '#C7D2FE', mp3: 'juegos/piano/mp3/derrama-tu-gracia-veronica.mp3', verso: '«Mi gracia te basta, que mi fuerza se muestra en la debilidad» (2 Cor 12, 9)' },
  { id: 'la-fe-maria', titulo: 'La Fe de María', artista: 'Son By Four', cat: 'Adoración', dur: 257, col1: '#0369A1', col2: '#BAE6FD', mp3: 'juegos/piano/mp3/la-fe-de-maria-son-by-four.mp3', verso: '«Dichosa la que ha creído que se cumplirían las palabras del Señor» (Lc 1, 45)' },
  { id: 'nadie-como-tu', titulo: 'Nadie Que No Seas Tú', artista: 'Alfareros', cat: 'Adoración', dur: 257, col1: '#0F766E', col2: '#99F6E4', mp3: 'juegos/piano/mp3/nadie-que-no-seas-tu-alfareros.mp3', verso: '«Señor, ¿a quién iremos? Tú tienes palabras de vida eterna» (Jn 6, 68)' },
  { id: 'te-seguire', titulo: 'Te Seguiré', artista: 'Athenas', cat: 'Alabanza', dur: 240, col1: '#6D28D9', col2: '#DDD6FE', mp3: 'juegos/piano/mp3/te-seguire-athenas.mp3', verso: '«Sígueme, y te haré pescador de hombres» (Mt 4, 19)' },
  { id: 'seremos-santos', titulo: 'Seremos Santos', artista: 'Son By Four', cat: 'Alabanza', dur: 259, col1: '#1E40AF', col2: '#BFDBFE', mp3: 'juegos/piano/mp3/seremos-santos-son-by-four.mp3', verso: '«Sean santos porque yo, el Señor su Dios, soy santo» (Lv 19, 2)' },
  { id: 'hoy-despierto', titulo: 'Hoy Despierto', artista: 'Siervas', cat: 'Alabanza', dur: 287, col1: '#047857', col2: '#A7F3D0', mp3: 'juegos/piano/mp3/hoy-despierto-siervas.mp3', verso: '«Este es el día que hizo el Señor: sea nuestra alegría» (Sal 118, 24)' },
  { id: 'por-la-fe', titulo: 'Por La Fe', artista: 'Verónica Sanfilippo', cat: 'Alabanza', dur: 227, col1: '#7C3AED', col2: '#E9D5FF', mp3: 'juegos/piano/mp3/por-la-fe-veronica.mp3', verso: '«Caminamos por la fe y no por la vista» (2 Cor 5, 7)' },
  { id: 'baila-hakuna', titulo: 'Baila y Déjate de Historias', artista: 'Hakuna Group Music', cat: 'Alegría', dur: 253, col1: '#EA580C', col2: '#FED7AA', mp3: 'juegos/piano/mp3/baila-y-dejate-hakuna.mp3', verso: '«Estén siempre alegres en el Señor; se lo repito, estén alegres» (Flp 4, 4)' },
  { id: 'forofos', titulo: 'Forofos', artista: 'Hakuna Group Music', cat: 'Alegría', dur: 288, col1: '#2563EB', col2: '#FDE047', mp3: 'juegos/piano/mp3/forofos-hakuna.mp3', verso: '«¡Arda nuestro corazón mientras nos habla por el camino!» (Lc 24, 32)' },
  { id: 'beepeame', titulo: 'Beepeame Señor', artista: 'Alfareros', cat: 'Alegría', dur: 258, col1: '#D97706', col2: '#FEF08A', mp3: 'juegos/piano/mp3/beepeame-senor-alfareros.mp3', verso: '«Habla, Señor, que tu siervo escucha» (1 Sam 3, 9)' },
  { id: 'para-quien-soy', titulo: '¿Para Quién Soy Yo?', artista: 'Hakuna Group Music', cat: 'Reflexión', dur: 219, col1: '#334155', col2: '#CBD5E1', mp3: 'juegos/piano/mp3/para-quien-soy-yo-hakuna.mp3', verso: '«Nadie vive para sí mismo, y nadie muere para sí mismo» (Rom 14, 7)' },
  { id: 'por-que-lloras', titulo: '¿Por Qué Lloras?', artista: 'María Magdalena', cat: 'Reflexión', dur: 237, col1: '#831843', col2: '#FBCFE8', mp3: 'juegos/piano/mp3/por-que-lloras.mp3', verso: '«Mujer, ¿por qué lloras? ¿A quién buscas?» (Jn 20, 15)' },
  { id: 'magnificat', titulo: 'Magnificat', artista: 'Trisagión', cat: 'Oración', dur: 357, col1: '#1E3A8A', col2: '#93C5FD', mp3: 'juegos/piano/mp3/magnificat-trisagion.mp3', verso: '«Proclama mi alma la grandeza del Señor» (Lc 1, 46)' },
  { id: 'alma-rock', titulo: 'Alma Misionera (Rock)', artista: 'Versión Rock Católico', cat: 'Misión', dur: 257, col1: '#991B1B', col2: '#FCA5A5', mp3: 'juegos/piano/mp3/alma-misionera-rock.mp3', verso: '«Aquí estoy, Señor, envíame a mí» (Is 6, 8)' },
  { id: 'hasta-el-fin', titulo: 'Hasta El Fin', artista: 'Gabriel Eshel · DJ Católico', cat: 'Electrónica', dur: 220, col1: '#312E81', col2: '#A5B4FC', mp3: 'juegos/piano/mp3/hasta-el-fin-eshel.mp3', verso: '«Vayan por todo el mundo y anuncien la Buena Nueva» (Mc 16, 15)' },
  { id: 'burrito', titulo: 'El Burrito de Belén', artista: 'Efrén Jr · Aguinaldo', cat: 'Navidad', dur: 198, col1: '#0F62FE', col2: '#FFD25A', mp3: 'juegos/piano/mp3/burrito-de-belen.mp3', verso: '«Vayamos hasta Belén y veamos lo que ha sucedido» (Lc 2, 15)' },
  { id: 'travolta', titulo: 'El Travolta de Petare', artista: 'Aguinaldo JUMA', cat: 'Navidad', dur: 217, col1: '#D9381E', col2: '#FFD25A', mp3: 'juegos/piano/mp3/travolta-de-petare.mp3', verso: '«¡Gloria a Dios en las alturas y paz en la tierra!» (Lc 2, 14)' },
  { id: 'like-shepherds', titulo: 'Like The Shepherds', artista: 'Siervas', cat: 'Navidad', dur: 293, col1: '#0284C7', col2: '#FDE047', mp3: 'juegos/piano/mp3/like-the-shepherds-siervas.mp3', verso: '«Los pastores regresaron glorificando y alabando a Dios» (Lc 2, 20)' }
];

const MUS_FAV_KEY = 'juma-mus-favs-v1';
const MUS_RECENT_KEY = 'juma-mus-recent-v1';
const musFavs = new Set((() => { try { return JSON.parse(localStorage.getItem(MUS_FAV_KEY) || '[]') || []; } catch (e) { return []; } })());
let musRecentIds = (() => { try { const a = JSON.parse(localStorage.getItem(MUS_RECENT_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } })();
let musTracks = MUS_CATALOGO.slice();
let musCurrentIdx = -1;
let musSubView = 'explorar'; // 'explorar' | 'reproductor' | 'artista'
let musArtistSel = '';
let musCatFilter = 'Todas';
let musQuery = '';
let musShuffle = false;
let musRepeat = 'all'; // 'all' | 'one' | 'off'
let musPlaying = false;
let musSleepTimer = 0;
let musSleepEndsAt = 0;
let musAudio = null;
let musMiniDismissed = false;
let musGhChecked = false;

const MUS_ARTIST_BIOS = {
  'Hakuna': 'Movimiento católico nacido en Madrid en 2012 rumbo a la JMJ de Río. Sus cantos de adoración y alegría nacen de la oración ante Jesús Eucaristía para vivir la fe en lo cotidiano.',
  'Hakuna Group Music': 'Grupo musical formado por jóvenes cristianos que comparten canciones nacidas en las Horas Santas, uniendo música moderna, letra profunda y alegría misionera.',
  'Siervas': 'Banda católica de religiosas pertenecientes a las Siervas del Plan de Dios, reconocidas internacionalmente por su música llena de esperanza, dinamismo y evangelización.',
  'Athenas': 'Cantautora católica argentina nominada al Latin Grammy, cuya música acompaña momentos de oración, adoración y encuentro personal con Jesús en toda Latinoamérica.',
  'Alfareros': 'Ministerio católico pionero originario de República Dominicana, ganador del Latin Grammy, que anuncia la alegría del Evangelio con ritmos latinos y adoración.',
  'Son By Four': 'Reconocido grupo vocal puertorriqueño dedicado hoy a evangelizar a través de alabanzas, música mariana y testimonio de conversión familiar.',
  'Verónica Sanfilippo': 'Cantante y compositora católica argentina dedicada a la música de adoración y alabanza, acompañando retiros y horas santas juveniles.',
  'Trisagión': 'Proyecto de música sacra y contemplativa enfocado en cantos bíblicos y marianos para orar en comunidad.',
  'Gabriel Eshel · DJ Católico': 'Productor y DJ católico que mezcla música electrónica juvenil con mensajes de fe y misión para encuentros y festivales cristianos.',
  'Efrén Jr · Aguinaldos JUMA': 'Tradición navideña venezolana y larense presente en las Posadas de Adviento de JUMA Duaca para cantar con alegría el nacimiento de Jesús.',
  'Aguinaldo JUMA': 'Canto alegre de nuestras posadas y parrandas navideñas venezolanas en Duaca, incluido también en el Cancionero oficial de la Biblioteca JUMA.',
  'Versión Rock Católico': 'Arreglo juvenil con energía rock del clásico canto misionero «Alma Misionera», recordando el llamado de ir hasta los confines de la tierra.',
  'María Magdalena': 'Canto contemplativo inspirado en el encuentro de María Magdalena con Jesús Resucitado junto al sepulcro vacío (Jn 20).'
};

function musArtistKey(artistStr) {
  const s = String(artistStr || '').trim();
  if (/hakuna/i.test(s)) return 'Hakuna Group Music';
  return s || 'JUMA Duaca';
}

function musFmtSec(s) {
  s = Math.max(0, Math.floor(Number(s) || 0));
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${String(sec).padStart(2, '0')}`;
}

function musEnsureAudio() {
  if (musAudio) return musAudio;
  musAudio = new Audio();
  musAudio.preload = 'metadata';
  musAudio.addEventListener('timeupdate', musUpdateProgressDOM);
  musAudio.addEventListener('loadedmetadata', musUpdateProgressDOM);
  musAudio.addEventListener('play', () => {
    musPlaying = true;
    musSyncUIState();
  });
  musAudio.addEventListener('pause', () => {
    musPlaying = false;
    musSyncUIState();
  });
  musAudio.addEventListener('ended', () => {
    if (musRepeat === 'one') {
      musAudio.currentTime = 0;
      musAudio.play().catch(() => {});
      return;
    }
    musNextTrack(musRepeat === 'all');
  });
  musAudio.addEventListener('error', () => {
    const tr = musTracks[musCurrentIdx];
    if (tr && tr.ghFallback && musAudio.src !== tr.ghFallback) {
      musAudio.src = tr.ghFallback;
      musAudio.play().catch(() => {});
      return;
    }
    musPlaying = false;
    showToast('No se pudo reproducir esta pista (verifica conexión o audio).');
    musSyncUIState();
  });
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', () => musTogglePlay());
      navigator.mediaSession.setActionHandler('pause', () => musTogglePlay());
      navigator.mediaSession.setActionHandler('previoustrack', () => musPrevTrack());
      navigator.mediaSession.setActionHandler('nexttrack', () => musNextTrack(true));
    } catch (e) {}
  }
  return musAudio;
}

function musFilteredTracks() {
  const q = musQuery.toLowerCase().trim();
  return musTracks.filter((tr) => {
    if (musCatFilter === 'Favoritas' && !musFavs.has(tr.id)) return false;
    if (musCatFilter !== 'Todas' && musCatFilter !== 'Favoritas' && tr.cat !== musCatFilter) return false;
    if (q) {
      const hay = `${tr.titulo} ${tr.artista} ${tr.cat}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function musPlayIndex(idx) {
  if (idx < 0 || idx >= musTracks.length) return;
  const au = musEnsureAudio();
  const tr = musTracks[idx];
  musCurrentIdx = idx;
  musMiniDismissed = false;
  musRecentIds = [tr.id].concat(musRecentIds.filter((x) => x !== tr.id)).slice(0, 8);
  try { localStorage.setItem(MUS_RECENT_KEY, JSON.stringify(musRecentIds)); } catch (e) {}
  if (au.getAttribute('data-sid') !== tr.id) {
    au.setAttribute('data-sid', tr.id);
    au.src = tr.mp3;
  }
  au.play().catch(() => {});
  if ('mediaSession' in navigator && typeof MediaMetadata === 'function') {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: tr.titulo,
        artist: tr.artista + ' · JUMA Duaca',
        album: 'Música Católica JUMA',
        artwork: [{ src: 'img/logo.png', sizes: '192x192', type: 'image/png' }]
      });
    } catch (e) {}
  }
  if (currentSection === 'musica') renderMusicaView();
  else musSyncUIState();
}

function musTogglePlay() {
  if (musCurrentIdx < 0) {
    const list = musFilteredTracks();
    const pick = list[0] || musTracks[0];
    if (pick) musPlayIndex(musTracks.indexOf(pick));
    return;
  }
  const au = musEnsureAudio();
  if (au.paused) au.play().catch(() => {});
  else au.pause();
}

function musNextTrack(wrap = true) {
  const pool = musFilteredTracks();
  const list = pool.length ? pool : musTracks;
  if (!list.length) return;
  if (musShuffle && list.length > 1) {
    const cur = musTracks[musCurrentIdx];
    const choices = list.filter((x) => !cur || x.id !== cur.id);
    const pick = choices[Math.floor(Math.random() * choices.length)] || list[0];
    musPlayIndex(musTracks.indexOf(pick));
    return;
  }
  const cur = musTracks[musCurrentIdx];
  const pos = cur ? list.findIndex((x) => x.id === cur.id) : -1;
  const nextPos = pos + 1;
  if (nextPos >= list.length) {
    if (!wrap) { musPlaying = false; musSyncUIState(); return; }
    musPlayIndex(musTracks.indexOf(list[0]));
  } else {
    musPlayIndex(musTracks.indexOf(list[nextPos]));
  }
}

function musPrevTrack() {
  const au = musEnsureAudio();
  if (musCurrentIdx >= 0 && au.currentTime > 4) {
    au.currentTime = 0;
    return;
  }
  const pool = musFilteredTracks();
  const list = pool.length ? pool : musTracks;
  if (!list.length) return;
  const cur = musTracks[musCurrentIdx];
  const pos = cur ? list.findIndex((x) => x.id === cur.id) : 0;
  const prevPos = pos <= 0 ? list.length - 1 : pos - 1;
  musPlayIndex(musTracks.indexOf(list[prevPos]));
}

function musSetSleep(mins) {
  if (musSleepTimer) { clearTimeout(musSleepTimer); musSleepTimer = 0; }
  musSleepEndsAt = 0;
  if (mins > 0) {
    musSleepEndsAt = Date.now() + mins * 60000;
    musSleepTimer = setTimeout(() => {
      musSleepTimer = 0;
      musSleepEndsAt = 0;
      if (musAudio && !musAudio.paused) musAudio.pause();
      showToast('⏱️ Temporizador de música completado.');
      if (currentSection === 'musica') renderMusicaView();
    }, mins * 60000);
    showToast(`⏱️ La música se detendrá en ${mins} min.`);
  } else {
    showToast('⏱️ Temporizador desactivado.');
  }
  if (currentSection === 'musica') renderMusicaView();
}

function musUpdateProgressDOM() {
  if (!musAudio) return;
  const cur = musAudio.currentTime || 0;
  const tr = musTracks[musCurrentIdx];
  const dur = (Number.isFinite(musAudio.duration) && musAudio.duration > 0) ? musAudio.duration : ((tr && tr.dur) || 0);
  const cEl = $('#mus-cur-time');
  const dEl = $('#mus-dur-time');
  const sEl = $('#mus-seek');
  if (cEl) cEl.textContent = musFmtSec(cur);
  if (dEl) dEl.textContent = musFmtSec(dur);
  if (sEl && dur > 0) {
    sEl.max = Math.floor(dur);
    sEl.value = Math.floor(cur);
  }
}

function musEnsureMiniEl() {
  let mini = $('#mus-mini-bar');
  if (mini) return mini;
  mini = document.createElement('div');
  mini.id = 'mus-mini-bar';
  mini.className = 'mus-mini hide';
  mini.innerHTML = `
    <button type="button" class="mus-mini-go" data-mus-open title="Abrir Reproductor">
      <span class="mus-eq" aria-hidden="true"><i></i><i></i><i></i></span>
      <span style="min-width:0;flex:1"><b id="mus-mini-title">Música Católica</b><small id="mus-mini-art">JUMA Duaca</small></span>
    </button>
    <button type="button" class="mus-mini-btn play" id="mus-mini-play" data-mus-toggle aria-label="Reproducir o pausar">▶</button>
    <button type="button" class="mus-mini-btn" data-mus-next aria-label="Siguiente canción">⏭</button>
    <button type="button" class="mus-mini-btn" data-mus-close-mini aria-label="Ocultar reproductor">✕</button>`;
  document.body.appendChild(mini);
  mini.addEventListener('click', (e) => {
    if (e.target.closest('[data-mus-open]')) { switchSection('musica'); return; }
    if (e.target.closest('[data-mus-toggle]')) { musTogglePlay(); return; }
    if (e.target.closest('[data-mus-next]')) { musNextTrack(true); return; }
    if (e.target.closest('[data-mus-close-mini]')) {
      musMiniDismissed = true;
      if (musAudio && !musAudio.paused) musAudio.pause();
      musSyncUIState();
    }
  });
  return mini;
}

function musSyncUIState() {
  const shell = $('#mus-shell-card');
  const playBtns = $$('#view-musica [data-mus-toggle]');
  if (shell) shell.classList.toggle('is-playing', musPlaying);
  playBtns.forEach((b) => {
    b.textContent = musPlaying ? '⏸' : '▶';
    b.setAttribute('aria-label', musPlaying ? 'Pausar' : 'Reproducir');
  });
  $$('#view-musica [data-mus-play-idx]').forEach((r) => {
    const isAct = musTracks[musCurrentIdx] && Number(r.dataset.musPlayIdx) === musCurrentIdx;
    r.classList.toggle('is-active', !!isAct);
    r.classList.toggle('is-playing', !!(isAct && musPlaying));
  });
  const mini = musEnsureMiniEl();
  const tr = musTracks[musCurrentIdx];
  const showMini = !!(tr && !musMiniDismissed && currentSection !== 'musica');
  mini.classList.toggle('hide', !showMini);
  if (showMini && tr) {
    const mt = $('#mus-mini-title');
    const ma = $('#mus-mini-art');
    const mp = $('#mus-mini-play');
    if (mt) mt.textContent = tr.titulo;
    if (ma) ma.textContent = tr.artista;
    if (mp) mp.textContent = musPlaying ? '⏸' : '▶';
    mini.classList.toggle('is-playing', musPlaying);
  }
}

async function musScanExtraGithubMp3() {
  if (musGhChecked) return;
  musGhChecked = true;
  try {
    const res = await fetch('https://api.github.com/repos/gabrielg739-prog/juma/contents/musica/mp3?ref=main', { cache: 'no-store' });
    if (!res.ok) return;
    const arr = await res.json();
    if (!Array.isArray(arr)) return;
    const existing = new Set(musTracks.map((t) => String(t.mp3 || '').split('/').pop().toLowerCase()));
    let added = 0;
    for (const f of arr) {
      if (!f || !f.name || !/\.(mp3|mpeg|m4a|ogg)$/i.test(f.name)) continue;
      if (existing.has(f.name.toLowerCase())) continue;
      const clean = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
      musTracks.push({
        id: 'gh_' + f.name.replace(/[^a-z0-9]/gi, '_').toLowerCase(),
        titulo: clean.replace(/\b\w/g, (c) => c.toUpperCase()),
        artista: 'Música Católica JUMA',
        cat: 'Alabanza',
        dur: 0,
        col1: '#2452C8',
        col2: '#8EC9FF',
        mp3: 'musica/mp3/' + encodeURIComponent(f.name),
        ghFallback: f.download_url || '',
        verso: '«Canten al Señor un cántico nuevo» (Sal 96, 1)'
      });
      added++;
    }
    if (added && currentSection === 'musica') renderMusicaView();
  } catch (e) {}
}

function musGradStyle(tr) {
  const c1 = (tr && tr.col1) || '#2452C8';
  const c2 = (tr && tr.col2) || '#8EC9FF';
  return `background:linear-gradient(135deg,${esc(c1)} 0%,${esc(c2)} 100%)`;
}

function musTrackNumRowHtml(tr, numIdx) {
  const realIdx = musTracks.indexOf(tr);
  const isAct = realIdx === musCurrentIdx;
  const fav = musFavs.has(tr.id);
  const numTxt = pad2(numIdx + 1) + '.';
  return `<div class="mus-num-row${isAct ? ' is-active' : ''}" data-mus-play-idx="${realIdx}" role="button" tabindex="0">
    <span class="mus-num-idx">${isAct ? '<span class="mus-eq"><i></i><i></i><i></i></span>' : numTxt}</span>
    <div class="mus-num-info">
      <b>${esc(tr.titulo)}</b>
      <small><span data-mus-open-artist="${esc(tr.artista)}" style="text-decoration:underline;text-decoration-color:rgba(142,201,255,.4)">${esc(tr.artista)}</span> · ${esc(tr.cat)} · ${musFmtSec(tr.dur)}</small>
    </div>
    <div class="mus-num-acts">
      <button type="button" class="mus-mini-ic${fav ? ' on' : ''}" data-mus-fav="${esc(tr.id)}" aria-label="Marcar como favorita">${fav ? '♥' : '♡'}</button>
      <button type="button" class="mus-mini-ic plus" data-mus-play-idx="${realIdx}" aria-label="Reproducir">${isAct && musPlaying ? '⏸' : '+'}</button>
    </div>
  </div>`;
}

function renderMusicaView() {
  const el = $('#view-musica'); if (!el) return;
  musScanExtraGithubMp3();
  const active = musCurrentIdx >= 0 ? musTracks[musCurrentIdx] : musTracks[0];
  const isFavActive = active && musFavs.has(active.id);
  const filtered = musFilteredTracks();
  const cats = ['Todas', 'Adoración', 'Alabanza', 'Alegría', 'Reflexión', 'Oración', 'Misión', 'Electrónica', 'Navidad', 'Favoritas'];
  const curSecs = musAudio && musCurrentIdx >= 0 ? (musAudio.currentTime || 0) : 0;
  const durSecs = (musAudio && musCurrentIdx >= 0 && Number.isFinite(musAudio.duration) && musAudio.duration > 0) ? musAudio.duration : ((active && active.dur) || 0);
  const sleepMinLeft = musSleepEndsAt > Date.now() ? Math.ceil((musSleepEndsAt - Date.now()) / 60000) : 0;

  let bodyHtml = '';

  if (musSubView === 'reproductor') {
    bodyHtml = `<div class="mus-now">
      <div class="mus-topbar">
        <button type="button" class="mus-ico-btn" data-mus-sub="explorar" aria-label="Volver a explorar">⌄</button>
        <div class="mus-topbar-center">${esc(active.cat)} · Música Católica JUMA</div>
        <button type="button" class="mus-ico-btn${sleepMinLeft ? ' on' : ''}" data-mus-sleep title="Temporizador" aria-label="Temporizador">${sleepMinLeft ? `${sleepMinLeft}m` : '⚙'}</button>
      </div>

      <div class="mus-cover-lg" style="${musGradStyle(active)}">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="mus-sq-tag" style="background:rgba(6,21,54,.5);color:#fff;padding:4px 10px;border-radius:999px;font-size:11.5px;font-weight:800">🎵 ${esc(active.cat)}</span>
          <span style="font-size:12px;font-weight:800;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.4)">JUMA Duaca</span>
        </div>
        <div class="mus-cover-center"><span class="mus-eq" aria-hidden="true"><i></i><i></i><i></i></span></div>
        ${active.verso ? `<p class="mus-now-verse">${esc(active.verso)}</p>` : '<span></span>'}
      </div>

      <div class="mus-now-meta">
        <h2>${esc(active.titulo)}</h2>
        <button type="button" class="mus-now-artist" data-mus-open-artist="${esc(active.artista)}">${esc(active.artista)} ›</button>
      </div>

      <div class="mus-seek-box">
        <input id="mus-seek" type="range" class="mus-seek" min="0" max="${Math.max(1, Math.floor(durSecs))}" value="${Math.floor(curSecs)}" aria-label="Progreso de la canción">
        <div class="mus-times"><span id="mus-cur-time">${musFmtSec(curSecs)}</span><span id="mus-dur-time">${musFmtSec(durSecs)}</span></div>
      </div>

      <div class="mus-transport">
        <button type="button" class="mus-tr-btn${isFavActive ? ' on' : ''}" data-mus-fav="${esc(active.id)}" title="Favorita" aria-label="Marcar como favorita">${isFavActive ? '♥' : '♡'}</button>
        <button type="button" class="mus-tr-btn" data-mus-prev title="Anterior" aria-label="Canción anterior">⏮</button>
        <button type="button" class="mus-tr-play" id="mus-play-btn" data-mus-toggle aria-label="${musPlaying ? 'Pausar' : 'Reproducir'}">${musPlaying ? '⏸' : '▶'}</button>
        <button type="button" class="mus-tr-btn" data-mus-next title="Siguiente" aria-label="Siguiente canción">⏭</button>
        <button type="button" class="mus-tr-btn" data-jugar-juego="juegos/piano-juma.html" title="Tocar en Piano Tiles JUMA" aria-label="Tocar en Piano Tiles">⊕</button>
      </div>

      <div class="mus-now-foot">
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button type="button" class="mus-foot-chip${musShuffle ? ' on' : ''}" data-mus-shuffle>🔀 Aleatorio</button>
          <button type="button" class="mus-foot-chip${musRepeat !== 'off' ? ' on' : ''}" data-mus-repeat>${musRepeat === 'one' ? '🔂 Repetir 1' : (musRepeat === 'all' ? '🔁 Repetir' : '🔁 Normal')}</button>
        </div>
        <button type="button" class="mus-foot-chip" data-mus-sub="explorar">☰ Lista (${musTracks.length})</button>
      </div>
    </div>`;
  } else if (musSubView === 'artista') {
    const artistName = musArtistKey(musArtistSel || active.artista);
    const artistSongs = musTracks.filter((t) => musArtistKey(t.artista) === artistName);
    const leadTrack = artistSongs[0] || active;
    const bioTxt = MUS_ARTIST_BIOS[artistName] || 'Ministerio y canto católico presente en la comunidad de JUMA Duaca para orar, animar encuentros y evangelizar con alegría.';
    const catList = ['Adoración', 'Alabanza', 'Alegría', 'Navidad'].map((c) => musTracks.find((x) => x.cat === c)).filter(Boolean);
    bodyHtml = `<div class="mus-pad">
      <div class="mus-art-banner" style="${musGradStyle(leadTrack)}">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <button type="button" class="mus-ico-btn" data-mus-sub="explorar" style="background:rgba(6,21,54,.45)" aria-label="Volver">←</button>
          <button type="button" class="mus-ico-btn" data-mus-sub="reproductor" style="background:rgba(6,21,54,.45)" aria-label="Ir al reproductor">☰</button>
        </div>
        <h2>${esc(artistName)}</h2>
      </div>

      <div style="margin-top:16px">
        <b style="display:block;font-size:15px;margin-bottom:6px;color:#fff">Biografía</b>
        <p class="mus-bio">${esc(bioTxt)}</p>
      </div>

      <div class="mus-sec-head" style="margin-top:18px">
        <b>Canciones populares (${artistSongs.length})</b>
        <button type="button" class="mus-sec-link" data-mus-play-artist="${esc(artistName)}">▶ Reproducir todo</button>
      </div>
      <div class="mus-num-list">
        ${artistSongs.map((tr, i) => musTrackNumRowHtml(tr, i)).join('')}
      </div>

      <div class="mus-sec-head" style="margin-top:18px">
        <b>Explorar categorías</b>
        <button type="button" class="mus-sec-link" data-mus-sub="explorar">Ver todas ›</button>
      </div>
      <div class="mus-cards-row">
        ${catList.map((tr) => `<button type="button" class="mus-sq-card" data-mus-jump-cat="${esc(tr.cat)}">
          <div class="mus-sq-art" style="${musGradStyle(tr)}">
            <span class="mus-sq-tag">${esc(tr.cat)}</span>
            <span class="mus-sq-sym">♫</span>
          </div>
          <span class="mus-sq-title">${esc(tr.cat)}</span>
          <span class="mus-sq-sub">JUMA Playlist</span>
        </button>`).join('')}
      </div>
    </div>`;
  } else {
    const recIds = musRecentIds.length ? musRecentIds : ['sencillamente', 'te-seguire', 'baila-hakuna', 'la-fe-maria', 'alma-rock'];
    const recentTracks = recIds.map((id) => musTracks.find((t) => t.id === id)).filter(Boolean).slice(0, 6);
    const recommended = ['sencillamente', 'hoy-despierto', 'forofos', 'derrama-gracia', 'seremos-santos', 'travolta']
      .map((id) => musTracks.find((t) => t.id === id)).filter(Boolean);
    const showQuickSections = !musQuery.trim() && musCatFilter === 'Todas';

    bodyHtml = `<div class="mus-pad">
      <div class="mus-topbar">
        <h1 class="mus-topbar-title">Buscar</h1>
        <div style="display:flex;align-items:center;gap:6px">
          <button type="button" class="mus-ico-btn${sleepMinLeft ? ' on' : ''}" data-mus-sleep title="Temporizador de sueño/oración" aria-label="Temporizador">${sleepMinLeft ? `${sleepMinLeft}m` : '⚙'}</button>
          <button type="button" class="mus-ico-btn" data-mus-sub="reproductor" title="Ver pantalla del reproductor" aria-label="Pantalla del reproductor">🎧</button>
        </div>
      </div>

      <div class="mus-search-pill">
        <input id="mus-search" type="search" value="${esc(musQuery)}" placeholder="Buscar canto o artista (Hakuna, Siervas…)" aria-label="Buscar música católica">
        <span class="mus-s-ico" aria-hidden="true">🔍</span>
      </div>

      <div class="mus-divider"></div>

      ${showQuickSections ? `
        <div class="mus-sec-head">
          <b>Recomendado para ti</b>
          <button type="button" class="mus-sec-link" data-mus-sub="reproductor">Abrir reproductor ›</button>
        </div>
        <div class="mus-cards-row">
          ${recommended.map((tr) => {
            const idx = musTracks.indexOf(tr);
            return `<button type="button" class="mus-sq-card" data-mus-play-idx="${idx}">
              <div class="mus-sq-art" style="${musGradStyle(tr)}">
                <span class="mus-sq-tag">${esc(tr.cat)}</span>
                <span class="mus-sq-sym">${idx === musCurrentIdx && musPlaying ? '❚❚' : '▶'}</span>
              </div>
              <span class="mus-sq-title">${esc(tr.titulo)}</span>
              <span class="mus-sq-sub" data-mus-open-artist="${esc(tr.artista)}">${esc(tr.artista)}</span>
            </button>`;
          }).join('')}
        </div>

        <div class="mus-divider"></div>

        <div class="mus-sec-head">
          <b>Escuchadas recientemente</b>
          <button type="button" class="mus-sec-link" data-mus-cat="Favoritas">Favoritas (${musFavs.size}) ›</button>
        </div>
        <div class="mus-cards-row">
          ${recentTracks.map((tr) => {
            const idx = musTracks.indexOf(tr);
            return `<button type="button" class="mus-sq-card" data-mus-play-idx="${idx}">
              <div class="mus-sq-art" style="${musGradStyle(tr)}">
                <span class="mus-sq-tag">${esc(tr.cat)}</span>
                <span class="mus-sq-sym">♫</span>
              </div>
              <span class="mus-sq-title">${esc(tr.titulo)}</span>
              <span class="mus-sq-sub">${esc(tr.artista)}</span>
            </button>`;
          }).join('')}
        </div>

        <div class="mus-divider"></div>
      ` : ''}

      <div class="mus-cats">
        ${cats.map((c) => `<button type="button" class="mus-cat${musCatFilter === c ? ' on' : ''}" data-mus-cat="${esc(c)}">${c === 'Favoritas' ? `♥ Favoritas (${musFavs.size})` : esc(c)}</button>`).join('')}
      </div>

      <div class="mus-num-list">
        ${filtered.length ? filtered.map((tr, i) => musTrackNumRowHtml(tr, i)).join('') : `<div style="text-align:center;padding:24px 12px;color:#BFD3F2">No hay cantos con ese filtro.</div>`}
      </div>
    </div>`;
  }

  const dockHtml = musSubView !== 'reproductor' ? `
    <div class="mus-dock" data-mus-sub="reproductor" role="button" tabindex="0" aria-label="Expandir reproductor">
      <div class="mus-dock-thumb" style="${musGradStyle(active)}"><span class="mus-eq" aria-hidden="true"><i></i><i></i><i></i></span></div>
      <button type="button" class="mus-mini-ic${isFavActive ? ' on' : ''}" data-mus-fav="${esc(active.id)}" aria-label="Favorita">${isFavActive ? '♥' : '♡'}</button>
      <div class="mus-dock-txt">${esc(active.titulo)} · <span style="color:#8EC9FF;font-weight:600">${esc(active.artista)}</span></div>
      <button type="button" class="mus-dock-play" id="mus-play-btn" data-mus-toggle aria-label="${musPlaying ? 'Pausar' : 'Reproducir'}">${musPlaying ? '⏸' : '▶'}</button>
    </div>` : '';

  el.innerHTML = `<div class="mus-wrap"><div class="mus-shell${musPlaying ? ' is-playing' : ''}" id="mus-shell-card">${bodyHtml}${dockHtml}</div></div>`;

  const seekEl = $('#mus-seek');
  if (seekEl) {
    seekEl.addEventListener('input', (e) => {
      if (musCurrentIdx < 0) musPlayIndex(musTracks.indexOf(active));
      const au = musEnsureAudio();
      au.currentTime = Number(e.target.value) || 0;
      musUpdateProgressDOM();
    });
  }
  const searchEl = $('#mus-search');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      musQuery = e.target.value;
      const pos = e.target.selectionStart || musQuery.length;
      renderMusicaView();
      const s2 = $('#mus-search');
      if (s2) { try { s2.focus(); s2.setSelectionRange(pos, pos); } catch (err) {} }
    });
  }
}

document.addEventListener('click', (e) => {
  const openArt = e.target.closest('[data-mus-open-artist]');
  if (openArt) {
    e.stopPropagation();
    musArtistSel = openArt.dataset.musOpenArtist || '';
    musSubView = 'artista';
    renderMusicaView();
    return;
  }
  const playArt = e.target.closest('[data-mus-play-artist]');
  if (playArt) {
    const k = playArt.dataset.musPlayArtist;
    const hit = musTracks.find((t) => musArtistKey(t.artista) === k);
    if (hit) {
      musSubView = 'reproductor';
      musPlayIndex(musTracks.indexOf(hit));
    }
    return;
  }
  const jumpCat = e.target.closest('[data-mus-jump-cat]');
  if (jumpCat) {
    musCatFilter = jumpCat.dataset.musJumpCat || 'Todas';
    musSubView = 'explorar';
    renderMusicaView();
    return;
  }
  const subB = e.target.closest('[data-mus-sub]');
  if (subB && !e.target.closest('[data-mus-toggle]') && !e.target.closest('[data-mus-fav]')) {
    musSubView = subB.dataset.musSub || 'explorar';
    renderMusicaView();
    return;
  }
  const catB = e.target.closest('[data-mus-cat]');
  if (catB) { musCatFilter = catB.dataset.musCat; musSubView = 'explorar'; renderMusicaView(); return; }
  const favB = e.target.closest('[data-mus-fav]');
  if (favB) {
    e.stopPropagation();
    const id = favB.dataset.musFav;
    if (musFavs.has(id)) musFavs.delete(id); else musFavs.add(id);
    try { localStorage.setItem(MUS_FAV_KEY, JSON.stringify(Array.from(musFavs))); } catch (err) {}
    if (currentSection === 'musica') renderMusicaView();
    return;
  }
  const rowB = e.target.closest('[data-mus-play-idx]');
  if (rowB) {
    e.stopPropagation();
    const idx = Number(rowB.dataset.musPlayIdx);
    if (idx === musCurrentIdx && musAudio) musTogglePlay();
    else musPlayIndex(idx);
    return;
  }
  if (e.target.closest('#view-musica [data-mus-toggle]')) { e.stopPropagation(); musTogglePlay(); return; }
  if (e.target.closest('#view-musica [data-mus-next]')) { musNextTrack(true); return; }
  if (e.target.closest('#view-musica [data-mus-prev]')) { musPrevTrack(); return; }
  if (e.target.closest('[data-mus-shuffle]')) {
    musShuffle = !musShuffle;
    showToast(musShuffle ? '🔀 Modo aleatorio activado.' : '🔀 Orden normal.');
    renderMusicaView();
    return;
  }
  if (e.target.closest('[data-mus-repeat]')) {
    musRepeat = musRepeat === 'all' ? 'one' : (musRepeat === 'one' ? 'off' : 'all');
    showToast(musRepeat === 'one' ? '🔂 Repetir esta canción.' : (musRepeat === 'all' ? '🔁 Repetir toda la lista.' : '🔁 Sin repetición.'));
    renderMusicaView();
    return;
  }
  if (e.target.closest('[data-mus-sleep]')) {
    const nextMins = musSleepEndsAt > Date.now()
      ? (Math.ceil((musSleepEndsAt - Date.now()) / 60000) <= 5 ? 15 : (Math.ceil((musSleepEndsAt - Date.now()) / 60000) <= 15 ? 30 : 0))
      : 5;
    musSetSleep(nextMins);
    return;
  }
});

window.JUMA_MUSICA = {
  tracks: () => musTracks.slice(),
  openWithQuery: (q) => {
    const raw = String(q || '').trim();
    const cats = ['Adoración', 'Alabanza', 'Alegría', 'Reflexión', 'Oración', 'Misión', 'Electrónica', 'Navidad'];
    const matchedCat = cats.find((c) => c.toLowerCase() === raw.toLowerCase());
    if (matchedCat) {
      musCatFilter = matchedCat;
      musQuery = '';
      musSubView = 'reproductor';
      switchSection('musica');
      const firstInCat = musTracks.find((t) => t.cat === matchedCat);
      if (firstInCat) musPlayIndex(musTracks.indexOf(firstInCat));
      return;
    }
    if (raw) {
      const f = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const hit = musTracks.find((t) => `${t.titulo} ${t.artista}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(f));
      musCatFilter = 'Todas';
      musQuery = hit ? '' : raw;
      musSubView = hit ? 'reproductor' : 'explorar';
      switchSection('musica');
      if (hit) musPlayIndex(musTracks.indexOf(hit));
      else musTogglePlay();
      return;
    }
    musCatFilter = 'Todas';
    musQuery = '';
    musSubView = 'explorar';
    switchSection('musica');
  }
};

/* ===================== Palabra Viva · Lecturas de Hoy (Liturgia + Biblia Católica) ===================== */
const LEC_CACHE_KEY = 'juma-lec-cache-v1';
const LEC_MODE_KEY = 'juma-lec-mode-v1';
const LEC_SZ_KEY = 'juma-lec-sz-v1';
let lecDate = new Date();
let lecTab = 'misa'; // 'misa' | 'horas'
let lecMode = (() => { try { return localStorage.getItem(LEC_MODE_KEY) || 'biblia'; } catch (e) { return 'biblia'; } })();
let lecFontSz = (() => { try { return parseFloat(localStorage.getItem(LEC_SZ_KEY) || '17') || 17; } catch (e) { return 17; } })();
let lecBibliaData = null;
let lecBibliaPromise = null;
const lecFeedCache = (() => { try { return JSON.parse(localStorage.getItem(LEC_CACHE_KEY) || '{}') || {}; } catch (e) { return {}; } })();
const lecFeedInFlight = new Map();

const LEC_BOOK_MAP = [
  ['cantar de los cantares', 'cant'], ['cantares', 'cant'], ['cantar', 'cant'], ['ct', 'cant'], ['cant', 'cant'],
  ['sabiduria', 'sab'], ['sab', 'sab'], ['wis', 'sab'],
  ['eclesiastico', 'eclo'], ['siracida', 'eclo'], ['sirac', 'eclo'], ['eclo', 'eclo'], ['si', 'eclo'], ['sir', 'eclo'],
  ['eclesiastes', 'ec'], ['qohelet', 'ec'], ['ec', 'ec'], ['ecl', 'ec'],
  ['1 samuel', '1sam'], ['1 sam', '1sam'], ['1sam', '1sam'], ['1 s', '1sam'], ['1s', '1sam'],
  ['2 samuel', '2sam'], ['2 sam', '2sam'], ['2sam', '2sam'], ['2 s', '2sam'], ['2s', '2sam'],
  ['1 reyes', '1re'], ['1 re', '1re'], ['1re', '1re'], ['1 r', '1re'], ['1r', '1re'],
  ['2 reyes', '2re'], ['2 re', '2re'], ['2re', '2re'], ['2 r', '2re'], ['2r', '2re'],
  ['1 cronicas', '1cro'], ['1 cro', '1cro'], ['1cro', '1cro'], ['1 cr', '1cro'], ['1cr', '1cro'],
  ['2 cronicas', '2cro'], ['2 cro', '2cro'], ['2cro', '2cro'], ['2 cr', '2cro'], ['2cr', '2cro'],
  ['1 macabeos', '1mac'], ['1 mac', '1mac'], ['1mac', '1mac'], ['1 m', '1mac'], ['1m', '1mac'],
  ['2 macabeos', '2mac'], ['2 mac', '2mac'], ['2mac', '2mac'], ['2 m', '2mac'], ['2m', '2mac'],
  ['1 corintios', '1co'], ['1 cor', '1co'], ['1cor', '1co'], ['1 co', '1co'], ['1co', '1co'],
  ['2 corintios', '2co'], ['2 cor', '2co'], ['2cor', '2co'], ['2 co', '2co'], ['2co', '2co'],
  ['1 tesalonicenses', '1ts'], ['1 tes', '1ts'], ['1 ts', '1ts'], ['1ts', '1ts'],
  ['2 tesalonicenses', '2ts'], ['2 tes', '2ts'], ['2 ts', '2ts'], ['2ts', '2ts'],
  ['1 timoteo', '1tim'], ['1 tim', '1tim'], ['1tim', '1tim'], ['1 tm', '1tim'], ['1tm', '1tim'],
  ['2 timoteo', '2tim'], ['2 tim', '2tim'], ['2tim', '2tim'], ['2 tm', '2tim'], ['2tm', '2tim'],
  ['1 pedro', '1pe'], ['1 pe', '1pe'], ['1pe', '1pe'], ['1 p', '1pe'], ['1p', '1pe'],
  ['2 pedro', '2pe'], ['2 pe', '2pe'], ['2pe', '2pe'], ['2 p', '2pe'], ['2p', '2pe'],
  ['1 juan', '1jn'], ['1 jn', '1jn'], ['1jn', '1jn'],
  ['2 juan', '2jn'], ['2 jn', '2jn'], ['2jn', '2jn'],
  ['3 juan', '3jn'], ['3 jn', '3jn'], ['3jn', '3jn'],
  ['hechos de los apostoles', 'hch'], ['hechos', 'hch'], ['hch', 'hch'], ['ac', 'hch'],
  ['mateo', 'mt'], ['mt', 'mt'],
  ['marcos', 'mc'], ['mc', 'mc'],
  ['lucas', 'lc'], ['lc', 'lc'],
  ['juan', 'jn'], ['jn', 'jn'],
  ['genesis', 'gn'], ['gn', 'gn'], ['gen', 'gn'],
  ['exodo', 'ex'], ['ex', 'ex'],
  ['levitico', 'lv'], ['lv', 'lv'], ['lev', 'lv'],
  ['numeros', 'nm'], ['nm', 'nm'], ['num', 'nm'],
  ['deuteronomio', 'dt'], ['dt', 'dt'], ['deut', 'dt'],
  ['josue', 'jos'], ['jos', 'jos'], ['jueces', 'jue'], ['jue', 'jue'], ['rut', 'rt'], ['rt', 'rt'],
  ['esdras', 'esd'], ['esd', 'esd'], ['nehemias', 'neh'], ['neh', 'neh'],
  ['tobias', 'tob'], ['tob', 'tob'], ['tb', 'tob'], ['judit', 'jdt'], ['jdt', 'jdt'], ['ester', 'est'], ['est', 'est'],
  ['job', 'job'], ['jb', 'job'],
  ['salmos', 'sal'], ['salmo', 'sal'], ['sal', 'sal'], ['ps', 'sal'],
  ['proverbios', 'prov'], ['prov', 'prov'], ['pr', 'prov'],
  ['isaias', 'is'], ['is', 'is'], ['jeremias', 'jer'], ['jer', 'jer'], ['jr', 'jer'],
  ['lamentaciones', 'lam'], ['lam', 'lam'], ['baruc', 'bar'], ['bar', 'bar'], ['ba', 'bar'],
  ['ezequiel', 'ez'], ['ez', 'ez'], ['daniel', 'dn'], ['dn', 'dn'], ['dan', 'dn'],
  ['oseas', 'os'], ['os', 'os'], ['joel', 'jl'], ['jl', 'jl'], ['amos', 'am'], ['am', 'am'],
  ['abdias', 'abd'], ['abd', 'abd'], ['ab', 'abd'], ['jonas', 'jon'], ['jon', 'jon'], ['miqueas', 'miq'], ['miq', 'miq'],
  ['nahum', 'nah'], ['nah', 'nah'], ['habacuc', 'hab'], ['hab', 'hab'], ['sofonias', 'sof'], ['sof', 'sof'],
  ['ageo', 'ag'], ['ag', 'ag'], ['zacarias', 'zac'], ['zac', 'zac'], ['malaquias', 'mal'], ['mal', 'mal'],
  ['romanos', 'rom'], ['rom', 'rom'], ['rm', 'rom'],
  ['galatas', 'gal'], ['gal', 'gal'], ['efesios', 'ef'], ['ef', 'ef'],
  ['filipenses', 'flp'], ['flp', 'flp'], ['fil', 'flp'], ['colosenses', 'col'], ['col', 'col'],
  ['tito', 'tit'], ['tit', 'tit'], ['filemon', 'flm'], ['flm', 'flm'],
  ['hebreos', 'heb'], ['heb', 'heb'], ['santiago', 'stgo'], ['stgo', 'stgo'],
  ['judas', 'jds'], ['jds', 'jds'], ['apocalipsis', 'ap'], ['ap', 'ap']
];

const LEC_OFFLINE_FIJAS = {
  '12-17': { l1: 'Gn 49, 2.8-10', sal: 'Sal 71, 1-4.7-8.17', ev: 'Mt 1, 1-17', santo: 'Feria Mayor de Adviento' },
  '12-18': { l1: 'Jer 23, 5-8', sal: 'Sal 71, 1-2.12-13.18-19', ev: 'Mt 1, 18-24', santo: 'Feria Mayor de Adviento' },
  '12-19': { l1: 'Jue 13, 2-7.24-25', sal: 'Sal 70, 3-6.16-17', ev: 'Lc 1, 5-25', santo: 'Feria Mayor de Adviento' },
  '12-20': { l1: 'Is 7, 10-14', sal: 'Sal 23, 1-6', ev: 'Lc 1, 26-38', santo: 'Feria Mayor de Adviento' },
  '12-21': { l1: 'Cant 2, 8-14', sal: 'Sal 32, 2-3.11-12.20-21', ev: 'Lc 1, 39-45', santo: 'San Pedro Canisio' },
  '12-22': { l1: '1 Sam 1, 24-28', sal: '1 Sam 2, 1.4-8', ev: 'Lc 1, 46-56', santo: 'Feria Mayor de Adviento' },
  '12-23': { l1: 'Mal 3, 1-4.23-24', sal: 'Sal 24, 4-5.8-10.14', ev: 'Lc 1, 57-66', santo: 'San Juan de Kety' },
  '12-24': { l1: '2 Sam 7, 1-5.8-12.14.16', sal: 'Sal 88, 2-5.27.29', ev: 'Lc 1, 67-79', santo: 'Víspera de Navidad' },
  '12-25': { l1: 'Is 52, 7-10', sal: 'Sal 97, 1-6', l2: 'Heb 1, 1-6', ev: 'Jn 1, 1-18', santo: 'Natividad del Señor (Navidad)' },
  '12-26': { l1: 'Hch 6, 8-10; 7, 54-59', sal: 'Sal 30, 3-4.6.8.16-17', ev: 'Mt 10, 17-22', santo: 'San Esteban, protomártir' },
  '12-27': { l1: '1 Jn 1, 1-4', sal: 'Sal 96, 1-2.5-6.11-12', ev: 'Jn 20, 2-8', santo: 'San Juan, apóstol y evangelista' },
  '12-28': { l1: '1 Jn 1, 5-2, 2', sal: 'Sal 123, 2-5.7-8', ev: 'Mt 2, 13-18', santo: 'Santos Inocentes, mártires' },
  '1-1':   { l1: 'Nm 6, 22-27', sal: 'Sal 66, 2-3.5-6.8', l2: 'Gal 4, 4-7', ev: 'Lc 2, 16-21', santo: 'Santa María, Madre de Dios' },
  '1-6':   { l1: 'Is 60, 1-6', sal: 'Sal 71, 1-2.7-8.10-13', l2: 'Ef 3, 2-3.5-6', ev: 'Mt 2, 1-12', santo: 'Epifanía del Señor' },
  '2-16':  { l1: '1 Ts 2, 2-8', sal: 'Sal 95, 1-3.7-8.10', ev: 'Mt 9, 35-38', santo: 'San José Allamano, fundador' },
  '3-19':  { l1: '2 Sam 7, 4-5.12-14.16', sal: 'Sal 88, 2-5.27.29', l2: 'Rom 4, 13.16-18.22', ev: 'Mt 1, 16.18-21.24', santo: 'San José, esposo de la Virgen María' },
  '3-25':  { l1: 'Is 7, 10-14', sal: 'Sal 39, 7-11', l2: 'Heb 10, 4-10', ev: 'Lc 1, 26-38', santo: 'La Anunciación del Señor' },
  '6-20':  { l1: 'Is 61, 9-11', sal: 'Sal 112, 1-8', ev: 'Jn 19, 25-27', santo: 'Nuestra Señora de la Consolata' },
  '6-29':  { l1: 'Hch 12, 1-11', sal: 'Sal 33, 2-9', l2: '2 Tim 4, 6-8.17-18', ev: 'Mt 16, 13-19', santo: 'San Pedro y San Pablo' },
  '8-15':  { l1: 'Ap 11, 19; 12, 1-6.10', sal: 'Sal 44, 10-12.16', l2: '1 Co 15, 20-27', ev: 'Lc 1, 39-56', santo: 'Asunción de la Virgen María' },
  '11-1':  { l1: 'Ap 7, 2-4.9-14', sal: 'Sal 23, 1-6', l2: '1 Jn 3, 1-3', ev: 'Mt 5, 1-12', santo: 'Todos los Santos' },
  '12-8':  { l1: 'Gn 3, 9-15.20', sal: 'Sal 97, 1-4', l2: 'Ef 1, 3-6.11-12', ev: 'Lc 1, 26-38', santo: 'Inmaculada Concepción' },
  '12-12': { l1: 'Eclo 24, 23-31', sal: 'Sal 44, 11-12.14-17', ev: 'Lc 1, 39-47', santo: 'Nuestra Señora de Guadalupe' }
};

function lecDateKey(dt) {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

function lecEnsureBiblia() {
  if (lecBibliaData) return Promise.resolve(lecBibliaData);
  if (lecBibliaPromise) return lecBibliaPromise;
  lecBibliaPromise = fetch('biblioteca/biblia-catolica.json')
    .then((r) => { if (!r.ok) throw new Error('Biblia JSON'); return r.json(); })
    .then((d) => { lecBibliaData = d; return d; })
    .catch(() => null);
  return lecBibliaPromise;
}

function lecParseCitation(rawCite) {
  let clean = String(rawCite || '')
    .replace(/^(?:Lectura\s+de(?:l)?\s+(?:santo\s+evangelio\s+según|libro\s+de(?:l| la| los| las)?(?:\s+profeta)?|la\s+carta(?:\s+del\s+apóstol\s+san|\s+a\s+los)?|los(?:\s+hechos)?)|Del\s+libro\s+de(?:l| la)?(?:\s+profeta)?|Santo\s+Evangelio\s+según|Evangelio\s+según|Del\s+evangelio\s+según)\s+/i, '')
    .replace(/^Salmo\s+responsorial\s+/i, 'Salmo ')
    .replace(/\bSan\s+/gi, '')
    .replace(/\.\s*$/, '')
    .trim();
  const folded = clean.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  let bookId = '';
  let rest = clean;
  for (const [alias, id] of LEC_BOOK_MAP) {
    const re = new RegExp('^' + alias.replace(/\s+/g, '\\s+') + '\\b\\s*(.*)$', 'i');
    const m = folded.match(re);
    if (m) {
      bookId = id;
      rest = m[1].trim();
      break;
    }
  }
  if (!bookId && /^sal/i.test(folded)) {
    bookId = 'sal';
    rest = folded.replace(/^salmo(?:s)?\s*/i, '').trim();
  }
  if (!bookId) return null;

  // En Salmos tipo "33(32),2-3.11-12", la Biblia Platense (Straubinger) usa la numeración litúrgica entre paréntesis (32)
  if (bookId === 'sal') {
    const mPs = rest.match(/^\d+\s*\((\d+)\)\s*[,:]?\s*(.*)$/);
    if (mPs) rest = mPs[1] + (mPs[2] ? ',' + mPs[2] : '');
  } else {
    rest = rest.replace(/\(\d+\)/g, '');
  }

  // Soportar segmentos separados por ";" (ej. "6,8-10; 7,54-59")
  const segs = rest.split(';').map((s) => s.trim()).filter(Boolean);
  const ranges = [];
  let lastCap = 1;
  for (const seg of segs) {
    const m = seg.match(/^(\d+)\s*[,:]\s*(.+)$/);
    let cap = lastCap;
    let vPart = seg;
    if (m) {
      cap = parseInt(m[1], 10);
      vPart = m[2];
    } else if (/^\d+$/.test(seg)) {
      cap = parseInt(seg, 10);
      ranges.push({ cap, from: 1, to: 999 });
      lastCap = cap;
      continue;
    }
    lastCap = cap;

    // Rango entre capítulos tipo "1,5-2,2"
    const mCross = vPart.match(/^(\d+)[a-z]?\s*-\s*(\d+)\s*,\s*(\d+)[a-z]?$/i);
    if (mCross) {
      const v1 = parseInt(mCross[1], 10);
      const cap2 = parseInt(mCross[2], 10);
      const v2 = parseInt(mCross[3], 10);
      ranges.push({ cap, from: v1, to: 999 });
      for (let cc = cap + 1; cc < cap2; cc++) ranges.push({ cap: cc, from: 1, to: 999 });
      ranges.push({ cap: cap2, from: 1, to: v2 });
      lastCap = cap2;
      continue;
    }

    const parts = vPart.split(/[.,]+/).map((p) => p.trim()).filter(Boolean);
    for (const p of parts) {
      const mr = p.match(/^(\d+)[a-z]?(?:\s*-\s*(\d+)[a-z]?)?$/i);
      if (mr) {
        const a = parseInt(mr[1], 10);
        const b = mr[2] ? parseInt(mr[2], 10) : a;
        ranges.push({ cap, from: a, to: b });
      }
    }
  }
  if (!ranges.length) return null;
  return { bookId, ranges, firstCap: ranges[0].cap, firstV: ranges[0].from, firstTo: ranges[0].to };
}

function lecExtractVerses(biblia, citeStr) {
  if (!biblia || !Array.isArray(biblia.b)) return null;
  const parsed = lecParseCitation(citeStr);
  if (!parsed) return null;
  const bk = biblia.b.find((x) => x.id === parsed.bookId);
  if (!bk || !Array.isArray(bk.c)) return null;
  const out = [];
  for (const rg of parsed.ranges) {
    const ch = bk.c[rg.cap - 1];
    if (!Array.isArray(ch)) continue;
    for (const pair of ch) {
      const vn = Number(pair[0]);
      if (vn >= rg.from && vn <= rg.to) {
        out.push({ cap: rg.cap, v: vn, txt: pair[1] });
      }
    }
  }
  if (!out.length) return null;
  const hash = `#book=${encodeURIComponent(bk.id)}&cap=${parsed.firstCap}&v=${parsed.firstV}&to=${parsed.firstTo >= 999 ? parsed.firstV : parsed.firstTo}`;
  return { bookName: bk.n, bookId: bk.id, cap: parsed.firstCap, verses: out, hash };
}

function lecOfflineDay(dt) {
  const L = window.JUMA_FE ? window.JUMA_FE.liturgia(dt) : { texto: '', tiempo: 'Ordinario', nombre: 'Día litúrgico', color: { n: 'Verde', hex: '#17824A' }, ciclo: 'A', par: 'I' };
  const key = (dt.getMonth() + 1) + '-' + dt.getDate();
  const f = LEC_OFFLINE_FIJAS[key];
  if (f) {
    return {
      source: 'offline',
      title: L.fiesta || L.nombre,
      saint: f.santo || '',
      readings: [
        f.l1 ? { role: 'Primera Lectura', cite: f.l1, text: '' } : null,
        f.sal ? { role: 'Salmo Responsorial', cite: f.sal, text: '' } : null,
        f.l2 ? { role: 'Segunda Lectura', cite: f.l2, text: '' } : null,
        f.ev ? { role: 'Santo Evangelio', cite: f.ev, text: '', isGospel: true } : null
      ].filter(Boolean),
      comment: null
    };
  }
  const doy = Math.floor((dt - new Date(dt.getFullYear(), 0, 0)) / 86400000);
  const pools = {
    Adviento: [
      { l1: 'Is 11, 1-10', sal: 'Sal 71, 1-2.7-8.12-13.17', ev: 'Lc 10, 21-24' },
      { l1: 'Is 40, 1-11', sal: 'Sal 95, 1-3.10-13', ev: 'Mt 18, 12-14' }
    ],
    Navidad: [
      { l1: '1 Jn 2, 18-21', sal: 'Sal 95, 1-2.11-13', ev: 'Jn 1, 1-18' },
      { l1: '1 Jn 3, 7-10', sal: 'Sal 97, 1.7-9', ev: 'Jn 1, 35-42' }
    ],
    Cuaresma: [
      { l1: 'Is 55, 10-11', sal: 'Sal 33, 4-7.16-19', ev: 'Mt 6, 7-15' },
      { l1: 'Jon 3, 1-10', sal: 'Sal 50, 3-4.12-13.18-19', ev: 'Lc 11, 29-32' }
    ],
    Pascua: [
      { l1: 'Hch 4, 32-37', sal: 'Sal 92, 1-2.5', ev: 'Jn 3, 7-15' },
      { l1: 'Hch 5, 17-26', sal: 'Sal 33, 2-9', ev: 'Jn 3, 16-21' }
    ],
    Ordinario: [
      { l1: 'Sant 1, 1-11', sal: 'Sal 118, 67-68.71-72.75-77', ev: 'Mc 8, 11-13' },
      { l1: 'Ef 2, 1-10', sal: 'Sal 99, 1-5', ev: 'Lc 12, 13-21' },
      { l1: 'Flp 4, 4-9', sal: 'Sal 111, 1-9', ev: 'Mt 5, 13-16' }
    ]
  };
  const tk = /Adviento/i.test(L.tiempo) ? 'Adviento' : (/Navidad/i.test(L.tiempo) ? 'Navidad' : (/Cuaresma|Semana/i.test(L.tiempo) ? 'Cuaresma' : (/Pascua/i.test(L.tiempo) ? 'Pascua' : 'Ordinario')));
  const pick = pools[tk][doy % pools[tk].length];
  return {
    source: 'offline',
    title: L.fiesta || L.nombre,
    saint: '',
    readings: [
      { role: 'Primera Lectura', cite: pick.l1, text: '' },
      { role: 'Salmo Responsorial', cite: pick.sal, text: '' },
      { role: 'Santo Evangelio', cite: pick.ev, text: '', isGospel: true }
    ],
    comment: null
  };
}

function lecFetchDay(dt) {
  const dk = lecDateKey(dt);
  if (lecFeedCache[dk]) return Promise.resolve(lecFeedCache[dk]);
  if (lecFeedInFlight.has(dk)) return lecFeedInFlight.get(dk);

  const prom = fetch(`https://feed.evangelizo.org/v2/reader.php?date=${dk}&lang=SP&type=xml`, { cache: 'no-store' })
    .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
    .then((xmlTxt) => {
      const doc = new DOMParser().parseFromString(xmlTxt, 'text/xml');
      const getT = (tag) => {
        const n = doc.querySelector(tag);
        return n ? String(n.textContent || '').trim() : '';
      };
      const r1c = getT('reading_text1_lt');
      const r1t = getT('reading_text1');
      const r2c = getT('reading_text2_lt');
      const r2t = getT('reading_text2');
      const r3c = getT('reading_text3_lt');
      const r3t = getT('reading_text3');
      const evc = getT('reading_gospel_lt');
      const evt = getT('reading_gospel');
      if (!r1c && !evc) return null;
      const readings = [];
      if (r1c || r1t) readings.push({ role: 'Primera Lectura', cite: r1c || getT('reading_text1_st'), text: r1t });
      if (r2c || r2t) readings.push({ role: 'Salmo Responsorial', cite: r2c || getT('reading_text2_st'), text: r2t });
      if (r3c || r3t) readings.push({ role: 'Segunda Lectura', cite: r3c || getT('reading_text3_st'), text: r3t });
      if (evc || evt) readings.push({ role: 'Santo Evangelio', cite: evc || getT('reading_gospel_st'), text: evt, isGospel: true });
      const comBody = getT('comment');
      const obj = {
        source: 'live',
        title: getT('litugic_t'),
        saint: getT('saint'),
        readings,
        comment: comBody ? { title: getT('comment_t'), author: getT('comment_a'), text: comBody } : null
      };
      lecFeedCache[dk] = obj;
      try {
        const keys = Object.keys(lecFeedCache);
        if (keys.length > 14) delete lecFeedCache[keys[0]];
        localStorage.setItem(LEC_CACHE_KEY, JSON.stringify(lecFeedCache));
      } catch (e) {}
      return obj;
    })
    .catch(() => null)
    .finally(() => lecFeedInFlight.delete(dk));

  lecFeedInFlight.set(dk, prom);
  return prom;
}

function lecFormatPlainText(txt) {
  return String(txt || '')
    .split(/\n{2,}/)
    .map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`)
    .join('');
}

async function renderLecturasView() {
  const el = $('#view-lecturas'); if (!el) return;
  const FE = window.JUMA_FE;
  const L = FE ? FE.liturgia(lecDate) : { texto: lecDate.toLocaleDateString('es-VE'), tiempo: 'Ordinario', nombre: 'Liturgia del día', fiesta: '', color: { n: 'Verde', hex: '#17824A' }, ciclo: 'A', par: 'I' };
  const mis = FE ? FE.misteriosHoy(lecDate) : null;
  const dk = lecDateKey(lecDate);
  const isoVal = `${dk.slice(0, 4)}-${dk.slice(4, 6)}-${dk.slice(6, 8)}`;
  const cachedOrOffline = lecFeedCache[dk] || lecOfflineDay(lecDate);

  const paint = (dayData, biblia, loadingLive) => {
    if (currentSection !== 'lecturas') return;
    const borderHex = L.color && L.color.hex === '#FFFFFF' ? '#B9C8E4' : (L.color && L.color.hex ? L.color.hex : '#17824A');
    const readingsHtml = (dayData.readings || []).map((rd) => {
      const bib = lecExtractVerses(biblia, rd.cite);
      const useBib = (lecMode === 'biblia' || !rd.text) && bib && bib.verses.length;
      const bodyHtml = useBib
        ? bib.verses.map((v) => `<div class="lec-v"><span class="lec-vn">${v.v}</span><span class="lec-vt">${esc(v.txt)}</span></div>`).join('')
        : (rd.text ? lecFormatPlainText(rd.text) : `<p style="color:var(--muted)">Cargando texto desde la Biblia Católica…</p>`);
      const cierreLit = rd.isGospel ? 'Palabra del Señor. — <b>Gloria a ti, Señor Jesús.</b>' : (/Salmo/i.test(rd.role) ? 'Respondemos con fe al Señor.' : 'Palabra de Dios. — <b>Te alabamos, Señor.</b>');
      return `<article class="lec-card">
        <div class="lec-card-head">
          <div>
            <span class="lec-card-tag">${esc(rd.role)}${useBib ? ' · Biblia Platense (Straubinger)' : (rd.text ? ' · Texto Litúrgico' : '')}</span>
            <h2 class="lec-card-cite">${esc(rd.cite)}</h2>
          </div>
          ${bib ? `<button type="button" class="btn btn-soft btn-sm" data-lec-bib="${esc(bib.hash)}">📖 Abrir capítulo</button>` : ''}
        </div>
        ${rd.isGospel ? `<div class="lec-aclam">✨ <i>«Lectura del santo Evangelio según ${esc(bib ? bib.bookName : rd.cite)}»</i></div>` : ''}
        <div class="lec-body" style="--lec-sz:${lecFontSz}px">${bodyHtml}</div>
        <div class="lec-foot">
          <small style="color:var(--muted);font-size:13px">${cierreLit}</small>
          ${bib ? `<button type="button" class="btn btn-ghost btn-sm" data-lec-bib="${esc(bib.hash)}">Ver en Sagrada Biblia →</button>` : ''}
        </div>
      </article>`;
    }).join('');

    const comHtml = dayData.comment ? `<article class="lec-card" style="background:#F8FAFF">
      <div class="lec-card-head">
        <div>
          <span class="lec-card-tag">✨ Reflexión del Evangelio</span>
          <h2 class="lec-card-cite">${esc(dayData.comment.title || 'Meditación del día')}</h2>
          ${dayData.comment.author ? `<small style="color:var(--muted)">${esc(dayData.comment.author)}</small>` : ''}
        </div>
      </div>
      <div class="lec-body" style="--lec-sz:${lecFontSz}px">${lecFormatPlainText(dayData.comment.text)}</div>
    </article>` : '';

    const horasHtml = `<div style="display:flex;flex-direction:column;gap:14px">
      <article class="lec-card">
        <div class="lec-card-head"><div><span class="lec-card-tag">🌅 Oración de la Mañana (Laudes)</span><h2 class="lec-card-cite">Ofrecimiento del día misionero</h2></div></div>
        <div class="lec-body" style="--lec-sz:${lecFontSz}px">
          <p><i>Señor, ábreme los labios, y mi boca proclamará tu alabanza.</i></p>
          <p>Señor Dios nuestro, al comenzar este día te ofrecemos nuestras fuerzas, estudios, familias y el servicio en JUMA Duaca. Haz que caminemos hoy guiados por tu Palabra y el ejemplo de la Virgen Consolata y San José Allamano. Amén.</p>
        </div>
        <div class="lec-foot"><button type="button" class="btn btn-soft btn-sm" data-feopen="ora">📿 Ver todas las oraciones</button></div>
      </article>
      <article class="lec-card">
        <div class="lec-card-head"><div><span class="lec-card-tag">☀️ Mediodía · Tradición Católica</span><h2 class="lec-card-cite">${/Pascua/i.test(L.tiempo) ? 'Reina del Cielo (Regina Caeli)' : 'El Ángelus'}</h2></div></div>
        <div class="lec-body" style="--lec-sz:${lecFontSz}px">
          ${/Pascua/i.test(L.tiempo)
            ? '<p><b>V.</b> Alégrate, Reina del cielo, aleluya.<br><b>R.</b> Porque el que mereciste llevar en tu seno, aleluya,<br><b>V.</b> Resucitó según su palabra, aleluya.<br><b>R.</b> Ruega al Señor por nosotros, aleluya.</p>'
            : '<p><b>V.</b> El ángel del Señor anunció a María.<br><b>R.</b> Y concibió por obra del Espíritu Santo. <i>(Avemaría)</i><br><b>V.</b> He aquí la esclava del Señor.<br><b>R.</b> Hágase en mí según tu palabra. <i>(Avemaría)</i><br><b>V.</b> Y el Verbo se hizo carne.<br><b>R.</b> Y habitó entre nosotros. <i>(Avemaría)</i></p>'}
        </div>
      </article>
      ${mis ? `<article class="lec-card">
        <div class="lec-card-head"><div><span class="lec-card-tag">📿 Santo Rosario de hoy</span><h2 class="lec-card-cite">${esc(mis.n)}</h2></div><button type="button" class="btn btn-ghost btn-sm" data-feopen="ros">Guía del Rosario</button></div>
        <div class="lec-body" style="--lec-sz:${lecFontSz}px"><ol style="margin:0;padding-left:20px">${mis.l.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>
      </article>` : ''}
      <article class="lec-card">
        <div class="lec-card-head"><div><span class="lec-card-tag">🌙 Oración de la Noche (Completas)</span><h2 class="lec-card-cite">Examen breve y Acto de Contrición</h2></div></div>
        <div class="lec-body" style="--lec-sz:${lecFontSz}px">
          <p><i>En tus manos, Señor, encomiendo mi espíritu.</i></p>
          <p>«Jesús, mi Señor y Redentor: yo me arrepiento de todos los pecados que he cometido hasta hoy, y me pesa de todo corazón porque con ellos he ofendido a un Dios tan bueno. Propongo firmemente no volver a pecar y confío en que, por tu infinita misericordia, me has de conceder el perdón de mis culpas y me has de llevar a la vida eterna. Amén.»</p>
        </div>
      </article>
    </div>`;

    el.innerHTML = `<div class="lec-wrap">
      <div class="lec-hero" style="border-left-color:${esc(borderHex)}">
        <div class="lec-datebar">
          <div>
            <p class="eyebrow" style="margin:0 0 2px">Palabra Viva · Misal y Biblia JUMA</p>
            <h1 class="h-display h-lg" style="margin:0">${esc(dayData.title || L.fiesta || L.nombre)}</h1>
            <small style="color:var(--muted);font-weight:700">${esc(L.texto)}${dayData.saint ? ' · 🌟 ' + esc(dayData.saint) : ''}</small>
          </div>
          <div class="lec-date-nav">
            <button type="button" class="btn btn-ghost btn-sm" data-lec-day="-1" aria-label="Día anterior">‹ Ayer</button>
            <input type="date" class="lec-date-in" id="lec-date-pick" value="${esc(isoVal)}" aria-label="Elegir fecha">
            <button type="button" class="btn btn-ghost btn-sm" data-lec-day="0">Hoy</button>
            <button type="button" class="btn btn-ghost btn-sm" data-lec-day="1" aria-label="Día siguiente">Mañana ›</button>
          </div>
        </div>
        <div class="lec-meta">
          <span class="lec-badge">🎨 Color: ${esc((L.color && L.color.n) || 'Litúrgico')}</span>
          <span class="lec-badge">📅 Ciclo ${esc(L.ciclo)} · Año ${esc(L.par)}</span>
          <span class="lec-badge">${dayData.source === 'live' ? '✅ Lecturas oficiales del día' : (loadingLive ? '⏳ Sincronizando lecturas…' : '📴 Leccionario offline + Biblia')}</span>
        </div>
        <div class="lec-tabs">
          <div class="lec-seg" role="tablist">
            <button type="button" class="${lecTab === 'misa' ? 'on' : ''}" data-lec-tab="misa">📖 Lecturas de la Misa</button>
            <button type="button" class="${lecTab === 'horas' ? 'on' : ''}" data-lec-tab="horas">🙏 Oración del día</button>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            ${lecTab === 'misa' ? `<div class="lec-seg">
              <button type="button" class="${lecMode === 'biblia' ? 'on' : ''}" data-lec-mode="biblia" title="Muestra los versículos exactos de tu Biblia Católica JUMA">Biblia Católica</button>
              <button type="button" class="${lecMode === 'misal' ? 'on' : ''}" data-lec-mode="misal" title="Muestra el texto corrido del Leccionario litúrgico">Texto Misal</button>
            </div>` : ''}
            <button type="button" class="btn btn-ghost btn-sm" data-lec-sz="-1" title="Reducir letra">A−</button>
            <button type="button" class="btn btn-ghost btn-sm" data-lec-sz="1" title="Aumentar letra">A+</button>
          </div>
        </div>
      </div>

      ${lecTab === 'misa' ? readingsHtml + comHtml : horasHtml}
    </div>`;

    const dp = $('#lec-date-pick');
    if (dp) {
      dp.addEventListener('change', (e) => {
        const val = String(e.target.value || '');
        const m = val.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (m) {
          lecDate = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
          renderLecturasView();
        }
      });
    }
  };

  const bibliaSync = lecBibliaData;
  paint(cachedOrOffline, bibliaSync, !lecFeedCache[dk]);

  Promise.all([lecEnsureBiblia(), lecFeedCache[dk] ? Promise.resolve(lecFeedCache[dk]) : lecFetchDay(lecDate)])
    .then(([bib, live]) => {
      paint(live || lecFeedCache[dk] || lecOfflineDay(lecDate), bib, false);
    });
}

document.addEventListener('click', (e) => {
  const dayB = e.target.closest('[data-lec-day]');
  if (dayB) {
    const delta = Number(dayB.dataset.lecDay);
    if (delta === 0) lecDate = new Date();
    else lecDate = new Date(lecDate.getFullYear(), lecDate.getMonth(), lecDate.getDate() + delta);
    renderLecturasView();
    return;
  }
  const tabB = e.target.closest('[data-lec-tab]');
  if (tabB) { lecTab = tabB.dataset.lecTab || 'misa'; renderLecturasView(); return; }
  const modeB = e.target.closest('[data-lec-mode]');
  if (modeB) {
    lecMode = modeB.dataset.lecMode || 'biblia';
    try { localStorage.setItem(LEC_MODE_KEY, lecMode); } catch (err) {}
    renderLecturasView();
    return;
  }
  const szB = e.target.closest('[data-lec-sz]');
  if (szB) {
    lecFontSz = Math.max(14, Math.min(24, lecFontSz + Number(szB.dataset.lecSz || 0)));
    try { localStorage.setItem(LEC_SZ_KEY, String(lecFontSz)); } catch (err) {}
    renderLecturasView();
    return;
  }
  const bibB = e.target.closest('[data-lec-bib]');
  if (bibB) { abrirLibro('biblia-catolica', bibB.dataset.lecBib || ''); }
});
/* Juego a pantalla completa (mismo marco que la Biblioteca) */
function abrirJuego(url) {
  /* Sin internet y sin sesión también se puede jugar (los puntos misioneros se cuentan con cuenta) */
  if (!currentUser && navigator.onLine !== false) { openAuthModal(); return; }
  if ($('#lib-reader')) return;
  const r = document.createElement('div');
  r.id = 'lib-reader';
  r.setAttribute('role', 'dialog'); r.setAttribute('aria-modal', 'true'); r.setAttribute('aria-label', 'Juego');
  r.innerHTML = `<iframe title="Juego" src="${esc(url)}?v=140" allow="fullscreen; camera"></iframe><button type="button" class="lib-salir" aria-label="Salir del juego">✕</button>`;
  document.body.appendChild(r);
  /* Botón Atrás del teléfono: cierra el juego en vez de salir de la app */
  try { history.pushState({ jumaJuego: 1 }, ''); } catch (e) {}
  const b = r.querySelector('.lib-salir'); let t = 0;
  b.addEventListener('click', () => {
    if (b.classList.contains('abierto')) { cerrarLibro(); return; }
    b.classList.add('abierto'); b.textContent = 'Salir';
    clearTimeout(t); t = setTimeout(() => { b.classList.remove('abierto'); b.textContent = '✕'; }, 3000);
  });
  misioneros.iniciarSesion(url.replace(/^juegos\//, '').replace(/\.html$/, ''));
  document.documentElement.style.overflow = 'hidden';
}
document.addEventListener('click', (e) => {
  const j = e.target.closest('[data-jugar-juego]'); if (j) { abrirJuego(j.dataset.jugarJuego); return; }
  if (e.target.closest('[data-open-ranking]')) { openRankingModal(); return; }
  const rt = e.target.closest('[data-rank-tab]');
  if (rt) { rankingJuegoTab = rt.dataset.rankTab; rankingMostrarTodos = false; openRankingModal(); return; }
  if (e.target.closest('[data-rank-todos]')) { rankingMostrarTodos = !rankingMostrarTodos; openRankingModal(); return; }
});
/* El juego envía sus puntos misioneros y su puntaje récord; se guardan en miembros/{uid} */
window.addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data) return;
  if (e.data.tipo === 'juma-cerrar') { cerrarLibro(); return; }
  if (e.data.tipo !== 'juma-puntos') return;
  /* Cada juego envía su total; el módulo de puntos misioneros lo convierte en bonificación */
  misioneros.partida(e.data.juego, e.data.total);
  if (e.data.juego === 'huir' && Number(e.data.mejor) > 0) guardarPuntajeJuego('huir', Number(e.data.mejor));
});
/* La barra del perfil se repinta sola al cambiar el tiempo o una partida; los puntos suben a la nube */
misioneros.alCambiar(() => { actualizarBarraMisionera(); guardarPuntosMisioneros(misioneros.puntos()); });
function barraMisionerHtml() {
  const e = misioneros.estado();
  return `<section class="mis-card" aria-label="Puntos misioneros">
    <div class="mis-top"><b class="mis-nivel" id="mis-nivel">${esc(e.nivel.nombre)}</b><span class="mis-pts"><b id="mis-pts">${e.pts.toLocaleString('es-VE')}</b> pts</span></div>
    <div class="mis-bar" role="progressbar" aria-label="Avance al siguiente nivel" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(e.nivel.progreso * 100)}"><i id="mis-fill" style="width:${(e.nivel.progreso * 100).toFixed(1)}%"></i></div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:4px">
      <small id="mis-next">${textoMisionero(e)}</small>
      <button type="button" class="btn btn-soft btn-sm" style="min-height:30px;padding:0 10px;font-size:12px" data-open-ranking>🏆 Ver ranking de puntos</button>
    </div>
  </section>`;
}
function textoMisionero(e) {
  const h = `${e.horas.toFixed(1)} h jugadas`;
  return e.nivel.siguiente ? `Faltan ${e.nivel.faltan.toLocaleString('es-VE')} pts para ${e.nivel.siguiente.nombre} · ${h}` : `Nivel máximo alcanzado · ${h}`;
}
function actualizarBarraMisionera() {
  const fill = document.getElementById('mis-fill'); if (!fill) return;
  const e = misioneros.estado();
  document.getElementById('mis-pts').textContent = e.pts.toLocaleString('es-VE');
  document.getElementById('mis-nivel').textContent = e.nivel.nombre;
  fill.style.width = (e.nivel.progreso * 100).toFixed(1) + '%';
  fill.parentElement.setAttribute('aria-valuenow', String(Math.round(e.nivel.progreso * 100)));
  document.getElementById('mis-next').textContent = textoMisionero(e);
}
let ultimoEnvioPuntos = -1, ultimoIntentoPuntos = 0;
const CLAVE_PEND = (uid) => 'juma-mis-pend-' + uid;
/* Los puntos siempre quedan guardados en el teléfono (js/misioneros.js). Aquí se envían a la nube:
   sin internet, o si falla, quedan pendientes y se reintentan solos (al volver internet, al abrir la app o al cerrar un juego). */
function guardarPuntosMisioneros(total, forzar) {
  if (!currentUser) return;
  const uid = currentUser.uid;
  try { localStorage.setItem(CLAVE_PEND(uid), String(total)); } catch (e) {}
  if (!fb || !fb.setDoc || !fb.db || navigator.onLine === false) return;
  if (total === ultimoEnvioPuntos) return;
  const ahora = Date.now();
  if (!forzar && ahora - ultimoIntentoPuntos < 20000) return;
  ultimoIntentoPuntos = ahora; ultimoEnvioPuntos = total;
  fb.setDoc(fb.doc(fb.db, 'miembros', uid), { puntosMisioneros: total, puntosActualizado: fb.serverTimestamp() }, { merge: true })
    .then(() => { try { if (localStorage.getItem(CLAVE_PEND(uid)) === String(total)) localStorage.removeItem(CLAVE_PEND(uid)); } catch (e) {} })
    .catch(() => { ultimoEnvioPuntos = -1; });
  const yo = (miembros || []).find((x) => x && x.uid === uid);
  if (yo) { yo.puntosMisioneros = Math.max(Number(yo.puntosMisioneros) || 0, total); if (modalKey === 'ranking') openRankingModal(); }
}
function guardarPuntajeJuego(juegoId, mejor) {
  const pts = Math.floor(Number(mejor) || 0);
  if (!currentUser || !juegoId || pts <= 0) return;
  const uid = currentUser.uid;
  const loc = leerPuntajesLocal(uid);
  if (pts <= (Number(loc[juegoId]) || 0)) return;
  loc[juegoId] = pts;
  try { localStorage.setItem(CLAVE_JUEGOS_MAX(uid), JSON.stringify(loc)); } catch (e) {}
  const yo = (miembros || []).find((x) => x && x.uid === uid);
  if (yo) {
    yo.puntajesJuegos = Object.assign({}, yo.puntajesJuegos || {}, { [juegoId]: pts });
    if (modalKey === 'ranking') openRankingModal();
  }
  if (!fb || !fb.setDoc || !fb.db || navigator.onLine === false) return;
  fb.setDoc(fb.doc(fb.db, 'miembros', uid), { puntajesJuegos: { [juegoId]: pts } }, { merge: true }).catch(() => {});
}
/* Al tener sesión y conexión: sube lo pendiente y toma de la nube el máximo ya guardado */
async function sincronizarPuntos() {
  if (!currentUser || !fb || !fb.db || navigator.onLine === false) return;
  const uid = currentUser.uid;
  try {
    const snap = await withTimeout(fb.getDoc(fb.doc(fb.db, 'miembros', uid)), 6000);
    if (snap.exists()) {
      const d = snap.data() || {};
      misioneros.fijarPiso(d.puntosMisioneros);
      const nubeHuir = Number(d.puntajesJuegos && d.puntajesJuegos.huir) || 0;
      const loc = leerPuntajesLocal(uid);
      if (nubeHuir > (Number(loc.huir) || 0)) {
        loc.huir = nubeHuir;
        try { localStorage.setItem(CLAVE_JUEGOS_MAX(uid), JSON.stringify(loc)); } catch (e) {}
      } else if ((Number(loc.huir) || 0) > nubeHuir) {
        fb.setDoc(fb.doc(fb.db, 'miembros', uid), { puntajesJuegos: { huir: Number(loc.huir) } }, { merge: true }).catch(() => {});
      }
    }
  } catch (e) { /* sin permiso o sin conexión: se intenta otra vez después */ }
  guardarPuntosMisioneros(misioneros.puntos(), true);
}
window.addEventListener('online', () => { sincronizarPuntos(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) guardarPuntosMisioneros(misioneros.puntos(), true); });

/* ===================== Amigos: todos los registrados con nombre y foto ===================== */
function openFriendsModal() {
  if (!currentUser) { openAuthModal(); return; }
  const lista = getRegisteredMembersForDm(miUid(), miCorreo());
  const fila = (m) => `<button type="button" class="fr-row" data-open-dm="${esc(m.uid)}"><span class="av-wrap" data-pres="${esc(m.uid)}">${avatarHtml(m.foto, (m.primerNombre || m.nombre).charAt(0).toUpperCase())}</span><span class="fr-n"><b>${esc(m.nombre)}</b><small>${esc(roleLabel(m.rol))} · ★ ${Number((m.raw && m.raw.puntosMisioneros) || 0).toLocaleString('es-VE')}</small></span></button>`;
  openModal(`<div class="overlay overlay-sheet" role="dialog" aria-modal="true" aria-labelledby="fr-t">
    <div class="sheet sheet-auto" style="max-width:460px">
      <div class="chat-top notif-head"><div><b id="fr-t" style="font-size:19px;display:block">Amigos</b><small style="font-size:12.5px">${lista.length} registrado${lista.length === 1 ? '' : 's'} en JUMA</small></div>
      <button type="button" class="x-btn" data-close aria-label="Cerrar">${ic('x')}</button></div>
      <div class="fr-list">${lista.length ? lista.map(fila).join('') : '<p class="body" style="padding:24px;text-align:center">Aún no hay otros registrados.</p>'}</div>
    </div></div>`, 'friends');
  repintarEnLinea();
}
/* Cambiar la clave de la app (puede ser distinta a la del correo). Pide la actual antes de cambiarla. */
function abrirCambiarClave() {
  if (!currentUser) { openAuthModal(); return; }
  const tieneClave = (currentUser.providerData || []).some((p) => p && p.providerId === 'password');
  const campo = (id, txt, ac) => `<label style="display:flex;flex-direction:column;gap:5px;font-size:13.5px;font-weight:700;color:var(--ink);text-align:left">${txt}<input id="${id}" type="password" autocomplete="${ac}" style="min-height:44px;border:1.5px solid var(--line-2);border-radius:12px;padding:0 12px;font:inherit;font-weight:500"></label>`;
  openModal(`<div class="overlay overlay-sheet" role="dialog" aria-modal="true" aria-labelledby="cc-t">
    <div class="sheet sheet-auto" style="max-width:420px">
      <div class="chat-top notif-head"><div><b id="cc-t" style="font-size:19px;display:block">Cambiar contraseña</b><small style="font-size:12.5px">Es la clave para entrar a la app, puede ser distinta a la de tu correo</small></div>
      <button type="button" class="x-btn" data-close aria-label="Cerrar">${ic('x')}</button></div>
      <div style="padding:16px 18px 20px;display:flex;flex-direction:column;gap:12px">
        ${tieneClave ? campo('cc-old', 'Contraseña actual', 'current-password') : '<p class="body" style="margin:0">Tu cuenta entra con Google. Crea aquí una clave propia para entrar también con tu correo.</p>'}
        ${campo('cc-new', 'Contraseña nueva (mínimo 6 caracteres)', 'new-password')}
        ${campo('cc-new2', 'Repite la contraseña nueva', 'new-password')}
        <p id="cc-msg" role="status" style="margin:0;font-size:13.5px;color:#B91C1C;min-height:18px"></p>
        <button type="button" class="btn btn-primary" id="cc-go" style="min-height:46px">Guardar contraseña</button>
      </div></div></div>`, 'cambiar-clave');
}
function errorClave(x) {
  const c = String((x && x.code) || '');
  if (/wrong-password|invalid-credential/.test(c)) return 'La contraseña actual no es correcta.';
  if (/weak-password/.test(c)) return 'La contraseña es muy débil: usa al menos 6 caracteres.';
  if (/requires-recent-login/.test(c)) return 'Por seguridad, cierra sesión, vuelve a entrar y prueba de nuevo.';
  if (/credential-already-in-use|email-already-in-use/.test(c)) return 'Esa cuenta ya tiene clave. Usa «Cambiar contraseña» con la actual.';
  return 'No se pudo cambiar la contraseña. Revisa tu conexión e intenta de nuevo.';
}
async function guardarClaveNueva() {
  const set = (t) => { const m = $('#cc-msg'); if (m) m.textContent = t; };
  const vieja = ($('#cc-old') || {}).value || '';
  const nueva = ($('#cc-new') || {}).value || '';
  const repite = ($('#cc-new2') || {}).value || '';
  const tieneClave = !!$('#cc-old');
  if (nueva.length < 6) return set('La contraseña nueva debe tener al menos 6 caracteres.');
  if (nueva !== repite) return set('Las dos contraseñas no coinciden.');
  if (tieneClave && !vieja) return set('Escribe tu contraseña actual.');
  if (!currentUser || !fb || !fb.au) return set('Espera a que la app se conecte e intenta de nuevo.');
  set('Guardando…');
  try {
    if (tieneClave) {
      await fb.au.reauthenticateWithCredential(currentUser, fb.au.EmailAuthProvider.credential(currentUser.email, vieja));
      await fb.au.updatePassword(currentUser, nueva);
    } else {
      await fb.au.linkWithCredential(currentUser, fb.au.EmailAuthProvider.credential(currentUser.email, nueva));
    }
    closeModal();
    showToast('Contraseña cambiada. Úsala la próxima vez que entres.');
  } catch (x) { set(errorClave(x)); }
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-cambiar-clave]')) { e.preventDefault(); abrirCambiarClave(); return; }
  if (e.target.closest('#cc-go')) { e.preventDefault(); guardarClaveNueva(); }
});

document.addEventListener('click', (e) => {
  if (e.target.closest('[data-open-friends]')) {
    e.preventDefault();
    if (modalKey === 'friends') { closeModal(); return; }
    openFriendsModal();
  }
});

function renderComunidadView() {
  const el = $('#view-comunidad');
  if (!el) return;
  if (!currentUser) {
    el.innerHTML = `
      <div class="wrap" style="padding:60px 20px;text-align:center">
        <span class="ico-big" aria-hidden="true">${ic('lock')}</span>
        <h2 class="h-display h-lg">Espacio Exclusivo para Miembros de JUMA</h2>
        <p class="body" style="max-width:54ch;margin:12px auto 24px">Inicia sesión con tu cuenta o llena tu planilla de inscripción para acceder al directorio de hermanos, el chat comunitario, mensajes directos y avisos.</p>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          <button type="button" class="btn btn-primary" data-open-auth>${ic('login')}Iniciar sesión</button>
          <button type="button" class="btn btn-ghost" data-open-form>${ic('userplus')}Quiero ser parte</button>
        </div>
      </div>`;
    return;
  }
  if (!isMemberUI()) {
    el.innerHTML = `
      <div class="wrap" style="padding:60px 20px;text-align:center">
        <span class="ico-big" aria-hidden="true">${ic('edit')}</span>
        <h2 class="h-display h-lg">Completa tu planilla para entrar</h2>
        <p class="body" style="max-width:56ch;margin:12px auto 24px">Ya iniciaste sesión como <b>${esc(currentUser.email || currentUser.displayName || 'usuario')}</b>, pero aún no hay una planilla de JUMA en tu cuenta. Llénala una sola vez para acceder al directorio, el chat y los mensajes.</p>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          <button type="button" class="btn btn-primary" data-open-form>${ic('edit')}Llenar mi planilla</button>
          <button type="button" class="btn btn-ghost" data-open-auth>${ic('user')}Ver mi cuenta</button>
        </div>
      </div>`;
    return;
  }

  const d = (myProfile && myProfile.datos) || {};
  const nombre = (myProfile && (myProfile.nombre || (d.nombres ? (d.nombres + ' ' + (d.apellidos || '')).trim() : ''))) || currentUser.displayName || 'Misionero';
  const primerNombre = (d.nombres ? d.nombres.trim().split(' ')[0] : nombre.split(' ')[0]) || 'Misionero';
  const foto = (myProfile && (myProfile.foto || d.foto)) || currentUser.photoURL || '';
  const role = myRole();
  const isJumaMember = role === 'coordinador' || role === 'asesor' || role === 'participante';
  const roleLabelTxt = privRole === 'admin' ? 'Cuenta Maestra' : roleLabel(role);

  const members = getRegisteredMembersForDm(miUid(), miCorreo());
  const nextDom = encuentrosProgramados()[0] || null;
  const lastPost = getPostsList(cfg)[0];

  el.innerHTML = `
    <div class="wrap" style="padding:32px clamp(16px,3vw,32px)">
      <!-- Banner estilo Facebook -->
      <div style="padding:24px 28px;border-radius:var(--r-lg);background:linear-gradient(135deg,var(--cloth) 0%,var(--navy) 100%);color:#fff;box-shadow:var(--shadow-lg);margin-bottom:24px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px">
          <div style="display:flex;align-items:center;gap:16px;flex:1 1 260px">
            <div style="width:72px;height:72px;border-radius:50%;overflow:hidden;background:rgba(255,255,255,.15);border:3px solid var(--sky);display:flex;align-items:center;justify-content:center;flex:0 0 auto">
              ${foto ? `<img src="${esc(foto)}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<b style="font-size:28px;color:#fff">${esc(primerNombre.charAt(0).toUpperCase())}</b>`}
            </div>
            <div>
              <span class="u-badge" style="background:rgba(255,255,255,.18);color:#fff;margin-bottom:4px">${esc(roleLabelTxt)}</span>
              <h2 class="h-display h-md" style="margin:2px 0 0;color:#fff">¡Hola, ${esc(primerNombre)}!</h2>
              <p style="margin:4px 0 0;font-size:14px;color:var(--sky)">${d.parroquia ? esc(d.parroquia) : 'Juventud Misionera Allamaniana · Duaca'}</p>
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px">
            ${isJumaMember ? `<button type="button" class="btn btn-white btn-sm" data-open-auth>${ic('idcard')}Mi carnet con QR</button>` : `<button type="button" class="btn btn-white btn-sm" data-open-auth>${ic('user')}Mi perfil</button>`}
            <button type="button" class="btn btn-blue btn-sm" data-open-chat>${ic('msg')}Abrir chat</button>
            <button type="button" class="btn btn-soft btn-sm" data-view-target="encuestas" style="background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.4)">${ic('vote')}Encuestas y votaciones</button>
            <button type="button" class="btn btn-soft btn-sm" data-open-notifs style="background:rgba(255,255,255,.16);color:#fff;border:1px solid rgba(255,255,255,.4)">${ic('bell')}Notificaciones</button>
          </div>
        </div>
      </div>

      <!-- Cuadrícula estilo Red Social -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:24px;align-items:start">
        <!-- Columna 1: Directorio de Hermanos de JUMA -->
        <div class="com-card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;gap:10px">
            <div>
              <b class="com-h">${ic('users')} Amigos en JUMA</b>
              <small id="comunidad-members-count" style="color:var(--muted);font-size:12.5px;display:block">${members.length} amigos registrados</small>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-open-chat style="min-height:40px;padding:0 12px;font-size:13.5px">${ic('msg')}Abrir chat</button>
          </div>
          <div style="margin-bottom:14px">
            <label class="sr" for="comunidad-search-in">Buscar amigos por nombre</label>
            <input type="search" id="comunidad-search-in" value="${esc(comunidadSearch)}" placeholder="Buscar amigos por nombre…" class="chat-input" style="width:100%;min-height:44px;background:var(--paper)">
          </div>
          <div id="comunidad-members-list" style="display:flex;flex-direction:column;gap:10px"></div>
        </div>

        <!-- Columna 2: Próximo Encuentro y Novedades -->
        <div style="display:flex;flex-direction:column;gap:20px">
          <div class="com-card">
            <span class="u-badge" style="background:#E0E7FF;color:var(--royal);margin-bottom:8px">${ic('calendar')} Próximo encuentro</span>
            <h3 class="h-display h-md" style="margin:4px 0 8px;font-size:22px">${esc((nextDom && nextDom.tema) || 'Encuentro Formativo')}</h3>
            <p style="margin:0 0 14px;font-size:14.5px;color:var(--muted)">
              ${nextDom ? esc(nextDom.diaSem + ' ' + nextDom.dia + ' de ' + nextDom.mes) : ''} · Hora: <b>${esc(hora())}</b><br>
              Lugar: <b>${esc(lugar())}</b>
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:10px">
              <a class="btn btn-primary btn-sm" href="${esc(mapsUrl())}" target="_blank" rel="noopener">${ic('pin')}Cómo llegar en Google Maps</a>
              <button type="button" class="btn btn-ghost btn-sm" data-view-target="domingos">${ic('calendar')}Ver calendario completo</button>
            </div>
          </div>
          <div class="com-card">
            <b class="com-h" style="font-size:16px;margin-bottom:12px">${ic('news')} Última noticia de JUMA</b>
            ${lastPost ? `
              <div>
                ${lastPost.foto ? `<img src="${esc(lastPost.foto)}" alt="" style="width:100%;max-height:180px;object-fit:cover;border-radius:12px;margin-bottom:10px">` : ''}
                <b style="display:block;font-size:15px;color:var(--ink);margin-bottom:4px">${esc(lastPost.t || 'Novedad')}</b>
                <p style="margin:0 0 10px;font-size:13.5px;color:var(--muted);line-height:1.4">${esc((lastPost.x || '').slice(0, 120))}${(lastPost.x || '').length > 120 ? '…' : ''}</p>
                <button type="button" class="btn btn-ghost btn-sm" data-view-target="novedades">${ic('news')}Ver más noticias</button>
              </div>
            ` : `<p style="font-size:14px;color:var(--muted);margin:0">No hay noticias publicadas aún.</p>`}
          </div>
        </div>
      </div>
    </div>
  `;
  renderComunidadMembersList();
}

function updateAuthUI() {
  const btnAuth = $('#btn-auth');
  const btnJoin = $('#btn-join');
  const heroBtnJoin = $('#hero-btn-join');
  const footAuth = $('#lnk-perfil-foot');
  const fab = $('#fab-edit');
  const btnTopNotif = $('#btn-top-notif');
  const btnTopChat = $('#btn-top-chat');

  /* Solo una sesión real de Firebase cuenta como «con sesión». */
  const isAuth = !!currentUser;
  const member = isMemberUI();
  if (fab) fab.classList.toggle('hide', !(coordUI() || isEditor()));
  syncFab();

  if (isAuth) {
    document.body.classList.add('is-authenticated');
    document.body.classList.remove('is-guest');
    const { fullName, nombreCorto, foto } = datosCabecera();
    if (btnAuth) {
      /* En la barra superior queda la foto (o la inicial): lleva al perfil y al carnet */
      btnAuth.innerHTML = avatarHtml(foto, nombreCorto.charAt(0).toUpperCase()) + `<span class="sr">${esc(nombreCorto)}</span>`;
      btnAuth.className = 'av-btn';
      btnAuth.setAttribute('title', fullName);
      btnAuth.setAttribute('aria-label', 'Mi perfil: ' + fullName);
    }
    if (btnJoin) {
      /* Con sesión pero sin planilla: se invita a completarla; con planilla, el botón desaparece */
      btnJoin.classList.toggle('hide', member);
      btnJoin.innerHTML = ic('userplus') + '<span>Completar planilla</span>';
      btnJoin.setAttribute('data-open-form', '');
      btnJoin.removeAttribute('data-open-auth');
    }
    if (heroBtnJoin) heroBtnJoin.style.display = member ? 'none' : 'inline-flex';
    if (footAuth) footAuth.textContent = nombreCorto + ' (Mi perfil)';
  } else {
    document.body.classList.add('is-guest');
    document.body.classList.remove('is-authenticated');
    if (btnAuth) {
      btnAuth.innerHTML = ic('login') + '<span>Entrar</span>';
      btnAuth.className = 'btn btn-ghost btn-sm';
      btnAuth.removeAttribute('title');
      btnAuth.setAttribute('aria-label', 'Iniciar sesión');
    }
    if (btnJoin) {
      btnJoin.classList.remove('hide');
      btnJoin.innerHTML = ic('userplus') + '<span>Quiero ser parte</span>';
      btnJoin.setAttribute('data-open-form', '');
      btnJoin.removeAttribute('data-open-auth');
    }
    if (heroBtnJoin) heroBtnJoin.style.display = 'inline-flex';
    if (footAuth) footAuth.textContent = 'Iniciar sesión';
  }
  if (btnTopNotif) btnTopNotif.classList.toggle('hide', !isAuth);
  if (btnTopChat) btnTopChat.classList.toggle('hide', !isAuth);
  const btnTopFr = $('#btn-top-friends'); if (btnTopFr) btnTopFr.classList.toggle('hide', !isAuth);

  renderShell();
  refreshBadges();
  if (currentSection === 'comunidad') renderComunidadView();
  if (currentSection === 'encuestas') renderEncuestasView();
  if (currentSection === 'adviento' && typeof renderAdvientoView === 'function') renderAdvientoView();
}

document.addEventListener('input', (e) => {
  if (e.target.id === 'comunidad-search-in') {
    comunidadSearch = e.target.value.toLowerCase().trim();
    amigosVisibles = 12;
    renderComunidadMembersList();
    return;
  }
});

modalRoot.addEventListener('input', (e) => {
  if (e.target.id === 'chat-dm-search-in') {
    chatDmSearch = e.target.value.toLowerCase().trim();
    const listEl = $('#chat-dm-list');
    if (listEl) {
      const myUid = (currentUser && currentUser.uid) || (myProfile && (myProfile.uid || myProfile.id)) || '';
      const myEmail = String((currentUser && currentUser.email) || (myProfile && myProfile.correo) || '').trim().toLowerCase();
      listEl.innerHTML = renderDmMembersList(myUid, myEmail);
    }
    return;
  }
  if (e.target.id === 'fp-cedula') { forceCedulaTemp = e.target.value; return; }
  const k = e.target.dataset && e.target.dataset.k; if (!k || !$('#pl-t')) return;
  form.d[k] = e.target.value;
  if (k === 'nac') { const b = $('#edad-box'); if (b) b.textContent = edadDe() ? edadDe() + ' años' : 'Se calcula sola'; }
});
modalRoot.addEventListener('change', async (e) => {
  if (e.target.id === 'f-consent') { form.consent = e.target.checked; return; }
  if ((e.target.id === 'f-avatar' || e.target.id === 'f-avatar-cam') && e.target.files && e.target.files[0]) {
    try {
      stopSelfieCamera();
      form.d.foto = await shrinkAvatarDataUrl(e.target.files[0]);
      form.err = '';
      repaintForm();
    } catch (x) {
      form.err = 'No se pudo cargar esa foto. Intenta con otra imagen.';
      repaintForm();
    }
    return;
  }
  if ((e.target.id === 'fp-gal-in' || e.target.id === 'fp-cam-in') && e.target.files && e.target.files[0]) {
    try {
      stopSelfieCamera();
      forcePhotoTemp = await shrinkAvatarDataUrl(e.target.files[0]);
      forceErr = '';
      repaintForcePhoto();
    } catch (x) {
      forceErr = 'No se pudo cargar esa foto. Intenta con otra imagen.';
      repaintForcePhoto();
    }
    return;
  }
  if ((e.target.id === 'au-avatar' || e.target.id === 'au-cam-in' || e.target.id === 'au-avatar-sub') && e.target.files && e.target.files[0]) {
    const archivo = e.target.files[0];
    try { e.target.value = ''; } catch (x) {}
    stopSelfieCamera();
    await cambiarFotoPerfil(() => shrinkAvatarDataUrl(archivo));
    return;
  }
});

/* Eventos globales dentro de modales para Cámara Selfie, Carnet, Mockup y Alerta Obligatoria */
modalRoot.addEventListener('click', async (e) => {
  const startCamBtn = e.target.closest('[data-start-selfie]');
  if (startCamBtn) {
    e.preventDefault();
    await startSelfieCamera(startCamBtn.dataset.startSelfie, false);
    return;
  }
  const flipCamBtn = e.target.closest('[data-flip-selfie]');
  if (flipCamBtn) {
    e.preventDefault();
    await startSelfieCamera(flipCamBtn.dataset.flipSelfie, true);
    return;
  }
  if (e.target.closest('[data-capture-selfie]')) {
    e.preventDefault();
    await captureSelfieFromVideo();
    return;
  }
  if (e.target.closest('[data-cancel-selfie]')) {
    e.preventDefault();
    const prevTarget = selfieTarget;
    stopSelfieCamera();
    if (prevTarget === 'force') repaintForcePhoto();
    else if (prevTarget === 'auth') repaintAuth();
    else repaintForm();
    return;
  }
  const fpSexoBtn = e.target.closest('[data-fp-sexo]');
  if (fpSexoBtn) {
    forceSexoTemp = fpSexoBtn.dataset.fpSexo;
    repaintForcePhoto();
    return;
  }
  if (e.target.closest('[data-save-force-photo]')) {
    if (!forcePhotoTemp) {
      forceErr = 'Por favor tómate una foto o elige una de tu galería antes de continuar.';
      repaintForcePhoto();
      return;
    }
    forceSaving = true; forceErr = ''; repaintForcePhoto();
    await saveNewProfilePhoto(forcePhotoTemp, { cedula: forceCedulaTemp, sexo: forceSexoTemp });
    forceSaving = false;
    modalKey = null;
    openAuthModal();
    return;
  }
  const viewBtn = e.target.closest('[data-carnet-view]');
  if (viewBtn) {
    carnetViewMode = viewBtn.dataset.carnetView;
    if ($('#au-t')) repaintAuth();
    else if ($('#pl-t')) repaintForm();
    else if ($('#ed-t')) repaintEd();
    return;
  }
  const genBtn = e.target.closest('[data-carnet-gender]');
  if (genBtn) {
    carnetGenderOverride = genBtn.dataset.carnetGender;
    if ($('#au-t')) repaintAuth();
    else if ($('#pl-t')) repaintForm();
    else if ($('#ed-t')) repaintEd();
    return;
  }
  const dlCarnetBtn = e.target.closest('[data-dl-carnet-png]');
  if (dlCarnetBtn) {
    const uidTarget = dlCarnetBtn.dataset.dlCarnetPng;
    const recTarget = uidTarget === 'me' ? (myProfile || { datos: form.d, foto: form.d.foto }) : (allInscripciones.find((x) => x && (x.id === uidTarget || x.uid === uidTarget)) || myProfile);
    const orig = dlCarnetBtn.innerHTML;
    dlCarnetBtn.innerHTML = '⏳ Generando Carnet HD…';
    await downloadCarnetPng(recTarget, 'carnet');
    setTimeout(() => { dlCarnetBtn.innerHTML = orig; }, 1200);
    return;
  }
  const dlMockupBtn = e.target.closest('[data-dl-mockup-png]');
  if (dlMockupBtn) {
    const uidTarget = dlMockupBtn.dataset.dlMockupPng;
    const g = dlMockupBtn.dataset.gender || '';
    const recTarget = uidTarget === 'me' ? (myProfile || { datos: form.d, foto: form.d.foto }) : (allInscripciones.find((x) => x && (x.id === uidTarget || x.uid === uidTarget)) || myProfile);
    const orig = dlMockupBtn.innerHTML;
    dlMockupBtn.innerHTML = '⏳ Generando Mockup…';
    await downloadCarnetPng(recTarget, 'mockup', g);
    setTimeout(() => { dlMockupBtn.innerHTML = orig; }, 1200);
    return;
  }
  const genMockBtn = e.target.closest('[data-action-generate-mockup]');
  if (genMockBtn) {
    const uidTarget = genMockBtn.dataset.actionGenerateMockup;
    const recTarget = uidTarget === 'me' ? (myProfile || { datos: form.d, foto: form.d.foto }) : (allInscripciones.find((x) => x && (x.id === uidTarget || x.uid === uidTarget)) || myProfile);
    const g = mockupGenderMap.get(uidTarget) || carnetGenderOverride || (recTarget && detectGender(recTarget)) || 'Hombre';
    genMockBtn.innerHTML = '⏳ Generando mockup HD…';
    genMockBtn.disabled = true;
    generatedMockups.add(uidTarget);
    await generateMockupDataUrl(recTarget, g);
    if ($('#au-t')) repaintAuth();
    else if ($('#ed-t')) repaintEd();
    else if ($('#pl-t')) repaintForm();
    return;
  }
  const mockGTag = e.target.closest('[data-toggle-mock-gender]');
  if (mockGTag) {
    const parts = (mockGTag.dataset.toggleMockGender || '').split(':');
    const uidTarget = parts[0] || 'me';
    const newG = parts[1] || 'Hombre';
    mockupGenderMap.set(uidTarget, newG);
    if (uidTarget === 'me') carnetGenderOverride = newG;
    const recTarget = uidTarget === 'me' ? (myProfile || { datos: form.d, foto: form.d.foto }) : (allInscripciones.find((x) => x && (x.id === uidTarget || x.uid === uidTarget)) || myProfile);
    if (generatedMockups.has(uidTarget)) {
      mockGTag.disabled = true;
      await generateMockupDataUrl(recTarget, newG);
    }
    if ($('#au-t')) repaintAuth();
    else if ($('#ed-t')) repaintEd();
    else if ($('#pl-t')) repaintForm();
    return;
  }
});

modalRoot.addEventListener('click', async (e) => {
  if (e.target.closest('[data-chat-older]')) {
    const box = $('#chat-msgs-box');
    const antes = box ? box.scrollHeight - box.scrollTop : 0;
    const k = chatClaveVer();
    chatVerMas[k] = (chatVerMas[k] || 40) + 40;
    repaintChat();
    const nb = $('#chat-msgs-box');
    if (nb) nb.scrollTop = nb.scrollHeight - antes;
    const b = $('[data-chat-older]'); if (b) b.focus({ preventScroll: true }); else { const i = $('#chat-msg-in'); if (i) i.focus({ preventScroll: true }); }
    return;
  }
  const notifAct = e.target.closest('[data-notif-act]');
  if (notifAct) {
    const act = notifAct.dataset.notifAct;
    const val = notifAct.dataset.notifVal;
    closeModal();
    if (act === 'dm') openChatWithMember(val);
    else if (act === 'chat') openChatModal();
    else if (act === 'section') switchSection(val);
    else if (act === 'profile') openAuthModal();
    return;
  }
  if (e.target.closest('[data-switch-login]')) { authTab = 'user'; authErr = ''; authOk = ''; openAuthModal(); return; }
  if (e.target.closest('[data-go-profile]')) { openAuthModal(); return; }
  if (e.target.closest('[data-rm-avatar]')) { delete form.d.foto; repaintForm(); return; }
  if (e.target.closest('[data-google-form]')) {
    if (!fb || !fb.auth || !fb.au.GoogleAuthProvider) { form.err = 'Espera un momento a que conecte o usa tu correo y contraseña.'; repaintForm(); return; }
    try {
      const cred = await fb.au.signInWithPopup(fb.auth, new fb.au.GoogleAuthProvider());
      await handleUser(cred.user);
      if (perfilEnNube && myProfile) {
        /* Esta cuenta ya tiene planilla: se muestra el perfil en vez de llenar otra */
        openAuthModal();
        showToast('¡Hola! Ya tienes tu planilla en JUMA.');
        return;
      }
      if (currentUser.email) form.d.correo = currentUser.email;
      if (currentUser.displayName && !form.d.nombres) {
        const parts = currentUser.displayName.trim().split(/\s+/);
        form.d.nombres = parts.slice(0, Math.ceil(parts.length / 2)).join(' ');
        if (parts.length > 1 && !form.d.apellidos) form.d.apellidos = parts.slice(Math.ceil(parts.length / 2)).join(' ');
      }
      form.err = ''; updateAuthUI(); repaintForm();
    } catch (x) {
      form.err = 'No se pudo conectar con Google. También puedes escribir tu correo y contraseña abajo.';
      repaintForm();
    }
    return;
  }
  const chip = e.target.closest('[data-chip]');
  if (chip) { const k = chip.dataset.chip, v = chip.dataset.v; form.d[k] = form.d[k] === v ? '' : v; form.err = ''; repaintForm(); return; }
  if (e.target.closest('[data-back]')) { form.step = Math.max(1, form.step - 1); form.err = ''; repaintForm(); }
  if (e.target.closest('[data-next]')) { const er = validate(form.step); if (er) form.err = er; else { form.step++; form.err = ''; } repaintForm(); const s = $('.sheet', modalRoot); if (s) s.scrollIntoView({ block: 'start' }); }
  if (e.target.closest('[data-submit]')) {
    const er = validate(1) || validate(2) || validate(4);
    if (er) { form.err = er; repaintForm(); return; }
    form.sending = true; form.err = ''; repaintForm();
    try {
      form.saved = await saveRegistration();
      form.sending = false; form.done = true; repaintForm();
    } catch (x) {
      form.sending = false;
      form.err = (x && x.message) || 'No se pudo completar el registro. Verifica tus datos e intenta de nuevo.';
      repaintForm();
    }
  }
  if (e.target.closest('[data-dl]')) downloadPlanillaHtml(form.d);
});
document.addEventListener('click', (e) => {
  /* En la tableta el menú es un cajón: al elegir algo, se cierra */
  if (e.target.closest('#sidebar .nav-it, #sidebar .btn')) cerrarMenu(false);
  if (e.target.closest('#menu-btn')) {
    e.preventDefault();
    if ($('#sidebar').classList.contains('open')) cerrarMenu(); else abrirMenu();
    return;
  }
  if (e.target.closest('#scrim, [data-close-menu]')) { e.preventDefault(); cerrarMenu(); return; }
  if (e.target.closest('[data-skip]')) {
    e.preventDefault();
    const m = $('#main'); if (m) { try { m.focus({ preventScroll: true }); } catch (x) { m.focus(); } }
    return;
  }
  if (e.target.closest('[data-cargar-mas]')) { e.preventDefault(); cargarMas(); return; }
  if (e.target.closest('[data-open-encuestas-admin]')) {
    e.preventDefault();
    if (modalRoot.firstChild) closeModal();
    if (typeof encVistaTab !== 'undefined') encVistaTab = coordUI() ? 'resultados' : 'votar';
    switchSection('encuestas');
    return;
  }
  if (e.target.closest('[data-open-adviento-admin]')) {
    e.preventDefault();
    if (modalRoot.firstChild) closeModal();
    switchSection('adviento');
    return;
  }
  const coordBtn = e.target.closest('[data-coord-panel]');
  if (coordBtn) {
    e.preventDefault();
    if (modalRoot.firstChild) closeModal();
    const t = coordBtn.dataset.coordPanel;
    if (t) tab = t;
    if (isEditor() || coordUI()) { showFab(); openEditor(); } else askPass();
    return;
  }
  if (e.target.closest('[data-open-encuentros]')) {
    e.preventDefault();
    if (!currentUser) { openAuthModal(); return; }
    profileActiveTab = 'encuentros';
    openAuthModal();
    return;
  }
  const masNoticias = e.target.closest('[data-more-posts]');
  if (masNoticias) { e.preventDefault(); postsVisibles += 3; aplicarPaginaNoticias(true); return; }
  const masFotos = e.target.closest('[data-more-gal]');
  if (masFotos) { e.preventDefault(); fotosVisibles += 9; paginarGaleria(true); return; }
  const masAmigos = e.target.closest('[data-more-amigos]');
  if (masAmigos) { e.preventDefault(); amigosVisibles += 12; renderComunidadMembersList(true); return; }
  const carnetBtn = e.target.closest('[data-view-member-carnet]');
  if (carnetBtn) {
    e.preventDefault();
    if (typeof openMemberCarnetModal === 'function') openMemberCarnetModal(carnetBtn.dataset.viewMemberCarnet);
    return;
  }
  const filterBtn = e.target.closest('[data-comunidad-filter]');
  if (filterBtn) {
    e.preventDefault();
    const targetFilter = filterBtn.dataset.comunidadFilter;
    if (comunidadFilter === targetFilter && targetFilter !== 'todos') {
      comunidadFilter = 'todos';
    } else {
      comunidadFilter = targetFilter;
    }
    renderComunidadMembersList();
    return;
  }
  const viewTarget = e.target.closest('[data-view-target]');
  if (viewTarget) {
    e.preventDefault();
    const target = viewTarget.dataset.viewTarget;
    switchSection(target);
    return;
  }
  if (e.target.closest('[data-open-guest-menu]')) {
    e.preventDefault();
    if (modalKey === 'guest-menu') { closeModal(); return; }
    openGuestMenuModal();
    return;
  }
  const guestNav = e.target.closest('[data-guest-nav]');
  if (guestNav) {
    e.preventDefault();
    closeModal();
    switchSection(guestNav.dataset.guestNav);
    return;
  }
  if (e.target.closest('[data-open-notifs]')) {
    e.preventDefault();
    if (modalKey === 'notifs') { closeModal(); return; }
    openNotificationsModal();
    return;
  }
  if (e.target.closest('[data-open-chat]')) {
    e.preventDefault();
    if (modalKey === 'chat') { closeModal(); return; }
    openChatModal();
    return;
  }
  const openDmBtn = e.target.closest('[data-open-dm]');
  if (openDmBtn) {
    e.preventDefault();
    openChatWithMember(openDmBtn.dataset.openDm);
    return;
  }
  const moreBtn = e.target.closest('[data-toggle-post-more]');
  if (moreBtn) {
    e.preventDefault();
    const idx = moreBtn.dataset.togglePostMore;
    const txtEl = $('#post-more-' + idx);
    if (txtEl) {
      const hidden = txtEl.classList.toggle('hide');
      moreBtn.setAttribute('aria-expanded', String(!hidden));
      moreBtn.textContent = hidden ? 'Ver más ▾' : 'Ver menos ▴';
    }
    return;
  }
  const shareBtn = e.target.closest('[data-share-post]');
  if (shareBtn) {
    e.preventDefault();
    sharePostWhatsApp(+shareBtn.dataset.sharePost, shareBtn);
    return;
  }
  const flyerBtn = e.target.closest('[data-share-flyer-id]');
  if (flyerBtn) {
    e.preventDefault();
    shareBirthdayFlyer(flyerBtn.dataset.shareFlyerId, flyerBtn);
    return;
  }
  const sndBtn = e.target.closest('[data-toggle-post-sound]');
  if (sndBtn) {
    e.preventDefault();
    const idx = sndBtn.dataset.togglePostSound;
    const box = $(`[data-post-media="${idx}"]`);
    const vid = box ? box.querySelector('video') : null;
    const cover = box ? box.querySelector('[data-intro-cover]') : null;
    if (cover) cover.classList.add('is-hidden');
    if (vid) {
      vid.muted = !vid.muted;
      if (box) box.dataset.userMuted = vid.muted ? '1' : '0';
      if (vid.paused) vid.play().catch(() => {});
      sndBtn.innerHTML = vid.muted ? SND_OFF : SND_ON;
    }
    return;
  }
  const introCov = e.target.closest('[data-intro-cover]');
  if (introCov) {
    e.preventDefault();
    const idx = introCov.dataset.introCover;
    const box = $(`[data-post-media="${idx}"]`);
    const vid = box ? box.querySelector('video') : null;
    const snd = box ? box.querySelector('[data-toggle-post-sound]') : null;
    introCov.classList.add('is-hidden');
    if (vid) {
      vid.muted = false;
      vid.play().catch(() => {});
      if (snd) snd.innerHTML = SND_ON;
    }
    return;
  }
  if (e.target.closest('[data-dl-ics]')) {
    e.preventDefault();
    downloadIcsCalendar();
    return;
  }
  if (e.target.closest('[data-toggle-rem]')) {
    e.preventDefault();
    toggleReminders();
    return;
  }
  if (e.target.closest('[data-toggle-enc]')) {
    e.preventDefault();
    showAllEnc = !showAllEnc;
    renderDomingos();
    return;
  }
  if (e.target.closest('[data-toggle-acts]')) {
    e.preventDefault();
    showAllActs = !showAllActs;
    renderActs();
    return;
  }
  if (e.target.closest('[data-open-form]')) {
    e.preventDefault();
    if (currentUser && perfilEnNube && myProfile) openAuthModal();
    else openForm(false);
    return;
  }
  if (e.target.closest('[data-open-auth]')) {
    e.preventDefault();
    if (modalKey === 'auth') { closeModal(); return; }
    authErr = ''; authOk = '';
    openAuthModal();
  }
});

/* ===================== modal de inicio de sesión y perfil misionero ===================== */
function isMasterEmail(email) {
  if (!email) return false;
  const adminEmails = String(CFG.adminEmail || 'jumaduaca@gmail.com').toLowerCase().split(/[,;\s]+/).filter(Boolean);
  return adminEmails.includes(String(email).trim().toLowerCase());
}
/* Cuenta maestra = sesión real de Firebase con jumaduaca@gmail.com y correo verificado (igual que en las reglas). */
function isAdminUser() {
  return !!(currentUser && currentUser.emailVerified && String(currentUser.email || '').trim().toLowerCase() === ADMIN);
}
function isMasterAccount() { return isAdminUser(); }
/* Coordinadores, asesores y la cuenta maestra (solo interfaz: el servidor vuelve a comprobarlo). */
function coordUI() { return isAdminUser() || privRole === 'coordinador' || privRole === 'asesor'; }
/* Miembro = sesión real + planilla propia en la nube (o coordinador). */
function isMemberUI() { return !!currentUser && (coordUI() || !!(perfilEnNube && myProfile)); }

let profileActiveTab = 'carnet';

function renderProfileTabContent(tab, rec, user, d, email, misAsistencias, proxEventos, remOn, masterOn, trueMaster, role, isParticipant) {
  if (tab === 'carnet' && isParticipant) {
    return `
      <div style="text-align:left;animation:fadeInView .2s ease">
        <div style="display:flex;gap:8px;align-items:flex-start;font-size:13.5px;color:#475569;margin-bottom:12px;background:#F8FAFC;padding:10px 14px;border-radius:12px;border:1px solid var(--line)">
          <span style="color:var(--royal);display:inline-flex;margin-top:1px" aria-hidden="true">${ic('idcard')}</span><span><b>Tu Carnet Oficial JUMA</b> con QR de asistencia integrado y mockup realista con la franela misionera. Puedes rotarlo o descargarlo en alta definición.</span>
        </div>
        ${carnetInteractiveSectionHtml(rec || { uid: user && user.uid, correo: email, nombre: rec && rec.nombre, foto: (rec && rec.foto) || (user && user.photoURL), datos: d }, 'profile')}
      </div>
    `;
  }

  if (tab === 'datos') {
    return `
      <div style="text-align:left;animation:fadeInView .2s ease">
        <div class="p-info-grid">
          <div class="p-info-card">
            <small>${ic('church')}Parroquia / Capilla</small>
            <b>${esc(d.parroquia || 'San Juan Bautista de Duaca')}</b>
          </div>
          <div class="p-info-card">
            <small>${ic('cake')}Nacimiento / Edad</small>
            <b>${d.nac ? esc(d.nac.split('-').reverse().join('/')) : 'Registrado'}${edadDe(d) ? ' (' + edadDe(d) + ' años)' : ''}</b>
          </div>
          <div class="p-info-card">
            <small>${ic('phone')}Teléfono celular</small>
            <b>${esc(d.celular || 'No registrado')}</b>
          </div>
          <div class="p-info-card">
            <small>${ic('mail')}Correo electrónico</small>
            <b>${esc(email || 'No registrado')}</b>
          </div>
          <div class="p-info-card">
            <small>${ic('drop')}Grupo sanguíneo</small>
            <b>${esc(d.sangre || 'No registrado')}</b>
          </div>
          <div class="p-info-card">
            <small>${ic('calcheck')}Asistencias dominicales</small>
            <b>${misAsistencias.length} en últimos 6 meses</b>
          </div>
          ${d.direccion ? `
          <div class="p-info-card" style="grid-column:1/-1">
            <small>${ic('home')}Dirección de habitación</small>
            <b>${esc(d.direccion)}</b>
          </div>` : ''}
          ${d.contacto ? `
          <div class="p-info-card" style="grid-column:1/-1">
            <small>${ic('shield')}Contacto de emergencia</small>
            <b>${esc(d.contacto)}</b>
          </div>` : ''}
        </div>
        <div style="margin-top:16px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
          <button type="button" class="btn btn-soft btn-sm" data-edit-my-form style="font-weight:700">${ic('edit')}Editar mis datos</button>
          <button type="button" class="btn btn-soft btn-sm" data-dl-profile style="font-weight:700">${ic('download')}Descargar mi planilla (PDF/HTML)</button>
        </div>
      </div>
    `;
  }

  if (tab === 'encuentros') {
    return `
      <div style="text-align:left;animation:fadeInView .2s ease">
        <div style="background:#F8FAFD;border:1.5px solid #E2E8F0;border-radius:14px;padding:14px;margin-bottom:14px">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
            <div>
              <b style="font-size:14px;color:#061536;display:block">Guarda los domingos en tu teléfono</b>
              <span style="font-size:12px;color:#64748B">${remOn ? 'Recordatorios de avisos activos' : 'Sincroniza con Google Calendar o Apple'}</span>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <button type="button" class="btn ${remOn ? 'btn-blue' : 'btn-outline'} btn-sm" data-toggle-rem style="min-height:36px;padding:0 12px;font-size:12.5px">${ic('bell')}${remOn ? 'Recordatorio activo' : 'Activar recordatorio'}</button>
              <button type="button" class="btn btn-soft btn-sm" data-dl-ics style="min-height:36px;padding:0 12px;font-size:12.5px">${ic('calendar')}Sincronizar (.ics)</button>
            </div>
          </div>
        </div>
        ${proxEventos.length ? `
          <div style="display:grid;gap:8px">
            ${proxEventos.map((ev) => `
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:12px 14px;border-radius:12px;background:#ffffff;border:1.5px solid #E2E8F0;box-shadow:0 2px 6px rgba(6,21,54,.04)">
                <div>
                  <b style="font-size:14px;color:#061536">${esc(ev.title)}</b>
                  <span style="display:block;font-size:12px;color:#64748B">${esc(ev.badge)} · ${esc(hora())} · ${esc(lugar())}</span>
                </div>
                <a class="btn btn-outline btn-sm" style="padding:6px 12px;font-size:12px;font-weight:700" target="_blank" rel="noopener" href="${esc(googleCalUrl(ev))}">${ic('calendar')}Google Cal</a>
              </div>
            `).join('')}
          </div>
        ` : '<p style="color:#64748B;font-size:13px;text-align:center;margin:16px 0">No hay eventos próximos programados.</p>'}
      </div>
    `;
  }

  if (tab === 'coord' && masterOn) {
    return `
      <div style="text-align:left;animation:fadeInView .2s ease">
        <div style="background:#F0F6FF;border:1.5px solid #C7DCFF;border-radius:16px;padding:16px">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
            <span class="ico-badge" aria-hidden="true">${ic('star')}</span>
            <div>
              <b style="font-size:15px;color:#061536;display:block">${trueMaster ? 'Panel Maestro de Coordinación' : 'Panel de Coordinación JUMA'}</b>
              <small style="color:#2563EB;font-size:12px;font-weight:700">Herramientas activas de gestión, escaneo y edición</small>
            </div>
          </div>
          <p style="margin:0 0 14px;font-size:13px;color:#334155">Accede a las herramientas administrativas del grupo:</p>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            <button type="button" class="btn btn-blue btn-sm" data-open-qr-scanner style="font-weight:800;padding:8px 16px">${ic('camera')}Escanear QR de asistencia</button>
            <button type="button" class="btn btn-soft btn-sm" data-open-cumple-tab style="background:#ffffff;border:1.5px solid #C7DCFF;color:#1E40AF;font-weight:800;padding:8px 16px">${ic('cake')}Lista de cumpleaños</button>
            <button type="button" class="btn btn-outline btn-sm" data-open-master-panel style="font-weight:800;padding:8px 16px">${ic('settings')}Abrir panel administrativo</button>
          </div>
        </div>
      </div>
    `;
  }

  return '';
}

function authModalHtml() {
  const trueMaster = isMasterAccount();
  const role = myRole();
  const isJumaMember = role === 'coordinador' || role === 'asesor' || role === 'participante';
  const masterOn = coordUI();
  if (currentUser) {
    const d = (myProfile && myProfile.datos) || {};
    const nombre = (myProfile && (myProfile.nombre || (d.nombres ? (d.nombres + ' ' + (d.apellidos || '')).trim() : ''))) || (currentUser && currentUser.displayName) || (currentUser && currentUser.email) || (isJumaMember ? 'Joven Misionero' : 'Colaborador(a) / Visitante');
    const email = (currentUser && currentUser.email) || (myProfile && (myProfile.correo || d.correo)) || '';
    const foto = (myProfile && (myProfile.foto || d.foto)) || (currentUser && currentUser.photoURL) || '';
    const misAsistencias = asistenciasUltimos6Meses(myProfile);
    const proxEventos = allUpcomingCalendarEvents().slice(0, 4);
    const remOn = remindersEnabled();
    const badgeTxt = trueMaster ? '★ Perfil Maestro · JUMA Duaca' : (role === 'coordinador' ? '★ Coordinador(a) · JUMA Duaca' : (role === 'asesor' ? '◆ Asesor(a) · JUMA Duaca' : (role === 'visitante' ? '👁 Visitante · JUMA Duaca' : (role === 'colaborador' ? '🤝 Colaborador(a) · JUMA Duaca' : '● Participante · JUMA Duaca'))));
    const isParticipant = role === 'participante';

    // Determinar tab efectivo
    let activeTab = profileActiveTab;
    if (!isParticipant && activeTab === 'carnet') activeTab = 'datos';
    if (!masterOn && activeTab === 'coord') activeTab = isParticipant ? 'carnet' : 'datos';

    return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="au-t">
      <div class="sheet p-modal" style="max-height:92vh;overflow-y:auto;-webkit-overflow-scrolling:touch">
        <!-- Portada moderna con degradado y red sutil -->
        <div class="p-cover">
          <div class="p-cover-mesh"></div>
          <div class="p-cover-badge">JUMA Duaca · Consolata</div>
          <button type="button" class="p-close-btn" data-close aria-label="Cerrar perfil" title="Cerrar">${ic('x')}</button>
        </div>

        <!-- Cuerpo del perfil moderno -->
        <div class="p-body">
          <!-- Avatar Hero Centrado -->
          <div class="p-avatar-wrap">
            ${foto ? `<img src="${esc(foto)}" alt="Foto de perfil" class="p-avatar-img">` : `<div class="p-avatar-init">${esc(nombre.charAt(0).toUpperCase())}</div>`}
            <button type="button" data-start-selfie="auth" class="p-avatar-cam-badge" title="Tomar foto con cámara" aria-label="Tomar selfie">${ic('camera')}</button>
          </div>

          <!-- Nombre y Rol -->
          <h2 id="au-t" class="p-name">${esc(nombre)}</h2>
          <div class="p-role-badge">${esc(badgeTxt)}</div>
          ${barraMisionerHtml()}
          <small style="color:#64748B;font-size:12.5px;font-weight:600;margin-bottom:8px">${perfilEnNube ? 'Miembro activo de la comunidad parroquial' : 'Sesión iniciada · ' + esc(email)}</small>
          ${!perfilEnNube && !trueMaster ? `<div style="width:100%;margin:4px 0 12px;padding:12px 14px;border-radius:12px;background:#FFF8E1;border:1.5px solid #F5C518;color:#5C4300;font-size:13.5px;text-align:left">
            <b style="display:flex;align-items:center;gap:6px;margin-bottom:4px">${ic('edit')}Aún no hay una planilla en esta cuenta</b>
            Llénala una sola vez para activar tu carnet, el chat y el directorio de JUMA.
            <div style="margin-top:8px"><button type="button" class="btn btn-blue btn-sm" data-go-register style="min-height:34px;padding:0 14px;font-size:13px">Llenar mi planilla</button></div>
          </div>` : ''}
          ${currentUser ? `<div style="width:100%">${qrCardHtml(myProfile || { uid: currentUser.uid, correo: email, nombre, datos: d })}</div>` : ''}
          ${currentUser && !currentUser.emailVerified ? `<div style="width:100%;margin:4px 0 12px;padding:12px 14px;border-radius:12px;background:#E8F1FF;border:1.5px solid #C7DCFF;color:#0C2D74;font-size:13.5px;text-align:left">
            <b style="display:flex;align-items:center;gap:6px;margin-bottom:4px">${ic('mail')}Verificar tu correo (opcional)</b>
            Puedes usar la app sin verificarlo. Si quieres, abre el enlace que te enviamos a <b>${esc(email)}</b>: solo hace falta para permisos de coordinación y para recuperar planillas antiguas.
            <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:8px"><button type="button" class="btn btn-soft btn-sm" data-verify-email style="min-height:34px;padding:0 12px;font-size:12.5px">Reenviar enlace</button><button type="button" class="btn btn-soft btn-sm" data-reload-user style="min-height:34px;padding:0 12px;font-size:12.5px">Ya lo verifiqué</button></div>
          </div>` : ''}

          ${fotoEstadoHtml()}
          <!-- Botones directos de foto -->
          <div style="display:flex;gap:8px;margin-bottom:12px;align-items:center;justify-content:center">
            <button type="button" data-start-selfie="auth" class="btn btn-soft btn-sm" style="min-height:38px;padding:0 12px;font-size:13px;font-weight:700">${ic('camera')}Tomar selfie</button>
            <label class="btn btn-soft btn-sm" style="min-height:38px;padding:0 12px;font-size:13px;font-weight:700;cursor:pointer;margin:0">
              ${ic('image')}<span>Elegir foto</span>
              <input type="file" accept="image/*" id="au-avatar" style="display:none">
            </label>
            <input type="file" accept="image/*" capture="user" id="au-cam-in" style="display:none">
          </div>

          ${selfieBoxHtml('auth')}

          <!-- Botones de Acción Estilo App Moderna -->
          <div class="p-actions">
            <button type="button" class="p-act-btn" data-open-chat style="position:relative">${ic('msg')}Mensajes <span class="chat-badge hide" id="profile-chat-badge"></span></button>
            <button type="button" class="p-act-btn" data-edit-my-form>${ic('edit')}Editar datos</button>
            <button type="button" class="p-act-btn" data-cambiar-clave>${ic('lock')}Cambiar contraseña</button>
            <button type="button" class="p-act-btn p-act-danger" data-logout>${ic('logout')}Cerrar sesión</button>
          </div>

          <!-- Barra de pestañas segmentadas -->
          <div class="p-tabs" role="tablist">
            ${isParticipant ? `<button type="button" role="tab" class="p-tab ${activeTab === 'carnet' ? 'active' : ''}" data-profile-tab="carnet" aria-selected="${activeTab === 'carnet'}">${ic('idcard')}Mi carnet</button>` : ''}
            <button type="button" role="tab" class="p-tab ${activeTab === 'datos' ? 'active' : ''}" data-profile-tab="datos" aria-selected="${activeTab === 'datos'}">${ic('user')}Mis datos</button>
            <button type="button" role="tab" class="p-tab ${activeTab === 'encuentros' ? 'active' : ''}" data-profile-tab="encuentros" aria-selected="${activeTab === 'encuentros'}">${ic('calendar')}Encuentros</button>
            ${masterOn ? `<button type="button" role="tab" class="p-tab ${activeTab === 'coord' ? 'active' : ''}" data-profile-tab="coord" aria-selected="${activeTab === 'coord'}">${ic('star')}Coordinación</button>` : ''}
          </div>

          <!-- Contenido de la pestaña activa -->
          <div style="width:100%">
            ${renderProfileTabContent(activeTab, myProfile, currentUser, d, email, misAsistencias, proxEventos, remOn, masterOn, trueMaster, role, isParticipant)}
          </div>

          <!-- Botón inferior para cerrar perfil -->
          <div style="margin-top:20px;padding-top:14px;border-top:1.5px solid #E2E8F0;width:100%;display:flex;justify-content:center">
            <button type="button" class="btn btn-soft" data-close style="min-height:44px;padding:0 26px;border-radius:99px;font-weight:800;font-size:14px">${ic('x')}Cerrar perfil</button>
          </div>
        </div>
      </div>
    </div>`;
  }

  return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="au-t"><div class="sheet" style="max-width:520px">${sheetHead('Juventud Misionera Allamaniana · Duaca', 'Iniciar sesión', 'au-t')}<div style="padding:clamp(22px,4vw,40px)">
    <button type="button" class="btn btn-soft" data-google-login ${authBusy ? 'disabled' : ''} style="width:100%;background:#fff;border:1.5px solid var(--line);display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:18px">
      <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
      <span>Continuar con Google</span>
    </button>
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;color:var(--muted);font-size:13px"><span style="flex:1;height:1px;background:var(--line)"></span><span>o con tu correo y contraseña</span><span style="flex:1;height:1px;background:var(--line)"></span></div>
    <form id="login-user-form" style="display:flex;flex-direction:column;gap:16px">
      <div class="fld w"><label for="lu-email">Correo electrónico</label><input id="lu-email" type="email" autocomplete="email" required placeholder="tucorreo@ejemplo.com" value="${esc(authEmailPrev)}"></div>
      <div class="fld w"><label for="lu-pass">Contraseña</label><input id="lu-pass" type="password" autocomplete="current-password" required placeholder="Tu contraseña"></div>
      ${authErr ? `<p role="alert" style="margin:0;padding:12px 16px;border-radius:10px;background:#FCE8E7;color:#8A1C1C;font-size:14.5px;font-weight:700">${esc(authErr)}</p>` : ''}
      ${authOk ? `<p role="status" class="eok" style="margin:0">${esc(authOk)}</p>` : ''}
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:6px">
        <button type="submit" class="btn btn-blue" ${authBusy ? 'disabled' : ''}>${authBusy ? 'Ingresando…' : 'Iniciar sesión'}</button>
        <button type="button" class="btn btn-soft btn-sm" data-reset-pw>Olvidé mi contraseña</button>
        <button type="button" class="btn btn-soft btn-sm" data-create-account ${authBusy ? 'disabled' : ''}>Crear mi cuenta</button>
      </div>
    </form>
    <div style="margin-top:18px;padding:14px 16px;border-radius:14px;background:#F0F6FF;border:1.5px solid #C7DCFF">
      <b style="display:flex;align-items:center;gap:6px;font-size:14px;color:var(--navy);margin-bottom:4px">${ic('info')}¿Ya llenaste tu planilla antes?</b>
      <p style="margin:0;font-size:12.5px;color:var(--muted);line-height:1.5">Entra con <b>Google</b> o con tu <b>correo y contraseña</b> usando el mismo correo de tu planilla: la app la encuentra y la pasa a tu cuenta. Si no recuerdas la contraseña, pulsa «Olvidé mi contraseña».</p>
    </div>
    <div style="margin-top:26px;padding-top:20px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
      <div><b style="font-size:16px;color:var(--ink)">¿Aún no tienes cuenta?</b><p style="margin:2px 0 0;font-size:14px;color:var(--muted)">Llena tu planilla y queda registrado en la app.</p></div>
      <button type="button" class="btn btn-outline btn-sm" data-go-register>Quiero ser parte (Planilla)</button>
    </div>
  </div></div></div>`;
}
function openAuthModal() { openModal(authModalHtml(), 'auth'); }
/* Cambio de foto desde «Mi perfil»: se ve al instante y se sube sin dejar la pantalla esperando */
let fotoEstado = ''; // '' | 'preparando' | 'guardando'
const repaintAuthSiAbierto = () => { if (modalKey === 'auth') repaintAuth(); };
async function cambiarFotoPerfil(obtenerFoto) {
  if (fotoEstado) return;
  fotoEstado = 'preparando';
  repaintAuthSiAbierto();
  let resultado = 'error';
  try {
    const url = await obtenerFoto();
    if (url) {
      fotoEstado = 'guardando';
      const guardado = saveNewProfilePhoto(url); // la foto nueva ya queda en el perfil antes de subirla
      repaintAuthSiAbierto();
      resultado = await guardado;
    }
  } catch (x) {}
  fotoEstado = '';
  repaintAuthSiAbierto();
  if (resultado === 'ok') showToast('Foto guardada');
  else if (resultado === 'lento') showToast('La conexión está lenta: tu foto se sigue subiendo. No cierres la app por unos segundos.');
  else showToast('No se pudo guardar la foto. Revisa tu conexión e inténtalo otra vez.');
}
const fotoEstadoHtml = () => (fotoEstado ? `<p role="status" style="margin:0 0 12px;text-align:center;font-size:13px;font-weight:700;color:var(--royal)">${fotoEstado === 'preparando' ? 'Preparando tu foto…' : 'Guardando tu foto…'}</p>` : '');
function repaintAuth() { modalRoot.innerHTML = authModalHtml(); const ov = $('.overlay', modalRoot); if (ov) { ov.style.animation = 'none'; const sh = $('.sheet', modalRoot); if (sh) sh.style.animation = 'none'; } }

/* ===================== Chat Comunitario, Mensajes Directos y Avisos Sociales ===================== */
let chatChannel = 'general'; // 'general' | 'coord' | 'dm'
let chatActiveTab = 'chat'; // 'chat' | 'notif'
let chatMessages = [];
let chatDmTarget = null; // Destinatario seleccionado para mensajes directos
let chatDmSearch = '';

function normalizeMember(x) {
  if (!x) return null;
  const d = x.datos || {};
  const rawNom = x.nombre || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || 'Misionero JUMA';
  const nombre = String(rawNom).trim();
  const primerNombre = x.primerNombre || (d.nombres ? d.nombres.trim().split(' ')[0] : nombre.split(' ')[0]) || 'Misionero';
  const foto = x.foto || d.foto || '';
  const correo = String(x.correo || d.correo || '').trim().toLowerCase();
  const uid = String(x.uid || x.id || '').trim();
  if (!uid) return null;
  const rol = userRole(x);
  const parroquia = x.parroquia || d.parroquia || '';
  return { id: x.id || uid, uid, nombre, primerNombre, foto, correo, rol, parroquia, sinCuenta: !!x.sinCuenta, raw: x };
}

/* Directorio para escribir mensajes: viene de miembros/{uid} (solo miembros con cuenta). */
function getRegisteredMembersForDm(myUid, myEmail) {
  const normMyEmail = String(myEmail || '').trim().toLowerCase();
  const list = [];
  const seen = new Set();
  const clave = (n) => String(n || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const conCuenta = new Set((miembros || []).filter((x) => x && !x.sinCuenta).map((x) => clave(x.nombre)));
  (miembros || []).forEach((rec) => {
    const m = normalizeMember(rec);
    if (!m) return;
    if (m.sinCuenta && conCuenta.has(clave(m.nombre))) return; // ya está con su cuenta
    if ((myUid && m.uid === myUid) || (normMyEmail && m.correo && m.correo === normMyEmail)) return; // Excluirme a mí mismo
    if (seen.has(m.uid)) return;
    seen.add(m.uid);
    list.push(m);
  });
  const rank = { coordinador: 1, asesor: 2, participante: 3 };
  return list.sort((a, b) => {
    const rA = rank[a.rol] || 9;
    const rB = rank[b.rol] || 9;
    if (rA !== rB) return rA - rB;
    return a.nombre.localeCompare(b.nombre, 'es');
  });
}
function fotoDeAutor(m) {
  if (m && m.foto) return m.foto;
  const mem = (miembros || []).find((x) => x && x.uid === (m && m.uid));
  return (mem && mem.foto) || '';
}

function renderDmMembersList(myUid, myEmail) {
  const members = getRegisteredMembersForDm(myUid, myEmail).filter((m) => !m.sinCuenta);
  const q = String(chatDmSearch || '').trim().toLowerCase();
  const filtered = members.filter((m) => {
    if (!q) return true;
    return m.nombre.toLowerCase().includes(q) ||
      m.parroquia.toLowerCase().includes(q) ||
      m.rol.toLowerCase().includes(q);
  });

  if (!filtered.length) {
    return `<div class="chat-empty" style="padding:24px 14px">
      <span class="ico-big" aria-hidden="true">${ic('search')}</span>
      <b style="font-size:15px;color:var(--ink)">${members.length ? 'No se encontraron misioneros' : 'Aún no hay misioneros en el directorio'}</b>
      <p style="margin:4px 0 0;font-size:13px;color:var(--muted)">${members.length ? 'Intenta con otro nombre o parroquia.' : 'Cada miembro aparece cuando inicia sesión en la app con su cuenta.'}</p>
    </div>`;
  }
  const porDm = chatUnreadCounts().porDm;
  // Orden: primero quien te escribió sin leer, luego quien escribió más recientemente, y el resto por nombre
  const ultimoPorDm = {};
  (chatMessages || []).forEach((msg) => {
    if (!msg || canalDe(msg) !== 'dm') return;
    const kk = dmKeyDe(msg);
    const tt = msgTime(msg);
    if (tt > (ultimoPorDm[kk] || 0)) ultimoPorDm[kk] = tt;
  });
  const ordenados = filtered.slice().sort((a, b) => {
    const ka = dmKeyCon(a.uid), kb = dmKeyCon(b.uid);
    const na = (porDm[ka] || 0) > 0 ? 1 : 0, nb = (porDm[kb] || 0) > 0 ? 1 : 0;
    if (na !== nb) return nb - na;
    const ta = ultimoPorDm[ka] || 0, tb = ultimoPorDm[kb] || 0;
    if (ta !== tb) return tb - ta;
    return String(a.nombre || '').localeCompare(String(b.nombre || ''), 'es');
  });
  return ordenados.map((m) => {
    const k = dmKeyCon(m.uid);
    const lastMsg = chatMessages.slice().reverse().find((msg) => canalDe(msg) === 'dm' && dmKeyDe(msg) === k);
    const unreadFromThis = porDm[k] || 0;
    const rolBadge = m.rol === 'coordinador' ? '★ Coordinador' : (m.rol === 'asesor' ? '◆ Asesor' : 'Participante');
    const rolBg = m.rol === 'coordinador' ? '#FEF3C7' : (m.rol === 'asesor' ? '#E0E7FF' : '#E8F1FF');
    const rolColor = m.rol === 'coordinador' ? '#92400E' : (m.rol === 'asesor' ? '#3730A3' : 'var(--royal)');
    return `<div class="chat-dm-member-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:14px;background:#fff;border:1.5px solid ${unreadFromThis > 0 ? 'var(--royal)' : 'var(--line)'};box-shadow:0 2px 6px rgba(0,0,0,.03)">
      <div style="display:flex;align-items:center;gap:12px;min-width:0;flex:1">
        <div style="width:44px;height:44px;border-radius:50%;overflow:hidden;background:var(--mist);display:flex;align-items:center;justify-content:center;flex:0 0 auto;border:2px solid ${m.rol === 'coordinador' ? '#F5C518' : 'var(--royal)'}">
          ${m.foto ? `<img src="${esc(m.foto)}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<b style="font-size:18px;color:var(--royal)">${esc(m.primerNombre.charAt(0).toUpperCase())}</b>`}
        </div>
        <div style="min-width:0;flex:1">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:2px">
            <b style="font-size:15px;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(m.nombre)}</b>
            <span style="font-size:10.5px;padding:1px 7px;border-radius:99px;background:${rolBg};color:${rolColor};font-weight:800">${esc(rolBadge)}</span>
            ${unreadFromThis > 0 ? `<span class="chat-badge pill">${unreadFromThis} nuevo${unreadFromThis === 1 ? '' : 's'}</span>` : ''}
          </div>
          <div style="font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
            ${m.parroquia ? esc(m.parroquia) : 'Misionero JUMA'}
            ${lastMsg ? ` · <span style="color:var(--ink);font-weight:600">“${esc(String(lastMsg.texto || '').slice(0, 32))}${String(lastMsg.texto || '').length > 32 ? '…' : ''}”</span>` : ''}
          </div>
        </div>
      </div>
      <button type="button" class="btn btn-blue btn-sm" data-select-dm="${esc(m.uid)}" style="min-height:40px;padding:0 14px;font-size:13.5px;flex:0 0 auto">
        ${ic('msg')}Escribir
      </button>
    </div>`;
  }).join('');
}

function fmtChatTime(iso) {
  if (!iso) return '';
  try {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    const now = new Date();
    const isToday = d.toDateString() === now.toDateString();
    const timeStr = d.toLocaleTimeString('es-VE', { hour: '2-digit', minute: '2-digit', hour12: true });
    if (isToday) return timeStr;
    const mesNom = (typeof MESES !== 'undefined' && MESES[d.getMonth()]) ? MESES[d.getMonth()].slice(0, 3) : '';
    return d.getDate() + ' ' + mesNom + ' · ' + timeStr;
  } catch (e) { return ''; }
}

function scrollChatBottom() {
  setTimeout(() => {
    const box = $('#chat-msgs-box');
    if (box) box.scrollTop = box.scrollHeight;
  }, 60);
}

function chatNoMiembroHtml() {
  return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="cnm-t"><div class="sheet" style="max-width:520px">${sheetHead('Comunidad JUMA Duaca', 'Chat para miembros', 'cnm-t')}<div style="padding:clamp(22px,4vw,36px)">
    <p class="body" style="margin:0 0 18px">Ya iniciaste sesión, pero tu cuenta aún no tiene una planilla de JUMA. Llénala una sola vez para escribir en el chat de la comunidad y enviar mensajes directos.</p>
    <div style="display:flex;flex-wrap:wrap;gap:12px"><button type="button" class="btn btn-blue" data-open-form>Llenar mi planilla</button><button type="button" class="btn btn-soft" data-close>Cerrar</button></div>
  </div></div></div>`;
}

function openChatModal(targetTab) {
  if (!currentUser) { openAuthModal(); return; }
  if (!isMemberUI()) { openModal(chatNoMiembroHtml(), 'chat-nomiembro'); return; }
  if (targetTab) chatActiveTab = targetTab;
  if (chatChannel === 'coord' && !coordUI()) chatChannel = 'general';
  openModal(chatModalHtml(), 'chat');
  if (chatActiveTab === 'notif') marcarNotificacionesVistas();
  else marcarVistaChatActual();
  scrollChatBottom();
}

function repaintChat() {
  if (modalKey !== 'chat') return;
  const scrollBox = $('#chat-msgs-box');
  const wasNearBottom = scrollBox ? (scrollBox.scrollHeight - scrollBox.scrollTop - scrollBox.clientHeight < 140) : true;
  /* Conserva lo que el usuario está escribiendo cuando llega un mensaje nuevo */
  const act = document.activeElement;
  const actId = act && act.id && modalRoot.contains(act) ? act.id : '';
  const inMsg = $('#chat-msg-in');
  const borrador = inMsg ? inMsg.value : '';
  const selIni = act && typeof act.selectionStart === 'number' ? act.selectionStart : null;
  modalRoot.innerHTML = chatModalHtml();
  const ov = $('.overlay', modalRoot);
  if (ov) { ov.style.animation = 'none'; const sh = $('.sheet', modalRoot); if (sh) sh.style.animation = 'none'; }
  const nuevoIn = $('#chat-msg-in');
  if (nuevoIn && borrador) nuevoIn.value = borrador;
  if (actId) {
    const el = document.getElementById(actId);
    if (el) { el.focus(); if (selIni != null && el.setSelectionRange) { try { el.setSelectionRange(selIni, selIni); } catch (e) {} } }
  }
  if (wasNearBottom) scrollChatBottom();
}

const chatVerMas = {};
function chatClaveVer() { return chatChannel === 'dm' ? 'dm:' + (chatDmTarget ? dmKeyCon(chatDmTarget.uid || chatDmTarget.id) : '') : chatChannel; }
function chatModalHtml() {
  const isCoord = coordUI();
  if (chatChannel === 'coord' && !isCoord) chatChannel = 'general';

  const myUid = miUid();
  const myEmail = miCorreo();
  const counts = chatUnreadCounts();

  let filteredMsgs = [];
  if (chatChannel === 'coord') {
    filteredMsgs = chatMessages.filter((m) => canalDe(m) === 'coord');
  } else if (chatChannel === 'dm') {
    if (chatDmTarget) {
      const k = dmKeyCon(chatDmTarget.uid || chatDmTarget.id);
      filteredMsgs = chatMessages.filter((m) => canalDe(m) === 'dm' && dmKeyDe(m) === k);
    }
  } else {
    filteredMsgs = chatMessages.filter((m) => canalDe(m) === 'general');
  }

  const cumples = getCumpleanosList().filter((c) => c.diasFaltan <= 7);
  const postsList = getPostsList(cfg).slice(0, 3);
  const proxEncuentro = encuentrosProgramados()[0] || null;
  /* Historial: se ven los últimos 40 mensajes; «Cargar mensajes anteriores» agrega 40 más */
  const claveVer = chatClaveVer();
  const totalMsgs = filteredMsgs.length;
  const desde = Math.max(0, totalMsgs - (chatVerMas[claveVer] || 40));
  filteredMsgs = filteredMsgs.slice(desde);
  const pill = (n) => (n > 0 ? `<span class="chat-badge pill" style="margin-left:4px">${n > 99 ? '99+' : n}</span>` : '');

  return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="chat-t"><div class="sheet chat-sheet">
    <div class="chat-top">
      <div style="display:flex;align-items:center;gap:12px;min-width:0">
        <img src="img/logo.png" alt="" style="width:40px;height:36px;flex:0 0 auto;object-fit:contain">
        <div style="min-width:0">
          <div class="kick" style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em">Red social misionera</div>
          <h2 id="chat-t" style="margin:0;font:800 21px/1.05 var(--display);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Comunidad JUMA Duaca</h2>
        </div>
      </div>
      <button type="button" class="x-btn" data-close aria-label="Cerrar chat">${ic('x')}</button>
    </div>

    <!-- Pestañas: Chat vs Notificaciones -->
    <div class="chat-tabs">
      <button type="button" class="chat-tab ${chatActiveTab === 'chat' ? 'active' : ''}" data-chat-tab="chat">
        ${ic('msg')}<span>Chat y mensajes</span>${pill(counts.total)}
      </button>
      <button type="button" class="chat-tab ${chatActiveTab === 'notif' ? 'active' : ''}" data-chat-tab="notif">
        ${ic('bell')}<span>Avisos y novedades</span>${pill(getUnreadNotifCount())}
      </button>
    </div>

    ${chatActiveTab === 'chat' ? `
      <!-- Selector de Canales y Mensajes Directos -->
      <div class="chat-channels">
        <button type="button" class="chat-channel-btn ${chatChannel === 'general' ? 'active' : ''}" data-switch-channel="general">
          ${ic('users')}<span>Comunidad</span>${pill(counts.general)}
        </button>
        ${isCoord ? `
        <button type="button" class="chat-channel-btn ${chatChannel === 'coord' ? 'active' : ''}" data-switch-channel="coord" style="border-color:${chatChannel === 'coord' ? 'var(--royal)' : '#F5C518'};color:${chatChannel === 'coord' ? 'var(--royal)' : '#7A5200'}">
          ${ic('star')}<span>Coordinación</span>${pill(counts.coord)}
        </button>` : ''}
        <button type="button" class="chat-channel-btn ${chatChannel === 'dm' ? 'active' : ''}" data-switch-channel="dm">
          ${ic('mail')}<span>Mensajes directos</span>${pill(counts.dm)}
        </button>
      </div>

      ${chatChannel === 'dm' && !chatDmTarget ? `
        <!-- Directorio de Misioneros para Mensajes Directos -->
        <div style="padding:10px 16px;background:#F6F9FE;border-bottom:1px solid var(--line);display:flex;flex-direction:column;gap:8px">
          <div>
            <b style="font-size:14.5px;color:var(--navy);display:flex;align-items:center;gap:6px">${ic('mail')}Escribir a un misionero</b>
            <small style="font-size:12px;color:var(--muted)">Selecciona a un participante, coordinador o asesor para chatear en privado:</small>
          </div>
          <label class="sr" for="chat-dm-search-in">Buscar misionero</label>
          <input type="search" id="chat-dm-search-in" class="chat-input" placeholder="Buscar misionero por nombre, rol o parroquia…" value="${esc(chatDmSearch)}" style="width:100%;min-height:38px;padding:8px 12px;border-radius:10px;background:#fff;font-size:16px">
        </div>
        <div class="chat-msgs-wrap" id="chat-dm-list" style="padding:14px 16px;display:flex;flex-direction:column;gap:10px;background:#FAFBFD">
          ${renderDmMembersList(myUid, myEmail)}
        </div>
      ` : `
        ${chatChannel === 'dm' && chatDmTarget ? `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 16px;background:#F0F4F9;border-bottom:1.5px solid var(--line);gap:10px">
            <button type="button" class="btn btn-ghost btn-sm" data-clear-dm style="min-height:40px;padding:0 12px;font-size:13px;display:inline-flex;align-items:center;gap:6px">
              ${ic('back')}<span>Lista de misioneros</span>
            </button>
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;justify-content:flex-end">
              <div style="width:34px;height:34px;border-radius:50%;overflow:hidden;background:var(--mist);display:flex;align-items:center;justify-content:center;flex:0 0 auto;border:2px solid var(--royal)">
                ${chatDmTarget.foto ? `<img src="${esc(chatDmTarget.foto)}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<b style="font-size:14px;color:var(--royal)">${esc((chatDmTarget.primerNombre || 'M').charAt(0).toUpperCase())}</b>`}
              </div>
              <div style="min-width:0;text-align:right">
                <b style="font-size:14px;color:var(--navy);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(chatDmTarget.nombre)}</b>
                <span style="font-size:11px;color:var(--muted)">Mensaje privado</span>
              </div>
            </div>
          </div>
        ` : ''}

        <!-- Contenedor de Mensajes (Comunidad, Coord o DM activo) -->
        <div class="chat-msgs-wrap" id="chat-msgs-box">
          ${desde > 0 ? `<button type="button" class="older" data-chat-older>${ic('up')} Cargar mensajes anteriores (${desde})</button>` : ''}
          ${!filteredMsgs.length ? `
            <div class="chat-empty">
              <span class="ico-big" aria-hidden="true">${ic(chatChannel === 'dm' ? 'mail' : 'msg')}</span>
              <b style="font-size:16px;color:var(--navy);display:block">
                ${chatChannel === 'dm' ? `Inicia la conversación con ${esc(chatDmTarget ? chatDmTarget.primerNombre : 'el misionero')}` : (chatChannel === 'coord' ? '¡Bienvenido al Chat de Coordinación!' : '¡Bienvenido al Chat de la Comunidad!')}
              </b>
              <p style="margin:6px 0 0;color:var(--muted);font-size:13.5px">
                ${chatChannel === 'dm' ? 'Solo ustedes dos pueden leer esta conversación.' : 'Sé el primero en enviar un saludo o mensaje a los misioneros.'}
              </p>
            </div>` : filteredMsgs.map((m) => {
              const isMine = esMio(m);
              /* El nombre se toma del directorio (miembros/{uid}) cuando existe; el del mensaje lo escribe quien lo envía */
              const mem = (miembros || []).find((x) => x && x.uid === m.uid);
              const author = (mem && mem.nombre) || m.autor || 'Misionero JUMA';
              const firstLetter = author.charAt(0).toUpperCase() || 'M';
              const fotoUrl = fotoDeAutor(m);
              const time = fmtChatTime(m.creado && m.creado.toDate ? m.creado.toDate().toISOString() : m.fecha);
              const rolBadge = m.rol === 'coordinador' ? '★ Coordinador' : (m.rol === 'asesor' ? '◆ Asesor' : '');
              return `<div class="chat-bubble-row ${isMine ? 'mine' : 'theirs'}">
                ${!isMine ? (fotoUrl ? `<img src="${esc(fotoUrl)}" alt="" class="chat-avatar">` : `<span class="chat-avatar-init">${esc(firstLetter)}</span>`) : ''}
                <div class="chat-bubble ${isMine ? 'mine' : 'theirs'}">
                  ${!isMine ? `<div class="chat-meta">
                    <span class="chat-author">${esc(author)}</span>
                    ${rolBadge ? `<span style="font-size:10px;padding:1px 6px;border-radius:99px;background:#E8F1FF;color:var(--royal);font-weight:800">${esc(rolBadge)}</span>` : ''}
                  </div>` : ''}
                  <div style="white-space:pre-wrap">${esc(m.texto)}</div>
                  <div class="chat-time">${esc(time)}</div>
                </div>
              </div>`;
            }).join('')}
        </div>

        <!-- Entrada de Texto -->
        <div class="chat-input-bar">
          <form id="chat-send-form" style="display:flex;align-items:center;gap:8px;width:100%;margin:0">
            <input type="text" id="chat-msg-in" class="chat-input" placeholder="${chatChannel === 'dm' ? `Escribe un mensaje privado a ${esc(chatDmTarget ? chatDmTarget.primerNombre : 'misionero')}…` : (chatChannel === 'coord' ? 'Escribe a los coordinadores…' : 'Escribe un mensaje a la comunidad…')}" maxlength="1000" autocomplete="off" required>
            <label class="sr" for="chat-msg-in">Escribe tu mensaje</label>
            <button type="submit" class="chat-send-btn" title="Enviar mensaje" aria-label="Enviar mensaje">${ic('send')}</button>
          </form>
        </div>
      `}
      ` : `
      <!-- Pestaña de Notificaciones y Avisos -->
      <div style="flex:1 1 auto;overflow-y:auto;padding:18px 20px;display:flex;flex-direction:column;gap:14px;background:#FAFBFD">
        <div style="padding:14px 16px;border-radius:14px;background:#fff;border:1.5px solid #F5C518;box-shadow:0 2px 8px rgba(245,197,24,.1)">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
            <span style="color:#92400E;display:inline-flex" aria-hidden="true">${ic('cake')}</span>
            <b style="font-size:15px;color:#7A5200">Cumpleaños de esta semana</b>
          </div>
          ${cumples.length ? `<div style="display:flex;flex-direction:column;gap:8px">${cumples.map((c) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;background:#FFFDF5;border-radius:10px;border:1px solid #FDE68A">
              <div>
                <b style="font-size:14px;color:var(--ink)">${esc(c.nombre)} ${c.esParticipante === false ? '<span style="display:inline-block;padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:800;background:#FEF3C7;color:#92400E;border:1px solid #F59E0B;vertical-align:middle;margin-left:4px">No participante</span>' : ''}</b>
                <div style="font-size:12px;color:var(--muted)">${c.esHoy ? '🎉 ¡HOY ES SU CUMPLEAÑOS!' : (c.esManana ? 'Mañana ' : '') + c.dia + ' de ' + c.mesNombre} · ${esc(c.rolTxt)}</div>
              </div>
              ${c.waUrl ? `<a class="btn btn-soft btn-sm" target="_blank" rel="noopener" href="${esc(c.waUrl)}" style="min-height:34px;padding:0 10px;font-size:12.5px">${ic('share')}Felicitar</a>` : (c.id && !c.isExtra && c.id !== myUid ? `<button type="button" class="btn btn-soft btn-sm" data-open-dm="${esc(c.id)}" style="min-height:34px;padding:0 10px;font-size:12.5px">${ic('msg')}Felicitar</button>` : '')}
            </div>`).join('')}</div>` : `<p style="margin:0;font-size:13px;color:var(--muted)">No hay cumpleaños en los próximos 7 días.</p>`}
        </div>

        ${proxEncuentro ? `
        <div style="padding:14px 16px;border-radius:14px;background:#fff;border:1.5px solid var(--royal);box-shadow:0 2px 8px rgba(36,82,200,.08)">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
            <span style="color:var(--royal);display:inline-flex" aria-hidden="true">${ic('calendar')}</span>
            <b style="font-size:15px;color:var(--navy)">Próximo encuentro</b>
          </div>
          <p style="margin:0 0 6px;font-size:14.5px;color:var(--ink)"><b>${esc(proxEncuentro.tema)}</b></p>
          <div style="font-size:12.5px;color:var(--muted);margin-bottom:10px">${esc(proxEncuentro.diaSem + ' ' + proxEncuentro.dia + ' de ' + proxEncuentro.mes)} · ${esc(hora())} · ${esc(lugar())}</div>
          <a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="${esc(mapsUrl())}" style="display:inline-flex;align-items:center;gap:6px;font-weight:800;color:var(--royal);border-color:var(--royal)">
            ${ic('pin')}<span>Cómo llegar en Google Maps</span>
          </a>
        </div>` : ''}

        ${postsList.length ? `
        <div style="padding:14px 16px;border-radius:14px;background:#fff;border:1.5px solid var(--line)">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
            <span style="color:var(--royal);display:inline-flex" aria-hidden="true">${ic('news')}</span>
            <b style="font-size:15px;color:var(--navy)">Últimas publicaciones de JUMA</b>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px">
            ${postsList.map((p) => `
              <div style="padding:10px 12px;border-radius:10px;background:var(--paper);border:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:10px">
                <div style="min-width:0">
                  <b style="display:block;font-size:13.5px;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.t || 'Publicación JUMA')}</b>
                  <span style="font-size:11.5px;color:var(--muted)">${p.fecha ? fmtF(p.fecha) : 'Reciente'}</span>
                </div>
                <button type="button" class="btn btn-soft btn-sm" data-view-target="novedades" style="min-height:36px;padding:0 12px;font-size:12.5px;flex:0 0 auto">Ver</button>
              </div>`).join('')}
          </div>
        </div>` : ''}
      </div>`}
  </div></div>`;
}

async function sendChatMessage(texto) {
  const clean = String(texto || '').trim();
  if (!clean) return;
  if (!currentUser) { openAuthModal(); return; }
  if (!isMemberUI()) { showToast('Completa tu planilla para escribir en el chat.'); return; }
  if (!fb || !fb.db || !fb.addDoc) { showToast('Sin conexión con el chat. Intenta de nuevo en un momento.'); return; }
  if (chatChannel === 'coord' && !coordUI()) chatChannel = 'general';
  const isDm = chatChannel === 'dm';
  if (isDm && !chatDmTarget) return;

  const d = (myProfile && myProfile.datos) || {};
  const fullName = String(
    (myProfile && (myProfile.nombre || (d.nombres ? (d.nombres + ' ' + (d.apellidos || '')).trim() : ''))) ||
    currentUser.displayName ||
    (currentUser.email ? currentUser.email.split('@')[0] : '') ||
    'Misionero JUMA'
  ).trim().slice(0, 80);
  /* La foto no se copia dentro del mensaje (antes iba la imagen completa en cada uno): solo un enlace http(s) */
  const fotoRaw = String((myProfile && (myProfile.foto || d.foto)) || currentUser.photoURL || '');
  const foto = /^https?:\/\//i.test(fotoRaw) ? fotoRaw.slice(0, 1500) : '';
  const uid = currentUser.uid;
  const myEmail = miCorreo();

  const msg = {
    canal: chatChannel,
    texto: clean.slice(0, 1000),
    autor: fullName,
    foto,
    rol: myRole(),
    uid,
    correo: myEmail,
    fecha: new Date().toISOString(),
    creado: fb.serverTimestamp()
  };
  if (isDm) {
    const targetUid = chatDmTarget.uid || chatDmTarget.id || '';
    const targetEmail = String(chatDmTarget.correo || '').trim().toLowerCase();
    Object.assign(msg, {
      dmKey: [uid, targetUid].sort().join('_'),
      deUid: uid,
      deEmail: myEmail,
      deNombre: fullName,
      paraUid: targetUid,
      paraEmail: targetEmail,
      paraNombre: String(chatDmTarget.nombre || '').slice(0, 80),
      participantes: [uid, targetUid],
      emails: [myEmail, targetEmail].filter(Boolean)
    });
  }
  try {
    await fb.addDoc(fb.collection(fb.db, 'chat_mensajes'), msg);
  } catch (e) {
    showToast('No se pudo enviar el mensaje. Revisa tu conexión.');
  }
  marcarVistaChatActual();
}

/* ---------- Escuchas de Firestore (una por canal; las reglas no filtran, así que cada consulta
   pide solo lo que el usuario puede leer) ---------- */
let escuchas = [];
const chatPorConsulta = new Map();
function reconstruirChat() {
  const all = new Map();
  chatPorConsulta.forEach((mapa) => mapa.forEach((v, k) => all.set(k, v)));
  chatMessages = Array.from(all.values()).sort((a, b) => msgTime(a) - msgTime(b));
  if (modalKey === 'chat') { repaintChat(); marcarVistaChatActual(); }
  else refreshBadges();
}
function escucharConsulta(nombre, construir) {
  let unsub = null;
  let cerrado = false;
  const arrancar = (conOrden) => {
    if (cerrado) return;
    try {
      unsub = fb.onSnapshot(construir(conOrden), (snap) => {
        const mapa = new Map();
        snap.forEach((docu) => mapa.set(docu.id, Object.assign({ id: docu.id }, docu.data({ serverTimestamps: 'estimate' }))));
        chatPorConsulta.set(nombre, mapa);
        reconstruirChat();
      }, (err) => {
        /* Falta el índice compuesto: se repite sin orderBy y se ordena aquí */
        if (conOrden && !cerrado && err && (err.code === 'failed-precondition' || /index/i.test(String(err.message || '')))) {
          try { if (unsub) unsub(); } catch (e) {}
          arrancar(false);
        }
      });
    } catch (e) {
      if (conOrden) arrancar(false);
    }
  };
  arrancar(true);
  escuchas.push(() => { cerrado = true; try { if (unsub) unsub(); } catch (e) {} });
}
function iniciarEscuchasDeMiembro() {
  if (escuchas.length || !currentUser || !isMemberUI() || !fb || !fb.db || !fb.onSnapshot) return;
  const uid = currentUser.uid;
  const col = () => fb.collection(fb.db, 'chat_mensajes');
  const consulta = (filtros) => (conOrden) => (conOrden
    ? fb.query(col(), ...filtros(), fb.orderBy('fecha', 'desc'), fb.limit(120))
    : fb.query(col(), ...filtros(), fb.limit(400)));
  escucharConsulta('general', consulta(() => [fb.where('canal', '==', 'general')]));
  if (coordUI()) escucharConsulta('coord', consulta(() => [fb.where('canal', '==', 'coord')]));
  escucharConsulta('dm-enviados', consulta(() => [fb.where('deUid', '==', uid)]));
  escucharConsulta('dm-recibidos', consulta(() => [fb.where('paraUid', '==', uid)]));
  try {
    const un = fb.onSnapshot(fb.collection(fb.db, 'miembros'), (snap) => {
      const arr = [];
      snap.forEach((docu) => arr.push(Object.assign({ uid: docu.id }, docu.data())));
      miembros = arr;
      if (modalKey === 'friends') openFriendsModal();
      if (modalKey === 'ranking') openRankingModal();
      if (currentSection === 'comunidad') renderComunidadView();
      if (modalKey === 'chat' && chatChannel === 'dm' && !chatDmTarget) repaintChat();
      refreshBadges();
    }, () => {});
    escuchas.push(un);
  } catch (e) {}
  if (typeof iniciarEscuchasEncuestas === 'function') iniciarEscuchasEncuestas();
}
function pararEscuchasDeMiembro() {
  escuchas.forEach((f) => { try { f(); } catch (e) {} });
  escuchas = [];
  chatPorConsulta.clear();
  if (typeof pararEscuchasEncuestas === 'function') pararEscuchasEncuestas();
}

/* ===================== muro de mensajes (moderado) ===================== */
async function loadMuro() {
  const box = $('#muro'), sec = $('#muro-sec');
  if (!fb || !fb.db) { sec.classList.add('hide'); return; }
  try {
    const q = fb.query(fb.collection(fb.db, 'mensajes'), fb.where('aprobado', '==', true), fb.limit(30));
    const snap = await withTimeout(fb.getDocs(q), 5000);
    const list = snap.docs.map((d) => d.data());
    box.innerHTML = list.sort((a, b) => ((b.creado && b.creado.seconds) || Date.parse(b.fecha || '') / 1000 || 0) - ((a.creado && a.creado.seconds) || Date.parse(a.fecha || '') / 1000 || 0)).slice(0, 12).map((m) => `<div class="nota"><p>${esc(m.texto)}</p><b>${esc(m.nombre)}</b></div>`).join('');
  } catch (e) {}
}
$('#muro-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const n = $('#m-nombre').value.trim(), t = $('#m-texto').value.trim(), msg = $('#m-msg');
  if (!n || !t) return;
  const item = { nombre: n.slice(0, 60), texto: t.slice(0, 400), aprobado: false, fecha: new Date().toISOString() };
  let ok = false;
  try {
    if (fb && fb.db) { await withTimeout(fb.addDoc(fb.collection(fb.db, 'mensajes'), Object.assign({}, item, { creado: fb.serverTimestamp() })), 5000); ok = true; }
  } catch (x) { ok = /timeout/i.test(String((x && x.message) || '')); }
  if (ok) {
    msg.textContent = 'Gracias. Tu mensaje será revisado por un coordinador antes de publicarse.';
    $('#m-nombre').value = ''; $('#m-texto').value = '';
  } else {
    msg.textContent = 'No se pudo enviar en este momento. Intenta de nuevo más tarde.';
  }
});

/* ===================== avisos al teléfono (notificaciones) ===================== */
function setupPush() {
  if (!fb || !fb.onMessage || !fb.messaging) return;
  try {
    /* Con la app abierta: aviso dentro de la página y se actualizan los globos rojos */
    fb.onMessage(fb.messaging, (p) => {
      const n = (p && p.notification) || {};
      const d = (p && p.data) || {};
      const titulo = n.title || d.title || 'JUMA Duaca';
      const cuerpo = n.body || d.body || '';
      showToast(titulo + (cuerpo ? ': ' + cuerpo : ''));
      refreshBadges();
    });
  } catch (e) {}
}
/* Guarda el token de avisos del teléfono en tokens/{uid} (solo miembros con sesión y permiso). */
async function registrarTokenPush(pedirPermiso) {
  try {
    if (!currentUser || !isMemberUI() || !fb || !fb.db || !fb.getToken || !fb.messaging || !CFG.vapidKey || !fb.arrayUnion) return false;
    if (!('Notification' in window) || !('serviceWorker' in navigator)) return false;
    if (Notification.permission !== 'granted') {
      if (!pedirPermiso) return false;
      const r = await Notification.requestPermission();
      if (r !== 'granted') return false;
    }
    const reg = await navigator.serviceWorker.ready;
    const token = await fb.getToken(fb.messaging, { vapidKey: CFG.vapidKey, serviceWorkerRegistration: reg });
    if (!token) return false;
    const uid = currentUser.uid;
    const yaKey = 'juma-push-token-' + uid;
    try { if (localStorage.getItem(yaKey) === token) return true; } catch (e) {}
    await fb.setDoc(fb.doc(fb.db, 'tokens', uid), { tokens: fb.arrayUnion(token), uid, actualizado: fb.serverTimestamp() }, { merge: true });
    try { localStorage.setItem(yaKey, token); } catch (e) {}
    return true;
  } catch (e) { return false; }
}

/* ===================== firebase (Auth + Firestore optimizado para móviles + Messaging) ===================== */
let appStats = { descargasApk: 0, historialDescargas: [] };
function detectDeviceName() {
  const ua = navigator.userAgent || '';
  if (/Android/i.test(ua)) {
    const m = ua.match(/Android\s+[\d.]+;\s*([^;)]+)/i);
    return 'Android' + (m && m[1] ? ' (' + m[1].trim() + ')' : '');
  }
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iPhone / iOS';
  if (/Windows/i.test(ua)) return 'Computadora (Windows)';
  if (/Mac/i.test(ua)) return 'Mac';
  return 'Teléfono / Navegador';
}
function totalAppDownloads() {
  const regCount = Math.max(allInscripciones.length, Number(appStats.inscritos) || 0);
  const rawDl = Number(appStats.descargasApk) || 0;
  return Math.max(rawDl, regCount);
}
async function initFirebase() {
  if (!FB_ON) return;
  try {
    const base = 'https://www.gstatic.com/firebasejs/' + V + '/';
    const [app, fs, au] = await Promise.all([
      import(base + 'firebase-app.js'),
      import(base + 'firebase-firestore.js'),
      import(base + 'firebase-auth.js')
    ]);
    const a = app.initializeApp(CFG);
    let db;
    try {
      /* Caché local de Firestore: los cambios hechos sin internet (puntos, perfil) se guardan en el
         teléfono y se envían solos cuando vuelve la conexión */
      let cache;
      try { cache = fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }); } catch (e) { cache = undefined; }
      db = fs.initializeFirestore(a, { experimentalAutoDetectLongPolling: true, ...(cache ? { localCache: cache } : {}) });
    } catch (e) {
      db = fs.getFirestore(a);
    }
    fb = { app: a, db, auth: au.getAuth(a), au };
    ['doc', 'getDoc', 'setDoc', 'deleteDoc', 'updateDoc', 'collection', 'addDoc', 'getDocs', 'query', 'where', 'orderBy', 'limit', 'onSnapshot', 'serverTimestamp', 'increment', 'arrayUnion', 'Timestamp'].forEach((k) => { fb[k] = fs[k]; });
    try {
      /* Contenido público de la página (lectura pública en las reglas) */
      fb.onSnapshot(fb.doc(fb.db, 'site', 'config'), (snap) => {
        if (snap.exists()) {
          const remote = snap.data();
          tomarListasRoles(remote);
          if (remote && String(remote.actualizado || '') >= String(cfg.actualizado || '')) {
            pub = clone(remote);
            if (!isEditor() || !pickDraft()) { cfg = clone(remote); renderAll(); refreshBadges(); }
          }
        }
      }, () => {});
      fb.onSnapshot(fb.doc(fb.db, 'site', 'stats'), (snap) => {
        if (snap.exists()) {
          appStats = Object.assign({ descargasApk: 0, historialDescargas: [] }, snap.data());
          const statNumEl = $('#stat-apk-dl-num');
          if (statNumEl) statNumEl.textContent = '📲 ' + totalAppDownloads();
        }
      }, () => {});
      fb.onSnapshot(fb.doc(fb.db, 'site', 'adviento'), (snap) => {
        if (snap.exists()) {
          const data = snap.data() || {};
          if (Array.isArray(data.items)) {
            advItems = data.items;
            const sorted = advSortedItems();
            if (advSelectedId && !sorted.some((x) => x.id === advSelectedId)) {
              advSelectedId = '';
            }
            if (currentSection === 'adviento' && typeof advEditing !== 'undefined' && !advEditing && typeof renderAdvientoView === 'function') {
              renderAdvientoView();
            }
            if (typeof window.__jorielOnAdviento === 'function') window.__jorielOnAdviento();
          }
        }
      }, () => {});
      fb.onSnapshot(fb.doc(fb.db, 'site', 'sorteos'), (snap) => {
        if (snap.exists()) {
          const d = typeof snap.data === 'function' ? (snap.data({ serverTimestamps: 'estimate' }) || {}) : {};
          const incomingSpin = d.spin && typeof d.spin === 'object' ? d.spin : null;
          rifaData = {
            motivo: String(d.motivo || ''),
            visible: d.visible === true,
            excluidos: Array.isArray(d.excluidos) ? d.excluidos : [],
            ultimoGanador: d.ultimoGanador || null,
            historial: Array.isArray(d.historial) ? d.historial : [],
            spin: incomingSpin
          };
          if (!rifaMotivo && rifaData.motivo) rifaMotivo = rifaData.motivo;
          if (!rifaExcluidosTouched && Array.isArray(d.excluidos)) {
            rifaExcluidos = new Set(d.excluidos);
          }
          if (!d.ultimoGanador && (!incomingSpin || incomingSpin.estado !== 'girando') && !rifaSpinning) {
            rifaWinner = null;
            rifaLastRest = null;
            if (!incomingSpin && !coordUI()) rifaSlotsCache = [];
          }
          const fromCache = !!(snap.metadata && snap.metadata.fromCache);
          if (incomingSpin && incomingSpin.id && incomingSpin.estado === 'girando') {
            if (rifaSortListenReady && !fromCache && !rifaSpinArrivalPerf.has(incomingSpin.id)) {
              rifaSpinArrivalPerf.set(incomingSpin.id, performance.now());
            }
            const elapsed = rifaSpinElapsedMs(incomingSpin);
            const dur = Number(incomingSpin.durationMs) || 6400;
            if (elapsed < dur && incomingSpin.id !== rifaActiveSpinId && !rifaHandledSpinIds.has(incomingSpin.id)) {
              if (!rifaSpinning) {
                rifaWinner = null;
                rifaLastRest = null;
              }
              if (!coordUI() && rifaData.visible && rifaToastSpinId !== incomingSpin.id) {
                rifaToastSpinId = incomingSpin.id;
                if (currentSection === 'encuestas' && encVistaTab !== 'sorteo' && !encuestasList.length) {
                  encVistaTab = 'sorteo';
                } else if (currentSection !== 'encuestas' || encVistaTab !== 'sorteo') {
                  showToast('🎰 ¡La ruleta del sorteo está girando en vivo!');
                }
              }
            }
          } else if (incomingSpin && incomingSpin.id && incomingSpin.estado === 'finalizado') {
            if (incomingSpin.id !== rifaActiveSpinId) {
              rifaHandledSpinIds.add(incomingSpin.id);
            }
          }
          if (!fromCache) rifaSortListenReady = true;
          if (currentSection === 'encuestas' && !rifaSpinning && typeof renderEncuestasView === 'function') {
            renderEncuestasView();
          } else if (currentSection === 'encuestas' && rifaSpinning) {
            const tabEl = document.querySelector('[data-enc-tab="sorteo"]');
            if (tabEl && incomingSpin && incomingSpin.estado === 'girando' && !tabEl.dataset.liveMarked) {
              tabEl.dataset.liveMarked = '1';
            }
          }
        }
      }, () => {});
      /* Si abre desde la APK instalada y aún no se había contabilizado este teléfono, suma 1 al contador */
      const isInstalledApp = (window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches)) || document.referrer.includes('android-app://') || /; wv\)/i.test(navigator.userAgent || '');
      if (isInstalledApp && fb.increment && !localStorage.getItem('juma-apk-dl-v1')) {
        localStorage.setItem('juma-apk-dl-v1', '1');
        fb.setDoc(fb.doc(fb.db, 'site', 'stats'), {
          descargasApk: fb.increment(1),
          ultimaDescarga: new Date().toISOString()
        }, { merge: true }).catch(() => {});
      }
    } catch (e) {}
    loadMuro();
    await authInit();
    import(base + 'firebase-messaging.js').then(async (ms) => {
      if (await ms.isSupported()) {
        fb.messaging = ms.getMessaging(a); fb.getToken = ms.getToken; fb.onMessage = ms.onMessage;
        setupPush();
        registrarTokenPush(false);
      }
    }).catch(() => {});
  } catch (e) {
    console.warn('Firebase no disponible', e);
    usarSesionGuardada();
    /* Al volver internet se intenta de nuevo */
    window.addEventListener('online', () => { if (!fb && !reintentandoFb) { reintentandoFb = true; initFirebase().finally(() => { reintentandoFb = false; }); } }, { once: true });
  }
}
let reintentandoFb = false;
/* Sin internet y sin los módulos de Firebase: se usa la cuenta que ya estaba abierta en este teléfono */
function usarSesionGuardada() {
  if (fb || currentUser) return;
  let g = null;
  try { g = JSON.parse(localStorage.getItem('juma-ultimo-usuario') || 'null'); } catch (e) {}
  if (!g || !g.uid || localStorage.getItem('juma-is-logged-out')) return;
  sesionLocal = true;
  handleUser(Object.assign({ providerData: [] }, g), true);
}

/* ===================== autenticación: solo Firebase Auth da acceso ===================== */
async function authInit() {
  const { isSignInWithEmailLink, signInWithEmailLink, onAuthStateChanged } = fb.au;
  if (isSignInWithEmailLink && isSignInWithEmailLink(fb.auth, location.href)) {
    const email = localStorage.getItem('juma-email') || prompt('Escribe el correo al que llegó el enlace de acceso');
    try { await signInWithEmailLink(fb.auth, email, location.href); localStorage.removeItem('juma-email'); history.replaceState(null, '', location.pathname); } catch (e) {}
  }
  onAuthStateChanged(fb.auth, (u) => { const f = sesionLocal; sesionLocal = false; handleUser(u || null, f); });
}

/* Prepara todo para el usuario (o para el invitado). Se llama una sola vez por cambio de sesión. */
let sesionLocal = false;
let handleSeq = 0;
let handlePromise = null;
let handledUid = undefined;
function handleUser(u, force = false) {
  const uid = u ? u.uid : null;
  misioneros.usuario(uid);
  if (!force && handlePromise && handledUid === uid) return handlePromise;
  handledUid = uid;
  const seq = ++handleSeq;
  handlePromise = (async () => {
    pararEscuchasDeMiembro();
    currentUser = u || null;
    privRole = '';
    if (!u && rolUnsub) { try { rolUnsub(); } catch (e) {} rolUnsub = null; }
    perfilEnNube = false;
    myProfile = null;
    miembros = [];
    chatMessages = [];
    allInscripciones = [];
    chatDmTarget = null;
    if (!u) {
      pararPresencia();
      lecturas = LECTURAS_VACIAS();
      updateAuthUI();
      return;
    }
    try { localStorage.removeItem('juma-is-logged-out'); } catch (e) {}
    try { localStorage.setItem('juma-ultimo-usuario', JSON.stringify({ uid: u.uid, email: u.email || '', displayName: u.displayName || '', photoURL: u.photoURL || '', emailVerified: !!u.emailVerified })); } catch (e) {}
    myProfile = leerPerfilLocal(u.uid); // solo para mostrar nombre y foto mientras carga
    updateAuthUI();
    await Promise.all([loadPrivRole(u), cargarLecturas()]);
    if (seq !== handleSeq) return;
    await loadUserProfile(u);
    if (seq !== handleSeq) return;
    await subirPerfilPendiente(u);
    if (seq !== handleSeq) return;
    sincronizarPuntos();
    if (!fb || !fb.db) { updateAuthUI(); return; } /* sesión guardada sin Firebase (sin internet) */
    if (!privRole) { await cargarRolAntiguo(u); if (seq !== handleSeq) return; }
    updateAuthUI();
    vigilarRol(u);
    iniciarPresencia();
    if (isMemberUI()) { iniciarEscuchasDeMiembro(); upsertMiembro(); }
    if (coordUI()) { showFab(); loadAllInscripciones(); if (typeof syncEncuestaCoordVotos === 'function') syncEncuestaCoordVotos(); }
    if (currentSection === 'encuestas' && typeof renderEncuestasView === 'function') renderEncuestasView();
    registrarTokenPush(false);
    refreshBadges();
    abrirChatPendiente();
    setTimeout(() => checkBirthdayCelebration(), 500);
  })();
  return handlePromise;
}

/* ===================== clave del editor (solo el editor local + GitHub) + borradores ===================== */
const PASS_HASH = '3e59691dec3e065c5739943a603c5c121329d499cc48c77ae62da74d312d82eb';
const DRAFT = 'juma-borrador';
const normPass = (t) => String(t || '').trim().toLowerCase().replace(/\s+/g, ' ');
function sha256(str) {
  const K = [], H = []; let n = 0;
  for (let c = 2; n < 64; c++) {
    let prime = true; for (let d = 2; d * d <= c; d++) if (c % d === 0) { prime = false; break; }
    if (!prime) continue;
    if (n < 8) H[n] = (Math.pow(c, 1 / 2) * 4294967296) | 0;
    K[n++] = (Math.pow(c, 1 / 3) * 4294967296) | 0;
  }
  const b = Array.from(new TextEncoder().encode(str)); const bits = b.length * 8;
  b.push(0x80); while (b.length % 64 !== 56) b.push(0);
  b.push(0, 0, 0, 0, (bits >>> 24) & 255, (bits >>> 16) & 255, (bits >>> 8) & 255, bits & 255);
  const w = new Array(64); const r = (x, k) => (x >>> k) | (x << (32 - k));
  for (let i = 0; i < b.length; i += 64) {
    for (let j = 0; j < 16; j++) w[j] = (b[i + 4 * j] << 24) | (b[i + 4 * j + 1] << 16) | (b[i + 4 * j + 2] << 8) | b[i + 4 * j + 3];
    for (let j = 16; j < 64; j++) { const s0 = r(w[j - 15], 7) ^ r(w[j - 15], 18) ^ (w[j - 15] >>> 3); const s1 = r(w[j - 2], 17) ^ r(w[j - 2], 19) ^ (w[j - 2] >>> 10); w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0; }
    let [a, bb, c, d, e, f, g, h] = H;
    for (let j = 0; j < 64; j++) {
      const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[j] + w[j]) | 0;
      const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + bb) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
}
const clone = (o) => JSON.parse(JSON.stringify(o || {}));
function readDraft() { try { const s = localStorage.getItem(DRAFT); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
function writeDraft(o) { try { localStorage.setItem(DRAFT, JSON.stringify(o)); return true; } catch (e) { return false; } }
function pickDraft() { const d = readDraft(); if (d && (d._dirty || String(d.actualizado || '') > String(pub.actualizado || ''))) return d; return null; }
/* Modo editor abierto con la clave del editor (5 toques). Solo dura esta sesión del navegador y solo
   permite editar el contenido y publicarlo en GitHub; no da acceso a planillas, chats ni roles. */
const isEditor = () => { try { return sessionStorage.getItem('juma-ed') === '1'; } catch (e) { return false; } };

function prefillFormDesdeCuenta() {
  if (!currentUser) return;
  form.step = 1; form.isUpdate = false; form.done = false; form.err = '';
  form.d.correo = currentUser.email || '';
  if (currentUser.displayName && !form.d.nombres) {
    const parts = currentUser.displayName.trim().split(/\s+/);
    form.d.nombres = parts.slice(0, Math.ceil(parts.length / 2)).join(' ');
    if (parts.length > 1 && !form.d.apellidos) form.d.apellidos = parts.slice(Math.ceil(parts.length / 2)).join(' ');
  }
  if (currentUser.photoURL && !form.d.foto) form.d.foto = currentUser.photoURL;
}
function mensajeErrorLogin(err) {
  const c = String((err && (err.code || err.message)) || '');
  if (/network|timeout|unavailable/i.test(c)) return 'No hay conexión con el servidor. Revisa tu internet e intenta de nuevo.';
  if (/too-many/i.test(c)) return 'Demasiados intentos seguidos. Espera unos minutos o usa «Olvidé mi contraseña».';
  if (/popup|cancel/i.test(c)) return 'Se cerró la ventana de Google antes de terminar. Intenta de nuevo.';
  return 'Correo o contraseña incorrectos. Si nunca creaste una contraseña, usa «Continuar con Google» o «Crear mi cuenta».';
}

/* Eventos del modal de autenticación y perfil */
modalRoot.addEventListener('click', async (e) => {
  if (!$('#au-t')) return;
  const pTab = e.target.closest('[data-profile-tab]');
  if (pTab) {
    e.preventDefault();
    profileActiveTab = pTab.dataset.profileTab;
    repaintAuth();
    return;
  }
  if (e.target.closest('[data-go-register]')) { if (currentUser) prefillFormDesdeCuenta(); openForm(false); return; }
  if (e.target.closest('[data-edit-my-form]')) { if (perfilEnNube) openForm(true); else { prefillFormDesdeCuenta(); openForm(false); } return; }
  if (e.target.closest('[data-dl-profile]')) { if (myProfile && myProfile.datos) downloadPlanillaHtml(myProfile.datos, myProfile); return; }
  if (e.target.closest('[data-open-master-panel]')) { openEditor(); return; }
  if (e.target.closest('[data-open-qr-scanner]')) { tab = 'qr'; openEditor(); return; }
  if (e.target.closest('[data-open-cumple-tab]')) { tab = 'cum'; openEditor(); return; }
  if (e.target.closest('[data-verify-email]')) {
    try { if (fb && fb.au.sendEmailVerification && currentUser) { await fb.au.sendEmailVerification(currentUser); showToast('Te enviamos el enlace de verificación a ' + currentUser.email); } } catch (x) { showToast('No se pudo enviar el enlace ahora. Intenta más tarde.'); }
    return;
  }
  if (e.target.closest('[data-reload-user]')) {
    try {
      if (currentUser && currentUser.reload) await currentUser.reload();
      await handleUser(fb && fb.auth ? fb.auth.currentUser : currentUser, true);
      showToast(currentUser && currentUser.emailVerified ? '✔ Correo verificado.' : 'Aún no aparece verificado. Abre el enlace del correo y vuelve a intentar.');
    } catch (x) {}
    if ($('#au-t')) repaintAuth();
    return;
  }
  if (e.target.closest('[data-logout]')) {
    stopQrCamera();
    const uidSalida = currentUser ? currentUser.uid : '';
    await flushLecturas();
    pararEscuchasDeMiembro();
    pararPresencia();
    try { if (fb && fb.auth) await fb.au.signOut(fb.auth); } catch (x) {}
    try {
      sessionStorage.removeItem('juma-ed');
      if (uidSalida) localStorage.removeItem('juma-perfil-' + uidSalida);
      localStorage.setItem('juma-is-logged-out', '1');
      localStorage.removeItem('juma-ultimo-usuario');
    } catch (x) {}
    await handleUser(null);
    closeModal();
    switchSection('inicio');
    showToast('Has cerrado sesión.');
    return;
  }
  if (e.target.closest('[data-google-login]')) {
    if (!fb || !fb.auth || !fb.au.GoogleAuthProvider) { authErr = 'Espera un momento a que la app se conecte e intenta de nuevo.'; repaintAuth(); return; }
    authBusy = true; authErr = ''; authOk = ''; repaintAuth();
    try {
      const cred = await fb.au.signInWithPopup(fb.auth, new fb.au.GoogleAuthProvider());
      await handleUser(cred.user);
      authBusy = false;
      if (!perfilEnNube && !coordUI()) {
        prefillFormDesdeCuenta();
        openForm(false);
        showToast('¡Hola! Completa tu foto y planilla para activar tu carnet.');
        return;
      }
      if (perfilEnNube && needsMandatoryPhoto(myProfile)) { openForcePhotoModal(); return; }
      closeModal(); switchSection('comunidad');
      showToast(coordUI() ? '¡Bienvenido(a), Coordinación JUMA!' : '¡Hola, ' + ((myProfile && myProfile.nombre) || 'Misionero') + '! Sesión iniciada.');
    } catch (x) {
      authBusy = false;
      authErr = mensajeErrorLogin(x);
      repaintAuth();
    }
    return;
  }
  if (e.target.closest('[data-create-account]')) {
    const em = (($('#lu-email') || {}).value || '').trim().toLowerCase();
    const pw = ($('#lu-pass') || {}).value || '';
    authEmailPrev = em;
    if (!em || pw.length < 6) { authErr = 'Escribe tu correo y una contraseña nueva de al menos 6 caracteres para crear tu cuenta.'; repaintAuth(); return; }
    if (!fb || !fb.auth) { authErr = 'Espera un momento a que la app se conecte e intenta de nuevo.'; repaintAuth(); return; }
    authBusy = true; authErr = ''; authOk = ''; repaintAuth();
    try {
      const cred = await withTimeout(fb.au.createUserWithEmailAndPassword(fb.auth, em, pw), 10000);
      if (fb.au.sendEmailVerification) fb.au.sendEmailVerification(cred.user).catch(() => {});
      await handleUser(cred.user);
      authBusy = false;
      authOk = 'Cuenta creada. Ya puedes usar la app. Si quieres, verifica tu correo más tarde con el enlace que enviamos a ' + em + ' (es opcional).';
      repaintAuth();
    } catch (x) {
      authBusy = false;
      authErr = /already-in-use/i.test(String((x && x.code) || '')) ? 'Ese correo ya tiene cuenta. Inicia sesión con tu contraseña o usa «Olvidé mi contraseña».' : mensajeErrorLogin(x);
      repaintAuth();
    }
    return;
  }
  if (e.target.closest('[data-reset-pw]')) {
    const em = (($('#lu-email') || {}).value || '').trim();
    authEmailPrev = em.toLowerCase();
    if (!em) { authErr = 'Escribe primero tu correo electrónico arriba para enviarte el enlace de recuperación.'; repaintAuth(); return; }
    try {
      await fb.au.sendPasswordResetEmail(fb.auth, em);
      authErr = ''; authOk = 'Te enviamos un correo a ' + em + ' para cambiar tu contraseña.';
    } catch (x) { authErr = 'No se pudo enviar el correo. Verifica que esté bien escrito.'; }
    repaintAuth();
  }
});

/* Eventos del modal de Chat Comunitario y Mensajes Directos */
modalRoot.addEventListener('click', (e) => {
  if (modalKey !== 'chat') return;
  if (e.target.closest('[data-chat-tab]')) {
    chatActiveTab = e.target.closest('[data-chat-tab]').dataset.chatTab;
    repaintChat();
    if (chatActiveTab === 'notif') marcarNotificacionesVistas();
    else { marcarVistaChatActual(); scrollChatBottom(); }
    return;
  }
  if (e.target.closest('[data-switch-channel]')) {
    chatChannel = e.target.closest('[data-switch-channel]').dataset.switchChannel;
    if (chatChannel !== 'dm') chatDmTarget = null;
    repaintChat();
    marcarVistaChatActual();
    scrollChatBottom();
    return;
  }
  const selectDm = e.target.closest('[data-select-dm]');
  if (selectDm) {
    const target = buscarMiembro(selectDm.dataset.selectDm);
    if (target) {
      chatChannel = 'dm';
      chatDmTarget = target;
      repaintChat();
      marcarVistaChatActual();
      scrollChatBottom();
    }
    return;
  }
  if (e.target.closest('[data-clear-dm]')) {
    chatDmTarget = null;
    repaintChat();
    return;
  }
});

modalRoot.addEventListener('submit', async (e) => {
  if (e.target.id === 'chat-send-form') {
    e.preventDefault();
    const inEl = $('#chat-msg-in');
    const txt = (inEl ? inEl.value : '').trim();
    if (!txt) return;
    inEl.value = '';
    await sendChatMessage(txt);
    return;
  }
  if (e.target.id === 'pw-form') {
    e.preventDefault();
    const v = ($('#pw-in') || {}).value || '';
    if (sha256(normPass(v)) === PASS_HASH) {
      try { sessionStorage.setItem('juma-ed', '1'); } catch (x) {}
      showFab(); renderShell(); const d = pickDraft(); if (d) { cfg = cleanContent(d); renderAll(); }
      openEditor();
    } else { const m = $('#pw-msg'); if (m) m.textContent = 'Clave incorrecta.'; const i = $('#pw-in'); if (i) i.select(); }
    return;
  }
  if (e.target.id === 'login-user-form') {
    e.preventDefault();
    const em = (($('#lu-email') || {}).value || '').trim().toLowerCase();
    const pw = ($('#lu-pass') || {}).value || '';
    authEmailPrev = em;
    if (!em || !pw) return;
    if (!fb || !fb.auth) { authErr = 'Espera un momento a que la app se conecte e intenta de nuevo.'; repaintAuth(); return; }
    authBusy = true; authErr = ''; authOk = ''; repaintAuth();
    try {
      const cred = await withTimeout(fb.au.signInWithEmailAndPassword(fb.auth, em, pw), 10000);
      await handleUser(cred.user);
      authBusy = false;
      if (perfilEnNube && needsMandatoryPhoto(myProfile)) { openForcePhotoModal(); return; }
      repaintAuth();
    } catch (err) {
      authBusy = false;
      authErr = mensajeErrorLogin(err);
      repaintAuth();
    }
  }
});

/* ===================== cargar planillas e intenciones para el Panel Maestro ===================== */
async function loadAdminData() {
  /* Planillas y muro completos: solo coordinadores/asesores/cuenta maestra (las reglas lo exigen) */
  if (!coordUI() || !fb || !fb.db) { allMensajes = []; return; }
  const mmap = new Map();
  await Promise.all([
    loadAllInscripciones(),
    withTimeout(fb.getDocs(fb.collection(fb.db, 'mensajes')), 6000).then((snap) => {
      snap.docs.forEach((d) => mmap.set(d.id, Object.assign({ id: d.id, _src: 'fs' }, d.data())));
    }).catch(() => {}),
    withTimeout(fb.getDoc(fb.doc(fb.db, 'site', 'stats')), 4000).then((snap) => {
      if (snap.exists()) appStats = Object.assign({ descargasApk: 0, historialDescargas: [] }, snap.data());
    }).catch(() => {}),
    cargarRoles()
  ]);
  allMensajes = Array.from(mmap.values());
}

function exportInscripcionesCsv() {
  if (!allInscripciones.length) return;
  const cols = ['Nombre completo', 'Rol', 'Asistencias (últimos 6 meses)', 'Formaciones/Actividades asistidas (6m)', 'Fecha nacimiento', 'Edad', 'Menor de edad', 'Celular', 'Correo', 'Parroquia', 'Dirección', 'Ocupación', 'Madre', 'Padre', 'Representante', 'Cédula Rep.', 'Celular Rep.', 'Grupo sanguíneo', 'Enfermedad', 'Medicamento', 'Alergias', 'Observaciones', 'Fecha registro'];
  const csvEsc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const lines = [cols.map(csvEsc).join(',')];
  allInscripciones.forEach((x) => {
    const d = x.datos || {};
    const asis6 = asistenciasUltimos6Meses(x);
    lines.push([
      x.nombre || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim(),
      roleLabel(rolEtiqueta(x)),
      asis6.length,
      asis6.map((a) => `${a.fecha || ''}: ${a.titulo || ''} (${a.tipo || 'Formación'})`).join(' | '),
      d.nac || '',
      x.edad || edadDe(d),
      (x.esMenor || esMenor(d)) ? 'Sí' : 'No',
      x.celular || d.celular || '',
      x.correo || d.correo || '',
      d.parroquia || '',
      d.direccion || '',
      d.ocupacion || '',
      d.madre || '',
      d.padre || '',
      d.repNombre || '',
      d.repCedula || '',
      d.repCelular || '',
      d.sangre || '',
      d.enf === 'Sí' ? ('Sí: ' + (d.enfCual || '')) : (d.enf || ''),
      d.med === 'Sí' ? ('Sí: ' + (d.medCual || '')) : (d.med || ''),
      [d.alMed, d.alAli, d.alOtros].filter(Boolean).join(' / '),
      d.obs || '',
      x.actualizado ? fmtF(x.actualizado) : ''
    ].map(csvEsc).join(','));
  });
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Inscritos-JUMA-Duaca.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ===================== Gestión de Roles y Escáner QR de Asistencia ===================== */
let qrDate = todayIso();
let qrTema = '';
let qrTipo = 'Formación';
let qrStatusMsg = '';
let qrStatusKind = 'ok';
let qrStream = null;
let qrScanTimer = 0;
let qrCameraOn = false;
let insRoleFilter = 'todos';

function defaultTemaDelDia(fechaIso) {
  const encs = encuentrosProgramados(dr && Object.keys(dr).length ? dr : cfg);
  const matchEnc = encs.find((e) => e.key === fechaIso);
  if (matchEnc && matchEnc.tema && matchEnc.tema !== 'Sin reunión') return matchEnc.tema;
  const acts = ((dr && dr.actividades) || cfg.actividades || []).filter((a) => a && a.t);
  if (acts.length && !matchEnc) return acts[0].t;
  return matchEnc ? matchEnc.tema : 'Formación dominical JUMA';
}

/* ---------- Roles con permisos: roles/{correo} (solo la Cuenta Maestra los cambia) ---------- */
let rolesLista = []; // [{ email, rol, nombre, actualizado }]
async function cargarRoles() {
  if (!coordUI() || !fb || !fb.db) { rolesLista = []; return; }
  try {
    const snap = await withTimeout(fb.getDocs(fb.collection(fb.db, 'roles')), 6000);
    rolesLista = snap.docs.map((d) => Object.assign({ email: d.id }, d.data()))
      .filter((r) => r.rol === 'coordinador' || r.rol === 'asesor')
      .sort((a, b) => String(a.rol).localeCompare(String(b.rol)) || String(a.email).localeCompare(String(b.email)));
  } catch (e) {}
}
/* Etiqueta del rol de una planilla en el panel: primero roles/{correo}, si no, la de la planilla SIN permisos. */
function rolEtiqueta(rec) {
  const em = String((rec && (rec.correo || (rec.datos && rec.datos.correo))) || '').trim().toLowerCase();
  if (em && isMasterEmail(em)) return 'coordinador';
  const r = em ? rolesLista.find((x) => x.email === em) : null;
  if (r) return r.rol;
  return rolAntiguo(em, rec) || rolSinPermiso(userRole(rec));
}
const correoValido = (em) => /^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(String(em || ''));
async function guardarRol(email, rol, nombre) {
  if (!isAdminUser() || !fb || !fb.db) { edErr = 'Solo la Cuenta Maestra (jumaduaca@gmail.com, con sesión iniciada) puede asignar coordinadores y asesores.'; return false; }
  const em = String(email || '').trim().toLowerCase();
  if (!correoValido(em)) { edErr = 'Escribe un correo válido (el mismo con el que esa persona inicia sesión).'; return false; }
  if (rol !== 'coordinador' && rol !== 'asesor') { edErr = 'Elige Coordinador o Asesor.'; return false; }
  try {
    await withTimeout(fb.setDoc(fb.doc(fb.db, 'roles', em), { rol, nombre: String(nombre || '').trim().slice(0, 80), actualizado: new Date().toISOString() }, { merge: true }), 6000);
    await cargarRoles();
    return true;
  } catch (e) {
    edErr = 'No se pudo guardar el rol (revisa la conexión y que las reglas de Firestore estén publicadas).';
    return false;
  }
}
async function quitarRol(email) {
  if (!isAdminUser() || !fb || !fb.db) { edErr = 'Solo la Cuenta Maestra puede quitar coordinadores y asesores.'; return false; }
  const em = String(email || '').trim().toLowerCase();
  try {
    /* Único borrado permitido en la app: un documento de roles (no se pierde ninguna planilla) */
    await withTimeout(fb.deleteDoc(fb.doc(fb.db, 'roles', em)), 6000);
    await quitarRolAntiguo(em);
    await cargarRoles();
    return true;
  } catch (e) {
    edErr = 'No se pudo quitar el rol. Revisa la conexión.';
    return false;
  }
}

/* Quita también el permiso de la versión anterior: listas de site/config y el rol escrito en sus planillas */
async function quitarRolAntiguo(em) {
  if (!isAdminUser() || !fb || !fb.db || !em) return;
  await refrescarListasRoles();
  if (listasRoles.coord.includes(em) || listasRoles.ases.includes(em)) {
    const coord = listasRoles.coord.filter((x) => x !== em), ases = listasRoles.ases.filter((x) => x !== em);
    try {
      await withTimeout(fb.setDoc(fb.doc(fb.db, 'site', 'config'), { coordinadoresEmails: coord, asesoresEmails: ases }, { merge: true }), 6000);
      listasRoles.coord = coord; listasRoles.ases = ases;
    } catch (e) {}
  }
  const conCorreo = (x) => String((x && (x.correo || (x.datos && x.datos.correo))) || '').trim().toLowerCase() === em;
  for (const rec of allInscripciones.filter((x) => conCorreo(x) && rolConPermiso(x.rol))) {
    const ids = [rec.id, rec.migradoDe].filter(Boolean);
    for (const id of ids) {
      try { await withTimeout(fb.setDoc(fb.doc(fb.db, 'inscripciones', id), { rol: 'participante' }, { merge: true }), 6000); } catch (e) {}
    }
    rec.rol = 'participante';
  }
}
async function cambiarRolInscrito(id, nuevoRol) {
  edErr = ''; edOk = '';
  if (!isMasterAccount()) {
    edErr = 'Solo la Cuenta Maestra puede modificar quién es Coordinador, Asesor o Participante.';
    repaintEd();
    return;
  }
  const rec = allInscripciones.find((x) => x && (x.id === id || x.uid === id));
  if (!rec) return;
  const em = String(rec.correo || (rec.datos && rec.datos.correo) || '').trim().toLowerCase();
  if (!em) { edErr = 'Esta planilla no tiene correo: para darle permisos, la persona debe tener cuenta con correo.'; repaintEd(); return; }
  let ok;
  if (nuevoRol === 'coordinador' || nuevoRol === 'asesor') ok = await guardarRol(em, nuevoRol, rec.nombre);
  else ok = await quitarRol(em);
  if (!ok) { repaintEd(); return; }
  /* La etiqueta en la planilla solo se muestra; el permiso real está en roles/{correo} */
  rec.rol = nuevoRol;
  rec.actualizado = new Date().toISOString();
  try { await withTimeout(fb.setDoc(fb.doc(fb.db, 'inscripciones', rec.id), { rol: nuevoRol, actualizado: rec.actualizado }, { merge: true }), 6000); } catch (e) {}
  edOk = `<b>✔ Rol actualizado por la Cuenta Maestra:</b> Ahora <b>${esc(rec.nombre || em)}</b> tiene el rol de <b>${esc(roleLabel(nuevoRol))}</b>. El cambio se activa cuando esa persona vuelva a abrir la app con su correo verificado.`;
  repaintEd();
}

function rolesTabHtml() {
  if (!isAdminUser()) return '<p class="ehint">Solo la Cuenta Maestra puede ver y cambiar esta lista.</p>';
  return `<p class="ehint"><b>Coordinadores y asesores:</b> estas personas pueden ver las planillas, tomar asistencia con QR, moderar el muro y publicar. El permiso se guarda en Firestore (<code>roles/correo</code>) y lo comprueba el servidor. Usa el <b>mismo correo con el que la persona inicia sesión</b> (y que lo tenga verificado).</p>
    <div style="padding:16px 18px;border-radius:14px;background:#fff;border:1.5px solid var(--royal);margin-bottom:16px">
      <b style="display:flex;align-items:center;gap:6px;font-size:15px;color:var(--navy);margin-bottom:10px">${ic('userplus')}Agregar coordinador o asesor</b>
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">
        <div class="fld" style="flex:2 1 220px"><label for="rol-new-email">Correo</label><input id="rol-new-email" type="email" placeholder="correo@ejemplo.com" autocomplete="off"></div>
        <div class="fld" style="flex:1 1 160px"><label for="rol-new-nombre">Nombre (opcional)</label><input id="rol-new-nombre" type="text" placeholder="Ej.: María Pérez"></div>
        <div class="fld" style="flex:1 1 150px"><label for="rol-new-rol">Rol</label><select id="rol-new-rol" style="min-height:52px;padding:0 12px;border-radius:10px;border:1.5px solid #B9C8E4;font-size:15px;background:#fff"><option value="coordinador">★ Coordinador(a)</option><option value="asesor">◆ Asesor(a)</option></select></div>
        <button type="button" class="btn btn-blue btn-sm" data-add-rol style="min-height:52px">Guardar</button>
      </div>
    </div>
    ${!rolesParaMostrar().length ? '<p class="body" style="font-size:15px">Aún no hay coordinadores ni asesores asignados. La Cuenta Maestra siempre tiene todos los permisos.</p>' : `<div style="display:flex;flex-direction:column;gap:8px">${rolesParaMostrar().map((r) => `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:12px 14px;border-radius:12px;background:#fff;border:1.5px solid var(--line)">
      <div style="min-width:0">${roleBadgeHtml(r.rol) || '<span style="display:inline-block;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:800;background:#E0E7FF;color:#3730A3;border:1px solid #6366F1">◆ Asesor(a)</span>'} <b style="font-size:15px;color:var(--ink);margin-left:6px">${esc(r.nombre || r.email)}</b><div style="font-size:13px;color:var(--muted)">${esc(r.email)}${r.antiguo ? ' · asignado en la versión anterior' : ''}</div></div>
      ${r.email === GABRIEL_CORREO ? '<span style="font-size:13px;color:var(--muted)">Coordinador fijo</span>' : `<button type="button" class="btn btn-danger btn-sm" data-rm-rol="${esc(r.email)}">Quitar permiso</button>`}
    </div>`).join('')}</div>`}`;
}
/* Lista del panel: roles/{correo} + los coordinadores y asesores de la versión anterior */
function rolesParaMostrar() {
  const out = rolesLista.map((r) => Object.assign({}, r));
  const ya = new Set(out.map((r) => r.email));
  const correoDe = (x) => String((x && (x.correo || (x.datos && x.datos.correo))) || '').trim().toLowerCase();
  const nombreDe = (em) => { const x = allInscripciones.find((y) => correoDe(y) === em); return x ? String(x.nombre || '') : ''; };
  const add = (email, rol, nombre) => {
    if (!email || !rol || ya.has(email) || isMasterEmail(email)) return;
    ya.add(email);
    out.push({ email, rol, nombre: nombre || nombreDe(email), antiguo: true });
  };
  add(GABRIEL_CORREO, 'coordinador', '');
  listasRoles.coord.forEach((e) => add(e, 'coordinador', ''));
  listasRoles.ases.forEach((e) => add(e, 'asesor', ''));
  allInscripciones.forEach((x) => add(correoDe(x), rolConPermiso(x.rol), x.nombre));
  return out;
}

async function registrarAsistencia(targetIdOrQr, fecha, titulo, tipo) {
  const cleanCode = String(targetIdOrQr || '').trim();
  const uid = cleanCode.startsWith('JUMA:') ? cleanCode.slice(5).trim() : (cleanCode.startsWith('JUMA|') ? cleanCode.split('|')[1].trim() : cleanCode);
  if (!uid) return { ok: false, msg: 'Código QR no reconocido como participante de JUMA.' };

  let rec = allInscripciones.find((x) => x && (x.id === uid || x.uid === uid || String(x.correo || '').toLowerCase() === uid.toLowerCase()));
  if (!rec && fb && fb.db) {
    try {
      const snap = await withTimeout(fb.getDoc(fb.doc(fb.db, 'inscripciones', uid)), 4000);
      if (snap.exists()) {
        rec = Object.assign({ id: snap.id }, snap.data());
        allInscripciones.unshift(rec);
      }
    } catch (e) {}
  }
  if (!rec) return { ok: false, msg: 'No se encontró ningún participante registrado con este código QR (' + uid + ').' };
  /* Carnet antiguo (id «juma-…»): si esa planilla ya pasó a la cuenta nueva, la asistencia va a la nueva */
  const nueva = allInscripciones.find((x) => x && x.migradoDe && x.migradoDe === rec.id);
  if (nueva) rec = nueva;

  const f = fecha || qrDate || todayIso();
  const tit = String(titulo || qrTema || defaultTemaDelDia(f) || 'Formación pautada').trim();
  const tp = tipo || qrTipo || 'Formación';
  const key = f + '__' + tit.toLowerCase();

  rec.asistencias = Array.isArray(rec.asistencias) ? rec.asistencias : [];
  const ya = rec.asistencias.find((a) => a && (a.key === key || (a.fecha === f && String(a.titulo || '').toLowerCase() === tit.toLowerCase())));
  const coordNombre = (myProfile && myProfile.nombre) || (currentUser && currentUser.email) || 'Coordinador JUMA';

  if (!ya) {
    rec.asistencias.unshift({
      key,
      fecha: f,
      titulo: tit,
      tipo: tp,
      por: coordNombre,
      ts: new Date().toISOString()
    });
  }
  rec.actualizado = new Date().toISOString();

  if (myProfile && (myProfile.id === rec.id || myProfile.uid === rec.id)) {
    myProfile.asistencias = rec.asistencias;
    guardarPerfilLocal();
  }

  if (fb && fb.db) {
    fb.setDoc(fb.doc(fb.db, 'inscripciones', rec.id || uid), { asistencias: rec.asistencias, actualizado: rec.actualizado }, { merge: true }).catch(() => {});
  }

  try { if (navigator.vibrate) navigator.vibrate(160); } catch (e) {}
  const nom = rec.nombre || ((rec.datos && rec.datos.nombres) || '') + ' ' + ((rec.datos && rec.datos.apellidos) || '');
  return {
    ok: true,
    already: !!ya,
    rec,
    msg: ya
      ? `✔ ${nom} ya tenía registrada su asistencia en «${tit}» (${f.split('-').reverse().join('/')}).`
      : `✅ ¡Asistencia registrada! ${nom} asistió a «${tit}» (${f.split('-').reverse().join('/')}).`
  };
}

async function quitarAsistencia(id, keyOrIdx) {
  const rec = allInscripciones.find((x) => x && (x.id === id || x.uid === id));
  if (!rec || !Array.isArray(rec.asistencias)) return;
  rec.asistencias = rec.asistencias.filter((a, i) => a && a.key !== keyOrIdx && String(i) !== String(keyOrIdx));
  rec.actualizado = new Date().toISOString();
  if (fb && fb.db) {
    fb.setDoc(fb.doc(fb.db, 'inscripciones', rec.id), { asistencias: rec.asistencias, actualizado: rec.actualizado }, { merge: true }).catch(() => {});
  }
  repaintEd();
}

let jsQrPromise = null;
function ensureJsQr() {
  if (globalThis.jsQR) return Promise.resolve(globalThis.jsQR);
  if (jsQrPromise) return jsQrPromise;
  jsQrPromise = new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js';
    s.onload = () => resolve(globalThis.jsQR || null);
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
  return jsQrPromise;
}

function stopQrCamera() {
  qrCameraOn = false;
  if (qrScanTimer) { clearInterval(qrScanTimer); qrScanTimer = 0; }
  if (qrStream) {
    try { qrStream.getTracks().forEach((t) => t.stop()); } catch (e) {}
    qrStream = null;
  }
}

async function startQrCamera() {
  stopQrCamera();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    qrStatusKind = 'err';
    qrStatusMsg = 'Tu navegador no permite abrir la cámara en directo. Usa el botón «Escanear tomando foto del QR».';
    repaintEd();
    return;
  }
  try {
    qrStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 640 }, height: { ideal: 640 } }, audio: false });
    qrCameraOn = true;
    qrStatusKind = 'ok';
    qrStatusMsg = '📷 Cámara activa: apunta al código QR del participante…';
    repaintEd();
    const video = $('#qr-video');
    if (video) {
      video.srcObject = qrStream;
      await video.play().catch(() => {});
    }
    const jsQR = await ensureJsQr();
    const detector = ('BarcodeDetector' in globalThis) ? new globalThis.BarcodeDetector({ formats: ['qr_code'] }) : null;
    const cv = document.createElement('canvas');
    const ctx = cv.getContext('2d', { willReadFrequently: true });
    let lastCode = '';
    let lastTime = 0;

    qrScanTimer = setInterval(async () => {
      const v = $('#qr-video');
      if (!qrCameraOn || !v || v.readyState < 2) return;
      let raw = '';
      if (detector) {
        try {
          const codes = await detector.detect(v);
          if (codes && codes.length && codes[0].rawValue) raw = codes[0].rawValue;
        } catch (e) {}
      }
      if (!raw && jsQR && v.videoWidth > 0) {
        cv.width = v.videoWidth;
        cv.height = v.videoHeight;
        ctx.drawImage(v, 0, 0, cv.width, cv.height);
        const img = ctx.getImageData(0, 0, cv.width, cv.height);
        const res = jsQR(img.data, img.width, img.height, { inversionAttempts: 'dontInvert' });
        if (res && res.data) raw = res.data;
      }
      if (raw && (raw !== lastCode || Date.now() - lastTime > 3500)) {
        lastCode = raw;
        lastTime = Date.now();
        const r = await registrarAsistencia(raw, qrDate, qrTema || defaultTemaDelDia(qrDate), qrTipo);
        qrStatusKind = r.ok ? 'ok' : 'err';
        qrStatusMsg = r.msg;
        const msgBox = $('#qr-status-box');
        if (msgBox) {
          msgBox.style.background = r.ok ? '#E4F5EA' : '#FCE8E7';
          msgBox.style.color = r.ok ? '#14532D' : '#8A1C1C';
          msgBox.style.borderColor = r.ok ? '#17824A' : '#C8322D';
          msgBox.innerHTML = esc(r.msg);
        }
        repaintEd();
        const vAfter = $('#qr-video');
        if (vAfter && qrStream) { vAfter.srcObject = qrStream; vAfter.play().catch(() => {}); }
      }
    }, 260);
  } catch (err) {
    qrCameraOn = false;
    qrStatusKind = 'err';
    qrStatusMsg = 'No se pudo abrir la cámara (verifica el permiso de cámara o usa «Escanear tomando foto del QR»).';
    repaintEd();
  }
}

async function scanQrFromImageFile(file) {
  if (!file) return;
  qrStatusKind = 'ok';
  qrStatusMsg = 'Leyendo código QR de la imagen…';
  repaintEd();
  try {
    const bmp = await createImageBitmap(file);
    let raw = '';
    if ('BarcodeDetector' in globalThis) {
      try {
        const det = new globalThis.BarcodeDetector({ formats: ['qr_code'] });
        const codes = await det.detect(bmp);
        if (codes && codes.length && codes[0].rawValue) raw = codes[0].rawValue;
      } catch (e) {}
    }
    if (!raw) {
      const jsQR = await ensureJsQr();
      if (jsQR) {
        const cv = document.createElement('canvas');
        const k = Math.min(1, 900 / Math.max(bmp.width, bmp.height));
        cv.width = Math.round(bmp.width * k);
        cv.height = Math.round(bmp.height * k);
        const ctx = cv.getContext('2d');
        ctx.drawImage(bmp, 0, 0, cv.width, cv.height);
        const img = ctx.getImageData(0, 0, cv.width, cv.height);
        const code = jsQR(img.data, img.width, img.height);
        if (code && code.data) raw = code.data;
      }
    }
    if (!raw) {
      qrStatusKind = 'err';
      qrStatusMsg = 'No se detectó ningún código QR en la foto. Acércate más al código QR e intenta de nuevo.';
      repaintEd();
      return;
    }
    const r = await registrarAsistencia(raw, qrDate, qrTema || defaultTemaDelDia(qrDate), qrTipo);
    qrStatusKind = r.ok ? 'ok' : 'err';
    qrStatusMsg = r.msg;
    repaintEd();
  } catch (e) {
    qrStatusKind = 'err';
    qrStatusMsg = 'No se pudo procesar la imagen del QR.';
    repaintEd();
  }
}

/* ===================== publicar directo en GitHub ===================== */
const GH = (() => {
  let owner = 'gabrielg739-prog', repo = 'juma';
  try { if (/\.github\.io$/.test(location.hostname)) { owner = location.hostname.split('.')[0]; const seg = location.pathname.split('/').filter(Boolean)[0]; if (seg) repo = seg; } } catch (e) {}
  let api = 'https://api.github.com'; try { api = localStorage.getItem('juma-gh-api') || api; } catch (e) {}
  return { owner, repo, branch: 'main', api };
})();
const ghToken = () => { try { return localStorage.getItem('juma-gh-token') || ''; } catch (e) { return ''; } };
const enc64 = (str) => { const b = new TextEncoder().encode(str); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); };
const dec64 = (b64) => { const bin = atob(String(b64 || '').replace(/\s/g, '')); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new TextDecoder().decode(u); };
async function gh(path, opts = {}, token = ghToken()) {
  const r = await fetch(GH.api + path, Object.assign({}, opts, { headers: Object.assign({ Accept: 'application/vnd.github+json', Authorization: 'Bearer ' + token, 'X-GitHub-Api-Version': '2022-11-28' }, opts.body ? { 'Content-Type': 'application/json' } : {}) }));
  let data = null; try { data = await r.json(); } catch (e) {}
  return { ok: r.ok, status: r.status, data };
}
const ghPath = (f) => '/repos/' + GH.owner + '/' + GH.repo + '/contents/' + f.split('/').map(encodeURIComponent).join('/');
async function ghGet(file) { const r = await gh(ghPath(file) + '?ref=' + GH.branch + '&t=' + Date.now()); return r.ok ? r.data : null; }
async function ghPut(file, b64, sha, msg) {
  const body = { message: msg, content: b64, branch: GH.branch }; if (sha) body.sha = sha;
  const r = await gh(ghPath(file), { method: 'PUT', body: JSON.stringify(body) });
  if (!r.ok) { const e = new Error('put'); e.status = r.status; throw e; }
  return r.data;
}
async function ghDelete(file, sha) { return gh(ghPath(file), { method: 'DELETE', body: JSON.stringify({ message: 'Limpia ' + file, sha, branch: GH.branch }) }); }
async function ghCheck(token) {
  const r = await gh('/repos/' + GH.owner + '/' + GH.repo, {}, token);
  if (!r.ok) return r.status === 401 ? 'La llave no es válida. Revisa que la copiaste completa.' : 'La llave no tiene acceso al repositorio ' + GH.repo + '.';
  if (!(r.data && r.data.permissions && r.data.permissions.push)) return 'La llave puede leer pero no escribir. En GitHub, dale el permiso «Contents: Read and write».';
  return '';
}
const uploaded = new Map();
let ghState = '', ghMsg = '';

let dr = {}, tab = 'ins', fy = 0, edErr = '', edOk = '', edBusy = false, draftWarn = false, showAllSunEd = false, cumpleMesFilter = 'todos';
const setters = new Map(); let uid = 0;
function fld(label, val, set, o = {}) {
  const id = 'ed-' + (uid++); setters.set(id, set);
  const tag = o.area ? `<textarea id="${id}" data-ed="${id}" rows="${o.rows || 4}">${esc(val)}</textarea>` : `<input id="${id}" data-ed="${id}" type="${o.type || 'text'}" value="${esc(val)}" placeholder="${esc(o.ph || '')}">`;
  return `<div class="fld ${o.w ? 'w' : ''}">${label ? `<label for="${id}">${label}</label>` : ''}${tag}</div>`;
}
function chk(label, on, set) { const id = 'ed-' + (uid++); setters.set(id, set); return `<label style="display:flex;gap:10px;align-items:center;min-height:52px;font-size:15px;font-weight:700"><input type="checkbox" id="${id}" data-edc="${id}" ${on ? 'checked' : ''} style="width:22px;height:22px;margin:0">${label}</label>`; }

function getCumpleanosList(src = dr) {
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const curY = todayMid.getFullYear();
  const out = [];
  const seenIds = new Set();
  const seenNames = new Set();
  const normNom = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

  const addEntry = ({ id, nombre, nac, celular, rolTxt, foto, isExtra, extraIdx, esParticipante }) => {
    const m = String(nac || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return;
    const yNac = parseInt(m[1], 10);
    const mesIdx = parseInt(m[2], 10) - 1;
    const dia = parseInt(m[3], 10);
    if (mesIdx < 0 || mesIdx > 11 || dia < 1 || dia > 31) return;

    const uidKey = id ? String(id) : '';
    const nomKey = normNom(nombre);
    if (uidKey && !isExtra) seenIds.add(uidKey);
    if (nomKey && !isExtra) seenNames.add(nomKey);

    let nextBday = new Date(curY, mesIdx, dia);
    if (nextBday < todayMid) nextBday = new Date(curY + 1, mesIdx, dia);
    const diasFaltan = Math.round((nextBday.getTime() - todayMid.getTime()) / 86400000);
    const edadCumple = yNac > 1900 ? (nextBday.getFullYear() - yNac) : null;

    const celClean = String(celular || '').replace(/\D/g, '');
    const waNum = celClean ? (celClean.startsWith('0') ? '58' + celClean.slice(1) : (celClean.startsWith('58') ? celClean : '58' + celClean)) : '';
    const msgWa = `🎉🎂 ¡Feliz cumpleaños, *${nombre}*! Que Dios y Nuestra Madre la Virgen Consolata te bendigan siempre en tu camino misionero. ¡Un gran abrazo de parte de toda tu familia de JUMA Duaca! 💙✨`;
    const waUrl = waNum.length >= 10 ? `https://wa.me/${waNum}?text=${encodeURIComponent(msgWa)}` : '';

    const ymd = `${nextBday.getFullYear()}${pad2(mesIdx + 1)}${pad2(dia)}`;
    const nextDay = new Date(nextBday.getFullYear(), mesIdx, dia + 1);
    const ymdEnd = `${nextDay.getFullYear()}${pad2(nextDay.getMonth() + 1)}${pad2(nextDay.getDate())}`;
    const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent('🎂 Cumpleaños de ' + nombre + ' (JUMA Duaca)')}&dates=${ymd}/${ymdEnd}&details=${encodeURIComponent('Cumpleaños de ' + nombre + (rolTxt ? ' (' + rolTxt + ')' : '') + ' · Familia misionera JUMA Duaca.')}&recur=RRULE:FREQ=YEARLY`;

    out.push({
      id,
      nombre: nombre || 'Sin nombre',
      nac,
      mesIdx,
      mesNombre: MESES[mesIdx],
      dia,
      yNac,
      edadCumple,
      diasFaltan,
      esHoy: diasFaltan === 0,
      esManana: diasFaltan === 1,
      celular: celular || '',
      rolTxt: rolTxt || 'Participante',
      esParticipante: esParticipante !== false,
      foto: foto || '',
      waUrl,
      gcalUrl,
      isExtra: !!isExtra,
      extraIdx
    });
  };

  /* 1. Todas las planillas cargadas (participantes, coordinadores, asesores Y visitantes/colaboradores) */
  allInscripciones.forEach((x) => {
    const d = x.datos || {};
    const nac = d.nac || x.nac || '';
    if (!nac) return;
    const nom = x.nombre || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || 'Sin nombre';
    const rol = coordUI() ? rolEtiqueta(x) : userRole(x);
    const esVis = rol === 'visitante' || rol === 'colaborador' || x.tipoRegistro === 'visitante' || d.tipoRegistro === 'visitante';
    const rolDisplay = esVis && (x.categoriaVisitante || d.categoriaVisitante) ? (x.categoriaVisitante || d.categoriaVisitante) : roleLabel(rol);
    addEntry({
      id: x.id || x.uid,
      nombre: nom,
      nac,
      celular: x.celular || d.celular || '',
      rolTxt: rolDisplay,
      esParticipante: !esVis,
      foto: x.foto || d.foto || '',
      isExtra: false
    });
  });

  /* 2. También incluir a TODOS los usuarios registrados en el directorio (miembros) que aún no estén arriba */
  const hasFullIns = (allInscripciones || []).length > 0;
  (miembros || []).forEach((x) => {
    if (!x || !/^\d{2}-\d{2}$/.test(String(x.cumple || ''))) return;
    const uidM = String(x.uid || x.id || '');
    const nomM = x.nombre || 'Registrado JUMA';
    if ((uidM && seenIds.has(uidM)) || seenNames.has(normNom(nomM))) return;
    const rM = userRole(x);
    const esNoPart = rM === 'visitante' || rM === 'colaborador' || (hasFullIns && !seenIds.has(uidM));
    const rolDisplay = esNoPart && !['visitante', 'colaborador'].includes(rM) ? 'Registrado (sin planilla)' : roleLabel(rM);
    addEntry({
      id: uidM,
      nombre: nomM,
      nac: '1900-' + x.cumple,
      celular: '',
      rolTxt: rolDisplay,
      esParticipante: !esNoPart,
      foto: x.foto || '',
      isExtra: false
    });
  });

  /* 3. Cumpleaños agregados manualmente (Sacerdotes, Hermanas, Asesores, Jóvenes sin planilla) */
  const extras = ((src && src.cumpleanosExtra) || (cfg && cfg.cumpleanosExtra) || []);
  extras.forEach((ex, idx) => {
    if (!ex || !ex.nombre || !ex.nac) return;
    const rStr = String(ex.rol || 'Registrado JUMA');
    const esPart = /\b(participante|coordinador)\b/i.test(rStr);
    addEntry({
      id: 'extra-' + idx,
      nombre: ex.nombre,
      nac: ex.nac,
      celular: ex.celular || '',
      rolTxt: rStr,
      esParticipante: esPart,
      foto: '',
      isExtra: true,
      extraIdx: idx
    });
  });

  return out;
}

/* ===================== Generador de Flyer / Imagen de Felicitación para Grupos ===================== */
const JUMA_WA_GROUP_URL = 'https://chat.whatsapp.com/CJWfGx4mZzJCK3O9jJJRyQ?s=cl&p=a&mlu=4&ilr=4&iam=0';
const JUMA_WA_CHANNEL_URL = 'https://whatsapp.com/channel/0029VaqbBJ972WTqOwLsLL0u';

/* Coordinadores y asesores (solo interfaz). Antes también se daba por un nombre parecido a «Gabriel Gómez»
   o por banderas del navegador: ya no; el permiso viene de roles/{correo} y lo vuelve a comprobar el servidor. */
function isCoordinatorOrAdvisor() { return coordUI(); }
const isCoordinatorOrMaster = isCoordinatorOrAdvisor;

function getCelebrantRecord(targetRecOrId) {
  if (targetRecOrId && typeof targetRecOrId === 'object') return targetRecOrId;
  const id = String(targetRecOrId || '').trim();
  const cumples = getCumpleanosList(dr && Object.keys(dr).length ? dr : cfg);
  const matchCum = cumples.find((c) => c.id === id || ('extra-' + c.extraIdx) === id || String(c.extraIdx) === id);
  if (matchCum) return matchCum;
  const matchIns = allInscripciones.find((x) => x && (x.id === id || x.uid === id));
  if (matchIns) return matchIns;
  return myProfile || null;
}

async function renderBirthdayFlyerCanvas(rec, customMessage) {
  const c = getCelebrantRecord(rec);
  const d = (c && c.datos) || {};
  const nombre = String((c && c.nombre) || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || 'Misionero(a) JUMA').toUpperCase();
  const primerNombre = nombre.split(/\s+/)[0] || 'Misionero';
  const gender = detectGender(c);
  const isFem = gender === 'Mujer';
  const fotoUrl = (c && c.foto) || d.foto || '';

  const W = 1080;
  const H = 1440;
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d');
  const cx = W / 2;

  /* ── 1. Fondo degradado azul profundo misionero ── */
  const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, '#040C24');
  bgGrad.addColorStop(0.25, '#081D4E');
  bgGrad.addColorStop(0.55, '#0B2768');
  bgGrad.addColorStop(0.85, '#06173E');
  bgGrad.addColorStop(1, '#030818');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  /* ── 2. Aureola central cálida y festiva ── */
  const glow = ctx.createRadialGradient(cx, 575, 80, cx, 575, 680);
  glow.addColorStop(0, 'rgba(245, 197, 24, 0.16)');
  glow.addColorStop(0.45, 'rgba(142, 201, 255, 0.08)');
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  /* ── 3. Patrón de líneas diagonales estéticas ── */
  ctx.save();
  ctx.globalAlpha = 0.04;
  ctx.strokeStyle = '#8EC9FF';
  ctx.lineWidth = 1.2;
  for (let i = -W; i < W * 2; i += 70) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + H * 0.65, H);
    ctx.stroke();
  }
  ctx.restore();

  /* ── 4. Destellos estelares ── */
  const sparkles = [
    { x: 90, y: 120, s: 10, a: 0.8 }, { x: 990, y: 130, s: 9, a: 0.75 },
    { x: 60, y: 350, s: 12, a: 0.85 }, { x: 1020, y: 360, s: 11, a: 0.8 },
    { x: 140, y: 560, s: 7, a: 0.6 }, { x: 940, y: 570, s: 8, a: 0.65 },
    { x: 95, y: 780, s: 9, a: 0.7 }, { x: 985, y: 790, s: 10, a: 0.75 },
    { x: 180, y: 980, s: 6, a: 0.5 }, { x: 900, y: 990, s: 7, a: 0.55 },
    { x: 110, y: 1200, s: 8, a: 0.65 }, { x: 970, y: 1210, s: 9, a: 0.7 },
    { x: 260, y: 220, s: 6, a: 0.5 }, { x: 820, y: 230, s: 6, a: 0.5 }
  ];
  sparkles.forEach((sp) => {
    ctx.save();
    ctx.translate(sp.x, sp.y);
    ctx.fillStyle = `rgba(255, 255, 255, ${sp.a})`;
    ctx.beginPath();
    for (let j = 0; j < 4; j++) {
      ctx.rotate(Math.PI / 2);
      ctx.moveTo(0, 0);
      ctx.lineTo(sp.s * 0.22, sp.s * 0.85);
      ctx.lineTo(0, sp.s * 2.2);
      ctx.lineTo(-sp.s * 0.22, sp.s * 0.85);
      ctx.closePath();
    }
    ctx.fill();
    ctx.restore();
  });

  /* ── 5. Confeti multicolor disperso ── */
  const confetti = [
    { x: 200, y: 270, w: 13, h: 6, r: 25, c: '#F5C518' }, { x: 880, y: 260, w: 12, h: 5, r: -35, c: '#8EC9FF' },
    { x: 150, y: 460, w: 14, h: 6, r: 45, c: '#FFFFFF' }, { x: 930, y: 470, w: 13, h: 6, r: -20, c: '#F5C518' },
    { x: 220, y: 710, w: 11, h: 5, r: 15, c: '#8EC9FF' }, { x: 860, y: 720, w: 13, h: 6, r: -50, c: '#FFFFFF' },
    { x: 170, y: 910, w: 12, h: 5, r: 55, c: '#F5C518' }, { x: 910, y: 920, w: 12, h: 6, r: -30, c: '#8EC9FF' },
    { x: 240, y: 1140, w: 11, h: 5, r: 20, c: '#FFFFFF' }, { x: 840, y: 1150, w: 12, h: 5, r: -45, c: '#F5C518' }
  ];
  confetti.forEach((cf) => {
    ctx.save();
    ctx.translate(cf.x, cf.y);
    ctx.rotate((cf.r * Math.PI) / 180);
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = cf.c;
    ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h);
    ctx.restore();
  });

  /* ── 6. Cinta superior de los 5 colores Consolata ── */
  const ribbonCols = ['#009B48', '#F5C518', '#0057B7', '#D81E05', '#FFFFFF'];
  const segW = W / ribbonCols.length;
  ribbonCols.forEach((col, idx) => {
    ctx.fillStyle = col;
    ctx.fillRect(idx * segW, 0, segW + 1, 14);
  });

  /* ── 7. Logo oficial JUMA + Allamano (el que envió el usuario) ── */
  let logoImg = null;
  try {
    logoImg = await loadImageSafe('img/logo-juma-allamano.png');
  } catch (e) {}
  if (!logoImg) {
    try { logoImg = await loadImageSafe('img/logo.png'); } catch (e) {}
  }
  if (logoImg) {
    const origW = logoImg.naturalWidth || logoImg.width || 1024;
    const origH = logoImg.naturalHeight || logoImg.height || 785;
    const targetH = 155;
    const targetW = targetH * (origW / origH);
    const logoX = cx - targetW / 2;
    const logoY = 32;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 4;
    ctx.drawImage(logoImg, logoX, logoY, targetW, targetH);
    ctx.restore();
  }

  /* ── 8. Caligrafía "te desea un" con filigranas laterales ── */
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'italic 34px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  try { ctx.letterSpacing = '2px'; } catch (e) {}
  const calliY = 222;
  ctx.fillText('te desea un', cx, calliY);

  const txtW = ctx.measureText('te desea un').width;
  ctx.strokeStyle = 'rgba(245, 197, 24, 0.65)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - txtW / 2 - 20, calliY);
  ctx.lineTo(cx - txtW / 2 - 120, calliY);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx - txtW / 2 - 120, calliY, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#F5C518';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx + txtW / 2 + 20, calliY);
  ctx.lineTo(cx + txtW / 2 + 120, calliY);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + txtW / 2 + 120, calliY, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  /* ── 9. Gran titular "¡FELIZ CUMPLEAÑOS!" dinámico y festivo ── */
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const titleY = 286;

  /* Resplandor áureo */
  ctx.shadowColor = 'rgba(245, 197, 24, 0.75)';
  ctx.shadowBlur = 36;

  /* Degradado metálico dorado brillante */
  const titleGrad = ctx.createLinearGradient(cx - 360, titleY, cx + 360, titleY);
  titleGrad.addColorStop(0, '#FFECA0');
  titleGrad.addColorStop(0.35, '#FFFFFF');
  titleGrad.addColorStop(0.65, '#F5C518');
  titleGrad.addColorStop(1, '#FFECA0');
  ctx.fillStyle = titleGrad;
  ctx.font = '900 66px "Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  try { ctx.letterSpacing = '4px'; } catch (e) {}
  ctx.fillText('¡FELIZ CUMPLEAÑOS!', cx, titleY);
  ctx.restore();

  /* Emojis festivos alrededor del titular */
  ctx.font = '36px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🎂', 80, titleY);
  ctx.fillText('✨', 140, titleY - 18);
  ctx.fillText('🎉', 1000, titleY);
  ctx.fillText('🎈', 940, titleY - 18);

  /* ── 10. Marco circular concéntrico con la foto ── */
  const cy = 575;
  const rPhoto = 210;

  /* Anillo exterior sutil */
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, rPhoto + 32, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(142, 201, 255, 0.25)';
  ctx.lineWidth = 2;
  ctx.stroke();

  /* Anillo blanco brillante */
  ctx.beginPath();
  ctx.arc(cx, cy, rPhoto + 18, 0, Math.PI * 2);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 4.5;
  ctx.shadowColor = 'rgba(142, 201, 255, 0.6)';
  ctx.shadowBlur = 20;
  ctx.stroke();
  ctx.restore();

  /* Espacio azul marino protector */
  ctx.beginPath();
  ctx.arc(cx, cy, rPhoto + 7, 0, Math.PI * 2);
  ctx.strokeStyle = '#061536';
  ctx.lineWidth = 11;
  ctx.stroke();

  /* Borde interior dorado */
  ctx.beginPath();
  ctx.arc(cx, cy, rPhoto, 0, Math.PI * 2);
  ctx.strokeStyle = '#F5C518';
  ctx.lineWidth = 5;
  ctx.stroke();

  /* Recorte y dibujo de la foto */
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, rPhoto - 3, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  let photoImg = null;
  if (fotoUrl) { photoImg = await loadImageSafe(fotoUrl); }
  if (photoImg) {
    const sw = photoImg.naturalWidth || photoImg.width;
    const sh = photoImg.naturalHeight || photoImg.height;
    const minDim = Math.min(sw, sh);
    const sx = (sw - minDim) / 2;
    const sy = (sh - minDim) / 2;
    ctx.drawImage(photoImg, sx, sy, minDim, minDim, cx - rPhoto, cy - rPhoto, rPhoto * 2, rPhoto * 2);
  } else {
    const avGrad = ctx.createLinearGradient(cx - rPhoto, cy - rPhoto, cx + rPhoto, cy + rPhoto);
    avGrad.addColorStop(0, '#103D96');
    avGrad.addColorStop(1, '#061C48');
    ctx.fillStyle = avGrad;
    ctx.fillRect(cx - rPhoto, cy - rPhoto, rPhoto * 2, rPhoto * 2);
    ctx.fillStyle = '#F5C518';
    ctx.font = '900 130px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(primerNombre.charAt(0).toUpperCase(), cx, cy);
  }
  ctx.restore();

  /* Corona dorada descansando sobre el aro superior */
  ctx.font = '52px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('👑', cx, cy - rPhoto - 4);

  /* ── 11. NOMBRE DEL CUMPLEAÑERO EN FORMATO GIGANTE ── */
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const nameY = 868;

  let nameSize = 72;
  ctx.font = `900 ${nameSize}px "Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  while (ctx.measureText(nombre).width > W - 120 && nameSize > 32) {
    nameSize -= 2;
    ctx.font = `900 ${nameSize}px "Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
  }
  try { ctx.letterSpacing = '3px'; } catch (e) {}

  ctx.shadowColor = 'rgba(245, 197, 24, 0.65)';
  ctx.shadowBlur = 30;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText(nombre, cx, nameY);
  ctx.restore();

  /* Divisor dorado estilizado con diamante */
  const lineY = 912;
  ctx.save();
  const nameW = ctx.measureText(nombre).width;
  const barLen = Math.min(Math.max(nameW * 0.45, 180), 260);

  ctx.strokeStyle = '#F5C518';
  ctx.lineWidth = 2.5;
  ctx.globalAlpha = 0.8;
  ctx.beginPath();
  ctx.moveTo(cx - barLen, lineY);
  ctx.lineTo(cx - 14, lineY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx + 14, lineY);
  ctx.lineTo(cx + barLen, lineY);
  ctx.stroke();

  /* Diamante central */
  ctx.fillStyle = '#F5C518';
  ctx.beginPath();
  ctx.moveTo(cx, lineY - 6);
  ctx.lineTo(cx + 6, lineY);
  ctx.lineTo(cx, lineY + 6);
  ctx.lineTo(cx - 6, lineY);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  /* ── 12. MENSAJE MISIONERO FRATERNO (directo sobre el fondo, sin cuadro) ── */
  const msgDefaultGender = isFem
    ? `Hoy celebramos con alegría la vida de nuestra querida hermana misionera.\n¡Que Dios y la Virgen Consolata guíen siempre tus pasos,\nllenando tu corazón de bendiciones, amor y santidad!`
    : `Hoy celebramos con alegría la vida de nuestro querido hermano misionero.\n¡Que Dios y la Virgen Consolata guíen siempre tus pasos,\nllenando tu corazón de bendiciones, amor y santidad!`
  ;

  let msgLines = [];
  if (customMessage && customMessage.trim() && customMessage !== DEFAULT_CUMPLE_MSG) {
    const raw = customMessage.replace(/\{nombre\}/gi, primerNombre).split('\n').filter(Boolean);
    msgLines = raw.slice(0, 3);
  } else {
    msgLines = msgDefaultGender.split('\n');
  }

  ctx.save();
  ctx.fillStyle = '#E8F1FC';
  ctx.font = '500 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let mY = 980;
  msgLines.forEach((line) => {
    ctx.fillText(line.trim(), cx, mY);
    mY += 46;
  });
  ctx.restore();

  /* Emojis fraternos */
  ctx.font = '36px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('💙   ✨   🙏   🎂', cx, mY + 24);

  /* ── 13. PIE DE PÁGINA INSTITUCIONAL ── */
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = '#F5C518';
  ctx.font = '800 21px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  try { ctx.letterSpacing = '4px'; } catch (e) {}
  ctx.fillText('JUVENTUD MISIONERA ALLAMANIANA • DUACA', cx, 1285);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.68)';
  ctx.font = '600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  try { ctx.letterSpacing = '3px'; } catch (e) {}
  ctx.fillText('MISIONEROS DE LA CONSOLATA • VENEZUELA', cx, 1324);
  ctx.restore();

  /* Divisor fino encima del listón */
  ctx.save();
  ctx.strokeStyle = 'rgba(142, 201, 255, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(220, 1375);
  ctx.lineTo(W - 220, 1375);
  ctx.stroke();
  ctx.restore();

  /* ── 14. Cinta inferior 5 colores Consolata ── */
  ribbonCols.forEach((col, idx) => {
    ctx.fillStyle = col;
    ctx.fillRect(idx * segW, H - 16, segW + 1, 16);
  });

  return cv;
}

async function generateBirthdayFlyerData(rec) {
  const c = getCelebrantRecord(rec);
  const d = (c && c.datos) || {};
  const nombre = (c && c.nombre) || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || 'Misionero JUMA';
  const slug = nombre.replace(/[^A-Z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'Misionero';
  const gender = detectGender(c);
  const isFem = gender === 'Mujer';
  const hermano = isFem ? 'hermana' : 'hermano';
  const nuestro = isFem ? 'nuestra querida' : 'nuestro querido';

  const cv = await renderBirthdayFlyerCanvas(c);
  const dataUrl = cv.toDataURL('image/png');

  let file = null;
  try {
    const blob = await new Promise((res) => cv.toBlob(res, 'image/png'));
    if (blob) {
      file = new File([blob], `Felicitacion-JUMA-${slug}.png`, { type: 'image/png' });
    }
  } catch (e) {}

  const shareText = `🎉🎂 *¡FELIZ CUMPLEAÑOS!* 🎂🎉\n\nHoy toda la familia misionera de JUMA Duaca celebra con inmensa alegría la vida de ${nuestro} ${hermano} *${nombre}*.\n\nQue Dios y Nuestra Madre la Virgen Consolata ${isFem ? 'la' : 'lo'} bendigan siempre con salud, alegría y santidad. ¡${isFem ? 'Felicítala' : 'Felicítalo'} con mucho amor! 💙✨🙏`;

  return { cv, dataUrl, file, shareText, nombre, slug };
}

function showBirthdayFlyerShareModal(rec, dataUrl, shareText, slug) {
  const c = getCelebrantRecord(rec);
  const d = (c && c.datos) || {};
  const nombre = (c && c.nombre) || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || 'Misionero JUMA';

  const modal = document.createElement('div');
  modal.className = 'overlay';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.style.zIndex = '999999';

  modal.innerHTML = `
    <div class="sheet" style="max-width:480px;background:#061536;color:#fff;border:2.5px solid #F5C518;border-radius:24px;box-shadow:0 24px 70px rgba(0,0,0,0.85)">
      <div style="padding:16px 20px;border-bottom:1.5px solid rgba(245,197,24,0.3);display:flex;align-items:center;justify-content:space-between">
        <div>
          <b style="font-size:17px;color:#F5C518;display:block">🎉 Felicitación Oficial</b>
          <span style="font-size:12.5px;color:#DCE7F8">Cumpleaños de ${esc(nombre)}</span>
        </div>
        <button type="button" class="jchat-x" data-close-flyer-modal aria-label="Cerrar" style="color:#fff;border-color:rgba(255,255,255,0.4)">✕</button>
      </div>

      <div style="padding:20px;text-align:center;overflow-y:auto;max-height:75vh">
        <div style="border-radius:16px;overflow:hidden;box-shadow:0 12px 36px rgba(0,0,0,0.6);border:2px solid #F5C518;margin-bottom:18px;max-width:320px;margin-left:auto;margin-right:auto">
          <img src="${dataUrl}" alt="Flyer de cumpleaños de ${esc(nombre)}" style="width:100%;height:auto;display:block">
        </div>

        <p style="font-size:13.5px;color:#DCE7F8;line-height:1.5;margin:0 0 16px">
          ¡Imagen generada con éxito! Descárgala y compártela donde quieras. El texto de felicitación se copió automáticamente.
        </p>

        <div style="display:flex;flex-direction:column;gap:10px">
          <button type="button" class="btn btn-sm" data-action-download-flyer style="min-height:46px;font-size:14px;font-weight:800;background:#F5C518;color:#061536;border:0;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 6px 18px rgba(245,197,24,0.4);border-radius:14px;cursor:pointer">
            📥 Descargar Imagen HD (PNG)
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeFn = () => modal.remove();
  modal.querySelectorAll('[data-close-flyer-modal]').forEach((b) => b.addEventListener('click', closeFn));
  modal.addEventListener('click', (e) => { if (e.target === modal) closeFn(); });

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
  } catch (e) {}

  const dlBtn = modal.querySelector('[data-action-download-flyer]');
  if (dlBtn) {
    dlBtn.addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `Felicitacion-JUMA-${slug}.png`;
      a.click();
    });
  }
}

async function shareBirthdayFlyer(targetRecOrId, btnEl) {
  if (!isCoordinatorOrAdvisor()) {
    alert('Esta función para compartir en el grupo está reservada exclusivamente para Coordinadores y Asesores de JUMA Duaca.');
    return;
  }
  const rec = getCelebrantRecord(targetRecOrId);
  const origHtml = btnEl ? btnEl.innerHTML : '';
  if (btnEl) btnEl.innerHTML = '⏳ Generando imagen…';

  try {
    const { file, dataUrl, shareText, nombre, slug } = await generateBirthdayFlyerData(rec);
    if (btnEl) btnEl.innerHTML = origHtml;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).catch(() => {});
      }
    } catch (e) {}

    if (navigator.share && navigator.canShare && file) {
      try {
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: `¡Feliz Cumpleaños ${nombre}! · JUMA Duaca`,
            text: shareText
          });
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    showBirthdayFlyerShareModal(rec, dataUrl, shareText, slug);
  } catch (e) {
    console.error('Error al generar flyer', e);
    if (btnEl) btnEl.innerHTML = origHtml;
  }
}

/* ===================== Animación, Audio en bucle y Avisos de Cumpleaños ===================== */
const DEFAULT_CUMPLE_MSG = '🎉🎂 ¡Feliz cumpleaños, {nombre}!\n\nHoy toda nuestra familia misionera de JUMA Duaca se llena de inmensa alegría y da infinitas gracias a Dios por el hermoso regalo de tu vida. Celebramos tu entrega, tu entusiasmo y ese corazón generoso que siempre busca llevar amor y esperanza a los demás.\n\nQue Nuestra Madre, la Virgen Consolata, te cobije siempre bajo su manto maternal de ternura y protección, y que San José Allamano guíe cada uno de tus pasos, derramando sobre ti abundantes bendiciones, salud, fortaleza y santidad.\n\n¡Gracias por ser luz, testimonio vivo de fe y parte tan especial de nuestro caminar! Te enviamos un abrazo fraterno inmenso con todo el amor de tu familia de JUMA Duaca. 💙✨🔥🙏';

(function () {
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 2500));
  idle(() => { try { if (typeof isUserBirthdayToday === 'function') preloadBirthdayAudio(); } catch (e) {} }, { timeout: 6000 });
})();

function getRegisteredUserRecord() {
  if (myProfile && (myProfile.id || myProfile.uid || myProfile.correo || (myProfile.datos && (myProfile.datos.correo || myProfile.datos.nombres)))) {
    return myProfile;
  }
  if (currentUser && currentUser.email) {
    const emTarget = currentUser.email.toLowerCase();
    const match = allInscripciones.find((x) => {
      const em = (x.correo || (x.datos && x.datos.correo) || '').trim().toLowerCase();
      return em && em === emTarget;
    });
    if (match) return match;
  }
  return null;
}

function isUserBirthdayToday(rec) {
  if (!rec) return false;
  const d = rec.datos || {};
  const nac = String(d.nac || rec.nac || '').trim();
  const m = nac.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return false;
  const now = new Date();
  const mes = parseInt(m[2], 10) - 1;
  const dia = parseInt(m[3], 10);
  return now.getMonth() === mes && now.getDate() === dia;
}

let bdayAudio = null;
let bdayAudioPlaying = false;
let bdayCtx = null, bdayBuf = null, bdaySrc = null, bdayLoading = null, bdayWanted = false;
const BDAY_LOOP_END = 14;

/* Precarga y decodifica el audio una sola vez (en reposo), para que suene al instante y sin trabarse */
function preloadBirthdayAudio() {
  if (bdayLoading) return bdayLoading;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return (bdayLoading = Promise.resolve(null));
  bdayLoading = fetch('audio/cumpleanos.mp3')
    .then((r) => r.arrayBuffer())
    .then((ab) => new Promise((res, rej) => {
      bdayCtx = bdayCtx || new AC();
      bdayCtx.decodeAudioData(ab, res, rej);
    }))
    .then((buf) => { bdayBuf = buf; return buf; })
    .catch(() => null);
  return bdayLoading;
}

function stopBirthdayAudio() {
  bdayWanted = false;
  if (bdaySrc) { try { bdaySrc.stop(); } catch (e) {} bdaySrc = null; }
  if (bdayAudio) { try { bdayAudio.pause(); bdayAudio.currentTime = 0; } catch (e) {} }
  bdayAudioPlaying = false;
  updateBdayCornetaBtn();
}

function startBdayBuffer() {
  if (!bdayBuf || !bdayCtx) return false;
  if (bdaySrc) { try { bdaySrc.stop(); } catch (e) {} }
  const src = bdayCtx.createBufferSource();
  src.buffer = bdayBuf;
  src.loop = true;
  src.loopStart = 0;
  src.loopEnd = Math.min(BDAY_LOOP_END, bdayBuf.duration);
  src.connect(bdayCtx.destination);
  src.start(0);
  bdaySrc = src;
  return true;
}

function playBirthdayAudio() {
  bdayWanted = true;
  const go = () => {
    if (!bdayWanted) return;
    const finish = () => {
      if (!bdayWanted) return;
      if (startBdayBuffer()) {
        bdayAudioPlaying = true;
      } else {
        /* Respaldo con <audio> si WebAudio no está disponible */
        if (!bdayAudio) { bdayAudio = new Audio('audio/cumpleanos.mp3'); bdayAudio.loop = true; }
        bdayAudio.currentTime = 0;
        const p = bdayAudio.play();
        if (p && p.then) p.then(() => { bdayAudioPlaying = true; updateBdayCornetaBtn(); }).catch(() => { bdayAudioPlaying = false; updateBdayCornetaBtn(); });
        return;
      }
      updateBdayCornetaBtn();
    };
    if (bdayCtx && bdayCtx.state === 'suspended') {
      bdayCtx.resume().then(finish).catch(() => {});
    } else finish();
  };
  if (bdayBuf) go(); else preloadBirthdayAudio().then(go);
}

function toggleBirthdayAudio() {
  if (bdayAudioPlaying) stopBirthdayAudio();
  else playBirthdayAudio();
  updateBdayCornetaBtn();
}

function updateBdayCornetaBtn() {
  const btn = $('#cumple-snd-toggle');
  if (!btn) return;
  const isPlaying = !!bdayAudioPlaying;
  btn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
  btn.classList.toggle('is-playing', isPlaying);
}

function generateEmojiRain(container) {
  if (!container) return;
  const emojis = ['🎉', '🎂', '🎈', '✨', '🥳', '🎁', '🎊', '💙', '🍰', '🌟', '🧁', '🙌'];
  const count = 14;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'falling-emoji';
    el.textContent = emojis[i % emojis.length];
    const left = (i * 3.8 + (i % 3) * 1.5) % 96;
    const duration = 3.2 + (i % 5) * 0.7;
    const delay = (i * 0.18) % 3.2;
    const size = 26 + (i % 5) * 4.5;
    el.style.left = left.toFixed(1) + '%';
    el.style.fontSize = size.toFixed(0) + 'px';
    el.style.animationDuration = duration.toFixed(1) + 's';
    el.style.animationDelay = delay.toFixed(2) + 's';
    frag.appendChild(el);
  }
  container.appendChild(frag);
}

function isGabrielGomez(rec) {
  if (!rec) return false;
  const em = String(rec.correo || (rec.datos && rec.datos.correo) || '').trim().toLowerCase();
  if (em === 'gabrielg739@gmail.com') return true;
  const nom = String(rec.nombre || ((rec.datos && ((rec.datos.nombres || '') + ' ' + (rec.datos.apellidos || ''))) || '')).trim().toLowerCase();
  return /gabriel.*g[oó]mez/i.test(nom);
}

function showBirthdayCelebration(rec, isPreview = false) {
  if ($('#juma-cumple-modal')) return;
  const d = (rec && rec.datos) || {};
  const nombre = (rec && rec.nombre) || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || 'Gabriel Gómez';
  const primerNombre = nombre.split(/\s+/)[0] || 'Gabriel';
  const foto = (rec && rec.foto) || d.foto || '';

  const tmpl = (dr && dr.cumpleanosMensaje) || (cfg && cfg.cumpleanosMensaje) || DEFAULT_CUMPLE_MSG;
  const msgFinal = tmpl.replace(/\{nombre\}/gi, primerNombre);

  const modal = document.createElement('div');
  modal.id = 'juma-cumple-modal';
  modal.className = 'cumple-overlay';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Celebración de Cumpleaños');

  modal.innerHTML = `
    <div class="cumple-box">
      <div class="cumple-bg-wrap" aria-hidden="true"></div>

      <!-- Botón de Corneta para silenciar o activar música (animado al sonar) -->
      <button type="button" class="cumple-snd-btn is-playing" id="cumple-snd-toggle" data-toggle-sound aria-label="Música de cumpleaños" aria-pressed="true" title="Toca para silenciar o activar música">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path class="spk" d="M3 9.5v5h4l5 4.5v-14L7 9.5H3z"/>
          <path class="w" d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4M18.3 6a8.5 8.5 0 0 1 0 12"/>
          <path class="x" d="M16 9.5l5 5M21 9.5l-5 5"/>
        </svg>
      </button>

      <!-- Botón X para cerrar celebración -->
      <button type="button" class="cumple-close-btn" data-close-cumple aria-label="Cerrar celebración">✕</button>

      <!-- Contenido en primer plano sobre el fondo azul -->
      <div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;width:100%">
        ${isPreview ? '<div style="display:inline-block;padding:4px 14px;border-radius:99px;background:#F5C518;color:#061536;font-size:12px;font-weight:900;letter-spacing:.04em;text-transform:uppercase;margin-bottom:12px">Vista Previa · Cuenta Maestra</div>' : ''}
        <div class="cumple-avatar-wrap">
          <span class="crown" aria-hidden="true">👑</span>
          ${foto ? `<img src="${esc(foto)}" alt="${esc(nombre)}" class="cumple-avatar-img">` : `<div class="cumple-avatar-img" style="background:var(--royal);display:flex;align-items:center;justify-content:center;font-size:46px;font-weight:900;color:#fff">${esc(primerNombre.charAt(0).toUpperCase())}</div>`}
        </div>
        <h2 class="cumple-title">¡Feliz Cumpleaños!</h2>
        <div class="cumple-name">${esc(nombre)} 🎉</div>
        <p class="cumple-msg-direct">${esc(msgFinal)}</p>
        ${isCoordinatorOrMaster() ? `<button type="button" class="btn btn-sm" data-share-flyer-id="${esc((rec && (rec.id || ('extra-' + (rec.extraIdx !== undefined ? rec.extraIdx : '')))) || '')}" style="margin-top:14px;min-height:38px;padding:0 18px;font-size:13.5px;font-weight:800;background:#F5C518;color:#061536;border:0;border-radius:99px;box-shadow:0 6px 18px rgba(245,197,24,0.4);cursor:pointer">🎉 Felicitar en el Grupo de WhatsApp</button>` : ''}
        <button type="button" class="btn btn-sm" data-close-cumple style="margin-top:14px;min-height:38px;padding:0 22px;font-size:13.5px;font-weight:800;background:rgba(255,255,255,0.18);color:#fff;border:1.5px solid rgba(255,255,255,0.4);border-radius:99px;cursor:pointer">✕ Cerrar felicitación</button>
      </div>
    </div>

    <!-- Lluvia de emojis cayendo POR ENCIMA del texto, foto y tarjeta (z-index 20) -->
    <div class="cumple-rain-container" id="cumple-rain" style="pointer-events:none"></div>
  `;

  document.body.appendChild(modal);
  /* El modal aparece al instante; lluvia y sonido se arrancan en el siguiente frame */
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (!modal.isConnected) return;
    generateEmojiRain(modal.querySelector('#cumple-rain'));
    playBirthdayAudio();
  }));

  // Escucha pasiva para teléfonos si el navegador bloquea autoplay sin gesto previo
  const mobileStart = () => {
    if (!bdayAudioPlaying) playBirthdayAudio();
    modal.removeEventListener('pointerdown', mobileStart);
    modal.removeEventListener('touchstart', mobileStart);
  };
  modal.addEventListener('pointerdown', mobileStart, { passive: true });
  modal.addEventListener('touchstart', mobileStart, { passive: true });

  const closeFn = () => {
    stopBirthdayAudio();
    modal.classList.add('is-out');
    document.removeEventListener('keydown', onKeyEsc);
    setTimeout(() => modal.remove(), 200);
  };
  const onKeyEsc = (e) => { if (e.key === 'Escape') closeFn(); };
  document.addEventListener('keydown', onKeyEsc);

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.id === 'cumple-rain') closeFn();
  });
  modal.querySelectorAll('[data-close-cumple]').forEach((b) => b.addEventListener('click', closeFn));
  const sndBtn = modal.querySelector('[data-toggle-sound]');
  if (sndBtn) sndBtn.addEventListener('click', toggleBirthdayAudio);
}

function checkBirthdayCelebration(forcePreview = false, previewRecord = null) {
  if (forcePreview) {
    showBirthdayCelebration(previewRecord || (myProfile && myProfile.nombre ? myProfile : { nombre: 'Gabriel Gómez', foto: 'img/new-chicas-capilla.jpg' }), true);
    return;
  }
  // No interrumpir si la puerta obligatoria de foto de perfil está activa
  if (needsMandatoryPhoto(myProfile)) return;

  // Solo para usuarios registrados
  const reg = getRegisteredUserRecord();
  if (!reg) return;

  // La animación a pantalla completa solo se activa para la Cuenta Maestra y el Coordinador Gabriel Gómez cuando es su cumpleaños
  const canCelebrate = isMasterAccount() || isGabrielGomez(reg);
  if (canCelebrate && isUserBirthdayToday(reg)) {
    showBirthdayCelebration(reg, false);
    return;
  }
}

function getTabs() {
  const trueMaster = isMasterAccount();
  const coord = coordUI();
  const editorLocal = isEditor();
  const hoyCumpleCount = coord ? getCumpleanosList().filter((c) => c.esHoy).length : 0;
  const tabs = [];
  /* Datos de personas: solo coordinadores/asesores/cuenta maestra con sesión (el servidor lo exige) */
  if (coord) {
    tabs.push(
      ['ins', ic('users') + (trueMaster ? `Inscritos y Roles (${allInscripciones.length})` : `Inscritos (${allInscripciones.length})`)],
      ['cum', ic('cake') + `Cumpleaños${hoyCumpleCount ? ' (' + hoyCumpleCount + ' hoy 🎉)' : ''}`],
      ['qr', ic('camera') + 'Asistencia QR']
    );
  }
  if (trueMaster) tabs.push(['rol', ic('star') + `Coordinadores (${rolesLista.length})`]);
  tabs.push(['enc', ic('calendar') + 'Domingos y Días'], ['dat', ic('clock') + 'Hora, lugar y WhatsApp'], ['act', ic('calcheck') + 'Actividades'], ['for', ic('cap') + 'Formación'], ['nov', ic('news') + 'Noticias']);
  if (trueMaster || editorLocal) tabs.push(['fot', ic('image') + 'Fotos']);
  tabs.push(['tes', ic('comment') + 'Testimonios']);
  if (coord) tabs.push(['mur', ic('megaphone') + `Muro (${allMensajes.filter((m) => !m.aprobado).length})`]);
  if (trueMaster || editorLocal) tabs.push(['apk', ic('phone') + 'App sin URL'], ['pub', ic('send') + 'GitHub']);
  return tabs;
}
function editorBody() {
  setters.clear(); uid = 0;
  const trueMaster = isMasterAccount();
  const permitidas = getTabs().map((t) => t[0]);
  if (!permitidas.includes(tab)) tab = permitidas[0];
  if (tab !== 'qr' && qrCameraOn) stopQrCamera();

  if (tab === 'ins') {
    const q = insQuery.trim().toLowerCase();
    const list = allInscripciones.filter((x) => {
      if (insRoleFilter !== 'todos' && rolEtiqueta(x) !== insRoleFilter) return false;
      return !q || JSON.stringify(x).toLowerCase().includes(q);
    });
    const totalCoord = allInscripciones.filter((x) => rolEtiqueta(x) === 'coordinador').length;
    const totalAses = allInscripciones.filter((x) => rolEtiqueta(x) === 'asesor').length;
    const totalPart = allInscripciones.filter((x) => rolEtiqueta(x) === 'participante').length;
    const menores = allInscripciones.filter((x) => x.esMenor || esMenor(x.datos || {})).length;
    const conSalud = allInscripciones.filter((x) => (x.datos && (x.datos.enf === 'Sí' || x.datos.med === 'Sí' || x.datos.alMed || x.datos.alAli || x.datos.alOtros))).length;
    const totalDl = totalAppDownloads();
    const sinReg = Math.max(0, totalDl - allInscripciones.length);
    const histDl = Array.isArray(appStats.historialDescargas) ? appStats.historialDescargas : [];
    const proxCumples = getCumpleanosList().filter((c) => c.diasFaltan <= 7).sort((a, b) => a.diasFaltan - b.diasFaltan);
    const cumpleBanner = proxCumples.length ? `<div style="margin-bottom:16px;padding:14px 18px;border-radius:14px;background:linear-gradient(90deg,#FFF8E1 0%,#E8F1FF 100%);border:1.5px solid #F5C518;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
      <div>
        <b style="font-size:15px;color:#5C4300">🎂 ${proxCumples.some((c) => c.esHoy) ? '¡Hoy estamos de cumpleaños en JUMA!' : 'Cumpleaños de esta semana en JUMA:'}</b>
        <div style="font-size:13.5px;color:var(--navy);margin-top:3px">${proxCumples.map((c) => `<b>${esc(c.nombre)}</b>${c.esParticipante === false ? ' <span style="font-size:11px;padding:1px 6px;border-radius:99px;background:#FEF3C7;color:#92400E;font-weight:800">No participante</span>' : ''} (${c.esHoy ? '🎉 ¡HOY!' : (c.esManana ? 'Mañana ' : '') + c.dia + ' de ' + c.mesNombre})`).join(' · ')}</div>
      </div>
      <button type="button" class="btn btn-blue btn-sm" data-tab="cum">${ic('cake')}Abrir Calendario de Cumpleaños</button>
    </div>` : '';
    return `<p class="ehint">${trueMaster ? '<b>Cuenta Maestra:</b> Inicialmente todos los registrados entran como <b>Participantes</b>. Únicamente desde esta Cuenta Maestra puedes decidir y modificar quién es <b>Coordinador</b>, <b>Asesor</b> o <b>Participante</b>, además de ver las asistencias de los últimos 6 meses.' : '<b>Vista de Coordinador:</b> Aquí puedes ver el número de participantes, sus planillas, su código QR y las formaciones/actividades a las que asistieron en los últimos 6 meses. <i>(Solo la Cuenta Maestra puede cambiar roles o editar la galería de fotos)</i>.'}</p>
      ${cumpleBanner}
      <div class="stat-grid">
        <div class="stat-box" style="background:#E8F1FF;border-color:var(--royal)"><b id="stat-apk-dl-num" style="color:var(--royal)">📲 ${totalDl}</b><span style="color:var(--navy);font-weight:800">Descargaron la App</span></div>
        <div class="stat-box" style="background:#E4F5EA;border-color:#17824A"><b style="color:#14532D">✅ ${allInscripciones.length}</b><span style="color:#14532D;font-weight:800">App registrada</span></div>
        <div class="stat-box" style="background:#FFF8E1;border-color:#F5C518"><b style="color:#7A5200">⏳ ${sinReg}</b><span style="color:#7A5200;font-weight:800">Sin registrarse aún</span></div>
        <div class="stat-box"><b>${totalCoord}</b><span>Coordinadores</span></div>
        <div class="stat-box"><b>${totalAses}</b><span>Asesores</span></div>
        <div class="stat-box"><b>${totalPart}</b><span>Participantes</span></div>
        <div class="stat-box"><b>${menores}</b><span>Menores de edad</span></div>
        <div class="stat-box"><b>${conSalud}</b><span>Con alerta médica</span></div>
      </div>
      <details open style="margin-bottom:16px;padding:14px 18px;border-radius:14px;background:#fff;border:1.5px solid var(--royal)">
        <summary style="cursor:pointer;font-size:15px;font-weight:800;color:var(--navy)">📲 Ver quiénes descargaron y registraron la App hasta ahora (${totalDl} en total)</summary>
        <div style="margin-top:12px;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px">
          <div style="padding:12px 14px;border-radius:12px;background:#F2FAF5;border:1px solid #B7E4C7">
            <b style="display:block;font-size:14px;color:#14532D;margin-bottom:8px">✅ Ya descargaron y se registraron con nombre (${allInscripciones.length}):</b>
            <ol style="margin:0;padding-left:20px;font-size:13.5px;line-height:1.65;color:var(--ink)">
              ${allInscripciones.map((u) => {
                const uNom = u.nombre || (((u.datos && u.datos.nombres) || '') + ' ' + ((u.datos && u.datos.apellidos) || '')).trim() || 'Sin nombre';
                const uCel = u.celular || (u.datos && u.datos.celular) || '';
                return `<li><b>${esc(uNom)}</b> <span style="color:var(--muted);font-size:12.5px">(${esc(roleLabel(rolEtiqueta(u)))}${uCel ? ' · ' + esc(uCel) : ''})</span></li>`;
              }).join('')}
            </ol>
          </div>
          <div style="padding:12px 14px;border-radius:12px;background:#FFFDF5;border:1px solid #F5C518">
            <b style="display:block;font-size:14px;color:#7A5200;margin-bottom:6px">⏳ ¿Por qué hay descargas sin nombre todavía? (${sinReg})</b>
            <p style="margin:0 0 8px;font-size:13px;line-height:1.5;color:#5C4300">Cuando alguien solo descarga el archivo <code>JUMA.apk</code> pero aún no abre la App ni llena su planilla, el teléfono no revela su nombre hasta que se registre en <b>«Quiero ser parte»</b>.</p>
            ${histDl.length ? `<ul style="margin:0;padding-left:18px;font-size:12.5px;color:#5C4300;line-height:1.55">${histDl.slice(0, 8).map((h) => `<li>📲 ${esc(h.dispositivo || 'Teléfono Android')} · ${esc(h.fecha ? fmtF(h.fecha) : 'Reciente')}</li>`).join('')}</ul>` : `<p style="margin:0;font-size:12.5px;color:#14532D;font-weight:700">✔ Todos los que han usado la App hasta ahora ya aparecen registrados en la lista de la izquierda.</p>`}
          </div>
        </div>
      </details>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">
        ${[['todos', 'Todos (' + allInscripciones.length + ')'], ['coordinador', '★ Coordinadores (' + totalCoord + ')'], ['asesor', '◆ Asesores (' + totalAses + ')'], ['participante', '● Participantes (' + totalPart + ')']].map(([k, lbl]) => `<button type="button" class="chip" data-filter-rol="${k}" aria-pressed="${insRoleFilter === k}" style="min-height:38px;padding:0 14px;font-size:13.5px">${lbl}</button>`).join('')}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:18px;align-items:center">
        <input type="search" id="ins-search" value="${esc(insQuery)}" placeholder="Buscar por nombre, celular, correo, rol o parroquia…" style="flex:1 1 240px;min-height:46px;padding:0 14px;border-radius:10px;border:1.5px solid #B9C8E4;font-size:15px">
        <button type="button" class="btn btn-blue btn-sm" data-go-qr-tab>${ic('camera')}Escanear QR de asistencia</button>
        <button type="button" class="btn btn-soft btn-sm" data-export-csv ${!allInscripciones.length ? 'disabled' : ''}>Descargar Excel (CSV)</button>
        <button type="button" class="btn btn-soft btn-sm" data-reload-ins>Actualizar lista</button>
      </div>
      ${!list.length ? `<div style="padding:28px;text-align:center;background:#fff;border-radius:14px;border:1px solid var(--line)"><p class="body" style="margin:0">${allInscripciones.length ? 'No hay resultados para ese filtro o búsqueda.' : 'Aún no hay planillas registradas. Cuando un joven se registre en «Quiero ser parte», aparecerá aquí automáticamente como Participante.'}</p></div>` : list.map((x, idx) => {
        const d = x.datos || {};
        const rows = summaryRows(d);
        const cel = String(x.celular || d.celular || '').replace(/\D/g, '');
        const waJoven = cel ? (cel.startsWith('0') ? '58' + cel.slice(1) : (cel.startsWith('58') ? cel : '58' + cel)) : '';
        const nom = x.nombre || ((d.nombres || '') + ' ' + (d.apellidos || '')).trim() || 'Sin nombre';
        const foto = x.foto || d.foto || '';
        const rol = rolEtiqueta(x);
        const asis6 = asistenciasUltimos6Meses(x);
        const qrData = qrPayloadFor(x);
        return `<div class="inscrito-card">
          <div class="inscrito-head">
            <div style="display:flex;align-items:center;gap:12px">
              <div style="width:54px;height:54px;border-radius:50%;background:var(--mist);border:2px solid var(--royal);overflow:hidden;display:flex;align-items:center;justify-content:center;flex:0 0 auto">
                ${foto ? `<img src="${esc(foto)}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<b style="font-size:20px;color:var(--royal)">${esc(nom.charAt(0).toUpperCase())}</b>`}
              </div>
              <div>
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:3px">
                  <b style="font-size:18px;color:var(--ink)">${esc(nom)}</b>
                  ${roleBadgeHtml(rol)}
                  <span style="display:inline-block;padding:2px 9px;border-radius:99px;font-size:12px;font-weight:800;background:#E8F1FF;color:var(--royal)">📲 App registrada</span>
                </div>
                <div style="font-size:13.5px;color:var(--muted)">${esc(x.correo || d.correo || 'Sin correo')} · ${esc(x.celular || d.celular || 'Sin celular')}</div>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              ${waJoven.length >= 10 ? `<a class="btn btn-soft btn-sm" target="_blank" rel="noopener" href="https://wa.me/${waJoven}">WhatsApp</a>` : ''}
              <button type="button" class="btn btn-soft btn-sm" data-open-dm="${esc(x.id || x.uid)}">${ic('msg')}Mensaje App</button>
              <button type="button" class="btn btn-blue btn-sm" data-dl-carnet-png="${esc(x.id || x.uid)}">${ic('download')}Carnet PNG</button>
              <button type="button" class="btn btn-soft btn-sm" data-dl-ins="${idx}">Planilla + QR</button>
              ${trueMaster ? `<button type="button" class="btn btn-danger btn-sm" data-rm-ins="${esc(x.id)}">Borrar</button>` : ''}
            </div>
          </div>
          ${trueMaster ? `<div style="margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--paper);border:1px solid var(--line);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
            <span style="font-size:13.5px;font-weight:700;color:var(--ink)">Asignar rol (exclusivo Cuenta Maestra):</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <button type="button" class="chip" data-set-rol="${esc(x.id)}" data-rol="participante" aria-pressed="${rol === 'participante'}" style="min-height:34px;padding:0 12px;font-size:13px">Participante</button>
              <button type="button" class="chip" data-set-rol="${esc(x.id)}" data-rol="coordinador" aria-pressed="${rol === 'coordinador'}" style="min-height:34px;padding:0 12px;font-size:13px">★ Coordinador</button>
              <button type="button" class="chip" data-set-rol="${esc(x.id)}" data-rol="asesor" aria-pressed="${rol === 'asesor'}" style="min-height:34px;padding:0 12px;font-size:13px">◆ Asesor</button>
            </div>
          </div>` : ''}
          <div class="inscrito-meta" style="margin-top:10px">
            <span style="background:#E8F1FF;color:#0C2D74;font-weight:800">📋 ${asis6.length} asistencia${asis6.length === 1 ? '' : 's'} (últimos 6 meses)</span>
            ${!foto ? `<span style="background:#FCE8E7;color:#8A1C1C">⚠️ Sin foto de carnet aún</span>` : `<span style="background:#E4F5EA;color:#14532D">📷 Foto lista</span>`}
            ${(x.edad || edadDe(d)) ? `<span>${esc(x.edad || edadDe(d))} años</span>` : ''}
            ${(x.esMenor || esMenor(d)) ? `<span style="background:#FFF3CD;color:#7A5200">Menor · Rep: ${esc(d.repNombre || 'Pendiente')}</span>` : ''}
            ${d.sangre ? `<span>Sangre: ${esc(d.sangre)}</span>` : ''}
            ${d.parroquia ? `<span>${esc(d.parroquia)}</span>` : ''}
            ${(d.enf === 'Sí' || d.alMed || d.alAli) ? `<span style="background:#FCE8E7;color:#8A1C1C">⚕ Atención médica</span>` : ''}
          </div>
          <details style="margin-top:10px"><summary style="cursor:pointer;font-size:14px;font-weight:700;color:var(--royal)">🪪 Ver Carnet Misionero y Mockup (${esc(detectGender(x))}) de ${esc(nom)}</summary>
            <div style="margin-top:10px">
              ${carnetInteractiveSectionHtml(x, 'admin')}
            </div>
          </details>
          <details style="margin-top:8px"><summary style="cursor:pointer;font-size:14px;font-weight:700;color:var(--royal)">📅 Ver formaciones y actividades asistidas en los últimos 6 meses (${asis6.length}) y Código QR</summary>
            <div style="margin-top:10px;padding:12px 14px;background:var(--paper);border-radius:10px;display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start">
              <div style="flex:0 0 auto;text-align:center;background:#fff;padding:10px;border-radius:10px;border:1px solid var(--line)">
                <img src="${esc(qrImgUrl(qrData, 160))}" alt="QR de ${esc(nom)}" width="120" height="120" style="display:block;margin:0 auto">
                <small style="display:block;margin-top:4px;font-size:11px;color:var(--muted)">${esc(qrData)}</small>
                <button type="button" class="btn btn-blue btn-sm" data-mark-today="${esc(x.id)}" style="margin-top:6px;min-height:32px;padding:0 10px;font-size:12px">+ Marcar asistencia hoy</button>
              </div>
              <div style="flex:1 1 240px">
                <b style="display:block;font-size:14px;color:var(--navy);margin-bottom:8px">Historial de los últimos 6 meses (desde ${sixMonthsAgoIso().split('-').reverse().join('/')}):</b>
                ${!asis6.length ? `<p style="margin:0;font-size:13.5px;color:var(--muted)">Aún no tiene asistencias registradas en los últimos 6 meses.</p>` : `<ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.6">${asis6.map((a, aIdx) => `<li style="margin-bottom:6px"><b>${esc(a.titulo || 'Formación')}</b> <span style="display:inline-block;padding:1px 8px;border-radius:99px;background:#E8F1FF;color:var(--royal);font-size:11.5px;font-weight:700">${esc(a.tipo || 'Formación')}</span><br><span style="color:var(--muted);font-size:12.5px">Fecha: ${esc(a.fecha ? a.fecha.split('-').reverse().join('/') : '')}${a.por ? ' · Escaneado por: ' + esc(a.por) : ''}</span> <button type="button" data-rm-asis="${esc(x.id)}" data-akey="${esc(a.key || aIdx)}" style="margin-left:6px;border:0;background:transparent;color:#C8322D;font-weight:700;font-size:12px;cursor:pointer;text-decoration:underline">Quitar</button></li>`).join('')}</ul>`}
              </div>
            </div>
          </details>
          <details style="margin-top:8px"><summary style="cursor:pointer;font-size:14px;font-weight:700;color:var(--royal)">Ver planilla completa (${rows.length} datos)</summary>
            <dl style="margin:10px 0 0;padding:8px 14px;background:var(--paper);border-radius:10px">${rows.map((r) => `<div style="display:flex;flex-wrap:wrap;gap:4px 14px;padding:6px 0;border-bottom:1px solid var(--line)"><dt style="flex:0 0 170px;font-size:13px;font-weight:700;color:var(--royal)">${esc(r[0])}</dt><dd style="margin:0;flex:1 1 160px;font-size:14px">${esc(r[1])}</dd></div>`).join('')}</dl>
          </details>
        </div>`;
      }).join('')}`;
  }

  if (tab === 'qr') {
    const temaActual = qrTema || defaultTemaDelDia(qrDate);
    const encOpciones = encuentrosProgramados(dr).slice(0, 8);
    const actOpciones = (dr.actividades || []).filter((a) => a && a.t);
    const asistieronHoy = allInscripciones.filter((x) => (x.asistencias || []).some((a) => a && a.fecha === qrDate && String(a.titulo || '').toLowerCase() === temaActual.toLowerCase()));
    return `<p class="ehint"><b>Escáner de Asistencia por Código QR:</b> Elige la formación o actividad pautada del día y abre la cámara para escanear el código QR del participante. Quedará guardado en su historial de 6 meses.</p>
      <div style="padding:18px;border-radius:14px;background:#fff;border:1.5px solid var(--line);margin-bottom:18px;display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;flex-wrap:wrap;gap:14px">
          <div class="fld" style="flex:1 1 170px"><label for="qr-date-in">Fecha de la formación / actividad</label><input id="qr-date-in" type="date" value="${esc(qrDate)}" style="min-height:46px;padding:0 12px;border-radius:10px;border:1.5px solid #B9C8E4;font-size:15px"></div>
          <div class="fld" style="flex:1 1 160px"><label for="qr-tipo-in">Tipo de encuentro</label>
            <select id="qr-tipo-in" style="min-height:46px;padding:0 12px;border-radius:10px;border:1.5px solid #B9C8E4;font-size:15px;background:#fff">
              ${['Formación', 'Encuentro dominical', 'Actividad especial', 'Misión / Evangelización', 'Retiro / Convivencia'].map((tp) => `<option value="${esc(tp)}" ${qrTipo === tp ? 'selected' : ''}>${esc(tp)}</option>`).join('')}
            </select>
          </div>
          <div class="fld" style="flex:2 1 240px"><label for="qr-tema-in">Nombre de la formación o actividad pautada</label><input id="qr-tema-in" type="text" value="${esc(temaActual)}" placeholder="Ej.: Formación biografía de Allamano"></div>
        </div>
        ${(encOpciones.length || actOpciones.length) ? `<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center"><span style="font-size:12.5px;font-weight:700;color:var(--muted)">Elegir rápido de lo programado:</span>${encOpciones.map((e) => `<button type="button" class="chip" data-pick-qr-enc="${esc(e.key)}" data-pick-qr-tema="${esc(e.tema)}" style="min-height:30px;padding:0 10px;font-size:12px">${esc(e.diaSem + ' ' + e.dia + ' ' + e.mes + ': ' + e.tema)}</button>`).join('')}${actOpciones.map((a) => `<button type="button" class="chip" data-pick-qr-act="${esc(a.t)}" style="min-height:30px;padding:0 10px;font-size:12px">★ ${esc(a.t)}</button>`).join('')}</div>` : ''}
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding-top:6px">
          ${!qrCameraOn ? `<button type="button" class="btn btn-blue" data-start-qr-cam>${ic('camera')}Abrir cámara para escanear QR</button>` : `<button type="button" class="btn btn-danger" data-stop-qr-cam>⏹ Detener cámara</button>`}
          <label class="btn btn-soft" style="cursor:pointer;margin:0">${ic('qr')}<span>Escanear tomando foto del QR</span><input type="file" accept="image/*" capture="environment" id="qr-file-in" style="display:none"></label>
        </div>
        ${qrCameraOn ? `<div style="position:relative;max-width:420px;margin:8px auto 0;border-radius:16px;overflow:hidden;border:3px solid var(--royal);background:#000"><video id="qr-video" playsinline muted style="width:100%;display:block;max-height:360px;object-fit:cover"></video><div style="position:absolute;inset:18%;border:2.5px dashed rgba(142,201,255,.9);border-radius:14px;pointer-events:none"></div></div>` : ''}
        ${qrStatusMsg ? `<div id="qr-status-box" role="status" style="padding:14px 16px;border-radius:12px;font-size:15px;font-weight:700;background:${qrStatusKind === 'ok' ? '#E4F5EA' : '#FCE8E7'};color:${qrStatusKind === 'ok' ? '#14532D' : '#8A1C1C'};border:1.5px solid ${qrStatusKind === 'ok' ? '#17824A' : '#C8322D'}">${esc(qrStatusMsg)}</div>` : ''}
      </div>
      <div style="padding:18px;border-radius:14px;background:#fff;border:1.5px solid var(--line)">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px">
          <b style="font-size:16px;color:var(--navy)">Asistentes a «${esc(temaActual)}» (${esc(qrDate.split('-').reverse().join('/'))}): ${asistieronHoy.length} de ${allInscripciones.length}</b>
          <span style="font-size:13px;color:var(--muted)">También puedes marcar asistencia tocando el botón de cada participante:</span>
        </div>
        ${!allInscripciones.length ? '<p class="ehint" style="margin:0">Aún no hay participantes inscritos.</p>' : `<div style="display:flex;flex-direction:column;gap:8px;max-height:360px;overflow-y:auto">${allInscripciones.map((x) => {
          const nom = x.nombre || (((x.datos && x.datos.nombres) || '') + ' ' + ((x.datos && x.datos.apellidos) || '')).trim() || 'Sin nombre';
          const present = (x.asistencias || []).some((a) => a && a.fecha === qrDate && String(a.titulo || '').toLowerCase() === temaActual.toLowerCase());
          return `<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:${present ? '#E4F5EA' : 'var(--paper)'};border:1px solid ${present ? '#17824A' : 'var(--line)'}">
            <div style="display:flex;align-items:center;gap:10px">
              <span style="font-size:18px">${present ? '✅' : '⚪'}</span>
              <div><b style="font-size:15px;color:var(--ink)">${esc(nom)}</b> <span style="font-size:12.5px;color:var(--muted)">(${esc(roleLabel(rolEtiqueta(x)))})</span></div>
            </div>
            <button type="button" class="btn ${present ? 'btn-soft' : 'btn-blue'} btn-sm" data-toggle-asis="${esc(x.id)}" style="min-height:36px;padding:0 12px;font-size:13px">${present ? 'Asistió ✔ (Quitar)' : 'Marcar asistencia'}</button>
          </div>`;
        }).join('')}</div>`}
      </div>`;
  }

  if (tab === 'cum') {
    const cumples = getCumpleanosList(dr);
    const prox30 = cumples.slice().filter((c) => c.diasFaltan <= 30).sort((a, b) => a.diasFaltan - b.diasFaltan);
    const curMonth = new Date().getMonth();
    const monthOrder = [];
    for (let i = 0; i < 12; i++) monthOrder.push((curMonth + i) % 12);
    const monthsToShow = cumpleMesFilter === 'todos' ? monthOrder : [parseInt(cumpleMesFilter, 10)];

    const totalPartCum = cumples.filter((c) => c.esParticipante !== false).length;
    const totalNoPartCum = cumples.length - totalPartCum;
    return `<p class="ehint"><b>🎂 Calendario Privado de Cumpleaños (Exclusivo Coordinadores y Cuenta Maestra):</b> Este calendario reúne automáticamente las fechas de nacimiento de <b>todos los registrados en la App</b> (participantes y también visitantes, colaboradores o cuentas registradas indicando claramente cuando no son participantes).<br><span style="display:inline-flex;flex-wrap:wrap;gap:6px;margin-top:6px"><span style="padding:2px 9px;border-radius:99px;background:#E4F5EA;color:#14532D;font-size:12px;font-weight:800">● Participantes: ${totalPartCum}</span><span style="padding:2px 9px;border-radius:99px;background:#FEF3C7;color:#92400E;font-size:12px;font-weight:800">⚠ No participantes / otros registrados: ${totalNoPartCum}</span></span></p>
      <div style="padding:18px 20px;border-radius:16px;background:#fff;border:2px solid var(--royal);margin-bottom:18px">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px">
          <div>
            <b style="font-size:16.5px;color:var(--navy);display:block">🎉 Animación y Mensaje de Felicitación</b>
            <span style="font-size:13px;color:var(--muted)">Canción en bucle (14s), lluvia de emojis y foto de perfil en el día del cumpleaños.</span>
          </div>
          <button type="button" class="btn btn-blue btn-sm" data-test-cumple-anim style="min-height:40px;padding:0 16px;font-size:13px;font-weight:800">
            🎉 Probar animación de cumpleaños (Música + Emojis + Foto)
          </button>
        </div>
        <div class="fld w" style="margin-bottom:10px">
          <label for="cumple-msg-custom">Mensaje de felicitación para el cumpleañero (puedes usar <code>{nombre}</code>):</label>
          <textarea id="cumple-msg-custom" rows="6" style="font-size:14px;line-height:1.5">${esc(dr.cumpleanosMensaje || cfg.cumpleanosMensaje || DEFAULT_CUMPLE_MSG)}</textarea>
        </div>
        <button type="button" class="btn btn-soft btn-sm" data-save-cumple-msg style="min-height:36px;font-size:13px">💾 Guardar texto en borrador</button>
      </div>
      <div style="padding:18px;border-radius:16px;background:linear-gradient(135deg,#061536 0%,#0C2D74 100%);color:#fff;margin-bottom:18px;border:1.5px solid var(--sky)">
        <b style="display:block;font-size:17px;color:var(--sky);margin-bottom:10px">🎉 Cumpleaños de HOY y próximos 30 días (${prox30.length})</b>
        ${!prox30.length ? `<p style="margin:0;font-size:14px;color:#DCE7F8">No hay cumpleaños en los próximos 30 días.</p>` : `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px">
          ${prox30.map((c) => `<div style="padding:12px 14px;border-radius:12px;background:${c.esHoy ? 'rgba(245,197,24,0.22)' : 'rgba(255,255,255,0.1)'};border:1.5px solid ${c.esHoy ? '#F5C518' : 'rgba(142,201,255,0.35)'};display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;align-items:center;gap:10px">
              <div style="width:44px;height:44px;border-radius:50%;background:var(--royal);border:2px solid #fff;overflow:hidden;display:flex;align-items:center;justify-content:center;flex:0 0 auto">
                ${c.foto ? `<img src="${esc(c.foto)}" alt="" style="width:100%;height:100%;object-fit:cover">` : `<b style="font-size:18px;color:#fff">${esc(c.nombre.charAt(0).toUpperCase())}</b>`}
              </div>
              <div style="min-width:0;flex:1">
                <span style="display:inline-block;padding:2px 8px;border-radius:99px;font-size:11.5px;font-weight:800;background:${c.esHoy ? '#F5C518;color:#061536' : '#8EC9FF;color:#061536'}">${c.esHoy ? '🎉 ¡CUMPLE HOY!' : (c.esManana ? '⏰ ¡MAÑANA!' : 'En ' + c.diasFaltan + ' días')}</span>
                ${c.esParticipante === false ? '<span style="display:inline-block;padding:2px 8px;border-radius:99px;font-size:11px;font-weight:800;background:#FEF3C7;color:#78350F;margin-left:4px">No participante</span>' : ''}
                <b style="display:block;font-size:15.5px;color:#fff;margin-top:2px">${esc(c.nombre)}</b>
                <span style="font-size:12.5px;color:#DCE7F8">📅 ${c.dia} de ${esc(c.mesNombre)}${c.edadCumple ? ' · Cumple ' + c.edadCumple + ' años' : ''} · ${esc(c.rolTxt)}</span>
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:2px">
              ${c.waUrl ? `<a class="btn btn-white btn-sm" style="min-height:32px;padding:0 10px;font-size:12px" target="_blank" rel="noopener" href="${esc(c.waUrl)}">📲 Felicitar por WhatsApp</a>` : ''}
              ${isCoordinatorOrMaster() ? `<button type="button" class="btn btn-sm" data-share-flyer-id="${esc(c.id || ('extra-' + (c.extraIdx !== undefined ? c.extraIdx : '')))}" style="min-height:32px;padding:0 12px;font-size:12px;font-weight:800;background:#F5C518;color:#061536;border:0;box-shadow:0 3px 10px rgba(245,197,24,0.35);cursor:pointer">🎉 Felicitar en el Grupo</button>` : ''}
              <a class="btn btn-sm" style="min-height:32px;padding:0 10px;font-size:12px;background:rgba(255,255,255,0.15);color:#fff;border:1.5px solid rgba(255,255,255,0.4)" target="_blank" rel="noopener" href="${esc(c.gcalUrl)}">📅 Recordar en Google</a>
            </div>
          </div>`).join('')}
        </div>`}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;align-items:center">
        <button type="button" class="chip" data-cum-mes="todos" aria-pressed="${cumpleMesFilter === 'todos'}" style="min-height:34px;padding:0 12px;font-size:13px">Todos los meses (${cumples.length})</button>
        ${MESES.map((mNom, mIdx) => {
          const cnt = cumples.filter((c) => c.mesIdx === mIdx).length;
          const cap = mNom.charAt(0).toUpperCase() + mNom.slice(1);
          return `<button type="button" class="chip" data-cum-mes="${mIdx}" aria-pressed="${String(cumpleMesFilter) === String(mIdx)}" style="min-height:34px;padding:0 12px;font-size:12.5px">${esc(cap)}${mIdx === curMonth ? ' ★' : ''} (${cnt})</button>`;
        }).join('')}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px;margin-bottom:22px">
        ${monthsToShow.map((mIdx) => {
          const mList = cumples.filter((c) => c.mesIdx === mIdx).sort((a, b) => a.dia - b.dia);
          const mCap = MESES[mIdx].charAt(0).toUpperCase() + MESES[mIdx].slice(1);
          const isCur = mIdx === curMonth;
          return `<div style="padding:14px 16px;border-radius:14px;background:#fff;border:${isCur ? '2px solid var(--royal)' : '1.5px solid var(--line)'};box-shadow:${isCur ? '0 8px 24px rgba(36,82,200,.12)' : 'none'}">
            <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;margin-bottom:10px;border-bottom:1.5px solid var(--mist)">
              <b style="font-size:16px;color:${isCur ? 'var(--royal)' : 'var(--navy)'}">📅 ${esc(mCap)} ${isCur ? '<span style="font-size:11.5px;padding:2px 8px;border-radius:99px;background:#E8F1FF;color:var(--royal);margin-left:4px">Mes actual</span>' : ''}</b>
              <span style="font-size:12.5px;font-weight:700;color:var(--muted)">${mList.length} cumple${mList.length === 1 ? '' : 's'}</span>
            </div>
            ${!mList.length ? `<p style="margin:0;font-size:13px;color:var(--muted)">Sin cumpleaños registrados en ${esc(MESES[mIdx])}.</p>` : `<div style="display:flex;flex-direction:column;gap:8px">
              ${mList.map((c) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:${c.esHoy ? '#FFF8E1' : 'var(--paper)'};border:1px solid ${c.esHoy ? '#F5C518' : 'var(--line)'}">
                <div style="display:flex;align-items:center;gap:10px;min-width:0">
                  <div style="width:36px;height:36px;border-radius:10px;background:${c.esHoy ? '#F5C518' : 'var(--navy)'};color:${c.esHoy ? '#061536' : '#fff'};display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:14px;line-height:1;flex:0 0 auto">
                    <span>${c.dia}</span>
                    <small style="font-size:9px;text-transform:uppercase;opacity:.85">${esc(c.mesNombre.slice(0, 3))}</small>
                  </div>
                  <div style="min-width:0">
                    <b style="display:block;font-size:14px;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.nombre)} ${c.esHoy ? '🎉' : ''}</b>
                    <span style="font-size:12px;color:var(--muted)">${esc(c.rolTxt)}${c.edadCumple ? ' · ' + c.edadCumple + ' años' : ''} ${c.esParticipante === false ? '<span style="display:inline-block;padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:800;background:#FEF3C7;color:#92400E;border:1px solid #F59E0B;margin-left:4px">No participante</span>' : ''}</span>
                  </div>
                </div>
                <div style="display:flex;gap:4px;flex:0 0 auto">
                  ${c.waUrl ? `<a class="btn btn-soft btn-sm" style="min-height:30px;padding:0 8px;font-size:12px" target="_blank" rel="noopener" href="${esc(c.waUrl)}" title="Felicitar por WhatsApp">📲</a>` : ''}
                  ${isCoordinatorOrMaster() ? `<button type="button" class="btn btn-soft btn-sm" data-share-flyer-id="${esc(c.id || ('extra-' + (c.extraIdx !== undefined ? c.extraIdx : '')))}" style="min-height:30px;padding:0 8px;font-size:12px;color:var(--royal);font-weight:800" title="Felicitar en el Grupo de WhatsApp (con foto)">🎉</button>` : ''}
                  <a class="btn btn-soft btn-sm" style="min-height:30px;padding:0 8px;font-size:12px" target="_blank" rel="noopener" href="${esc(c.gcalUrl)}" title="Guardar en Google Calendar">📅</a>
                  ${c.isExtra ? `<button type="button" class="btn btn-danger btn-sm" data-rm-cumple-extra="${c.extraIdx}" style="min-height:30px;padding:0 8px;font-size:12px" title="Quitar">✕</button>` : ''}
                </div>
              </div>`).join('')}
            </div>`}
          </div>`;
        }).join('')}
      </div>

      <div style="padding:16px 18px;border-radius:14px;background:#fff;border:1.5px solid var(--line)">
        <b style="display:block;font-size:15.5px;color:var(--navy);margin-bottom:4px">➕ Añadir cumpleaños manual (Sacerdotes, Hermanas, Asesores o Jóvenes sin planilla)</b>
        <p class="ehint" style="margin:0 0 12px">Los jóvenes que llenan su planilla aparecen arriba automáticamente. Usa este recuadro si quieres agregar además a alguien manualmente.</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end">
          <div class="fld" style="flex:2 1 180px"><label for="cum-new-nom">Nombre y Apellido</label><input id="cum-new-nom" type="text" placeholder="Ej.: P. Juan / Hna. María"></div>
          <div class="fld" style="flex:1 1 145px"><label for="cum-new-nac">Fecha de nacimiento</label><input id="cum-new-nac" type="date" style="min-height:46px;padding:0 10px;border-radius:10px;border:1.5px solid #B9C8E4;font-size:14.5px"></div>
          <div class="fld" style="flex:1 1 135px"><label for="cum-new-cel">Celular (opcional)</label><input id="cum-new-cel" type="tel" placeholder="0412-000-0000"></div>
          <div class="fld" style="flex:1 1 135px"><label for="cum-new-rol">Rol / Nota</label><input id="cum-new-rol" type="text" placeholder="Ej.: Sacerdote / Asesor"></div>
          <button type="button" class="btn btn-blue btn-sm" data-add-cumple-extra style="min-height:46px">+ Añadir</button>
        </div>
      </div>`;
  }

  if (tab === 'rol') return rolesTabHtml();
  if (tab === 'mur') {
    return `<p class="ehint">Aprueba o elimina los mensajes y peticiones de oración enviados en el muro de la página.</p>
      ${!allMensajes.length ? '<p class="body">No hay mensajes en el muro todavía.</p>' : allMensajes.map((m) => `<div class="pend"><p><b>${esc(m.nombre)}:</b> ${esc(m.texto)} <span style="display:inline-block;margin-left:8px;padding:2px 8px;border-radius:99px;font-size:12px;font-weight:700;background:${m.aprobado ? '#E4F5EA;color:#14532D' : '#FFF3CD;color:#7A5200'}">${m.aprobado ? 'Publicado' : 'Pendiente'}</span></p>${!m.aprobado ? `<button type="button" class="btn btn-blue btn-sm" data-aprob-msg="${esc(m.id)}">Aprobar</button>` : ''}<button type="button" class="btn btn-danger btn-sm" data-rm-msg="${esc(m.id)}">Borrar</button></div>`).join('')}`;
  }
  if (tab === 'apk') {
    const pkg = localStorage.getItem('juma-apk-pkg') || 'io.github.gabrielg739_prog.twa';
    const sha = localStorage.getItem('juma-apk-sha') || '';
    return `<p class="ehint"><b>¿Por qué salía la barra con la URL arriba en el teléfono?</b><br>1. Si abres la web desde Chrome y eliges <b>«Instalar aplicación / Agregar a pantalla de inicio»</b>, ya queda en pantalla completa automáticamente con la nueva configuración que acabamos de activar.<br>2. Si generaste un archivo <b>APK con PWABuilder o Bubblewrap</b>, Android exige verificar la firma <b>SHA-256</b> del APK en el archivo <code>.well-known/assetlinks.json</code> de tu GitHub para ocultar la barra de direcciones.</p>
      <div style="padding:18px;border-radius:14px;background:#fff;border:1.5px solid var(--line);display:flex;flex-direction:column;gap:14px">
        <div class="fld w"><label for="apk-pkg">Package Name de tu APK (en PWABuilder)</label><input id="apk-pkg" type="text" value="${esc(pkg)}" placeholder="io.github.gabrielg739_prog.twa"></div>
        <div class="fld w"><label for="apk-sha">Huella SHA-256 (aparece en el archivo assetlinks.json que descargaste con tu APK)</label><input id="apk-sha" type="text" value="${esc(sha)}" placeholder="Ej.: 14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5"></div>
        <div style="display:flex;flex-wrap:wrap;gap:10px">
          <button type="button" class="btn btn-blue btn-sm" data-save-assetlinks>Subir / Descargar assetlinks.json</button>
        </div>
      </div>`;
  }
  if (tab === 'enc') {
    const allSun = domingos(13, dr);
    const visSun = showAllSunEd ? allSun : allSun.slice(0, 4);
    const extras = (dr.encuentrosExtra || []).slice().sort((a, b) => String(a.fecha || '').localeCompare(String(b.fecha || '')));
    return `<p class="ehint"><b>Calendario de Encuentros (hasta 3 meses):</b> La página muestra una <b>base de 4 encuentros</b> y permite desplegar el resto de los 3 meses. Aquí puedes programar los domingos y también <b>añadir días que no sean domingo (lunes a sábado)</b>.</p>
      <div style="padding:18px;margin-bottom:20px;border-radius:14px;background:#fff;border:1.5px solid var(--royal)">
        <b style="display:block;font-size:16px;color:var(--navy);margin-bottom:6px">📅 Añadir día que no sea domingo (Lunes a Sábado · máx. 3 meses)</b>
        <p class="ehint" style="margin:0 0 12px">Úsalo para formaciones entre semana, sábados misioneros, convivencias o ensayos dentro de los próximos 3 meses.</p>
        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end">
          <div class="fld" style="flex:1 1 160px"><label for="new-extra-date">Fecha (máx. 3 meses)</label><input id="new-extra-date" type="date" min="${todayIso()}" max="${max3MonthsIso()}" value="${todayIso()}" style="min-height:46px;padding:0 12px;border-radius:10px;border:1.5px solid #B9C8E4;font-size:15px"></div>
          <div class="fld" style="flex:2 1 220px"><label for="new-extra-tema">Formación o actividad de ese día</label><input id="new-extra-tema" type="text" placeholder="Ej.: Sábado de formación / Misión / Ensayo"></div>
          <button type="button" class="btn btn-blue btn-sm" data-add-extra-day style="min-height:46px">+ Añadir día</button>
        </div>
        ${extras.length ? `<div style="margin-top:16px;display:flex;flex-direction:column;gap:10px">${extras.map((ex, i) => {
          const dt = new Date(ex.fecha + 'T00:00:00');
          const lbl = isNaN(dt.getTime()) ? ex.fecha : (DIAS_SEM[dt.getDay()] + ' ' + dt.getDate() + ' de ' + MESES[dt.getMonth()]);
          return `<div class="erow" style="margin:0;padding:12px;background:var(--paper)">
            ${fld(lbl + ' (' + ex.fecha.split('-').reverse().join('/') + ')', ex.tema || '', (v) => { dr.encuentrosExtra[i].tema = v; }, { ph: 'Tema o actividad del día' })}
            <button type="button" class="btn btn-danger btn-sm" data-rm-extra-day="${esc(ex.fecha)}">Quitar día</button>
          </div>`;
        }).join('')}</div>` : ''}
      </div>
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px">
        <b style="font-size:16px;color:var(--navy)">Domingos programados (${visSun.length} de ${allSun.length} domingos en 3 meses)</b>
        <button type="button" class="btn btn-soft btn-sm" data-toggle-sun-ed>${showAllSunEd ? 'Mostrar solo los 4 domingos base' : 'Ver y editar los 13 domingos (3 meses)'}</button>
      </div>
      ` + visSun.map((x) => `<div class="erow">${fld('Domingo ' + x.dia + ' de ' + x.mes, (dr.temas || {})[x.key] || '', (v) => { dr.temas = dr.temas || {}; dr.temas[x.key] = v; }, { ph: 'Tema del encuentro (opcional)' })}${chk('No habrá reunión', !!(dr.sinReunion || {})[x.key], (v) => { dr.sinReunion = dr.sinReunion || {}; dr.sinReunion[x.key] = v; })}</div>`).join('');
  }
  if (tab === 'dat') return '<p class="ehint"><b>Hora, lugar y ubicación en Google Maps:</b> Aparecen en la sección de domingos y en las notificaciones para que los jóvenes toquen «Cómo llegar en Google Maps» y se les abra la ruta en su teléfono. El aviso se muestra como una franja azul arriba de toda la página; déjalo vacío para quitarlo.</p><div style="display:flex;flex-wrap:wrap;gap:18px">' +
    fld('Hora de la reunión', dr.hora || '', (v) => { dr.hora = v; }, { w: 1, ph: 'Ej.: 3:00 p. m.' }) +
    fld('Lugar de la reunión (Nombre del sitio)', dr.lugar || '', (v) => { dr.lugar = v; }, { w: 1, ph: 'Ej.: Salón parroquial San Juan Bautista' }) +
    fld('Ubicación exacta de Google Maps (Enlace o Coordenadas)', dr.mapsUrl || '', (v) => { dr.mapsUrl = v; }, { w: 1, ph: 'Ej.: https://maps.app.goo.gl/… o 10.2871,-69.1623' }) +
    '<div class="w" style="flex:1 1 100%"><b style="font-size:15px">Números de WhatsApp que reciben las planillas</b><p class="ehint" style="margin:4px 0 0">Escríbelos como los marcas en Venezuela, por ejemplo 0412-054-5307. Deja vacío el que no uses.</p></div>' +
    waFields() +
    fld('Aviso en la parte de arriba de la página', dr.aviso || '', (v) => { dr.aviso = v; }, { w: 1, ph: 'Ej.: Este domingo la reunión será en el templo' }) +
    '</div>';
  if (tab === 'act') {
    dr.actividades = Array.isArray(dr.actividades) ? dr.actividades : [];
    while (dr.actividades.length < 4) dr.actividades.push({ t: '', f: '', d: '' });
    let h = `<p class="ehint"><b>Actividades de los próximos 3 meses (base de 4 visibles en la página):</b> Agrega retiros, campamentos, misiones, jornadas o formaciones especiales de cualquier día de la semana (lunes a domingo) hasta por 3 meses. En la página principal se muestran las primeras 4 como base y un botón para desplegar las demás.</p>
      <div style="margin-bottom:14px"><button type="button" class="btn btn-blue btn-sm" data-add-act>+ Añadir otra actividad (máx. 3 meses)</button></div>`;
    dr.actividades.forEach((act, i) => {
      const g = (k) => (dr.actividades[i] || {})[k] || '';
      const s = (k) => (v) => { dr.actividades[i] = Object.assign({ t: '', f: '', d: '' }, dr.actividades[i], { [k]: v }); };
      h += `<div class="erow">${fld('Actividad ' + (i + 1) + (i < 4 ? ' (Base)' : ' (3 meses)'), g('t'), s('t'), { ph: 'Ej.: Retiro espiritual / Misión' })}${fld('Día y fecha (cualquier día)', g('f'), s('f'), { ph: 'Ej.: Sábado 24 de octubre · 9:00 a. m.' })}${fld('Detalle', g('d'), s('d'), { w: 1 })}${dr.actividades.length > 4 ? `<button type="button" class="btn btn-danger btn-sm" data-rm-act="${i}">Quitar</button>` : ''}</div>`;
    });
    return h;
  }
  if (tab === 'for') {
    const fo = (dr.formacion || {})[String(fy)] || {}; const y = YEARS[fy];
    const s = (k) => (v) => { dr.formacion = dr.formacion || {}; dr.formacion[String(fy)] = Object.assign({}, dr.formacion[String(fy)], { [k]: v }); };
    return `<p class="ehint">Elige el año y cambia su título, su texto o la lista de temas (un tema por línea).</p><div class="etabs">${YEARS.map((x, i) => `<button type="button" class="etab" data-fy="${i}" aria-pressed="${i === fy}">${x.name}</button>`).join('')}</div><div style="display:flex;flex-wrap:wrap;gap:18px">${fld('Título', fo.title != null ? fo.title : y.title, s('title'), { w: 1 })}${fld('Texto', fo.text != null ? fo.text : y.text, s('text'), { w: 1, area: 1 })}${fld('Temas (uno por línea)', fo.topicsText != null ? fo.topicsText : y.topics.map((t) => t.t).join('\n'), s('topicsText'), { w: 1, area: 1, rows: 10 })}</div>`;
  }
  if (tab === 'nov') {
    return `<p class="ehint"><b>Noticias de JUMA (disponible para Cuenta Maestra y Coordinadores):</b> Publica todas las noticias que quieras subiendo un <b>video directo desde tu teléfono</b>, una <b>foto</b> o un enlace de YouTube. Cada publicación muestra el texto corto debajo del video, el botón <b>«Ver más ▾»</b> estilo TikTok y el botón para <b>compartir por WhatsApp</b>.</p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:14px">
        <button type="button" class="btn btn-blue" data-newpost>+ Nueva noticia / publicación</button>
        ${edBusy ? `<span style="font-size:14.5px;font-weight:800;color:var(--royal)" id="ed-up-status">${esc(edUploadMsg || 'Subiendo archivo…')}</span>` : ''}
      </div>` + (dr.posts || []).map((p, i) => {
        const hasVid = !!p.video;
        const isCloudVid = hasVid && String(p.video).startsWith('juma-vid:');
        return `<div class="erow" style="flex-direction:column;align-items:stretch;background:#fff;padding:18px;border-radius:14px;border:1.5px solid var(--line);margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:4px">
            <b style="font-size:15px;color:var(--royal)">📰 Publicación #${i + 1} ${i === 0 ? '(Más reciente)' : ''}</b>
            <button type="button" class="btn btn-danger btn-sm" data-rmpost="${i}">Borrar publicación</button>
          </div>
          ${fld('Texto corto principal (aparece debajo del video/foto)', p.t || '', (v) => { dr.posts[i].t = v; }, { w: 1, ph: 'Ej.: ¡Los dobletes no siempre son de catástrofes, esta vez venimos con uno de puro AMOR y CONSOLACIÓN! ❤️🔥✨' })}
          ${fld('Texto completo al tocar «Ver más ▾» (estilo TikTok)', p.x || '', (v) => { dr.posts[i].x = v; }, { w: 1, area: 1, rows: 5, ph: 'Escribe aquí la información completa, ruta, fecha, hora…' })}
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:var(--paper);border:1px solid var(--line)">
            <label class="btn btn-blue btn-sm" style="cursor:pointer;position:relative">
              ${ic('play')}<span>${hasVid ? 'Cambiar video del teléfono' : 'Subir video del teléfono'}</span>
              <input type="file" accept="video/*" data-up="video" data-i="${i}" style="position:absolute;width:1px;height:1px;opacity:0">
            </label>
            ${hasVid ? `<span style="font-size:13.5px;font-weight:800;color:#14532D;background:#E4F5EA;padding:5px 12px;border-radius:99px">✔ Video cargado ${isCloudVid ? '(Nube JUMA)' : ''}</span><button type="button" class="btn btn-soft btn-sm" data-rmvid="${i}">Quitar video</button>` : '<span style="font-size:13.5px;color:var(--muted)">Sin video</span>'}
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-left:auto">
              <label class="btn btn-soft btn-sm" style="cursor:pointer;position:relative" title="Tomar foto con la cámara">
                ${ic('camera')}<span>Tomar foto</span>
                <input type="file" accept="image/*" capture="environment" data-up="foto" data-i="${i}" style="position:absolute;width:1px;height:1px;opacity:0">
              </label>
              <label class="btn btn-soft btn-sm" style="cursor:pointer;position:relative" title="Elegir foto de la galería">
                ${ic('image')}<span>${p.foto ? 'Cambiar foto' : 'Elegir de galería'}</span>
                <input type="file" accept="image/*" data-up="foto" data-i="${i}" style="position:absolute;width:1px;height:1px;opacity:0">
              </label>
              ${p.foto ? `<div style="display:flex;align-items:center;gap:6px"><img class="ethumb" src="${esc(p.foto)}" alt="" style="width:44px;height:44px;border-radius:8px;object-fit:cover;border:1.5px solid var(--royal)"><span style="font-size:12.5px;font-weight:800;color:#14532D">✔ Foto lista</span><button type="button" class="btn btn-soft btn-sm" data-rmfoto="${i}">Quitar</button></div>` : ''}
            </div>
          </div>
          ${!isCloudVid ? fld('O pega un enlace de YouTube / ruta de video (opcional)', p.video || '', (v) => { dr.posts[i].video = v; }, { w: 1, ph: 'https://youtu.be/… o img/mi-video.mp4' }) : ''}
        </div>`;
      }).join('');
  }
  if (tab === 'fot') {
    const items = galItems(dr); const ocultas = new Set(dr.ocultas || []); const pies = dr.pies || {};
    const rows = items.map((it, n) => {
      const off = it.kind === 'fija' && ocultas.has(it.key);
      const cap = it.kind === 'fija' ? (pies[it.key] != null ? pies[it.key] : it.cap) : it.cap;
      const set = it.kind === 'fija' ? (v) => { dr.pies = dr.pies || {}; dr.pies[it.key] = v; } : (v) => { dr.galeria[it.idx].cap = v; };
      const quitar = it.kind === 'fija' ? `<button type="button" class="btn btn-soft btn-sm" data-hidefija="${n}">${off ? 'Mostrar' : 'Quitar'}</button>` : `<button type="button" class="btn btn-soft btn-sm" data-rmgal="${it.idx}">Borrar</button>`;
      return `<div class="erow" style="${off ? 'opacity:.5' : ''}"><div style="display:flex;flex-direction:column;align-items:center;gap:4px;flex:0 0 auto"><span style="font-weight:800;font-size:14px;color:var(--royal)">${n + 1}</span><button type="button" class="btn btn-soft btn-sm" data-mv="${n}" data-d="-1" aria-label="Subir" ${n === 0 ? 'disabled' : ''}>↑</button><button type="button" class="btn btn-soft btn-sm" data-mv="${n}" data-d="1" aria-label="Bajar" ${n === items.length - 1 ? 'disabled' : ''}>↓</button></div><img class="ethumb" src="${esc(it.src)}" alt="" loading="lazy">${fld(off ? 'Oculta (no se ve en la página)' : (it.kind === 'nueva' ? 'Foto nueva · pie de foto' : 'Pie de foto'), cap, set)}<div style="display:flex;flex-direction:column;gap:6px">${quitar}<button type="button" class="btn btn-soft btn-sm" data-top="${n}" ${n === 0 ? 'disabled' : ''}>Al inicio</button></div></div>`;
    }).join('');
    return `<p class="ehint">Agrega fotos, cambia su pie, quítalas o muévelas con las flechas ↑ ↓ (o «Al inicio»). El número es su lugar en la galería. Las fotos que quitas no se borran: puedes volver a mostrarlas.</p><label class="btn btn-blue" style="cursor:pointer;position:relative">Agregar fotos nuevas<input type="file" accept="image/*" multiple data-up="gal" style="position:absolute;width:1px;height:1px;opacity:0"></label>${edBusy ? '<p class="ehint" style="margin-top:12px">Preparando las fotos…</p>' : ''}<h3 class="h-display" style="font-size:22px;margin:22px 0 4px">Fotos de la galería (${items.length})</h3>${rows}`;
  }
  if (tab === 'tes') return `<p class="ehint">Escribe experiencias de jóvenes, familias o misioneros. Se muestran en la sección «Experiencias que nos marcaron». Si no hay ninguna, la sección no aparece.</p><button type="button" class="btn btn-blue" data-newtes>Nuevo testimonio</button>${edBusy ? '<p class="ehint" style="margin-top:12px">Preparando la foto…</p>' : ''}` + (dr.testimonios || []).map((x, i) => `<div class="erow" style="flex-direction:column;align-items:stretch">${fld('Nombre', x.n || '', (v) => { dr.testimonios[i].n = v; }, { w: 1, ph: 'Ej.: María Pérez' })}${fld('¿Quién es? (opcional)', x.r || '', (v) => { dr.testimonios[i].r = v; }, { w: 1, ph: 'Ej.: joven de 2.º año, mamá de un misionero' })}${fld('Testimonio', x.x || '', (v) => { dr.testimonios[i].x = v; }, { w: 1, area: 1, rows: 4 })}<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px"><label class="btn btn-soft btn-sm" style="cursor:pointer;position:relative">Elegir foto<input type="file" accept="image/*" data-up="tes" data-i="${i}" style="position:absolute;width:1px;height:1px;opacity:0"></label>${x.foto ? `<img class="ethumb" src="${esc(x.foto)}" alt="">` : '<span style="font-size:14px;color:var(--muted)">Sin foto</span>'}<button type="button" class="btn btn-soft btn-sm" data-rmtes="${i}" style="margin-left:auto">Quitar</button></div></div>`).join('');
  if (tab === 'pub') {
    const on = !!ghToken();
    return `<p class="ehint">${on ? '<b style="color:#17824A">✔ Conectado a GitHub y Firebase.</b> Al pulsar <b>Publicar cambios</b>, se actualiza en Firebase al instante y también se sube a tu repositorio de GitHub.' : '<b>Firebase ya está conectado</b> (los cambios se guardan en tiempo real). Además, si conectas tu llave de GitHub aquí, el botón también actualizará el archivo <code>contenido.json</code> en tu repositorio.'}</p>
<ol class="ehint" style="padding-left:20px;line-height:1.7">
<li>Abre <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener"><b>este enlace</b></a> (con tu cuenta de GitHub abierta).</li>
<li>En <b>Token name</b> escribe <b>juma</b>. En <b>Expiration</b> elige la fecha más lejana que te deje.</li>
<li>En <b>Repository access</b> marca <b>Only select repositories</b> y elige <b>${esc(GH.repo)}</b>.</li>
<li>En <b>Permissions</b> → <b>Repository permissions</b> → <b>Contents</b>, elige <b>Read and write</b>.</li>
<li>Abajo pulsa <b>Generate token</b> y copia el código que empieza con <b>github_pat_</b>.</li>
<li>Pégalo aquí y pulsa <b>Conectar</b>.</li></ol>
<div class="fld w"><label for="gh-tok">Llave de GitHub</label><input id="gh-tok" type="password" autocomplete="off" placeholder="github_pat_…"></div>
<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:14px"><button type="button" class="btn btn-blue" data-ghsave>${ghState === 'busy' ? 'Probando…' : 'Conectar'}</button>${on ? '<button type="button" class="btn btn-soft" data-ghdel>Desconectar este dispositivo</button>' : ''}</div>
${ghMsg ? `<p class="ehint" role="status" style="margin-top:12px;font-weight:700">${esc(ghMsg)}</p>` : ''}`;
  }
  return '';
}
function waFields() {
  const cur = String(dr.whatsapp != null ? dr.whatsapp : '0412-054-5307, 0412-566-7767').split(/[,;\n]+/).map((x) => x.trim());
  let h = '';
  for (let i = 0; i < 4; i++) h += fld('WhatsApp ' + (i + 1), cur[i] || '', (v) => { const a = String(dr.whatsapp != null ? dr.whatsapp : '0412-054-5307, 0412-566-7767').split(/[,;\n]+/).map((x) => x.trim()); while (a.length < 4) a.push(''); a[i] = v.trim(); dr.whatsapp = a.filter(Boolean).join(', '); }, { ph: i === 0 ? '0412-054-5307' : '' });
  return h;
}
function editorHtml() {
  const ok = edOk ? `<div class="eok" role="status" style="line-height:1.55">${edOk}</div>` : '';
  const warn = draftWarn ? '<p class="ehint" style="color:#8A1C1C">El borrador es muy grande para guardarse en este navegador. Pulsa Publicar cambios para guardarlo.</p>' : '';
  return `<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="ed-t" id="ed-ov"><div class="sheet" style="max-width:940px">${sheetHead('Acceso Maestro y Coordinadores · JUMA Duaca', 'Panel Maestro y Editor', 'ed-t')}<div style="padding:clamp(22px,4vw,40px)"><div class="etabs" role="group" aria-label="Secciones del panel maestro">${getTabs().map(([k, t]) => `<button type="button" class="etab" data-tab="${k}" aria-pressed="${k === tab}">${t}</button>`).join('')}</div><div id="ed-body">${editorBody()}</div>${warn}${edErr ? `<p role="alert" style="margin:20px 0 0;padding:14px 18px;border-radius:10px;background:#FCE8E7;color:#8A1C1C;font-size:15px;font-weight:700">${esc(edErr)}</p>` : ''}${ok}<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:28px"><button type="button" class="btn btn-danger btn-sm" data-lock-master>Salir del Modo Editor</button><div style="display:flex;flex-wrap:wrap;gap:10px"><button type="button" class="btn btn-soft" data-discard>Descartar borrador</button><button type="button" class="btn btn-soft" data-close>Cerrar</button><button type="button" class="btn btn-blue" data-save ${edBusy ? 'disabled' : ''}>${edBusy ? 'Publicando…' : 'Publicar cambios'}</button></div></div></div></div></div>`;
}
function repaintEd() { const sc = $('#ed-ov'); const top = sc ? sc.scrollTop : 0; modalRoot.innerHTML = editorHtml(); const o = $('#ed-ov'); if (o) { o.style.animation = 'none'; $('.sheet', o).style.animation = 'none'; o.scrollTop = top; } }
function cleanContent(src) {
  const c = clone(src);
  c.actividades = (c.actividades || []).filter((a) => a && String(a.t || '').trim()).slice(0, 24);
  c.encuentrosExtra = (c.encuentrosExtra || []).filter((e) => e && e.fecha && e.fecha <= max3MonthsIso());
  c.cumpleanosExtra = (c.cumpleanosExtra || []).filter((x) => x && String(x.nombre || '').trim() && String(x.nac || '').trim());
  c.cumpleanosMensaje = typeof src.cumpleanosMensaje === 'string' ? src.cumpleanosMensaje.trim() : (cfg.cumpleanosMensaje || '');
  c.posts = (c.posts || []).filter((p) => p && (String(p.t || '').trim() || String(p.x || '').trim() || p.video || p.foto)).slice(0, 25);
  c.galeria = (c.galeria || []).filter((g) => g && g.url);
  c.testimonios = (c.testimonios || []).filter((x) => x && String(x.x || '').trim());
  if (c.orden) { const ok = new Set(GAL_FIJA.map((g) => g.src).concat(c.galeria.map((g) => g.url))); c.orden = c.orden.filter((k) => ok.has(k)); }
  delete c._dirty;
  return c;
}
function galItems(d) {
  const base = GAL_FIJA.map((g) => ({ key: g.src, src: g.src, cap: g.cap, kind: 'fija' }))
    .concat((d.galeria || []).map((g, idx) => ({ key: g.url, src: g.url, cap: g.cap || '', kind: 'nueva', idx })));
  const pos = new Map((d.orden || []).map((k, i) => [k, i]));
  return base.map((x, i) => Object.assign(x, { p: pos.has(x.key) ? pos.get(x.key) : 1e6 + i })).sort((a, b) => a.p - b.p);
}
let previewTimer = 0;
function touch() {
  edOk = '';
  clearTimeout(previewTimer);
  dr._dirty = true;
  previewTimer = setTimeout(() => { draftWarn = !writeDraft(dr); cfg = cleanContent(dr); renderAll(); }, 350);
}
function showFab() { $('#fab-edit').classList.remove('hide'); syncFab(); }
/* Marca en <body> si el botón «Editar página» está a la vista (para acomodar lo que flota) */
function syncFab() { const f = $('#fab-edit'); document.body.classList.toggle('con-fab', !!(f && !f.classList.contains('hide'))); }
async function openEditor() {
  if (ghToken()) { try { const f = await ghGet('contenido.json'); if (f && f.content) { const c = JSON.parse(dec64(f.content)); if (String(c.actualizado || '') >= String(pub.actualizado || '')) pub = c; } } catch (e) {} }
  dr = clone(pickDraft() || cfg || pub);
  dr.posts = getPostsList(dr);
  edErr = ''; edOk = ''; draftWarn = false;
  if (!qrTema) qrTema = defaultTemaDelDia(qrDate);
  openModal(editorHtml());
  await loadAdminData();
  if ($('#ed-t')) repaintEd();
}
$('#fab-edit').addEventListener('click', openEditor);
async function shrinkToDataUrl(file, maxDim = 960, quality = 0.82) {
  try {
    if (typeof createImageBitmap === 'function') {
      const bmp = await createImageBitmap(file);
      const k = Math.min(1, maxDim / Math.max(bmp.width, bmp.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(bmp.width * k);
      cv.height = Math.round(bmp.height * k);
      cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
      return cv.toDataURL('image/jpeg', quality);
    }
  } catch (e) {}
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const k = Math.min(1, maxDim / Math.max(w, h));
        const cv = document.createElement('canvas');
        cv.width = Math.round(w * k);
        cv.height = Math.round(h * k);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        resolve(cv.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(reader.result);
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
let edUploadMsg = '';
async function uploadVideoToCloud(file, onProgress) {
  if (!file) throw new Error('Selecciona un archivo de video.');
  const maxBytes = 25 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error('El video supera los 25 MB permitidos. Prueba con un video más corto o enviado por WhatsApp.');
  }
  const buf = await file.arrayBuffer();
  const u8 = new Uint8Array(buf);
  const vidId = Date.now() + '-' + Math.random().toString(36).slice(2, 7);
  const mime = file.type || 'video/mp4';

  /* Si tiene llave de GitHub activa en este dispositivo, también lo sube como archivo directo .mp4 */
  if (ghToken()) {
    try {
      if (onProgress) onProgress('⏳ Subiendo video directo a GitHub…');
      const ghFilePath = 'img/subidas/video-' + vidId + '.mp4';
      await ghPut(ghFilePath, u8ToB64(u8), null, 'Sube video de noticia desde la app');
      const blob = new Blob([u8], { type: mime });
      if ('File' in globalThis) postVideoFileCache.set(ghFilePath, new File([blob], file.name || 'Noticia-JUMA.mp4', { type: mime }));
      return ghFilePath;
    } catch (e) {}
  }

  if (!fb || !fb.db) {
    throw new Error('Esperando conexión con la nube de Firebase. Intenta de nuevo en unos segundos.');
  }
  if (!coordUI()) {
    throw new Error('Para subir videos a la nube inicia sesión como coordinador, o conecta la llave de GitHub en la pestaña «GitHub».');
  }
  const chunkSize = 524288; /* 512 KB por bloque (~683 KB en base64, dentro del límite de 1 MB de Firestore) */
  const totalChunks = Math.ceil(u8.length / chunkSize);
  const batchSize = 3;
  for (let start = 0; start < totalChunks; start += batchSize) {
    const end = Math.min(totalChunks, start + batchSize);
    const tasks = [];
    for (let c = start; c < end; c++) {
      const slice = u8.subarray(c * chunkSize, Math.min(u8.length, (c + 1) * chunkSize));
      const b64 = u8ToB64(slice);
      tasks.push(fb.setDoc(fb.doc(fb.db, 'site', `vid_${vidId}_${c}`), { d: b64, i: c }));
    }
    await Promise.all(tasks);
    const pct = Math.round((end / totalChunks) * 100);
    if (onProgress) onProgress(`⏳ Subiendo video a la nube de JUMA… ${pct}%`);
  }
  await fb.setDoc(fb.doc(fb.db, 'site', 'vid_' + vidId), {
    id: vidId,
    mime,
    size: u8.length,
    chunks: totalChunks,
    name: file.name || 'Noticia-JUMA.mp4',
    creado: new Date().toISOString()
  });

  const vidRef = 'juma-vid:' + vidId;
  const blob = new Blob([u8], { type: mime });
  const localUrl = URL.createObjectURL(blob);
  postVideoBlobUrlCache.set(vidRef, localUrl);
  if ('File' in globalThis) {
    postVideoFileCache.set(vidRef, new File([blob], file.name || 'Noticia-JUMA.mp4', { type: mime }));
  }
  try {
    if ('caches' in globalThis) {
      const cacheKey = 'https://juma.local/cloud-video/' + encodeURIComponent(vidId);
      const c = await caches.open('juma-cloud-videos-v1');
      await c.put(cacheKey, new Response(blob, { headers: { 'Content-Type': mime } }));
    }
  } catch (e) {}
  return vidRef;
}
modalRoot.addEventListener('input', (e) => {
  if (e.target.id === 'ins-search') { insQuery = e.target.value; const pos = e.target.selectionStart; repaintEd(); const inp = $('#ins-search'); if (inp) { inp.focus(); try { inp.setSelectionRange(pos, pos); } catch (x) {} } return; }
  if (e.target.id === 'qr-tema-in') { qrTema = e.target.value; return; }
  if (e.target.id === 'cumple-msg-custom') { dr.cumpleanosMensaje = e.target.value; touch(); return; }
  const id = e.target.dataset && e.target.dataset.ed; if (id && setters.has(id)) { setters.get(id)(e.target.value); touch(); }
});
modalRoot.addEventListener('change', async (e) => {
  const t = e.target; const c = t.dataset && t.dataset.edc;
  if (t.id === 'qr-date-in') { qrDate = t.value || todayIso(); qrTema = defaultTemaDelDia(qrDate); repaintEd(); return; }
  if (t.id === 'qr-tipo-in') { qrTipo = t.value || 'Formación'; return; }
  if (t.id === 'qr-file-in' && t.files && t.files[0]) { await scanQrFromImageFile(t.files[0]); return; }
  if (c && setters.has(c)) { setters.get(c)(t.checked); touch(); return; }
  const kind = t.dataset && t.dataset.up; if (!kind || !t.files || !t.files.length) return;
  const files = Array.from(t.files); const i = +t.dataset.i;
  edBusy = true; edErr = ''; edUploadMsg = kind === 'video' ? '⏳ Preparando video del teléfono…' : '⏳ Preparando foto…'; repaintEd();
  try {
    if (kind === 'video') {
      const f = files[0];
      const vidRef = await uploadVideoToCloud(f, (msg) => {
        edUploadMsg = msg;
        const stEl = $('#ed-up-status');
        if (stEl) stEl.textContent = msg;
      });
      dr.posts[i].video = vidRef;
      edOk = '<b>✔ ¡Video cargado desde tu teléfono!</b> Ahora pulsa <b>«Publicar cambios»</b> abajo para que aparezca en todos los teléfonos.';
    } else {
      for (const f of files) {
        const url = await shrinkToDataUrl(f);
        if (kind === 'gal') dr.galeria = (dr.galeria || []).concat([{ url, cap: '' }]);
        else if (kind === 'foto') {
          dr.posts[i].foto = url;
          try {
            const fObj = new File([f], f.name || 'Noticia-JUMA.jpg', { type: f.type || 'image/jpeg' });
            if (dr.posts[i].id) postMediaFileCache.set(dr.posts[i].id, fObj);
            postMediaFileCache.set(url, fObj);
          } catch (e) {}
        }
        else if (kind === 'tes') dr.testimonios[i].foto = url;
      }
    }
  } catch (x) {
    edErr = (x && x.message) || (kind === 'video' ? 'No se pudo subir el video. Intenta con un video más corto.' : 'No se pudo leer la foto. Prueba con otra imagen (JPG o PNG).');
  }
  edBusy = false; edUploadMsg = ''; touch(); repaintEd();
});
modalRoot.addEventListener('click', async (e) => {
  if (!$('#ed-t')) return; const t = e.target;
  const q = (s) => t.closest(s);
  if (q('[data-tab]')) { tab = q('[data-tab]').dataset.tab; edErr = ''; edOk = ''; repaintEd(); return; }
  if (q('[data-go-qr-tab]')) { tab = 'qr'; edErr = ''; edOk = ''; repaintEd(); return; }
  if (q('[data-cum-mes]')) { cumpleMesFilter = q('[data-cum-mes]').dataset.cumMes; repaintEd(); return; }
  if (q('[data-test-cumple-anim]')) {
    checkBirthdayCelebration(true, (myProfile && myProfile.nombre) ? myProfile : { nombre: 'Misionero JUMA', foto: 'img/new-chicas-capilla.jpg' });
    return;
  }
  if (q('[data-save-cumple-msg]')) {
    const val = (($('#cumple-msg-custom') || {}).value || '').trim();
    if (val) {
      dr.cumpleanosMensaje = val;
      touch();
      edOk = '✔ Mensaje de felicitación guardado en borrador. Pulsa «Publicar cambios» para guardarlo en la nube.';
      repaintEd();
    }
    return;
  }
  if (q('[data-add-cumple-extra]')) {
    const nom = (($('#cum-new-nom') || {}).value || '').trim();
    const nac = (($('#cum-new-nac') || {}).value || '').trim();
    const cel = (($('#cum-new-cel') || {}).value || '').trim();
    const rol = (($('#cum-new-rol') || {}).value || '').trim() || 'Miembro JUMA';
    if (!nom || !nac) { edErr = 'Escribe el nombre y selecciona la fecha de nacimiento.'; repaintEd(); return; }
    dr.cumpleanosExtra = Array.isArray(dr.cumpleanosExtra) ? dr.cumpleanosExtra : [];
    dr.cumpleanosExtra.push({ nombre: nom, nac, celular: cel, rol });
    edErr = ''; edOk = '✔ Cumpleaños añadido al calendario. Pulsa «Publicar cambios» para guardarlo en la nube.';
    touch(); repaintEd(); return;
  }
  if (q('[data-rm-cumple-extra]')) {
    const idxRm = +q('[data-rm-cumple-extra]').dataset.rmCumpleExtra;
    if (Array.isArray(dr.cumpleanosExtra)) dr.cumpleanosExtra.splice(idxRm, 1);
    touch(); repaintEd(); return;
  }
  if (q('[data-filter-rol]')) { insRoleFilter = q('[data-filter-rol]').dataset.filterRol; repaintEd(); return; }
  if (q('[data-add-rol]')) {
    edErr = ''; edOk = '';
    const em = (($('#rol-new-email') || {}).value || '').trim().toLowerCase();
    const nom = (($('#rol-new-nombre') || {}).value || '').trim();
    const rol = (($('#rol-new-rol') || {}).value || 'coordinador');
    if (await guardarRol(em, rol, nom)) edOk = `✔ <b>${esc(em)}</b> ahora es <b>${esc(roleLabel(rol))}</b>. Debe iniciar sesión con ese correo (verificado) para activar sus permisos.`;
    repaintEd(); return;
  }
  if (q('[data-rm-rol]')) {
    edErr = ''; edOk = '';
    const em = q('[data-rm-rol]').dataset.rmRol;
    if (!confirm('¿Quitar los permisos de coordinación a ' + em + '? Su planilla y sus datos no se borran.')) return;
    if (await quitarRol(em)) edOk = '✔ Se quitaron los permisos de ' + esc(em) + '.';
    repaintEd(); return;
  }
  if (q('[data-set-rol]')) {
    const b = q('[data-set-rol]');
    await cambiarRolInscrito(b.dataset.setRol, b.dataset.rol);
    return;
  }
  if (q('[data-start-qr-cam]')) { await startQrCamera(); return; }
  if (q('[data-stop-qr-cam]')) { stopQrCamera(); qrStatusMsg = ''; repaintEd(); return; }
  if (q('[data-pick-qr-enc]')) {
    const b = q('[data-pick-qr-enc]');
    qrDate = b.dataset.pickQrEnc || todayIso();
    qrTema = b.dataset.pickQrTema || 'Formación JUMA';
    qrTipo = 'Formación';
    repaintEd(); return;
  }
  if (q('[data-pick-qr-act]')) {
    qrTema = q('[data-pick-qr-act]').dataset.pickQrAct || 'Actividad JUMA';
    qrTipo = 'Actividad especial';
    repaintEd(); return;
  }
  if (q('[data-toggle-asis]')) {
    const uidTarget = q('[data-toggle-asis]').dataset.toggleAsis;
    const temaActual = qrTema || defaultTemaDelDia(qrDate);
    const rec = allInscripciones.find((x) => x && (x.id === uidTarget || x.uid === uidTarget));
    const present = rec && (rec.asistencias || []).some((a) => a && a.fecha === qrDate && String(a.titulo || '').toLowerCase() === temaActual.toLowerCase());
    if (present) {
      await quitarAsistencia(uidTarget, qrDate + '__' + temaActual.toLowerCase());
      qrStatusKind = 'ok'; qrStatusMsg = 'Se quitó la asistencia de ' + (rec.nombre || 'participante') + '.';
    } else {
      const r = await registrarAsistencia('JUMA:' + uidTarget, qrDate, temaActual, qrTipo);
      qrStatusKind = r.ok ? 'ok' : 'err'; qrStatusMsg = r.msg;
    }
    repaintEd(); return;
  }
  if (q('[data-mark-today]')) {
    const uidTarget = q('[data-mark-today]').dataset.markToday;
    const r = await registrarAsistencia('JUMA:' + uidTarget, todayIso(), defaultTemaDelDia(todayIso()), 'Formación');
    edOk = esc(r.msg);
    repaintEd(); return;
  }
  if (q('[data-rm-asis]')) {
    const b = q('[data-rm-asis]');
    await quitarAsistencia(b.dataset.rmAsis, b.dataset.akey);
    return;
  }
  if (q('[data-toggle-sun-ed]')) { showAllSunEd = !showAllSunEd; repaintEd(); return; }
  if (q('[data-add-extra-day]')) {
    const fIn = ($('#new-extra-date') || {}).value || '';
    const tIn = (($('#new-extra-tema') || {}).value || '').trim();
    if (!fIn) { edErr = 'Selecciona la fecha del encuentro o actividad.'; repaintEd(); return; }
    if (fIn < todayIso() || fIn > max3MonthsIso()) { edErr = 'La fecha debe estar dentro de un rango máximo de 3 meses a partir de hoy.'; repaintEd(); return; }
    dr.encuentrosExtra = (dr.encuentrosExtra || []).filter((x) => x && x.fecha !== fIn);
    dr.encuentrosExtra.push({ fecha: fIn, tema: tIn || 'Encuentro / Formación JUMA' });
    edErr = ''; edOk = '✔ Día añadido al calendario de los próximos 3 meses. Pulsa «Publicar cambios» para guardarlo.';
    touch(); repaintEd(); return;
  }
  if (q('[data-rm-extra-day]')) {
    const fRm = q('[data-rm-extra-day]').dataset.rmExtraDay;
    dr.encuentrosExtra = (dr.encuentrosExtra || []).filter((x) => x && x.fecha !== fRm);
    touch(); repaintEd(); return;
  }
  if (q('[data-add-act]')) {
    dr.actividades = Array.isArray(dr.actividades) ? dr.actividades : [];
    if (dr.actividades.length >= 24) { edErr = 'Puedes programar hasta un máximo de 3 meses de actividades (24 actividades).'; repaintEd(); return; }
    dr.actividades.push({ t: '', f: '', d: '' });
    touch(); repaintEd(); return;
  }
  if (q('[data-rm-act]')) {
    const idxRm = +q('[data-rm-act]').dataset.rmAct;
    if (Array.isArray(dr.actividades)) dr.actividades.splice(idxRm, 1);
    touch(); repaintEd(); return;
  }
  if (q('[data-fy]')) { fy = +q('[data-fy]').dataset.fy; repaintEd(); return; }
  if (q('[data-export-csv]')) { exportInscripcionesCsv(); return; }
  if (q('[data-reload-ins]')) { await loadAdminData(); repaintEd(); return; }
  if (q('[data-dl-ins]')) {
    const qStr = insQuery.trim().toLowerCase();
    const list = allInscripciones.filter((x) => (insRoleFilter === 'todos' || rolEtiqueta(x) === insRoleFilter) && (!qStr || JSON.stringify(x).toLowerCase().includes(qStr)));
    const item = list[+q('[data-dl-ins]').dataset.dlIns];
    if (item && item.datos) downloadPlanillaHtml(item.datos, item);
    return;
  }
  if (q('[data-rm-ins]')) {
    if (!isMasterAccount()) return;
    const id = q('[data-rm-ins]').dataset.rmIns;
    if (!confirm('¿Borrar esta planilla de inscripción? Esta acción no se puede deshacer.')) return;
    try { if (fb && fb.db) await withTimeout(fb.deleteDoc(fb.doc(fb.db, 'inscripciones', id)), 4000); } catch (x) {}
    await loadAdminData(); repaintEd(); return;
  }
  if (q('[data-aprob-msg]')) {
    const id = q('[data-aprob-msg]').dataset.aprobMsg;
    try { if (fb && fb.db) await withTimeout(fb.updateDoc(fb.doc(fb.db, 'mensajes', id), { aprobado: true }), 4000); } catch (x) {}
    await loadAdminData(); loadMuro(); repaintEd(); return;
  }
  if (q('[data-rm-msg]')) {
    const id = q('[data-rm-msg]').dataset.rmMsg;
    try { if (fb && fb.db) await withTimeout(fb.deleteDoc(fb.doc(fb.db, 'mensajes', id)), 4000); } catch (x) {}
    await loadAdminData(); loadMuro(); repaintEd(); return;
  }
  if (q('[data-save-assetlinks]')) {
    const pkg = (($('#apk-pkg') || {}).value || 'io.github.gabrielg739_prog.twa').trim();
    const sha = (($('#apk-sha') || {}).value || '').trim();
    if (!sha) { edErr = 'Pega la huella SHA-256 de tu APK primero.'; repaintEd(); return; }
    try { localStorage.setItem('juma-apk-pkg', pkg); localStorage.setItem('juma-apk-sha', sha); } catch (x) {}
    const json = JSON.stringify([{ relation: ['delegate_permission/common.handle_all_urls'], target: { namespace: 'android_app', package_name: pkg, sha256_cert_fingerprints: [sha] } }], null, 2);
    if (ghToken()) {
      edBusy = true; edErr = ''; repaintEd();
      try {
        const cur = await ghGet('.well-known/assetlinks.json');
        await ghPut('.well-known/assetlinks.json', enc64(json), cur && cur.sha, 'Configura assetlinks.json para APK sin barra de URL');
        const nj = await ghGet('.nojekyll');
        if (!nj) await ghPut('.nojekyll', enc64('\n'), null, 'Agrega .nojekyll para servir .well-known');
        edOk = '<b>¡Listo!</b> Se subió <code>.well-known/assetlinks.json</code> y <code>.nojekyll</code> a tu GitHub. En 2 minutos tu APK abrirá sin barra de URL.';
      } catch (x) { edErr = 'No se pudo subir a GitHub. Se descargará el archivo para que lo subas.'; }
      edBusy = false; repaintEd();
    } else {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' })); a.download = 'assetlinks.json'; a.click();
      edOk = 'Se descargó <b>assetlinks.json</b>. Colócalo dentro de la carpeta <code>.well-known/</code> en tu repositorio de GitHub.';
      repaintEd();
    }
    return;
  }
  if (q('[data-lock-master]')) {
    stopQrCamera();
    try { sessionStorage.removeItem('juma-ed'); } catch (x) {}
    if (!coordUI()) $('#fab-edit').classList.add('hide');
    syncFab(); updateAuthUI(); closeModal(); return;
  }
  if (q('[data-newtes]')) { dr.testimonios = [{ n: '', r: '', x: '', foto: '' }].concat(dr.testimonios || []); touch(); repaintEd(); return; }
  if (q('[data-rmtes]')) { dr.testimonios.splice(+q('[data-rmtes]').dataset.rmtes, 1); touch(); repaintEd(); return; }
  if (q('[data-newpost]')) { dr.posts = [{ id: String(Date.now()), t: '', x: '', fecha: new Date().toISOString(), foto: '', video: '' }].concat(dr.posts || []); touch(); repaintEd(); return; }
  if (q('[data-rmpost]')) {
    const idxRm = +q('[data-rmpost]').dataset.rmpost;
    const [removed] = (dr.posts || []).splice(idxRm, 1);
    if (removed && removed.id) {
      dr.postsOcultos = Array.from(new Set((dr.postsOcultos || []).concat([removed.id])));
    }
    touch(); repaintEd(); return;
  }
  if (q('[data-rmvid]')) {
    const idxVid = +q('[data-rmvid]').dataset.rmvid;
    if (dr.posts && dr.posts[idxVid]) dr.posts[idxVid].video = '';
    touch(); repaintEd(); return;
  }
  if (q('[data-rmfoto]')) {
    const idxFot = +q('[data-rmfoto]').dataset.rmfoto;
    if (dr.posts && dr.posts[idxFot]) dr.posts[idxFot].foto = '';
    touch(); repaintEd(); return;
  }
  if (q('[data-mv]') || q('[data-top]')) {
    const b = q('[data-mv]') || q('[data-top]'); const keys = galItems(dr).map((x) => x.key); const n = +(b.dataset.mv != null ? b.dataset.mv : b.dataset.top);
    const to = b.dataset.top != null ? 0 : n + (+b.dataset.d); if (to < 0 || to >= keys.length) return;
    const [k] = keys.splice(n, 1); keys.splice(to, 0, k); dr.orden = keys; touch(); repaintEd(); return;
  }
  if (q('[data-hidefija]')) { const g = galItems(dr)[+q('[data-hidefija]').dataset.hidefija]; const s = new Set(dr.ocultas || []); if (s.has(g.src)) s.delete(g.src); else s.add(g.src); dr.ocultas = Array.from(s); touch(); repaintEd(); return; }
  if (q('[data-rmgal]')) { const [g] = dr.galeria.splice(+q('[data-rmgal]').dataset.rmgal, 1); if (g && dr.orden) dr.orden = dr.orden.filter((k) => k !== g.url); touch(); repaintEd(); return; }
  if (q('[data-discard]')) {
    if (!confirm('¿Descartar el borrador y volver a lo que está publicado?')) return;
    try { localStorage.removeItem(DRAFT); } catch (x) {}
    dr = clone(pub); cfg = clone(pub); renderAll(); edOk = ''; repaintEd(); return;
  }
  if (q('[data-ghsave]')) {
    const v = ($('#gh-tok') || {}).value; const tok = String(v || '').trim();
    if (!tok) { ghMsg = 'Pega la llave primero.'; repaintEd(); return; }
    ghState = 'busy'; ghMsg = ''; repaintEd();
    ghCheck(tok).then((err) => {
      ghState = '';
      if (err) ghMsg = err; else { try { localStorage.setItem('juma-gh-token', tok); } catch (x) {} ghMsg = 'Listo, quedó conectado. Ya puedes usar el botón Publicar.'; }
      repaintEd();
    }).catch(() => { ghState = ''; ghMsg = 'No se pudo comprobar la llave. Revisa tu conexión a internet.'; repaintEd(); });
    return;
  }
  if (q('[data-ghdel]')) { try { localStorage.removeItem('juma-gh-token'); } catch (x) {} ghMsg = 'Este dispositivo quedó desconectado.'; repaintEd(); return; }
  if (q('[data-save]')) { if (!edBusy) saveAll(); return; }
});

async function saveAll() {
  const local = cleanContent(dr);
  delete local.coordinadoresEmails; delete local.asesoresEmails;
  if (fb && fb.db && coordUI()) await refrescarListasRoles();
  const conListas = (o) => (listasRoles.cargadas ? Object.assign({}, o, { coordinadoresEmails: listasRoles.coord, asesoresEmails: listasRoles.ases }) : o);
  local.actualizado = new Date(Math.max(Date.now(), (Date.parse(newestSeen) || 0) + 1000)).toISOString();
  edBusy = true; edErr = ''; edOk = ''; repaintEd();

  // Si no hay llave de GitHub, publica directamente en Firebase y guarda borrador local
  if (!ghToken()) {
    let fbSaved = false;
    if (fb && fb.db && coordUI()) {
      try {
        await withTimeout(fb.setDoc(fb.doc(fb.db, 'site', 'config'), conListas(local)), 8000);
        fbSaved = true;
      } catch (e) {
        fbSaved = false;
      }
    }
    dr = local;
    draftWarn = !writeDraft(Object.assign({}, local, { _dirty: false }));
    pub = clone(local);
    cfg = clone(local);
    renderAll();
    try { localStorage.setItem('juma-cfg', JSON.stringify(local)); } catch (e) {}
    edBusy = false;
    if (fbSaved) {
      edOk = '<b>✔ ¡Publicado en tiempo real en Firebase!</b> Todos los usuarios de la app y la web ya ven los cambios al instante.';
    } else {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(local, null, 1)], { type: 'application/json' })); a.download = 'contenido.json'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      edOk = '<b>Se guardó y descargó contenido.json.</b> Súbelo a GitHub o conecta tu llave en la pestaña «GitHub» para publicar sin descargar archivos.';
    }
    repaintEd();
    return;
  }

  // Si tiene llave de GitHub, sube fotos en paralelo y sincroniza Firebase sin bloqueos
  try {
    const out = clone(local);
    let n = 0;
    const photoUploads = [];
    const collectUpload = (item, prop) => {
      const url = item[prop];
      if (/^data:image\//.test(url || '') && !uploaded.has(url)) {
        const path = 'img/subidas/' + Date.now() + '-' + (++n) + '.jpg';
        photoUploads.push(
          ghPut(path, url.split(',')[1], null, 'Foto nueva desde el editor')
            .then(() => { uploaded.set(url, path); })
        );
      }
    };

    (out.galeria || []).forEach((g) => collectUpload(g, 'url'));
    (out.posts || []).forEach((p) => { if (p.foto) collectUpload(p, 'foto'); });
    (out.testimonios || []).forEach((x) => { if (x.foto) collectUpload(x, 'foto'); });

    // Sube fotos a GitHub y lee el sha actual de contenido.json en paralelo
    const [_, cur] = await Promise.all([
      Promise.all(photoUploads),
      ghGet('contenido.json').catch(() => null)
    ]);

    // Aplica las rutas subidas a GitHub
    for (const g of out.galeria || []) if (uploaded.has(g.url)) g.url = uploaded.get(g.url);
    for (const p of out.posts || []) if (p.foto && uploaded.has(p.foto)) p.foto = uploaded.get(p.foto);
    for (const x of out.testimonios || []) if (x.foto && uploaded.has(x.foto)) x.foto = uploaded.get(x.foto);
    if (out.orden) out.orden = out.orden.map((k) => uploaded.get(k) || k);

    // Guarda en GitHub y Firebase en paralelo
    await Promise.all([
      ghPut('contenido.json', enc64(JSON.stringify(out, null, 1)), cur && cur.sha, 'Actualiza la página desde el editor'),
      fb && fb.db && coordUI() ? fb.setDoc(fb.doc(fb.db, 'site', 'config'), conListas(out)).catch(() => {}) : Promise.resolve()
    ]);

    pub = clone(out);
    newestSeen = out.actualizado;
    dr = local;
    cfg = clone(local);
    renderAll();
    try { localStorage.removeItem(DRAFT); } catch (x) {}

    // Limpia archivos viejos en segundo plano para no demorar al usuario
    if (oldFiles.length) {
      const toClean = oldFiles.slice();
      oldFiles = [];
      setTimeout(async () => {
        for (const f of toClean) {
          try {
            const o = await ghGet(f);
            if (o && o.sha) await ghDelete(f, o.sha);
          } catch (x) {}
        }
      }, 500);
    }

    edOk = '<b>✔ ¡Publicado en Firebase y en GitHub!</b> Todos lo ven al instante en la página y en la app.';
  } catch (x) {
    edErr = x && (x.status === 401 || x.status === 403 || x.status === 404)
      ? 'GitHub no aceptó la llave (pero en Firebase sí se guardó si estaba activo). Revísala en la pestaña «GitHub».'
      : 'No se pudo subir a GitHub, revisa tu conexión.';
  }
  edBusy = false;
  repaintEd();
}

/* ===================== entrada secreta: 5 toques en María Consolata ===================== */
let taps = [];
document.addEventListener('click', (e) => {
  const s = e.target.closest && e.target.closest('.patron-d summary'); if (!s) return;
  const first = $$('.patron-d summary')[0]; if (s !== first) return;
  const now = Date.now(); taps = taps.filter((x) => now - x < 3000); taps.push(now);
  if (taps.length >= 5) { taps = []; e.preventDefault(); if (isEditor() || coordUI()) { showFab(); openEditor(); } else askPass(); }
});
function askPass() {
  openModal(`<div class="overlay" role="dialog" aria-modal="true" aria-labelledby="pw-t"><div class="sheet" style="max-width:520px">${sheetHead('Solo para JUMA', 'Entrar a editar', 'pw-t')}<form id="pw-form" style="padding:clamp(22px,4vw,40px)"><p class="ehint" style="margin:0 0 14px">Con la clave del editor puedes cambiar el contenido de la página y publicarlo con la llave de GitHub. Las planillas, asistencias y permisos solo se ven iniciando sesión como coordinador.</p><div class="fld w"><label for="pw-in">Clave del editor</label><input id="pw-in" type="password" autocomplete="current-password"></div><p id="pw-msg" role="alert" style="margin:14px 0 0;font-size:15px;font-weight:700;color:#8A1C1C"></p><div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:22px"><button type="submit" class="btn btn-blue">Entrar</button><button type="button" class="btn btn-soft" data-close>Cancelar</button></div></form></div></div>`, 'pw');
}

/* ===================== ver foto completa ===================== */
document.addEventListener('click', (e) => {
  const img = e.target.closest && e.target.closest('.gal img, .tri img'); if (!img || modalRoot.firstChild) return;
  e.preventDefault();
  const src = img.currentSrc || img.src;
  openModal(`<div class="overlay lightbox" role="dialog" aria-modal="true" aria-label="${esc(img.alt || 'Foto')}" data-close style="display:flex;align-items:center;justify-content:center;padding:58px 14px 14px;cursor:zoom-out"><img src="${esc(src)}" alt="${esc(img.alt || '')}" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:10px"><button type="button" data-close style="position:fixed;top:12px;right:12px;min-height:44px;padding:0 16px;border-radius:12px;border:1.5px solid rgba(255,255,255,.5);background:rgba(6,21,54,.4);color:#fff;font-weight:700;font-size:15px;display:inline-flex;align-items:center;gap:8px">Cerrar ${ic('x')}</button></div>`);
});

/* ===================== Joriel, el asistente de JUMA ===================== */
/* Funciona dentro de la página, sin internet extra ni pagos: responde con la información de JUMA. */
(function chatbot() {
  const AV = 'img/joriel-avatar.png'; const FULL = 'img/joriel.jpg';
  const css = `
.jchat,.jchat-btn{font-family:var(--body,'Atkinson Hyperlegible','Segoe UI',system-ui,sans-serif)}
.jchat *{font-family:inherit}
.jchat-head b{font-family:var(--display,'Big Shoulders Display',sans-serif);font-size:20px;letter-spacing:.01em;text-transform:uppercase;line-height:1}
.jfab-wrap{position:fixed;left:16px;bottom:16px;z-index:41;display:inline-flex;align-items:center;touch-action:none;user-select:none;-webkit-user-select:none}
.jfab-wrap.has-pos{right:auto;bottom:auto;transition:left 260ms cubic-bezier(0.22,1,0.36,1),top 260ms cubic-bezier(0.22,1,0.36,1)}
.jfab-wrap.is-dragging{transition:none!important}
.jfab-wrap.is-dragging .jchat-btn{transform:scale(1.06);box-shadow:0 20px 40px -10px rgba(6,21,54,.68);cursor:grabbing}
.jchat-btn{position:relative;display:flex;align-items:center;gap:10px;padding:6px 18px 6px 6px;border:0;border-radius:999px;background:#fff;color:var(--navy);font-weight:800;font-size:15px;box-shadow:0 14px 30px -10px rgba(6,21,54,.55);cursor:grab;transition:transform 160ms cubic-bezier(0.23,1,0.32,1),box-shadow 160ms ease}
.jchat-btn:active{transform:scale(.97)}
.jchat-btn img{width:48px;height:48px;border-radius:50%;display:block;box-shadow:0 0 0 2px #8EC9FF;pointer-events:none}
.jchat-btn .dot{position:absolute;left:44px;top:6px;width:12px;height:12px;border-radius:50%;background:#17824A;border:2px solid #fff;pointer-events:none}
.jchat-min{position:absolute;top:-5px;right:-4px;width:22px;height:22px;border-radius:50%;border:1.5px solid #D3DEF0;background:#fff;color:#3A4F75;font-size:13px;font-weight:900;line-height:1;display:grid;place-items:center;cursor:pointer;box-shadow:0 4px 10px rgba(6,21,54,.28);padding:0;transition:background-color .15s ease,color .15s ease,transform .15s ease;z-index:2}
.jfab-wrap.on-right .jchat-min{right:auto;left:-4px}
.jchat-min:hover{background:#FEE2E2;color:#B91C1C;border-color:#FCA5A5;transform:scale(1.08)}
.jchat-min:active{transform:scale(.92)}
#btn-top-joriel{color:var(--royal,#2452C8)}
.jchat{position:fixed;left:16px;bottom:16px;z-index:70;width:min(390px,calc(100vw - 32px));height:min(620px,calc(100dvh - 32px));display:flex;flex-direction:column;background:var(--paper,#F6F9FE);border-radius:20px;overflow:hidden;box-shadow:0 30px 60px -20px rgba(6,21,54,.6);transform-origin:bottom left;animation:jchatIn 220ms cubic-bezier(0.23,1,0.32,1) both}
@keyframes jchatIn{from{opacity:0;transform:scale(.96) translateY(8px)}to{opacity:1;transform:none}}
.jchat-head{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:12px 12px 12px 14px;background:var(--navy,#061536);color:#fff}
.jchat-head img{width:44px;height:44px;border-radius:50%;flex:0 0 auto}
.jchat-head-info{min-width:0;flex:1}
.jchat-head b{display:block;font-size:16px}
.jchat-head small{display:block;font-size:12px;color:#BFD3F2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.jchat-head-acts{display:flex;align-items:center;gap:6px;flex:0 0 auto}
.jchat-clear,.jchat-x{width:38px;height:38px;border-radius:10px;border:1.5px solid rgba(255,255,255,.3);background:transparent;color:#fff;font-size:16px;cursor:pointer;display:inline-grid;place-items:center}
.jchat-clear:hover,.jchat-x:hover{background:rgba(255,255,255,.14)}
.jchat-log{flex:1 1 auto;min-height:0;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.jmsg{display:flex;gap:8px;align-items:flex-end;max-width:94%}
.jmsg > img{width:30px;height:30px;border-radius:50%;flex:0 0 auto}
.jmsg .b img.jfull{display:block;width:120px;height:auto;max-width:100%;margin:0 auto 8px;border-radius:12px}
.jmsg .b{padding:10px 13px;border-radius:16px 16px 16px 4px;background:#fff;color:var(--ink,#0A1B3F);font-size:14.5px;line-height:1.5;box-shadow:0 1px 2px rgba(6,21,54,.08);overflow-wrap:anywhere}
.jmsg .b p{margin:0 0 6px}.jmsg .b p:last-child{margin:0}
.jmsg .b a{color:var(--royal,#2452C8);font-weight:700}
.jmsg.me{align-self:flex-end}
.jmsg.me .b{background:var(--royal,#2452C8);color:#fff;border-radius:16px 16px 4px 16px}
.jmsg .b .jbtn{display:inline-flex;align-items:center;gap:6px;margin:8px 6px 0 0;padding:8px 13px;border-radius:999px;background:var(--royal,#2452C8);color:#fff;font-weight:700;text-decoration:none;border:0;font-size:13.5px;line-height:1.25;cursor:pointer;vertical-align:top}
.jact{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.jact-btn{display:inline-flex;align-items:center;gap:5px;padding:7px 11px;border-radius:999px;background:#EEF4FF;color:#0A235C;border:1.5px solid #B9C8E4;font-weight:700;font-size:12.5px;line-height:1.2;cursor:pointer;text-decoration:none;transition:background .15s,transform .12s}
.jact-btn:hover{background:#DCE9FF}
.jact-btn:active{transform:scale(.97)}
.jstream-cur{display:inline-block;width:2px;height:1em;background:#2452C8;vertical-align:-2px;margin-left:2px;animation:jdot .8s infinite}
.jtyping .b{display:flex;gap:4px;padding:14px}
.jtyping i{width:7px;height:7px;border-radius:50%;background:#9DB3D6;animation:jdot 1s infinite}
.jtyping i:nth-child(2){animation-delay:.15s}.jtyping i:nth-child(3){animation-delay:.3s}
@keyframes jdot{0%,60%,100%{opacity:.3}30%{opacity:1}}
.jchips-box{flex:0 0 auto;background:#EEF4FD;border-top:1px solid #D7E4F8;display:flex;flex-direction:column}
.jchips-bar{display:flex;align-items:center;justify-content:space-between;padding:5px 12px 2px;font-size:11px;font-weight:800;color:#475569;letter-spacing:.02em}
.jchips-tog{border:0;background:transparent;color:var(--royal,#2452C8);font-size:11.5px;font-weight:800;cursor:pointer;padding:2px 6px;border-radius:6px}
.jchips-tog:hover{background:#DCE9FF}
.jchips{display:flex;flex-wrap:wrap;gap:6px;padding:5px 12px 10px;max-height:160px;overflow-y:auto;overscroll-behavior:contain}
.jchips-box.collapsed .jchips{display:none}
.jchips button{flex:0 0 auto;padding:5px 10px;margin:0;border-radius:999px;border:1.5px solid #B9C8E4;background:#fff;color:var(--ink,#0A1B3F);font-size:12px;line-height:1.2;font-weight:700;cursor:pointer;white-space:nowrap;box-shadow:0 1px 2px rgba(6,21,54,.06);transition:background .15s,border-color .15s}
.jchips button:hover{background:#DCE9FF;border-color:#7EA6EA}
.jchat form{flex:0 0 auto;display:flex;gap:8px;padding:10px 12px 12px;background:#fff;border-top:1px solid #E1E9F6}
.jchat input{flex:1 1 auto;min-width:0;min-height:46px;padding:0 14px;border-radius:12px;border:1.5px solid #B9C8E4;font-size:16px;color:var(--ink,#0A1B3F)}
.jchat form button{min-width:84px;min-height:46px;border:0;border-radius:12px;background:var(--royal,#2452C8);color:#fff;font-weight:800;font-size:15px;cursor:pointer}
.jhello{position:fixed;left:16px;bottom:76px;z-index:42;display:flex;align-items:flex-end;gap:6px;max-width:min(340px,calc(100vw - 32px));animation:jhelloIn 320ms cubic-bezier(0.23,1,0.32,1) both;transform-origin:bottom left}
@keyframes jhelloIn{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}
.jhello-img{width:92px;flex:0 0 auto;border-radius:14px;cursor:pointer;filter:drop-shadow(0 10px 18px rgba(6,21,54,.35))}
.jhello-b{position:relative;padding:14px 16px;background:#fff;border-radius:16px 16px 16px 4px;box-shadow:0 18px 40px -14px rgba(6,21,54,.55);font-family:var(--body,'Atkinson Hyperlegible','Segoe UI',system-ui,sans-serif);color:var(--ink,#0A1B3F)}
.jhello-b b{display:block;font-size:16px;padding-right:26px}
.jhello-b p{margin:6px 0 10px;font-size:14.5px;line-height:1.45}
.jhello-go{min-height:40px;padding:0 14px;border:0;border-radius:999px;background:var(--royal,#2452C8);color:#fff;font-weight:700;font-size:14px;cursor:pointer;font-family:inherit}
.jhello-x{position:absolute;top:6px;right:6px;width:32px;height:32px;border:0;border-radius:8px;background:transparent;color:#5A6B8C;font-size:15px;cursor:pointer;display:inline-grid;place-items:center}
.jhello-x .ic{width:18px;height:18px}
@media (prefers-reduced-motion:reduce){.jhello{animation:none}.jchat{animation:none}.jtyping i{animation:none;opacity:.6}}
/* Diseño v2: en computadora, a la derecha del menú lateral; en el teléfono, encima de la barra inferior y el chat ocupa casi toda la pantalla */
@media (min-width:1024px){.jfab-wrap:not(.has-pos),.jhello,.jchat{left:calc(var(--side-w,264px) + 16px)}}
@media (max-width:640px){
.jfab-wrap:not(.has-pos){bottom:calc(var(--tab-h,64px) + 12px + env(safe-area-inset-bottom))}
.jchat-btn{padding:5px;border-radius:50%}
.jchat-btn span.t{display:none}
.jhello{bottom:calc(var(--tab-h,64px) + 76px + env(safe-area-inset-bottom))}
.jchat{left:0;right:0;bottom:0;width:100%;height:calc(100dvh - 40px);border-radius:20px 20px 0 0;transform-origin:bottom center}
.jchat form{padding-bottom:calc(12px + env(safe-area-inset-bottom))}
}
`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ\s]/g, ' ');
  const has = (t, words) => words.some((w) => t.includes(w));
  const P = (arr) => arr.filter(Boolean).map((x) => `<p>${x}</p>`).join('');
  const txt = (el) => (el ? el.textContent.trim() : '');
  const FRASES = [
    '«No basta hacer el bien, hay que hacerlo bien.»',
    '«Sed santos sin ruido.»',
    '«Si tu corazón no arde de amor cuando haces misión, no te emocionas, permaneces indiferente, deberías cuestionarte si este carisma es para ti.»'
  ];
  const santo = (i) => { const d = $$('.patron-d')[i]; if (!d) return ''; const name = txt(d.querySelector('summary b')); const ps = $$('.pd-txt p', d).map((p) => p.innerHTML); return `<p><b>${esc(name)}</b></p>` + P(ps); };
  const waLinks = () => waNums().map((n) => `<a href="https://wa.me/${n}" target="_blank" rel="noopener">${esc(waLabel(n))}</a>`).join(' o ');

  const INTENT_LABELS = {
    saludo: 'Saludar a Joriel',
    charla_estado_animo_joriel: '¿Cómo estás Joriel?',
    confirmacion_si: 'Sí',
    negacion_no: 'No',
    despedida_gracias: 'Despedida',
    identidad_joriel: '¿Quién es Joriel y cómo funciona?',
    seguimiento_profundizar: 'Profundizar más',
    seguimiento_tip: 'Dame otro tip',
    que_puedo_hacer_hoy: '¿Qué puedo hacer hoy en JUMA?',
    charla_aburrido_ocio: '🎲 Ideas para no aburrirse en la app',
    humor_dato_curioso: '✨ Dato curioso e historia misionera',
    proxima_posada: '🕯️ Próxima Posada y lugar',
    historia_posadas: '📜 Historia y guión de las Posadas',
    tips_posadas: '💡 Tips para vivir las Posadas',
    que_llevar_posada_encuentro: '🎒 Qué llevar y si tiene algún costo',
    curiosidades_biblia_adviento: '✨ Significado bíblico del Adviento y Navidad',
    que_es_juma: '¿Qué es JUMA?',
    reuniones_horario: '¿Cuándo y dónde nos reunimos?',
    inscripcion: '¿Cómo me inscribo en JUMA?',
    contacto_coordinadores: 'Contacto con coordinadores',
    formacion_general: 'Los 5 años de formación y pilares',
    continente_africa: '1.º año · África (Verde)',
    continente_america: '2.º año · América (Rojo)',
    continente_europa: '3.º año · Europa (Blanco)',
    continente_asia: '4.º año · Asia (Amarillo)',
    continente_oceania: '5.º año · Oceanía (Azul)',
    areas_servicio: 'Áreas de servicio',
    musica_instrumentos_coro: '🎶 Coro, música e instrumentos',
    guia_liderazgo_coordinar: '🌟 Liderazgo y servir como encargado',
    dinamicas_animacion: '🎭 Tips para animar y dinámicas',
    amistad_comunidad_grupo: '🤝 Amistad e integrarse en JUMA',
    noviazgo_amor_cristiano: '💞 Noviazgo y amor cristiano',
    evangelizar_amigos: '💬 Cómo invitar amigos y evangelizar',
    relacion_familia_padres: '🏠 Familia, diálogo y permisos',
    estudio_trabajo_tiempo: '⏳ Organizar estudios, tiempo y JUMA',
    dudas_fe_iglesia: '⛪ Dudas de fe católica',
    errores_pecado_culpa: '🕊️ Perdón, confesión y volver a empezar',
    lectura_biblia_consejos: '📖 Cómo empezar a leer la Biblia',
    juegos: '🎮 Juegos de JUMA',
    tips_juegos: '🕹️ Trucos y tips para los juegos',
    puntos_rangos: '🏆 Puntos misioneros y ranking',
    biblioteca_libros: '📚 Biblioteca y Cancionero',
    encuestas_sorteo: '🗳️ Encuestas y Sorteo',
    cumpleanos: '🎂 Cumpleaños de JUMA',
    comunidad_muro: '👥 Comunidad, Muro y Carnet',
    evangelio_hoy: 'Evangelio de hoy',
    rosario_misterios: 'Misterios del Rosario hoy',
    rosario_misionero: 'Rosario Misionero',
    liturgia_color: 'Color litúrgico de hoy',
    partes_misa: 'Partes de la Misa',
    cantos_misa: 'Cantos para la Misa',
    oraciones: 'Oraciones católicas',
    tips_vida_oracion: '🙏 Tips para orar cada día',
    santos_consolata: 'Santos y Beatos de JUMA',
    mapa_consolata: 'Mapa misionero en el mundo',
    testimonios: 'Testimonios misioneros',
    animo_consejo: '💙 Palabra de aliento espiritual',
    vocacion_proposito: '🌟 Vocación y propósito',
    app_tecnica_offline: '📲 Usar sin internet e instalar app',
    como_usar_secciones_app: '🧭 Guía de secciones de la app',
    actividades_retiros: 'Próximas actividades y retiros',
    ayuda_general: 'Guía general de temas',
    calculo_matematicas: '🧮 Calcular una cuenta',
    oracion_por_intencion: '🙏 Pedir oración personalizada',
    trivia_reto: '🎯 Reto Trivia JUMA',
    piano_juma: '🎹 Piano Tiles JUMA',
    chistes_humor: '😂 Contar un chiste'
  };

  /* Memoria conversacional multi-turno + buscador semántico sobre TODO JUMA */
  const jCtx = { lastTopic: '', tipIdx: 0, turns: 0, seen: new Set(), pendingYes: '', pendingNo: '', history: [], userName: '', trivia: null, jokeIdx: 0, pendingExec: null };

  const DATOS_CURIOSOS_JUMA = [
    '💡 ¿Sabías que la expresión «Tun, tun. ¿Quién es? Gente de paz» viene de las posadas tradicionales donde solo tras insistir con amor se abren las puertas del corazón a la Sagrada Familia? Si quieres ver la historia completa, dime «historia de las posadas».',
    '💡 ¿Sabías que San Carlo Acutis era programador desde niño, jugaba videojuegos y amaba el fútbol, pero decía «la Eucaristía es mi autopista al cielo»? ¡Dios usa también tus gustos y talentos!',
    '💡 ¿Sabías que los 5 colores del Rosario Misionero y de nuestras franelas de JUMA representan cada continente: Verde (África), Rojo (América), Blanco (Europa), Amarillo (Asia) y Azul (Oceanía)?',
    '💡 ¿Sabías que la piñata tradicional de las posadas tiene 7 picos porque representan los 7 pecados capitales, y al romperla con fe caen frutas y dulces que simbolizan los dones de Dios?'
  ];

  function buscarConocimientoVivo(q, t) {
    // 1. Si pregunta por una Posada específica (1ª a 9ª)
    const ordMap = [
      [1, ['primera posada', '1ra posada', 'posada 1', '1 posada']],
      [2, ['segunda posada', '2da posada', 'posada 2', '2 posada']],
      [3, ['tercera posada', '3ra posada', 'posada 3', '3 posada']],
      [4, ['cuarta posada', '4ta posada', 'posada 4', '4 posada']],
      [5, ['quinta posada', '5ta posada', 'posada 5', '5 posada']],
      [6, ['sexta posada', '6ta posada', 'posada 6', '6 posada']],
      [7, ['septima posada', '7ma posada', 'posada 7', '7 posada']],
      [8, ['octava posada', '8va posada', 'posada 8', '8 posada']],
      [9, ['novena posada', '9na posada', 'posada 9', '9 posada']]
    ];
    if (typeof ADV_POSADAS_LITURGIA !== 'undefined') {
      for (const [num, keys] of ordMap) {
        if (keys.some((k) => t.includes(' ' + k + ' '))) {
          const lit = ADV_POSADAS_LITURGIA[num];
          if (lit) {
            jCtx.lastTopic = 'historia_posadas';
            jCtx.pendingYes = 'dame un tip para las posadas';
            return P([
              `🕯️ <b>${esc(lit.nombre)}</b> · 📖 Lectura: <b>${esc(lit.lectura)}</b> (${esc(lit.autor)})`,
              lit.explicacion ? `<b>Resumen claro:</b> ${esc(lit.explicacion)}` : esc(lit.reflexion.slice(0, 320) + '…'),
              '¿Quieres que te dé unos tips prácticos para vivir esa posada con tu grupo?'
            ]) + '<button type="button" class="jbtn" data-goto="#adviento">Abrir en Adviento y Posadas</button>';
          }
        }
      }
    }

    // 2. Si nombra a cualquier santo o beato joven de SANTOS_JOVENES
    if (Array.isArray(window.SANTOS_JOVENES)) {
      const hitSanto = window.SANTOS_JOVENES.find((s) => {
        const nom = norm(s.corto || s.nombre || '');
        const parts = nom.split(' ').filter((w) => w.length >= 4);
        return parts.length && parts.every((p) => t.includes(' ' + p + ' ') || t.includes(p));
      });
      if (hitSanto) {
        jCtx.lastTopic = 'santos_consolata';
        jCtx.pendingYes = 'que puedo hacer hoy en juma';
        return P([
          `🌟 <b>${esc(hitSanto.nombre)}</b> — <i>${esc(hitSanto.titulo || '')}</i>${hitSanto.fiesta ? ' (Fiesta: ' + esc(hitSanto.fiesta) + ')' : ''}`,
          esc(hitSanto.resumen || ''),
          Array.isArray(hitSanto.bio) && hitSanto.bio[0] ? hitSanto.bio[0] : '',
          '¿Te gustaría ver ideas prácticas para vivir su ejemplo hoy en JUMA?'
        ]) + '<button type="button" class="jbtn" data-goto="#santos">Ver Santos y Beatos</button>';
      }
    }

    // 3. Cumpleaños por nombre específico ("cuándo cumple Gabriel")
    if (has(t, [' cumple', ' cumpleanos'])) {
      const listaC = typeof getCumpleanosList === 'function' ? getCumpleanosList(cfg) : [];
      const hitC = listaC.find((c) => {
        const fn = norm(c.nombre || '').trim();
        const words = fn.split(/\s+/).filter((w) => w.length >= 3);
        return words.some((w) => t.includes(' ' + w + ' '));
      });
      if (hitC) {
        jCtx.lastTopic = 'cumpleanos';
        const falta = hitC.esHoy ? '¡Es HOY! 🎉🎂' : (hitC.dias === 1 ? '¡Es mañana!' : (hitC.dias > 1 ? `Faltan ${hitC.dias} días.` : ''));
        return P([
          `🎂 <b>Cumpleaños de ${esc(hitC.nombre)}:</b> ${esc(hitC.fechaTxt || 'fecha registrada')}. ${falta}`
        ]) + '<button type="button" class="jbtn" data-goto="#comunidad">Ver todos en Comunidad</button>';
      }
    }

    // 4. Canción o artista católico del reproductor
    if (window.JUMA_MUSICA && typeof window.JUMA_MUSICA.tracks === 'function') {
      const hitMus = window.JUMA_MUSICA.tracks().find((tr) => {
        const tn = norm(tr.titulo).trim();
        const an = norm(tr.artista).trim();
        return (tn.length >= 5 && t.includes(' ' + tn + ' ')) || (an.length >= 5 && t.includes(' ' + an.split(/\s+/)[0] + ' ') && has(t, [' musica', ' cancion', ' escuchar', ' canta', ' reproductor']));
      });
      if (hitMus) {
        return P([
          `🎵 <b>${esc(hitMus.titulo)}</b> — ${esc(hitMus.artista)} (${esc(hitMus.cat)})`,
          hitMus.verso ? `<i>${esc(hitMus.verso)}</i>` : '',
          'Puedes escucharla ahora mismo en nuestro Reproductor de Música Católica sin que se detenga mientras navegas.'
        ]) + `<div class="jact"><button type="button" class="jact-btn" data-launch-music="${esc(hitMus.titulo)}">▶️ Escuchar ahora</button><button type="button" class="jact-btn" data-launch-music="">🎵 Ver playlist</button></div>`;
      }
    }

    // 5. Encuestas activas en vivo
    if (has(t, [' que encuestas hay', ' encuestas activas', ' hay encuesta', ' votaciones activas', ' que se esta votando'])) {
      const abiertas = Array.isArray(encuestasList) ? encuestasList.filter((e) => typeof encEstado === 'function' ? encEstado(e).open : e.activa !== false) : [];
      jCtx.lastTopic = 'encuestas_sorteo';
      if (abiertas.length) {
        return P([
          `🗳️ Hay <b>${abiertas.length} encuesta(s) abierta(s)</b> ahora mismo:`,
          abiertas.slice(0, 5).map((e) => `• <b>${esc(e.titulo)}</b>`).join('<br>')
        ]) + '<button type="button" class="jbtn" data-goto="#encuestas">Ir a votar</button>';
      }
    }

    return null;
  }

  const JUMA_DEEP = {
    proxima_posada: {
      more: 'Cuando entres a <b>Adviento y Posadas</b>, toca la posada del día para abrir su vista individual con el horario de encuentro, el nombre de la casa anfitriona, el botón desplegable <b>«🗺️ Cómo llegar»</b> (mapa interactivo de Duaca) y la liturgia exacta con la lectura bíblica, reflexión y oración.',
      tips: [
        'Llega 5–10 minutos antes al punto de encuentro para saludar y caminar juntos con orden hasta la casa anfitriona.',
        'Lleva el Cancionero de Aguinaldos abierto en tu teléfono (en la Biblioteca) para cantar los aguinaldos y <i>El Travolta de Petare</i> en el compartir.',
        'Si vas por primera vez o llevas a un amigo, preséntalo con los coordinadores al llegar para hacerlo sentir parte de la familia JUMA.'
      ]
    },
    historia_posadas: {
      more: 'En la guía fluida de cada posada encontrarás el orden exacto para celebrar en vivo: 1) Canción inicial por turnos Afuera y Adentro, 2) Canto final <i>Tun, tun</i> (solo coro), y 3) Guión completo: Entrada, Rito Penitencial («Jesús, mi Señor y Redentor»), Liturgia de la Palabra (Evangelio versículo a versículo + reflexión), Decena del Rosario (10 personas, 1 petición y 1 Avemaría por persona), Antífona («Bajo tu amparo»), Oración Universal (con su respuesta del día y momento para peticiones espontáneas) y Oración Final.',
      tips: [
        'Para la canción inicial de pedir posada divídanse en dos grupos claros (los de afuera y los de adentro) y canten todos juntos el coro final <i>Tun, tun</i>.',
        'La estrella de 7 picos de la piñata tradicional nos recuerda vencer los pecados capitales y recibir con alegría los frutos de la gracia.'
      ]
    },
    reuniones_horario: {
      more: 'Tu primer domingo en JUMA es súper relajado: empezamos poniéndonos en presencia de Dios, hacemos una dinámica de integración para romper el hielo, compartimos un tema formativo según el continente del año y cerramos con avisos y compartir fraterno.',
      tips: [
        'No te preocupes si llegas sin conocer a nadie: en JUMA siempre recibimos con una sonrisa a los nuevos.',
        'Lleva ropa cómoda, tu Biblia o teléfono con la app descargada y muchas ganas de hacer amigos de fe.'
      ]
    },
    inscripcion: {
      more: 'Al tocar «Llenar la planilla», completas tus datos personales (y los de tu representante si eres menor de edad), el sistema prepara el mensaje listo y te deja enviarlo directo al WhatsApp del coordinador para activarte en la lista de Comunidad.',
      tips: [
        'Una vez inscrito y con sesión iniciada podrás votar en las encuestas, participar en los sorteos al azar, publicar en el muro y aparecer en el ranking oficial.',
        'Recuerda colocar bien tu fecha de nacimiento en la planilla para que Joriel y todo JUMA te feliciten en tu cumpleaños.'
      ]
    },
    formacion_general: {
      more: 'El camino dura 5 años inspirados en los cinco continentes del Rosario Misionero: África (Verde), América (Rojo), Europa (Blanco), Asia (Amarillo) y Oceanía (Azul). Cada etapa profundiza en identidad personal, vida comunitaria, espiritualidad allamaniana y proyección misionera.',
      tips: [
        'Los 4 pilares —Formación, Evangelización, Animación y Recreación— se equilibran cada mes para crecer tanto en la fe como en la amistad.',
        'Anota en una libreta una frase o compromiso concreto después de cada tema dominical para llevarlo a tu semana.'
      ]
    },
    areas_servicio: {
      more: 'Cada área trabaja en equipo bajo la guía de un encargado y un auxiliar: el Coro anima cantos y aguinaldos; Liturgia cuida lecturas, moniciones y oración; Logística organiza espacios, audio y compartir; Animación prepara dinámicas y recreación.',
      tips: [
        'No necesitas ser experto para empezar: acércate al encargado del área que más te llame la atención y dile «quiero aprender y ayudar».',
        'Servir desde lo pequeño —como acomodar sillas, preparar una lectura o recibir a los nuevos— refleja exactamente el espíritu de San José Allamano.'
      ]
    },
    juegos: {
      more: 'Todos los juegos guardan tus récords y suman puntos misioneros hacia tu perfil. En <b>Huyendo del pecado (Navidad)</b> juegas con Santa Claus huyendo del Grinch y puedes comprar patinetas y mejoras en la tienda; <b>Gran Premio de la Fe</b> es carreras 3D; <b>Palabras JUMA</b> trae 500 niveles y <b>Rueda y pinta</b> 260 niveles únicos.',
      tips: [
        'En <i>Huyendo del pecado</i>, sube primero el Imán y el Multiplicador en la tienda para multiplicar rápido tus monedas navideñas y desbloquear patinetas con escudo.',
        'En <i>Gran Premio de la Fe</i>, si un teléfono va justo de recursos puedes elegir Calidad Media o Baja en Ajustes para correr al máximo de FPS.'
      ]
    },
    puntos_rangos: {
      more: 'La app calcula automáticamente tu racha diaria y suma puntos por leer reflexiones, explorar secciones de fe, leer la Biblioteca y terminar partidas. Desde <b>Comunidad → Tu Perfil</b> puedes abrir el botón <b>«🏆 Ver ranking de puntos»</b> para ver la tabla de puntos misioneros y el top de Huyendo del pecado.',
      tips: [
        'Entrar unos minutos todos los días para leer el Evangelio o una oración mantiene tu racha activa y te da más puntos constantemente.',
        'Hay 10 rangos misioneros: los últimos rangos exigen constancia semanal, así que combina lectura, asistencia y juegos.'
      ]
    },
    animo_consejo: {
      more: 'En la vida espiritual todos pasamos momentos secos, cansancio o tristeza. San José Allamano repetía que la santidad consiste en hacer bien las cosas ordinarias de cada día con mucho amor a Dios, sin agobiarse por ser perfectos de golpe.',
      tips: [
        'Haz una pausa de 2 minutos hoy, apaga el ruido del teléfono y dile con tus palabras a Jesús exactamente lo que te preocupa.',
        'No cargues todo solo: conversar con un buen amigo de JUMA o un coordinador siempre aligera la mochila.'
      ]
    },
    tips_vida_oracion: {
      more: 'Orar no es repetir palabras mecánicamente sino conversar con Dios como con un amigo que te escucha. Puedes empezar con 5 minutos fijos al despertar o antes de dormir: 1) Agradecer algo del día, 2) Leer 3 versículos del Evangelio, 3) Pedir por alguien más.',
      tips: [
        'Si te distraes mientras rezas el Rosario o una oración, no te frustres: vuelve suave la atención a Dios cada vez que lo notes; ese regreso también es oración.',
        'Rezar el Acto de Contrición («Jesús, mi Señor y Redentor») antes de dormir te ayuda a descansar en paz con Dios.'
      ]
    },
    dinamicas_animacion: {
      more: 'Una buena dinámica en JUMA cumple tres cosas: involucra a todos (sin burlas ni exclusión), dura entre 5 y 12 minutos y deja un mensaje corto que conecta con el tema del encuentro.',
      tips: [
        'Si te da pena hablar en público, prepara solo 2 ideas claras en la cabeza, respira hondo, sonríe y mira a 2 o 3 compañeros de confianza.',
        'Para romper el hielo funciona genial formar parejas o tríos rápidos donde compartan su nombre y una meta o cosa favorita.'
      ]
    },
    evangelizar_amigos: {
      more: 'La mejor evangelización entre jóvenes nace de la alegría auténtica y el testimonio coherente, no de regañar ni juzgar a los demás. Invita sin presión: «El domingo voy a un encuentro juvenil súper bueno donde cantamos, jugamos y aprendemos de fe, ¿te animas a ir conmigo?»',
      tips: [
        'Escucha primero lo que viven tus amigos antes de hablar; muchas veces una palabra de apoyo abre más puertas que mil discursos.',
        'Invítalos primero a una Posada navideña o a una actividad recreativa de JUMA para que vivan el ambiente cercano.'
      ]
    },
    tips_posadas: {
      more: 'Además de la guía litúrgica, en JUMA Duaca nos enfocamos en compartir con sencillez: llegamos directo al punto de encuentro, caminamos juntos hasta la casa, cantamos Afuera/Adentro + Tun Tun, rezamos el Acto de Contrición, proclamamos el Evangelio con 10 Avemarías y convivimos en familia.',
      tips: [
        'Revisa el botón «🗺️ Cómo llegar» dentro de tu Posada en Adviento para ver exactamente la ruta desde el punto de encuentro hasta la casa.',
        'Lleva el Cancionero de Aguinaldos abierto en la app para cantar los aguinaldos y El Travolta de Petare.',
        'Llega 5 minutos antes al punto de encuentro y si invitas a un amigo preséntalo al coordinador para hacerlo sentir en casa.'
      ]
    },
    tips_juegos: {
      more: 'En Huyendo del pecado acumulas multiplicadores con las misiones y mejoras del menú; en Gran Premio de la Fe ganas más tiempo si derrapas en curvas; en Palabras JUMA puedes usar pistas si una palabra se te resiste.',
      tips: [
        'Sube primero Imán y Multiplicador en la tienda navideña de Huyendo del pecado para multiplicar tus monedas.',
        'Usa una patineta con escudo en Huyendo del pecado para resistir un choque con el Grinch o obstáculos.',
        'Cada partida suma puntos misioneros diarios a tu Perfil: revisa tu puesto en «🏆 Ver ranking de puntos».'
      ]
    },
    biblioteca_libros: {
      more: 'En la Biblioteca JUMA puedes leer directo dentro de la app (con modo Claro, Sepia u Oscuro) o descargar en formato eBook EPUB/PDF el Manual de Identidad JUMA, «Los quiero así» de José Allamano y el Cancionero de 46 Aguinaldos.',
      tips: [
        'En teléfono, toca el botón «☰ Canciones» dentro del Cancionero para abrir el menú lateral y saltar directo a cualquier aguinaldo.',
        'Si cantan aguinaldos con cuatro venezolano, el Cancionero trae el sistema cifrado y los rasgueos explicados al final.'
      ]
    },
    que_puedo_hacer_hoy: {
      more: 'Desde el menú principal puedes entrar a Adviento (ver posadas), Juegos (ganar puntos misioneros), Biblioteca (leer o cantar aguinaldos), Encuestas (votar o ver sorteos) y Comunidad (muro, perfil y ranking).',
      tips: [
        'Revisa el Evangelio y los Misterios del Rosario de hoy en la sección de Fe para mantener tu racha diaria.',
        'Conversa conmigo sobre cualquier duda de JUMA o pídeme tips para animar, orar o invitar a un amigo.'
      ]
    },
    guia_liderazgo_coordinar: {
      more: 'Un buen encargado o auxiliar en JUMA no manda desde arriba: sirve primero, escucha con paciencia a los compañeros de su área, reparte tareas claras y cuida que nadie se sienta excluido.',
      tips: [
        'Si hay desánimo o tensión en tu equipo, habla en privado con cariño antes de corregir frente a todos.',
        'Antes de pedir algo al grupo, empieza tú dando el ejemplo con puntualidad y alegría.'
      ]
    },
    relacion_familia_padres: {
      more: 'Cuando nuestros padres ponen dudas o límites para asistir, la mejor respuesta cristiana es el respeto, cumplir primero con los deberes del hogar y el estudio, y mostrarles quiénes son los coordinadores y el ambiente sano de JUMA.',
      tips: [
        'Invita a tus padres a conocer la página o preséntales a los coordinadores adultos/asesores para darles total confianza.',
        'Nunca mientas para salir a una actividad: la transparencia y responsabilidad abren más puertas que discutir.'
      ]
    },
    estudio_trabajo_tiempo: {
      more: 'Dios también se glorifica cuando estudias con excelencia. Organizar la semana te permite cumplir exámenes, trabajos y vivir la misión del domingo sin vivir estresado.',
      tips: [
        'Adelanta tareas entre viernes y sábado por la mañana para ir libre y en paz a la reunión del domingo o posada.',
        'Si tienes semana fuerte de evaluaciones, avisa con tiempo al encargado de tu área: en JUMA entendemos y nos apoyamos.'
      ]
    },
    dudas_fe_iglesia: {
      more: 'Tener dudas de fe no es pecado: significa que quieres amar a Dios con tu inteligencia, no por pura costumbre. En JUMA, junto a la Palabra y el acompañamiento de los Misioneros de la Consolata, vamos profundizando el porqué de la Misa, la Virgen, los Sacramentos y la Biblia.',
      tips: [
        'Cuando tengas una duda concreta (Misa, Confesión, María, Biblia), pregúntamela directo o llévala al encuentro del domingo.',
        'Recuerda: la fe católica adora únicamente a Dios y venera/honra con amor filial a María y los santos como amigos en el cielo.'
      ]
    },
    general: {
      tips: [
        'Hoy puedes leer el Evangelio del día en Fe, revisar la próxima Posada en Adviento o subir tus puntos jugando un rato.',
        'San José Allamano nos recuerda: «No basta hacer el bien, hay que hacerlo bien». Ponle cariño a lo pequeño que hagas hoy.',
        'En JUMA nadie camina solo: si necesitas ayuda práctica o espiritual, siempre hay un coordinador y hermanos misioneros dispuestos a escucharte.'
      ]
    }
  };

  function saludoHorario() {
    const h = new Date().getHours();
    if (h < 12) return '¡Buenos días';
    if (h < 19) return '¡Buenas tardes';
    return '¡Buenas noches';
  }

  function nextTipFor(topic) {
    const bucket = (JUMA_DEEP[topic] && JUMA_DEEP[topic].tips) || JUMA_DEEP.general.tips;
    const tip = bucket[jCtx.tipIdx % bucket.length];
    jCtx.tipIdx++;
    return tip;
  }

  function respondByIntent(intent, q, t) {
    const FE = window.JUMA_FE;
    const reg = typeof getRegisteredUserRecord === 'function' ? getRegisteredUserRecord() : null;
    const primerNom = reg ? (reg.nombre || ((reg.datos && reg.datos.nombres) || '')).trim().split(/\s+/)[0] : '';

    switch (intent) {
      case 'charla_estado_animo_joriel': {
        const prox = proxPosadaInfo();
        jCtx.pendingYes = prox ? 'posada de hoy' : 'que puedo hacer hoy en juma';
        return P([
          `¡Por aquí súper feliz y con toda la energía misionera, ${primerNom ? '<b>' + esc(primerNom) + '</b>' : 'hermano(a)'}! 😄💙`,
          prox ? `Acompañando a JUMA en estas Posadas de Adviento (hoy tenemos <b>${esc(prox.item.titulo || 'Posada')}</b>).` : 'Listo para conversar contigo sobre JUMA, la fe o darte una mano en lo que necesites.',
          prox ? '¿Quieres que te muestre el punto de encuentro y hora de la posada?' : '¿Quieres que te arme un plan rápido para aprovechar hoy la app?'
        ]);
      }
      case 'confirmacion_si': {
        if (jCtx.pendingYes) {
          const nextQ = jCtx.pendingYes;
          jCtx.pendingYes = '';
          return answer(nextQ);
        }
        return P(['¡Excelente! 😄 Cuéntame qué te gustaría ver ahora: ¿las Posadas, los juegos o algún consejo?']);
      }
      case 'negacion_no': {
        jCtx.pendingYes = '';
        return P(['¡Tranquilo(a), sin problema! 😊 ¿De qué otro tema de JUMA o de la vida diaria te gustaría que conversemos ahora?']);
      }
      case 'charla_aburrido_ocio': {
        jCtx.pendingYes = 'dame un dato curioso';
        return P([
          '😄 ¡Para eso estoy! Si tienes un ratico libre te propongo 3 cosas rápidas en la app:',
          '1. <b>Entra a Juegos:</b> supera tu marca en <i>Huyendo del pecado</i> (Edición Navidad con Santa) o resuelve niveles de <i>Palabras JUMA</i>.<br>2. <b>Biblioteca:</b> escoge un aguinaldo en el Cancionero o lee una conferencia corta de <i>Los quiero así</i>.<br>3. <b>Charla:</b> pídeme un dato curioso de santos o ponme a prueba con preguntas de JUMA.',
          '¿Quieres que te cuente un dato curioso de santos o Navidad?'
        ]) + '<button type="button" class="jbtn" data-goto="#juegos">🎮 Ir a Juegos</button>';
      }
      case 'humor_dato_curioso': {
        const dato = DATOS_CURIOSOS_JUMA[jCtx.turns % DATOS_CURIOSOS_JUMA.length];
        jCtx.pendingYes = 'dame otro dato curioso';
        return P([dato, '¿Te cuento otro dato curioso o hablamos de algún otro tema?']);
      }
      case 'musica_instrumentos_coro': {
        jCtx.pendingYes = 'donde esta el cancionero de aguinaldos';
        return P([
          '🎶 ¡Qué bendición que te guste la música! En el <b>Coro de JUMA</b> siempre hacen falta voces e instrumentos (cuatro, guitarra, percusión).',
          'No hace falta ser músico profesional para empezar: la clave es el compromiso en los ensayos y cantar con el corazón para ayudar a orar a los demás.',
          '¿Quieres que te abra el Cancionero de Aguinaldos con los acordes de cuatro venezolano?'
        ]) + '<button type="button" class="jbtn" data-goto="#biblioteca">Abrir Cancionero</button>';
      }
      case 'amistad_comunidad_grupo': {
        jCtx.pendingYes = 'como entro a comunidad';
        return P([
          '🤝 <b>Sobre hacer amigos e integrarse en JUMA:</b> es normal sentir un poquito de timidez al principio, pero aquí nadie llega sabiéndoselas todas.',
          '• Empieza saludando a quien tengas al lado al llegar y quédate 10 minutos en el compartir del final.<br>• Únete a un área de servicio (como Logística o Animación): trabajar juntos en equipo crea las mejores amistades.<br>• Si hubo algún malentendido con un compañero, habla directo con respeto en privado antes de alejarte.',
          '¿Quieres ver cómo entrar a la Comunidad de la app?'
        ]);
      }
      case 'noviazgo_amor_cristiano':
        return P([
          '💞 <b>Sobre el amor y el noviazgo sano en Dios:</b>',
          'En la juventud cristiana, el cariño verdadero se construye primero con amistad sincera, respeto, paciencia y buscando el bien del otro (sin apresurar ni usar a nadie).',
          'Una buena pregunta para discernir siempre es: <i>«¿Esta persona me acerca más a Dios, a mi familia y a ser mejor persona?»</i>.'
        ]);
      case 'errores_pecado_culpa': {
        jCtx.pendingYes = 'dime el acto de contricion completo';
        return P([
          '🕊️ <b>Sobre equivocarse y volver a levantarse:</b>',
          'Dios nunca se cansa de perdonar; somos nosotros los que a veces nos cansamos de pedir perdón. Sentir tristeza por haber fallado muestra que tu corazón sigue vivo, pero la culpa que paraliza no viene de Dios.',
          'Acércate con confianza a la Confesión, reza el Acto de Contrición («Jesús, mi Señor y Redentor») y empieza hoy de cero. ¿Quieres que te escriba el Acto de Contrición completo?'
        ]);
      }
      case 'lectura_biblia_consejos': {
        jCtx.pendingYes = 'evangelio de hoy';
        return P([
          '📖 <b>Cómo empezar a leer la Biblia sin enredarte:</b>',
          '1. No empieces por el libro más difícil; arranca por el <b>Evangelio de San Marcos</b> o <b>San Lucas</b> (son relatos claros sobre la vida de Jesús).<br>2. Lee solo 10–15 versículos al día preguntándote: <i>«¿Qué me dice hoy Jesús aquí?»</i>.<br>3. También tienes las lecturas de las 9 Posadas ya explicadas en Adviento.',
          '¿Quieres que te pase el enlace del Evangelio de hoy?'
        ]);
      }
      case 'saludo': {
        const prox = proxPosadaInfo();
        const extraP = prox ? `🕯️ Recuerda que tenemos posada <b>${esc(prox.etiqueta)}</b> (${esc(prox.item.titulo || 'Posada')}${prox.item.casaNombre ? ' · 🏠 ' + esc(prox.item.casaNombre) : ''}).` : '';
        return P([
          `${saludoHorario()}${primerNom ? ', <b>' + esc(primerNom) + '</b>' : ''}! Qué alegría conversar contigo. 😄`,
          extraP,
          'Soy como tu guía personal de JUMA: dime si quieres tips, saber de las posadas, juegos, libros, encuestas o simplemente conversar.'
        ]);
      }
      case 'despedida_gracias':
        return P(['¡Siempre a la orden! Que Dios te bendiga y la Virgen Consolata te acompañe en todo lo que hagas hoy. Te esperamos en JUMA. 💙✨']);
      case 'identidad_joriel': {
        const paramsNum = (window.JORIEL_NN && window.JORIEL_NN.params) ? window.JORIEL_NN.params : 33967683;
        const paramsTxt = paramsNum.toLocaleString('es-VE');
        jCtx.pendingYes = 'que puedo hacer hoy en juma';
        return P([
          '¡Soy <b>Joriel</b>! Tu asistente virtual y compañero misionero de <b>JUMA Duaca</b>. 🤖💙',
          `Funciono directo en tu dispositivo combinando una <b>Red Neuronal Wide &amp; Deep de ${paramsTxt} parámetros reales</b> (sin consumir datos de IA externa), parser matemático seguro, guía litúrgica del Evangelio de cada día, chistes, trivia y control total para abrir secciones, libros y juegos de la app.`,
          '¿Quieres que te haga un resumen rápido del día o probar alguna función?'
        ]);
      }
      case 'que_llevar_posada_encuentro':
        return P([
          '🎒 <b>Participar en JUMA y en las Posadas es totalmente gratuito</b> — nadie cobra por entrar ni pertenecer al movimiento.',
          '• <b>Para reuniones dominicales:</b> ropa cómoda y decente, ganas de compartir y (si tienes) tu Biblia o teléfono con la app.<br>• <b>Para las Posadas:</b> puntualidad en el punto de encuentro, tu Cancionero abierto para cantar aguinaldos y si desean hacer un compartir fraterno sencillo, cada coordinador avisa con tiempo si se lleva algo voluntario.'
        ]) + '<button type="button" class="jbtn" data-goto="#adviento">Ver Posadas</button>';
      case 'curiosidades_biblia_adviento': {
        let extra = '';
        if (has(t, ['oro', 'incienso', 'mirra', 'mago', 'reyes'])) {
          extra = '🌟 Los dones de los Magos tienen un símbolo precioso: <b>oro</b> (porque Jesús es Rey), <b>incienso</b> (porque es Dios) y <b>mirra</b> (porque asumió nuestra humanidad y daría su vida).';
        } else if (has(t, ['corona', 'vela'])) {
          extra = '🕯️ La <b>Corona de Adviento</b> tiene forma circular (el amor infinito de Dios), ramas verdes (esperanza) y 4 velas (moradas de preparación, rosada del domingo <i>Gaudete</i> de alegría y a veces una blanca central por Cristo en Navidad).';
        } else {
          extra = '✨ El <b>Adviento</b> dura 4 semanas preparándonos para recibir a Jesús (<i>Emmanuel</i> = Dios con nosotros). El pesebre nos enseña que la grandeza de Dios eligió la sencillez y humildad para acercarse a todos.';
        }
        return P([extra, 'En la sección de Adviento tienes las lecturas completas de cada día según la Biblia Católica con su explicación.']) + '<button type="button" class="jbtn" data-goto="#adviento">Ver lecturas de Posadas</button>';
      }
      case 'guia_liderazgo_coordinar':
        return P([
          '🌟 <b>Consejos para liderar y servir en JUMA con espíritu misionero:</b>',
          JUMA_DEEP.guia_liderazgo_coordinar.more,
          `💡 <b>Tip de liderazgo:</b> ${nextTipFor('guia_liderazgo_coordinar')}`
        ]) + '<button type="button" class="jbtn" data-jask="dame otro tip">💡 Otro consejo de liderazgo</button>';
      case 'relacion_familia_padres':
        return P([
          '🏠 <b>Diálogo con tu familia sobre JUMA:</b>',
          JUMA_DEEP.relacion_familia_padres.more,
          `💡 <b>Tip práctico:</b> ${nextTipFor('relacion_familia_padres')}`
        ]);
      case 'estudio_trabajo_tiempo':
        return P([
          '⏳ <b>Cómo equilibrar estudios, deberes y JUMA:</b>',
          JUMA_DEEP.estudio_trabajo_tiempo.more,
          `💡 <b>Tip de organización:</b> ${nextTipFor('estudio_trabajo_tiempo')}`
        ]);
      case 'dudas_fe_iglesia': {
        let esp = '⛪ ';
        if (has(t, ['maria', 'virgen', 'adorar', 'venerar'])) esp += 'A <b>Dios</b> se le <b>adora</b> como Creador; a la <b>Virgen María</b> y a los santos no los adoramos sino que los <b>honramos y amamos</b> porque son los mejores amigos de Jesús y nos llevan siempre hacia Él.';
        else if (has(t, ['misa', 'domingo'])) esp += 'Vamos a <b>Misa</b> porque ahí Jesús mismo nos alimenta con su Palabra y con su Cuerpo y Sangre en la Eucaristía: es el motor semanal de todo misionero.';
        else if (has(t, ['confes', 'pecado', 'sacerdote'])) esp += 'En la <b>Confesión</b> es Jesús quien nos perdona con misericordia a través del sacerdote, limpiando el corazón y dándonos fuerzas nuevas para levantarnos.';
        else esp += JUMA_DEEP.dudas_fe_iglesia.more;
        return P([esp, 'En nuestra sección de <b>Fe</b> tienes guías claras de la Misa, el Rosario, colores litúrgicos y oraciones.']) + '<button type="button" class="jbtn" data-goto="#fe">Explorar sección Fe</button>';
      }
      case 'como_usar_secciones_app':
        return P([
          '🧭 <b>Mapa rápido para moverte por la app de JUMA:</b>',
          '• <b>Inicio / Fe / Formación / Santos:</b> identidad JUMA, 5 años, Misa, Rosario y Mapa Consolata.<br>• <b>Adviento y Posadas:</b> calendario, ruta en Duaca, canto, guión y lecturas bíblicas.<br>• <b>Biblioteca:</b> libros interactivos, EPUB/PDF y Cancionero.<br>• <b>Juegos:</b> minijuegos católicos que suman puntos.<br>• <b>Encuestas y Comunidad:</b> votaciones, sorteos, muro de fotos, perfil, carnet QR y ranking.'
        ]);
      case 'seguimiento_profundizar': {
        const topic = jCtx.lastTopic;
        if (topic && JUMA_DEEP[topic] && JUMA_DEEP[topic].more) {
          return P([
            `Claro, te detallo un poco más sobre <b>${esc(INTENT_LABELS[topic] || 'ese tema')}</b>:`,
            JUMA_DEEP[topic].more,
            `💡 <b>Tip práctico:</b> ${nextTipFor(topic)}`
          ]) + '<button type="button" class="jbtn" data-jask="dame otro tip">💡 Dame otro tip</button>';
        }
        return P(['Con gusto profundizo 😊 ¿Sobre qué tema te gustaría que entremos en detalle: las Posadas, los juegos, los puntos, la formación o la vida de oración?']) + '<button type="button" class="jbtn" style="margin:4px 6px 0 0" data-jask="Posada de hoy">🕯️ Posadas</button><button type="button" class="jbtn" style="margin:4px 6px 0 0" data-jask="Soy nuevo guíame">🌟 Soy nuevo</button>';
      }
      case 'seguimiento_tip': {
        const topic = jCtx.lastTopic || 'general';
        return P([
          `💡 <b>Tip JUMA${topic !== 'general' && INTENT_LABELS[topic] ? ' (' + esc(INTENT_LABELS[topic]) + ')' : ''}:</b>`,
          nextTipFor(topic)
        ]) + '<button type="button" class="jbtn" style="margin:4px 6px 0 0" data-jask="dame otro tip">💡 Otro tip más</button>' + (topic !== 'general' && JUMA_DEEP[topic] && JUMA_DEEP[topic].more ? '<button type="button" class="jbtn" style="margin:4px 6px 0 0" data-jask="explícame más sobre eso">📖 Ver paso a paso</button>' : '');
      }
      case 'que_puedo_hacer_hoy': {
        const prox = proxPosadaInfo();
        const pend = typeof getPendingEncuestasCount === 'function' ? getPendingEncuestasCount() : 0;
        const tip = nextTipFor('general');
        return P([
          `${saludoHorario()}${primerNom ? ', <b>' + esc(primerNom) + '</b>' : ''}! Aquí tienes un plan perfecto para hoy en JUMA:`,
          prox ? `1. <b>Adviento:</b> prepárate para la posada <b>${esc(prox.etiqueta)}</b> (${esc(prox.item.titulo || 'Posada')}${prox.item.casaNombre ? ' en ' + esc(prox.item.casaNombre) : ''}).` : '1. <b>Lectura espiritual:</b> entra al Evangelio o Misterios del Rosario de hoy y gana tus puntos diarios.',
          pend > 0 ? `2. <b>Encuestas:</b> tienes <b>${pend} votación(es) pendiente(s)</b> por responder.` : '2. <b>Biblioteca y Cancionero:</b> repasa los aguinaldos venezolanos o lee <i>Los quiero así</i>.',
          '3. <b>Juegos:</b> supera tu récord en <i>Huyendo del pecado</i> o <i>Palabras JUMA</i> para escalar en el ranking.',
          `💡 <b>Tip de Joriel:</b> ${tip}`
        ]) + (prox ? `<button type="button" class="jbtn" style="margin:4px 6px 0 0" data-goto-posada="${esc(prox.item.id)}">🕯️ Ir a Posada</button>` : '<button type="button" class="jbtn" style="margin:4px 6px 0 0" data-goto="#juegos">🎮 Ir a Juegos</button>') + '<button type="button" class="jbtn" style="margin:4px 6px 0 0" data-jask="dame otro tip">💡 Otro consejo</button>';
      }
      case 'tips_posadas':
        return P([
          '🕯️ <b>Consejos prácticos para vivir las Posadas en JUMA:</b>',
          '• <b>Puntualidad y ruta:</b> revisa el punto de encuentro y toca <i>«🗺️ Cómo llegar»</i> en Adviento para ubicarte sin perderte.<br>• <b>Participación viva:</b> lleva el <i>Cancionero de Aguinaldos</i> a mano para animar los cantos y participa con devoción en las 10 Avemarías y la lectura del día.<br>• <b>Espíritu comunitario:</b> invita a un amigo o familiar y comparte con alegría sin olvidar que celebramos el nacimiento de Jesús.'
        ]) + '<button type="button" class="jbtn" data-goto="#adviento">🕯️ Abrir Posadas</button>';
      case 'dinamicas_animacion':
        return P([
          '🎭 <b>Guía rápida para animar reuniones y vencer la pena:</b>',
          JUMA_DEEP.dinamicas_animacion.more,
          `💡 <b>Tip:</b> ${nextTipFor('dinamicas_animacion')}`
        ]) + '<button type="button" class="jbtn" data-jask="dame otro tip">💡 Otro tip de animación</button>';
      case 'evangelizar_amigos':
        return P([
          '💬 <b>Cómo invitar a tus amigos y hablar de Dios naturalmente:</b>',
          JUMA_DEEP.evangelizar_amigos.more,
          `💡 <b>Tip:</b> ${nextTipFor('evangelizar_amigos')}`
        ]) + '<button type="button" class="jbtn" data-jask="dame otro tip">💡 Otro tip para invitar</button>';
      case 'tips_juegos':
        return P([
          '🕹️ <b>Trucos y tips para destacar en los juegos de JUMA:</b>',
          '• <b>Huyendo del pecado (Navidad):</b> mejora primero el <b>Imán</b> y el <b>Multiplicador</b>, y compra una patineta con escudo para salvarte de choques con el Grinch.<br>• <b>Gran Premio de la Fe:</b> usa Calidad Media o Baja si tu teléfono se calienta o va lento, y derrapa en curvas para recargar turbo.<br>• <b>Palabras JUMA y Rueda y pinta:</b> tómate unos segundos para mirar las sílabas o esquinas libres antes de moverte.'
        ]) + '<button type="button" class="jbtn" data-goto="#juegos">🎮 Jugar ahora</button>';
      case 'tips_vida_oracion':
        return P([
          '🙏 <b>Tips para crecer en la oración diaria (sin agobios):</b>',
          JUMA_DEEP.tips_vida_oracion.more,
          `💡 <b>Tip práctico:</b> ${nextTipFor('tips_vida_oracion')}`
        ]) + '<button type="button" class="jbtn" data-feopen="ora">📖 Ver oraciones</button>';
      case 'vocacion_proposito':
        return P([
          '🌟 <b>Descubriendo lo que Dios sueña para ti:</b>',
          'Tu vocación se construye paso a paso en lo cotidiano: 1) Ora pidiendo luz con sinceridad (como María en la Anunciación), 2) Sirve donde estés ahora en JUMA, tu familia o estudio, y 3) Escucha los dones que Dios puso en ti para hacer el bien.',
          'San José Allamano enseñaba: «Dios no quiere cosas raras, quiere lo ordinario hecho con amor extraordinario».'
        ]) + '<button type="button" class="jbtn" data-jask="dame otro tip">💡 Consejo vocacional</button>';
      case 'ayuda_general': {
        if (window.JORIEL_BRAIN && typeof window.JORIEL_BRAIN.assistantBriefing === 'function') {
          const prox = proxPosadaInfo();
          const misPts = typeof misioneros !== 'undefined' ? misioneros.puntos() : 0;
          const pend = typeof getPendingEncuestasCount === 'function' ? getPendingEncuestasCount() : 0;
          const pTxt = prox ? `🕯️ <b>Próxima Posada (${esc(prox.etiqueta)}):</b> ${esc(prox.item.titulo || 'Posada')}${prox.item.casaNombre ? ' · 🏠 ' + esc(prox.item.casaNombre) : ''}` : '';
          return window.JORIEL_BRAIN.assistantBriefing({ name: primerNom || jCtx.userName, posadaHtml: pTxt, puntos: misPts, encuestasPend: pend });
        }
        return P([
          '✨ <b>¿En qué te puedo guiar hoy?</b> Como tu asistente virtual de JUMA, puedes pedirme:',
          '• <b>Cuentas:</b> «cuánto es 25% de 800» o «si somos 18 y ponemos 5».<br>• <b>Evangelio del día, oraciones y trivia</b>.<br>• <b>Chistes sanos</b> para alegrar el día.<br>• <b>Abrir cualquier juego, libro o sección</b> directamente.'
        ]) + '<button type="button" class="jbtn" data-jask="que puedo hacer hoy en juma">🌟 Plan para hoy</button>';
      }
      case 'calculo_matematicas':
        return P([
          '🧮 <b>¡Listo para hacer cuentas contigo!</b> Escríbeme directo la operación que necesites, por ejemplo:',
          '• <code>450 * 3 + 150</code><br>• <code>25% de 800</code><br>• <code>si somos 24 y cada uno pone 5</code><br>• <code>raiz cuadrada de 144</code> o <code>(120 + 80) / 4</code>'
        ]);
      case 'oracion_por_intencion': {
        if (window.JORIEL_BRAIN) {
          const customP = window.JORIEL_BRAIN.buildCustomPrayer(q);
          if (customP) return customP;
        }
        return P(['🙏 Con todo gusto rezamos juntos. Escríbeme «<b>ora por ...</b>» con el nombre o la intención que llevas hoy en el corazón.']);
      }
      case 'trivia_reto':
        if (window.JORIEL_BRAIN) return window.JORIEL_BRAIN.startTrivia(jCtx);
        break;
      case 'chistes_humor':
        if (window.JORIEL_BRAIN) return window.JORIEL_BRAIN.tellJoke(jCtx);
        break;
      case 'piano_juma':
        return P([
          '🎹 <b>Piano Tiles JUMA</b> trae 20 canciones católicas y aguinaldos con 3 dificultades por canción (Fácil, Normal y Difícil): Hakuna, Siervas, Athenas, Alfareros, Son By Four, Verónica Sanfilippo, Alma Misionera, El Burrito de Belén y El Travolta de Petare.',
          'Recuerda tocar cada tecla negra al ritmo sin pulsar los espacios vacíos.'
        ]) + '<div class="jact"><button type="button" class="jact-btn" data-launch-game="juegos/piano-juma.html">🎹 Abrir Piano Tiles JUMA</button><button type="button" class="jact-btn" data-goto="#juegos">Ver todos los juegos</button></div>';
      case 'proxima_posada': {
        const prox = proxPosadaInfo();
        const todas = (typeof advSortedItems === 'function') ? advSortedItems().filter((x) => !x.fecha || x.fecha >= advLocalIsoDate(0)) : [];
        if (prox) {
          const mas = todas.slice(1, 4).map((x) => `• <b>${esc(advFmtFecha(x.fecha) || x.dia || 'Posada')}</b>: ${esc(x.titulo || 'Posada')}${x.casaNombre ? ' · 🏠 ' + esc(x.casaNombre) : ''}${x.refHora ? ' (' + esc(advFmtHora(x.refHora)) + ')' : ''}`).join('<br>');
          return P([
            `🕯️ ¡Estamos viviendo las <b>Posadas de Adviento</b> en JUMA! La próxima es <b>${esc(prox.etiqueta)}</b>:`,
            `✨ <b>${esc(prox.item.titulo || 'Posada')}</b>${prox.pNum ? ` (${prox.pNum}ª Posada)` : ''}<br>📍 Encuentro: <b>${esc(prox.item.refNombre || 'Por confirmar')}</b>${prox.item.refHora ? ` a las <b>${esc(advFmtHora(prox.item.refHora))}</b>` : ''}<br>🏠 Casa: <b>${esc(prox.item.casaNombre || 'Por confirmar')}</b>${prox.item.casaHora ? ` (${esc(advFmtHora(prox.item.casaHora))})` : ''}`,
            mas ? `Próximas fechas:<br>${mas}` : ''
          ]) + `<button type="button" class="jbtn" data-goto-posada="${esc(prox.item.id)}">🕯️ Abrir esta Posada</button>`;
        }
        return P([
          '🕯️ En diciembre celebramos las <b>Posadas de Adviento</b>: nos reunimos directamente en el punto de encuentro y la casa anfitriona para rezar, cantar y compartir.',
          'Aún no hay una posada próxima en el calendario; entra a Adviento para ver la guía completa o esperar nuevas fechas.'
        ]) + '<button type="button" class="jbtn" data-goto="#adviento">Ir a Adviento y Posadas</button>';
      }
      case 'historia_posadas':
        return P([
          '📜 <b>Las Posadas</b> son la novena de preparación para la Navidad (del 16 al 24 de diciembre). Surgieron en México en el siglo XVI con las «jornadas» de Fray Diego de Soria en el convento de Acolman para enseñar los misterios de la fe y el camino de José y María a Belén.',
          'En <b>JUMA Duaca</b> nos reunimos directo en el punto de encuentro y la casa anfitriona (sin procesión por calles), cantamos pidiendo posada (Afuera, Adentro y coro <i>Tun, tun</i>), rezamos el Acto de Contrición («Jesús, mi Señor y Redentor»), proclamamos el Evangelio + <b>10 Avemarías</b>, leemos la reflexión y compartimos.'
        ]) + '<button type="button" class="jbtn" data-goto="#adviento">Abrir guía de Posadas</button>';
      case 'que_es_juma':
        return P([
          '<b>JUMA</b> significa <b>Juventud Misionera Allamaniana</b>. Somos el movimiento juvenil de los Misioneros de la Consolata en Duaca.',
          '<b>Nuestro objetivo:</b> promover espacios de formación, evangelización y misión para los jóvenes. ¡Somos «misioneros en la cabeza, en la boca y en el corazón»!'
        ]) + '<button type="button" class="jbtn" data-goto="#quienes">Conocer más de JUMA</button>';
      case 'reuniones_horario': {
        const d = domingos(); const n = d[0];
        return P([
          `Nos reunimos <b>todos los domingos</b>. Hora: <b>${esc(hora())}</b>. Lugar: <b>${esc(lugar())}</b>.`,
          n ? `El próximo encuentro es el <b>${n.dia} de ${n.mes}</b>: ${esc(n.tema)}.` : '',
          `<a href="${esc(mapsUrl())}" target="_blank" rel="noopener" style="display:inline-block;margin-top:4px;color:var(--royal);font-weight:800;text-decoration:underline">📍 Ver cómo llegar en Google Maps</a>`,
          'Cada encuentro tiene oración, formación, animación y compartir.'
        ]);
      }
      case 'inscripcion':
        return P([
          '¡Qué alegría que quieras unirte a JUMA! 🙌',
          'Si eres joven (y si eres menor de edad, con los datos de tu representante), solo llena la <b>planilla de inscripción</b> aquí mismo y envíala por WhatsApp a un coordinador con un toque.'
        ]) + '<button type="button" class="jbtn" data-open-form>Llenar la planilla</button>';
      case 'contacto_coordinadores':
        return P([
          `Puedes escribirle directo a un coordinador por WhatsApp: ${waLinks()}.`,
          'También síguenos en <a href="https://www.instagram.com/juma_duaca/" target="_blank" rel="noopener">Instagram</a>, <a href="https://www.tiktok.com/@juma.duaca" target="_blank" rel="noopener">TikTok</a> y nuestro <a href="https://whatsapp.com/channel/0029VaqbBJ972WTqOwLsLL0u" target="_blank" rel="noopener">canal de WhatsApp</a>.'
        ]);
      case 'formacion_general':
        return P([
          'La formación misionera dura <b>cinco años</b> (uno por cada continente y color de franela) y se apoya en cuatro pilares: <b>formación, evangelización, animación y recreación/compartir</b>:',
          YEARS.map((y) => `• <b>${esc(y.ord)}, ${esc(y.name)}:</b> ${esc(y.title)}`).join('<br>'),
          'Pregúntame por cualquier continente (África, América, Europa, Asia u Oceanía).'
        ]) + '<button type="button" class="jbtn" data-goto="#formacion">Ver formación</button>';
      case 'continente_africa':
      case 'continente_america':
      case 'continente_europa':
      case 'continente_asia':
      case 'continente_oceania': {
        const idxMap = { continente_africa: 0, continente_america: 1, continente_europa: 2, continente_asia: 3, continente_oceania: 4 };
        const y = yearData(idxMap[intent]);
        return P([`<b>${esc(y.ord)} · ${esc(y.name)} (${esc(y.eje)})</b>`, `<b>${esc(y.title)}.</b> ${esc(y.text)}`, 'Temas principales: ' + y.topics.slice(0, 5).map((x) => esc(x.t)).join(', ') + '.']);
      }
      case 'areas_servicio': {
        const ar = $$('#areas .areas h3').map((h) => esc(txt(h)));
        return P(['Cada joven tiene un don para servir. Nuestras áreas en JUMA son:', (ar.length ? ar.join(', ') : 'Coro, Liturgia, Logística, Animación') + '.', 'Cada área cuenta con un encargado y un auxiliar.']);
      }
      case 'juegos': {
        if (has(t, ['chinchon', 'baraja espanola', 'baraja inglesa', 'conga'])) {
          return P(['🃏 <b>Chinchón JUMA (2 a 6 jugadores):</b> elige entre la <b>Baraja Inglesa</b> (52 cartas, predeterminada) o la <b>Baraja Española</b> (40 o 48 cartas), con o sin comodines, contra bots o en línea con amigos por código/QR.']) + '<button type="button" class="jbtn" data-launch-game="juegos/chinchon.html">🃏 Jugar Chinchón JUMA</button>';
        }
        if (has(t, ['uno', 'cartas', '7 0', 'siete cero'])) {
          return P(['🃏 <b>UNO JUMA (hasta 12 jugadores):</b> juega con bots o con tus amigos por código o QR, con +2/+4 acumulables, regla 7-0, reto trivia opcional y el botón <b>«¡JUMA!»</b> cuando te quede 1 carta.']) + '<button type="button" class="jbtn" data-launch-game="juegos/uno-juma.html">🃏 Jugar UNO JUMA</button>';
        }
        if (has(t, ['huyendo', 'santa', 'grinch', 'patineta'])) {
          return P(['🛷 <b>Huyendo del pecado (Edición Navidad):</b> corres con Santa Claus esquivando obstáculos mientras El Grinch te persigue. Usa monedas para subir imán, multiplicador, jetpack y comprar patinetas con escudo.']) + '<button type="button" class="jbtn" data-launch-game="juegos/huyendo-del-pecado.html">🛷 Jugar Huyendo del pecado</button>';
        }
        if (has(t, ['premio', 'carro', 'carrera'])) {
          return P(['🏎️ <b>Gran Premio de la Fe:</b> carreras 3D por pistas temáticas. Puedes elegir Calidad Media o Baja en ajustes para máxima fluidez y usar derrape en curvas para ganar turbo.']) + '<button type="button" class="jbtn" data-launch-game="juegos/gran-premio-de-la-fe.html">🏎️ Jugar Gran Premio</button>';
        }
        if (has(t, ['piano', 'tiles', 'cancion', 'musica'])) {
          return P(['🎹 <b>Piano Tiles JUMA:</b> canciones reales al ritmo (Hakuna, Siervas, Athenas, Alfareros, Son By Four, Verónica Sanfilippo, El Burrito de Belén, El Travolta de Petare, Alma Misionera Rock y más). Toca las teclas al ritmo sin pisar los espacios vacíos.']) + '<div class="jact"><button type="button" class="jact-btn" data-launch-game="juegos/piano-juma.html">🎹 Piano Tiles</button><button type="button" class="jact-btn" data-launch-music="">🎵 Solo escuchar Música</button></div>';
        }
        if (has(t, ['camino', 'misionero', 'ruta', 'apostol', 'peregrino'])) {
          return P(['✝️ <b>Camino del misionero (Extendido):</b> 8 rutas en 3D (incluyendo Montaña, Costa, Campamento y Duaca en Navidad), 64 encuentros, 3 dificultades (Peregrino, Misionero, Apóstol), doble salto, barra de energía, 10 Estrellas de Gracia y pistas con <b>🕯️ Discernir</b>.']) + '<button type="button" class="jbtn" data-launch-game="juegos/camino-del-misionero.html">✝️ Jugar Camino</button>';
        }
        if (has(t, ['palabras', 'rueda', 'sacristan'])) {
          return P(['🧩 <b>Palabras JUMA</b> tiene 500 niveles de crucigrama misionero y <b>Rueda y pinta</b> 260 niveles de laberintos; además tienes <b>UNO JUMA</b>, <b>Camino del misionero</b> (8 rutas 3D), <b>Piano Tiles JUMA</b>, <b>El Sacristán</b>, <b>Memoria de Santos</b>, <b>Ángel que vuela</b> y <b>Cuentas de Gracia</b>.']) + '<button type="button" class="jbtn" data-goto="#juegos">Ir a Juegos</button>';
        }
        return P([
          '🎮 En la sección de <b>Juegos</b> tienes 13 minijuegos católicos para divertirte y ganar puntos misioneros:',
          '• <b>UNO JUMA:</b> cartas clásico hasta 12 jugadores.<br>• <b>Piano Tiles JUMA:</b> canciones reales al ritmo.<br>• <b>Camino del misionero:</b> 8 rutas 3D, 64 personajes y estrellas.<br>• <b>Huyendo del pecado (Navidad)</b> y <b>Gran Premio de la Fe</b>.<br>• <b>Luz contra el pecado</b>, <b>Palabras JUMA</b> (500 niveles), <b>Rueda y pinta</b> (260), <b>El Sacristán</b>, <b>Memoria de Santos</b>, <b>Ángel que vuela</b> y <b>Cuentas de Gracia</b>.'
        ]) + '<button type="button" class="jbtn" data-goto="#juegos">Ir a Juegos</button>';
      }
      case 'puntos_rangos': {
        const estMis = typeof misioneros !== 'undefined' && typeof misioneros.estado === 'function' ? misioneros.estado() : null;
        const misPts = estMis ? estMis.pts : (typeof misioneros !== 'undefined' ? misioneros.puntos() : 0);
        const niv = estMis ? estMis.nivel : null;
        return P([
          '🏆 Ganas <b>puntos misioneros</b> al leer la Biblia/oraciones/libros, entrar a tus secciones y jugar minijuegos cada día.',
          niv ? `Ahora mismo tienes <b>${misPts.toLocaleString('es-VE')} puntos</b> y tu rango actual es <b>${esc(niv.nombre)}</b>${niv.siguiente ? ` (te faltan ${niv.faltan.toLocaleString('es-VE')} para <i>${esc(niv.siguiente.nombre)}</i>)` : ' (¡rango máximo!)'}.` : 'Hay 10 rangos misioneros por desbloquear conforme sumas puntos.',
          'En tu <b>Perfil</b> encontrarás el botón <b>«🏆 Ver ranking de puntos»</b> para comparar tu puntaje con toda la comunidad.'
        ]) + '<button type="button" class="jbtn" data-goto="#comunidad">Ir a mi Perfil y Ranking</button>';
      }
      case 'biblioteca_libros': {
        if (has(t, ['biblia', 'straubinger', 'platense'])) {
          return P(['📖 La <b>Sagrada Biblia Católica (Edición Platense · Mons. Juan Straubinger)</b> ya está completa en Biblioteca con los <b>73 libros canónicos</b> y buscador rápido.']) + '<button type="button" class="jbtn" data-launch-book="biblia-catolica">📖 Abrir Biblia Católica</button>';
        }
        if (has(t, ['cancionero', 'aguinaldo', 'travolta', 'cuatro'])) {
          return P(['🎶 El <b>Cancionero Venezolano · Aguinaldos</b> trae 46 aguinaldos tradicionales con acordes completos en todas sus estrofas, transpositor de tono y <i>El Travolta de Petare</i>.']) + '<button type="button" class="jbtn" data-launch-book="cancionero-aguinaldos">🎶 Abrir Cancionero</button>';
        }
        return P([
          '📚 En la <b>Biblioteca JUMA</b> tienes 4 libros interactivos (también en EPUB/PDF):',
          '• <b>Sagrada Biblia Católica</b> (73 libros completos)<br>• <b>Manual de identidad JUMA</b><br>• <b>Los quiero así</b> (San José Allamano)<br>• <b>Cancionero Venezolano · Aguinaldos</b> (46 cantos con acordes y transpositor)',
          'Y si quieres escuchar canciones, ya tenemos también nuestro <b>Reproductor de Música Católica</b>.'
        ]) + '<div class="jact"><button type="button" class="jact-btn" data-goto="#biblioteca">📚 Abrir Biblioteca</button><button type="button" class="jact-btn" data-launch-music="">🎵 Música Católica</button></div>';
      }
      case 'encuestas_sorteo': {
        const pend = typeof getPendingEncuestasCount === 'function' ? getPendingEncuestasCount() : 0;
        const visRifa = typeof rifaData !== 'undefined' && rifaData && rifaData.visible;
        const spinningLive = typeof rifaHasLiveSpin === 'function' && rifaHasLiveSpin();
        return P([
          '🗳️ En <b>Encuestas y votaciones</b> los jóvenes inscritos pueden votar en las encuestas activas antes de su fecha límite.',
          pend > 0 ? `Tienes <b>${pend} votación(es) pendiente(s)</b> por responder.` : 'Cuando haya una votación publicada por los coordinadores aparecerá ahí.',
          spinningLive ? '🔴🎲 <b>¡ATENCIÓN! Hay una ruleta del sorteo girando EN VIVO ahora mismo!</b>' : (visRifa ? '🎲 ¡Además hay un <b>Sorteo / Rifa visible</b> activo ahora mismo!' : 'Los sorteos con ruleta al azar giran en vivo para todos cuando un coordinador los habilita.')
        ]) + '<button type="button" class="jbtn" data-goto="#encuestas">Ir a Encuestas y Sorteos</button>';
      }
      case 'cumpleanos': {
        const bdayList = getCumpleanosList(cfg).filter((c) => c.esHoy);
        if (bdayList.length) {
          return P([
            `🎂 ¡Hoy está(n) de cumpleaños en JUMA: <b>${bdayList.map((c) => esc(c.nombre)).join(', ')}</b>! 🎉`,
            'Puedes felicitarles por WhatsApp desde el aviso o en la sección de Comunidad.'
          ]) + '<button type="button" class="jbtn" data-goto="#comunidad">Ver Comunidad</button>';
        }
        const proxC = getCumpleanosList(cfg).filter((c) => c.dias >= 0).slice(0, 3);
        return P([
          '🎂 Hoy no tenemos cumpleañeros registrados en JUMA.',
          proxC.length ? 'Próximos cumpleaños: ' + proxC.map((c) => `<b>${esc(c.nombre)}</b> (${esc(c.fechaTxt || 'pronto')})`).join(', ') + '.' : 'Puedes ver todos los cumpleaños del mes en Comunidad.'
        ]);
      }
      case 'comunidad_muro':
        return P([
          '👥 En <b>Comunidad</b> ves tu perfil misionero, tu código QR para pasar asistencia, el ranking de puntos, la galería/muro, las notificaciones y los compañeros inscritos.'
        ]) + '<button type="button" class="jbtn" data-goto="#comunidad">Ir a Comunidad</button>';
      case 'evangelio_hoy':
        if (window.JORIEL_BRAIN && typeof window.JORIEL_BRAIN.gospelOfDay === 'function') {
          const g = window.JORIEL_BRAIN.gospelOfDay(new Date(), typeof ADV_POSADAS_LITURGIA !== 'undefined' ? ADV_POSADAS_LITURGIA : []);
          if (g && g.html) return g.html;
        }
        if (FE) {
          const L = FE.liturgia(new Date());
          return P([`Hoy es <b>${esc(L.fiesta || L.nombre)}</b> (ciclo ${L.ciclo}, año ${L.par}).`, 'Lee las lecturas y el Evangelio de hoy aquí:', '<a href="https://www.vaticannews.va/es/evangelio-de-hoy.html" target="_blank" rel="noopener">Lecturas y Evangelio de hoy (Vatican News)</a><br><a href="https://evangeliodeldia.org/" target="_blank" rel="noopener">Evangelio y reflexión del día</a>']);
        }
        break;
      case 'rosario_misterios':
        if (FE) {
          const m = FE.misteriosHoy(new Date());
          return P([`Hoy se rezan los <b>${esc(m.n.toLowerCase())}</b>:`, m.l.map((x, i) => `${i + 1}. ${esc(x)}`).join('<br>'), 'En cada misterio: 1 Padre Nuestro, 10 Avemarías y 1 Gloria.']) + '<button type="button" class="jbtn" data-feopen="ros">Ver guía del Rosario</button>';
        }
        break;
      case 'rosario_misionero':
        if (FE) {
          return P(['El <b>rosario misionero</b> ofrece cada decena por un continente:', FE.MISIONERO.map(([, , c, s], i) => `• <b>${i + 1}.ª ${esc(c)}:</b> ${esc(s)}`).join('<br>'), '¡Son los mismos colores de nuestros cinco años!']) + '<button type="button" class="jbtn" data-feopen="rmi">Ver rosario misionero</button>';
        }
        break;
      case 'liturgia_color':
        if (FE) {
          const L = FE.liturgia(new Date());
          return P([`Hoy es <b>${esc(L.fiesta || L.nombre)}</b>.`, `Tiempo: <b>${esc(L.tiempo)}</b>. Color: <b>${esc(L.color.n)}</b>.`, `Significa: ${esc(L.color.s)}`]) + '<button type="button" class="jbtn" data-feopen="col">Ver colores litúrgicos</button>';
        }
        break;
      case 'partes_misa':
        if (FE) {
          return P(['La misa tiene cinco partes:', FE.MISA.map(([n, p]) => `• <b>${esc(n)}</b> — ${esc(p.toLowerCase())}`).join('<br>'), 'Cuando el sacerdote dice «El Señor esté con ustedes», respondemos: «Y con tu espíritu».']) + '<button type="button" class="jbtn" data-feopen="misa">Ver guía de la Misa</button>';
        }
        break;
      case 'cantos_misa':
        if (FE) {
          return P(['Algunos cantos conocidos para la misa:', FE.CANTOS.map(([m, l]) => `• <b>${esc(m)}:</b> ${l.map(esc).join(', ')}`).join('<br>'), 'Y si buscas aguinaldos navideños para las Posadas, revisa el Cancionero en la Biblioteca. 🎶']) + '<button type="button" class="jbtn" data-goto="#biblioteca">Ver Cancionero</button>';
        }
        break;
      case 'oraciones': {
        if (FE) {
          const o = FE.oracion(t);
          if (o) return `<p><b>${esc(o.t)}</b></p>` + (o.x || []).map((p) => `<p>${esc(p)}</p>`).join('') + (o.l ? `<p>${o.l.map((x, i) => `${i + 1}. ${esc(x)}`).join('<br>')}</p>` : '');
          return P(['Tengo el Padre Nuestro, Ave María, Credo, Salve, Ángel de la guarda, Acto de contrición («Jesús, mi Señor y Redentor») y más. Escríbeme el nombre de la que necesites.']) + '<button type="button" class="jbtn" data-feopen="ora">Ver todas las oraciones</button>';
        }
        break;
      }
      case 'santos_consolata':
        if (has(t, ['cafasso'])) return santo(2);
        if (has(t, ['leonella', 'sgorbati', 'somalia'])) return santo(3);
        if (has(t, ['irene', 'stefani', 'nyaatha', 'kenia'])) return santo(4);
        if (has(t, ['allamano', 'fundador'])) return santo(1);
        if (has(t, ['consolata'])) return santo(0);
        return P(['Nos acompañan María Consolata, San José Allamano, San José Cafasso, la beata Leonella Sgorbati y la beata Irene Stefani.', 'También conocerás santos jóvenes como San Carlo Acutis, Domingo Savio, Chiara Badano y Laura Vicuña.']) + '<button type="button" class="jbtn" data-goto="#santos">Ver santos y beatos</button>';
      case 'mapa_consolata':
        if (FE) {
          return P([`Los Misioneros y las Misioneras de la Consolata están en <b>${FE.PAISES ? Object.keys(FE.PAISES).length : 34} países</b> de África, América, Europa y Asia. ¡Y Duaca está en ese mapa!`, 'Pregúntame por cualquier país, por ejemplo: «¿Desde cuándo están en Venezuela?»']) + '<button type="button" class="jbtn" data-goto="#mapa">Ver el mapa</button>';
        }
        break;
      case 'testimonios':
        return P(['En «Experiencias que nos marcaron» puedes leer testimonios reales de jóvenes y misioneros de JUMA.']) + '<button type="button" class="jbtn" data-goto="#testimonios">Ver testimonios</button>';
      case 'animo_consejo': {
        const frase = FRASES[Math.floor(Math.random() * FRASES.length)];
        return P([
          '💙 No estás solo(a): Dios camina contigo incluso en los días pesados o tristes. Respira hondo y pon lo que sientes en manos de Jesús y de Nuestra Madre Consolata.',
          `Recuerda esta palabra de San José Allamano: ${frase}`,
          `Si quieres hablar o desahogarte con alguien de confianza en JUMA, escríbele a nuestros coordinadores: ${waLinks()}.`
        ]);
      }
      case 'app_tecnica_offline':
        return P([
          '📲 ¡Sí! La app de JUMA funciona como PWA / aplicación instalable y guarda juegos, libros, guías de Posadas y oraciones para usarlos <b>sin internet</b>.',
          'Si ves una actualización nueva, recarga la página o abre y cierra la app con internet para que el Service Worker descargue los cambios recientes.'
        ]);
      case 'actividades_retiros': {
        const proxP = proxPosadaInfo();
        const a = (cfg.actividades || []).filter((x) => x && x.t);
        const ps = [];
        if (proxP) ps.push(`🕯️ <b>Próxima Posada (${esc(proxP.etiqueta)}):</b> ${esc(proxP.item.titulo || 'Posada')} · 📍 ${esc(proxP.item.refNombre || 'Por confirmar')} → 🏠 ${esc(proxP.item.casaNombre || 'Por confirmar')}`);
        if (a.length) ps.push('Próximas actividades:<br>' + a.map((x) => `• <b>${esc(x.t)}</b>${x.f ? ' — ' + esc(x.f) : ''}${x.d ? ': ' + esc(x.d) : ''}`).join('<br>'));
        else if (!proxP) ps.push('Hacemos posadas, retiros, campamentos y misiones en caseríos. Las fechas se anuncian en la app y en nuestro canal de WhatsApp.');
        return P(ps) + (proxP ? `<button type="button" class="jbtn" data-goto-posada="${esc(proxP.item.id)}">🕯️ Abrir Posada</button>` : '');
      }
    }
    return null;
  }

  function detectarTonoEmpatico(t, intent) {
    if (['animo_consejo', 'relacion_familia_padres'].includes(intent)) return '';
    if (has(t, ['nervios', 'pena ', 'miedo', 'preocup', 'estres', 'triste', 'agobiad', 'dificil', 'verguenza'])) {
      return '<p style="color:#1E48A8;font-weight:700">💙 Tranquilo(a), es súper normal sentirse así al principio — vamos paso a paso:</p>';
    }
    return '';
  }

  function attachFollowupChips(html, topic) {
    if (!topic || !JUMA_DEEP[topic]) return html;
    const btns = [];
    if (JUMA_DEEP[topic].more && !jCtx.seen.has(topic + ':more')) {
      btns.push('<button type="button" class="jbtn" style="margin:6px 6px 0 0;background:#0A235C" data-jask="explícame más sobre eso">📖 Profundizar</button>');
    }
    if (JUMA_DEEP[topic].tips) {
      btns.push('<button type="button" class="jbtn" style="margin:6px 6px 0 0;background:#15803D" data-jask="dame otro tip">💡 Dame un tip</button>');
    }
    return btns.length ? html + '<div style="margin-top:4px">' + btns.join('') + '</div>' : html;
  }

  function answer(q) {
    const t = ' ' + norm(q) + ' ';
    const FE = window.JUMA_FE;
    const JB = window.JORIEL_BRAIN;
    jCtx.turns++;
    jCtx.history.push(norm(q));
    if (jCtx.history.length > 6) jCtx.history.shift();
    jCtx.pendingExec = null;

    if (JB) {
      const regRec = typeof getRegisteredUserRecord === 'function' ? getRegisteredUserRecord() : null;
      const uName = JB.personalizeName(q, jCtx, regRec);

      // 0a. Respuesta activa a reto de Trivia
      const triviaAns = JB.resolveTrivia(q, jCtx);
      if (triviaAns) return triviaAns;

      // 0b. Cálculos matemáticos y cuentas contables (sobre texto crudo antes de limpiar símbolos)
      const mathRes = JB.solveMath(q);
      if (mathRes && mathRes.html) {
        jCtx.lastTopic = 'calculo_matematicas';
        return mathRes.html;
      }

      // 0c. Comandos directos para interactuar con cualquier juego, libro o sección de la app
      const act = JB.detectAppAction(q);
      if (act && act.html) {
        if (act.autoRun) jCtx.pendingExec = act;
        return act.html;
      }

      // 0d. Oración personalizada por una intención del usuario
      if (/\b(?:ora|reza|oracion|pide|pedir)\b.+\bpor\b/i.test(q)) {
        const pr = JB.buildCustomPrayer(q);
        if (pr) { jCtx.lastTopic = 'oracion_por_intencion'; return pr; }
      }

      // 0e. Chistes, trivia o resumen de asistente si es pedido directo
      if (has(t, [' chiste', ' cuentame algo gracioso', ' hazme reir', ' broma '])) {
        jCtx.lastTopic = 'chistes_humor';
        return JB.tellJoke(jCtx);
      }
      if (has(t, [' trivia', ' adivinanza', ' reto biblico', ' hazme una pregunta'])) {
        jCtx.lastTopic = 'trivia_reto';
        return JB.startTrivia(jCtx);
      }
      if (has(t, [' evangelio de hoy', ' evangelio del dia', ' lecturas de hoy', ' palabra de dios para hoy'])) {
        jCtx.lastTopic = 'evangelio_hoy';
        return JB.gospelOfDay(new Date(), typeof ADV_POSADAS_LITURGIA !== 'undefined' ? ADV_POSADAS_LITURGIA : []).html;
      }
      if (has(t, [' como asistente', ' resumen del dia', ' resumen de hoy', ' mi asistente virtual'])) {
        return respondByIntent('ayuda_general', q, t);
      }

      // 0e2. Conocimiento católico profundo y versículos / apoyo espiritual
      if (typeof JB.answerCatholicQA === 'function') {
        const qaHtml = JB.answerCatholicQA(q);
        if (qaHtml) return qaHtml;
      }
      if (typeof JB.buildSpiritualSupport === 'function') {
        const spHtml = JB.buildSpiritualSupport(q);
        if (spHtml) return spHtml;
      }

      // 0f. Envoltorio de fluidez natural con memoria de nombre cuando aplica más abajo
      jCtx._wrapFluent = (html, warm) => JB.composeFluent(html, { name: uName, turn: jCtx.turns, warm });
    } else {
      jCtx._wrapFluent = (html) => html;
    }

    // 0. Buscador semántico directo en Posadas 1-9 y Santos Jóvenes reales
    const vivo = buscarConocimientoVivo(q, t);
    if (vivo) return vivo;

    // 1. Entidades exactas (oración puntual, país en el mapa o santo específico)
    if (FE) {
      const o = FE.oracion(t);
      if (o) {
        jCtx.lastTopic = 'oraciones';
        return `<p><b>${esc(o.t)}</b></p>` + (o.x || []).map((p) => `<p>${esc(p)}</p>`).join('') + (o.l ? `<p>${o.l.map((x, i) => `${i + 1}. ${esc(x)}`).join('<br>')}</p>` : '');
      }

      const AL = { cd: ['congo'], us: ['eeuu', 'usa', 'norteamerica'], kr: ['corea'], sz: ['suazilandia', 'eswatini'], dj: ['djibouti'], gw: ['guinea bisau', 'guinea'], kz: ['kazajstan', 'kazakhstan'], kg: ['kirguizistan', 'kirguistan'], gb: ['inglaterra', 'gran bretana', 'londres'], ci: ['costa de marfil'] };
      const PK = FE.PAISES ? Object.keys(FE.PAISES).find((k) => [norm(FE.PAISES[k].n).trim()].concat(AL[k] || []).some((x) => t.includes(' ' + x + ' '))) : null;
      if (PK && has(t, [' desde', ' cuando', ' llegaron', ' llego', ' estan', ' esta la', ' consolata', ' misioner', ' mision', ' pagina', ' web', ' ano ', ' anos'])) {
        jCtx.lastTopic = 'mapa_consolata';
        const d = FE.PAISES[PK]; const quien = d.q === 'mc' ? 'Misioneras de la Consolata' : 'Misioneros de la Consolata';
        return P([d.y ? (d.y === 1901 ? `Los Misioneros de la Consolata nacieron en <b>${esc(d.n)}</b> en <b>1901</b>.` : `Los <b>${quien}</b> están en <b>${esc(d.n)}</b> desde <b>${d.y}</b>.`) : `En <b>${esc(d.n)}</b> están las <b>${quien}</b>.`].concat(d.x ? [esc(d.x)] : []).concat([`Su página: <a href="${d.w}" target="_blank" rel="noopener">${esc(d.w.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</a>`])) + `<button type="button" class="jbtn" data-mapk="${PK}">Verlo en el mapa</button>`;
      }
    }
    if (has(t, ['cafasso'])) { jCtx.lastTopic = 'santos_consolata'; return santo(2); }
    if (has(t, ['leonella', 'sgorbati', 'perdono', 'somalia'])) { jCtx.lastTopic = 'santos_consolata'; return santo(3); }
    if (has(t, ['irene', 'stefani', 'nyaatha', 'kenia'])) { jCtx.lastTopic = 'santos_consolata'; return santo(4); }

    // 2. Clasificación con Súper Red Wide & Deep (~3.1M parámetros + memoria y multi-intención)
    if (window.JORIEL_NN && typeof window.JORIEL_NN.predict === 'function') {
      const pred = window.JORIEL_NN.predict(q);
      const margin = (pred && Array.isArray(pred.top) && pred.top[1]) ? (pred.confidence - pred.top[1].prob) : (pred ? pred.confidence : 0);
      if (pred && pred.intent && (pred.confidence >= 0.32 || (pred.confidence >= 0.22 && margin >= 0.05))) {
        const esSeguimiento = pred.intent === 'seguimiento_profundizar' || pred.intent === 'seguimiento_tip' || pred.intent === 'confirmacion_si' || pred.intent === 'negacion_no';
        let r = respondByIntent(pred.intent, q, t);
        if (pred.intent === 'seguimiento_profundizar' && jCtx.lastTopic) {
          jCtx.seen.add(jCtx.lastTopic + ':more');
        }
        // Si la consulta combina claramente 2 temas distintos (ej: "posada de hoy y puntos"), responder ambos
        const sec = !esSeguimiento && Array.isArray(pred.top) && pred.top[1];
        if (r && sec && sec.intent !== pred.intent && sec.prob >= 0.22 && pred.confidence < 0.72 && !['saludo', 'despedida_gracias', 'seguimiento_profundizar', 'seguimiento_tip', 'confirmacion_si', 'negacion_no'].includes(sec.intent)) {
          const r2 = respondByIntent(sec.intent, q, t);
          if (r2) r += '<hr style="border:0;border-top:1px dashed #CBD5E1;margin:10px 0">' + r2;
        }
        if (!esSeguimiento && !['saludo', 'despedida_gracias', 'ayuda_general', 'charla_estado_animo_joriel'].includes(pred.intent)) {
          jCtx.lastTopic = pred.intent;
        }
        if (r) {
          const temaFinal = esSeguimiento ? jCtx.lastTopic : pred.intent;
          const empatia = detectarTonoEmpatico(t, temaFinal);
          const wrapped = jCtx._wrapFluent ? jCtx._wrapFluent(r, !empatia && !['saludo', 'despedida_gracias'].includes(pred.intent)) : r;
          return attachFollowupChips(empatia + wrapped, temaFinal);
        }
      }
      if (pred && Array.isArray(pred.top) && pred.confidence >= 0.14) {
        const sugs = pred.top
          .filter((x) => x.prob >= 0.08 && INTENT_LABELS[x.intent])
          .slice(0, 3)
          .map((x) => `<button type="button" class="jbtn" style="margin:4px 6px 0 0" data-jask="${esc(INTENT_LABELS[x.intent])}">${esc(INTENT_LABELS[x.intent])}</button>`)
          .join('');
        if (sugs) {
          return P(['Para darte la respuesta exacta, cuéntame si te refieres a alguno de estos temas 🤔:', sugs, `O si prefieres hablar directo con alguien del equipo: ${waLinks()}.`]);
        }
      }
    }

    // 3. Respaldo inteligente contextual (antes de decir "no sé")
    if (has(t, ['posada', 'adviento'])) { jCtx.lastTopic = 'proxima_posada'; return respondByIntent('proxima_posada', q, t); }
    if (has(t, ['hola', 'buenas', 'epa'])) return respondByIntent('saludo', q, t);
    if (has(t, ['juma'])) { jCtx.lastTopic = 'que_es_juma'; return respondByIntent('que_es_juma', q, t); }
    if (has(t, ['musica', 'cancion', 'cantar', 'alabanza', 'adoracion'])) {
      return respondByIntent('musica_instrumentos_coro', q, t);
    }
    return P([
      '🤔 Quiero darte justo lo que buscas. Aunque no capté exacto ese punto, puedo ayudarte al instante con:',
      '<div class="jact"><button type="button" class="jact-btn" data-jask="evangelio de hoy">📖 Evangelio de hoy</button><button type="button" class="jact-btn" data-jask="dame un versículo">✨ Versículo</button><button type="button" class="jact-btn" data-launch-music="">🎵 Música Católica</button><button type="button" class="jact-btn" data-jask="qué encuestas hay">🗳️ Encuestas</button><button type="button" class="jact-btn" data-jask="quién cumple años hoy">🎂 Cumpleaños</button></div>',
      `O escríbele directo a un coordinador por WhatsApp: ${waLinks()}.`
    ]);
  }

  const CHIPS = [
    { label: '📖 Evangelio', q: 'evangelio de hoy' },
    { label: '🎵 Música Católica', q: 'abre música católica' },
    { label: '🕯️ Posada', q: 'próxima posada' },
    { label: '🃏 UNO JUMA', q: 'qué es uno juma' },
    { label: '😂 Chiste', q: 'cuéntame un chiste' },
    { label: '🎯 Trivia', q: 'juguemos trivia' },
    { label: '🧮 Cuenta', q: 'cuánto es 25% de 800' },
    { label: '✝️ Mandamientos', q: 'cuáles son los 10 mandamientos' },
    { label: '🎂 Cumples', q: 'próximos cumpleaños' }
  ];

  function proxPosadaInfo() {
    if (typeof advSortedItems !== 'function' || typeof advLocalIsoDate !== 'function') return null;
    const hoy = advLocalIsoDate(0);
    const manana = advLocalIsoDate(1);
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const proximas = advSortedItems().filter((x) => {
      const f = String(x && x.fecha || '');
      if (!f) return true;
      if (f > hoy) return true;
      if (f < hoy) return false;
      const hFin = String(x.casaHora || x.refHora || '23:59');
      return hFin >= hhmm;
    });
    if (!proximas.length) return null;
    const item = proximas[0];
    const f = String(item.fecha || '');
    const etiqueta = f === hoy ? 'HOY' : (f === manana ? 'MAÑANA' : (advFmtFecha(f) || item.dia || 'pronto'));
    const pNum = typeof advResolvePosadaNum === 'function' ? advResolvePosadaNum(item) : 0;
    return { item, etiqueta, esHoy: f === hoy, esManana: f === manana, pNum };
  }
  function abrirPosadaDesdeJoriel(id) {
    if (typeof advSelectedId !== 'undefined') advSelectedId = id || '';
    if (typeof advEditing !== 'undefined') advEditing = null;
    if (typeof advMapOpen !== 'undefined') advMapOpen = false;
    switchSection('adviento');
  }
  const J_HIDE_KEY = 'juma-joriel-hidden';
  const J_POS_KEY = 'juma-joriel-pos';
  const topJorielBtn = document.getElementById('btn-top-joriel');

  const wrap = document.createElement('div');
  wrap.className = 'jfab-wrap';
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'jchat-btn'; btn.setAttribute('aria-label', 'Hablar con Joriel, el asistente de JUMA');
  btn.innerHTML = `<img src="${AV}" alt=""><i class="dot" aria-hidden="true"></i><span class="t">Joriel</span>`;
  const minBtn = document.createElement('button');
  minBtn.type = 'button'; minBtn.className = 'jchat-min';
  minBtn.setAttribute('aria-label', 'Quitar ventana flotante de Joriel');
  minBtn.setAttribute('title', 'Mover Joriel junto a Amigos');
  minBtn.textContent = '×';
  wrap.appendChild(btn);
  wrap.appendChild(minBtn);
  document.body.appendChild(wrap);

  let box = null, log = null, first = true, streamTimer = 0;
  let suppressOpenUntil = 0;

  function isJorielHidden() {
    try { return localStorage.getItem(J_HIDE_KEY) === '1'; } catch (e) { return false; }
  }
  function getJorielBounds() {
    const ww = window.innerWidth || 360;
    const wh = window.innerHeight || 640;
    const rect = wrap.getBoundingClientRect();
    const w = rect.width || (ww <= 640 ? 58 : 132);
    const h = rect.height || 58;
    const minLeft = ww >= 1024 ? 276 : 12;
    const maxLeft = Math.max(minLeft, ww - w - 12);
    const minTop = 66;
    const bottomReserve = ww <= 640 ? 80 : 14;
    const maxTop = Math.max(minTop, wh - h - bottomReserve);
    return { ww, wh, w, h, minLeft, maxLeft, minTop, maxTop };
  }
  function applySavedPos() {
    let savedPos = null;
    try { savedPos = JSON.parse(localStorage.getItem(J_POS_KEY) || 'null'); } catch (e) {}
    if (!savedPos || (savedPos.side !== 'left' && savedPos.side !== 'right')) {
      wrap.classList.remove('has-pos', 'on-right');
      wrap.style.left = ''; wrap.style.top = '';
      return;
    }
    wrap.classList.add('has-pos');
    const b = getJorielBounds();
    const x = savedPos.side === 'right' ? b.maxLeft : b.minLeft;
    const ySpan = Math.max(1, b.maxTop - b.minTop);
    const y = Math.round(b.minTop + Math.max(0, Math.min(1, Number(savedPos.yPct) || 0.82)) * ySpan);
    wrap.classList.toggle('on-right', savedPos.side === 'right');
    wrap.style.left = x + 'px';
    wrap.style.top = Math.max(b.minTop, Math.min(b.maxTop, y)) + 'px';
  }
  function syncJorielDockUI() {
    const hidden = isJorielHidden();
    const chatOpen = !!(box && box.style.display !== 'none');
    wrap.style.display = (hidden || chatOpen) ? 'none' : '';
    if (topJorielBtn) topJorielBtn.classList.toggle('hide', !hidden);
    if (!hidden && !chatOpen) applySavedPos();
  }
  function hideJorielToTopbar() {
    try { localStorage.setItem(J_HIDE_KEY, '1'); } catch (e) {}
    hideHello();
    if (box && box.style.display !== 'none') box.style.display = 'none';
    syncJorielDockUI();
    if (topJorielBtn && !reduced() && topJorielBtn.animate) {
      topJorielBtn.animate([{ transform: 'scale(0.65)', opacity: 0.4 }, { transform: 'scale(1)', opacity: 1 }], { duration: 220, easing: 'cubic-bezier(0.22,1,0.36,1)' });
    }
  }
  function restoreJorielFromTopbar() {
    try { localStorage.removeItem(J_HIDE_KEY); } catch (e) {}
    syncJorielDockUI();
    if (!reduced() && wrap.animate) {
      wrap.animate([{ transform: 'scale(0.7)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(0.22,1,0.36,1)' });
    }
  }

  minBtn.addEventListener('click', (e) => { e.stopPropagation(); hideJorielToTopbar(); });
  if (topJorielBtn) topJorielBtn.addEventListener('click', (e) => { e.preventDefault(); restoreJorielFromTopbar(); });

  // Arrastre tipo burbuja de WhatsApp / Messenger con anclaje suave al borde
  let jDrag = null;
  wrap.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.jchat-min')) return;
    if (e.button && e.button !== 0) return;
    const rect = wrap.getBoundingClientRect();
    jDrag = { id: e.pointerId, startX: e.clientX, startY: e.clientY, startLeft: rect.left, startTop: rect.top, curLeft: rect.left, curTop: rect.top, moved: false };
  });
  window.addEventListener('pointermove', (e) => {
    if (!jDrag || e.pointerId !== jDrag.id) return;
    const dx = e.clientX - jDrag.startX;
    const dy = e.clientY - jDrag.startY;
    if (!jDrag.moved && Math.hypot(dx, dy) > 6) {
      jDrag.moved = true;
      wrap.classList.add('has-pos', 'is-dragging');
      try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
    }
    if (!jDrag.moved) return;
    e.preventDefault();
    const b = getJorielBounds();
    const nx = Math.max(8, Math.min(b.ww - b.w - 8, jDrag.startLeft + dx));
    const ny = Math.max(b.minTop, Math.min(b.maxTop, jDrag.startTop + dy));
    jDrag.curLeft = nx;
    jDrag.curTop = ny;
    wrap.style.left = Math.round(nx) + 'px';
    wrap.style.top = Math.round(ny) + 'px';
    wrap.classList.toggle('on-right', (nx + b.w / 2) >= b.ww / 2);
  }, { passive: false });
  function endJorielDrag(e) {
    if (!jDrag || (e.pointerId !== undefined && e.pointerId !== jDrag.id)) return;
    const curLeft = jDrag.curLeft;
    const curTop = jDrag.curTop;
    const moved = jDrag.moved;
    jDrag = null;
    if (!moved) { wrap.classList.remove('is-dragging'); return; }
    void wrap.offsetWidth; // confirma posición actual antes de reactivar la transición de anclaje
    wrap.classList.remove('is-dragging');
    suppressOpenUntil = Date.now() + 260;
    const b = getJorielBounds();
    const side = (curLeft + b.w / 2) >= b.ww / 2 ? 'right' : 'left';
    const snapX = side === 'right' ? b.maxLeft : b.minLeft;
    const clampedY = Math.max(b.minTop, Math.min(b.maxTop, curTop));
    const yPct = (clampedY - b.minTop) / Math.max(1, b.maxTop - b.minTop);
    wrap.classList.toggle('on-right', side === 'right');
    wrap.style.left = Math.round(snapX) + 'px';
    wrap.style.top = Math.round(clampedY) + 'px';
    try { localStorage.setItem(J_POS_KEY, JSON.stringify({ side, yPct: +yPct.toFixed(4) })); } catch (err) {}
  }
  window.addEventListener('pointerup', endJorielDrag);
  window.addEventListener('pointercancel', endJorielDrag);
  window.addEventListener('resize', () => { if (!isJorielHidden()) applySavedPos(); });
  syncJorielDockUI();

  function add(html, me) {
    const m = document.createElement('div'); m.className = 'jmsg' + (me ? ' me' : '');
    m.innerHTML = (me ? '' : `<img src="${AV}" alt="">`) + `<div class="b">${html}</div>`;
    log.appendChild(m); log.scrollTop = log.scrollHeight;
  }
  function runPendingExec() {
    const act = jCtx.pendingExec;
    jCtx.pendingExec = null;
    if (!act) return;
    setTimeout(() => {
      if (!box || box.style.display === 'none') return;
      if (act.type === 'game') { close(); abrirJuego(act.target); }
      else if (act.type === 'music' && window.JUMA_MUSICA) { close(); window.JUMA_MUSICA.openWithQuery(act.target); }
      else if (act.type === 'book') { close(); abrirLibro(act.target); }
      else if (act.type === 'section') { close(); switchSection(act.target); }
      else if (act.type === 'fe' && window.JUMA_FE) { close(); window.JUMA_FE.abrir(act.target); }
      else if (act.type === 'posada') {
        const items = typeof advSortedItems === 'function' ? advSortedItems() : [];
        const match = items.find((it) => typeof advResolvePosadaNum === 'function' && advResolvePosadaNum(it) === Number(act.target));
        close();
        if (match) abrirPosadaDesdeJoriel(match.id);
        else switchSection('adviento');
      }
    }, 650);
  }
  function addStream(html) {
    if (streamTimer) { clearInterval(streamTimer); streamTimer = 0; }
    if (reduced() || String(html || '').length < 40) { add(html, false); runPendingExec(); return; }
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const textFull = (tmp.textContent || '').replace(/\s+/g, ' ').trim();
    const words = textFull.split(' ').filter(Boolean);
    if (words.length <= 5) { add(html, false); runPendingExec(); return; }
    const m = document.createElement('div'); m.className = 'jmsg';
    m.innerHTML = `<img src="${AV}" alt=""><div class="b"><span class="jstream-txt"></span><span class="jstream-cur"></span></div>`;
    log.appendChild(m); log.scrollTop = log.scrollHeight;
    const b = m.querySelector('.b');
    const span = m.querySelector('.jstream-txt');
    let idx = 0;
    const finish = () => {
      if (streamTimer) { clearInterval(streamTimer); streamTimer = 0; }
      b.innerHTML = html;
      log.scrollTop = log.scrollHeight;
      runPendingExec();
    };
    b.addEventListener('click', finish, { once: true });
    const stepSize = Math.max(2, Math.ceil(words.length / 26));
    streamTimer = setInterval(() => {
      idx = Math.min(words.length, idx + stepSize);
      span.textContent = words.slice(0, idx).join(' ');
      log.scrollTop = log.scrollHeight;
      if (idx >= words.length) finish();
    }, 28);
  }
  function reply(q) {
    const ty = document.createElement('div'); ty.className = 'jmsg jtyping'; ty.innerHTML = `<img src="${AV}" alt=""><div class="b"><i></i><i></i><i></i></div>`;
    log.appendChild(ty); log.scrollTop = log.scrollHeight;
    const minWait = new Promise((r) => setTimeout(r, reduced() ? 120 : 380));
    const nnReady = (window.JORIEL_NN && typeof window.JORIEL_NN.ready === 'function' && (!window.JORIEL_NN.isLoaded || !window.JORIEL_NN.isLoaded()))
      ? Promise.race([window.JORIEL_NN.ready().catch(() => false), new Promise((r) => setTimeout(r, 4000))])
      : Promise.resolve(true);
    Promise.all([minWait, nnReady]).then(() => { ty.remove(); addStream(answer(q)); });
  }
  function ask(q) { q = String(q || '').trim(); if (!q) return; add(esc(q), true); reply(q); }
  function open() {
    if (box) { box.style.display = ''; syncJorielDockUI(); setTimeout(() => { try { box.querySelector('input').focus({ preventScroll: true }); } catch (e) {} }, 50); return; }
    const nnP = (window.JORIEL_NN && window.JORIEL_NN.params) ? (window.JORIEL_NN.params / 1e6).toFixed(1) : '34.0';
    box = document.createElement('section'); box.className = 'jchat'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Joriel, asistente de JUMA');
    box.innerHTML = `<div class="jchat-head"><img src="${AV}" alt=""><div class="jchat-head-info"><b>Joriel</b><small id="jchat-sub">Asistente Virtual · ${nnP}M params + Cerebro JUMA</small></div><div class="jchat-head-acts"><button type="button" class="jchat-clear" data-jchat-clear aria-label="Limpiar chat" title="Limpiar conversación">🧹</button><button type="button" class="jchat-x" aria-label="Cerrar">${ic('x')}</button></div></div><div class="jchat-log" aria-live="polite"></div><div class="jchips-box" id="jchips-box"><div class="jchips-bar"><span>⚡ Atajos rápidos</span><button type="button" class="jchips-tog" data-jchips-tog>Ocultar ▾</button></div><div class="jchips">${CHIPS.map((c) => `<button type="button" data-jchip-q="${esc(c.q)}">${esc(c.label)}</button>`).join('')}</div></div><form><label for="jchat-in" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Escribe tu pregunta</label><input id="jchat-in" type="text" autocomplete="off" placeholder="Pídeme versículos, dudas de fe, música, cuentas o abrir algo…"><button type="submit">Enviar</button></form>`;
    document.body.appendChild(box); syncJorielDockUI();
    log = box.querySelector('.jchat-log');
    box.querySelector('.jchat-x').addEventListener('click', close);
    box.querySelector('[data-jchat-clear]').addEventListener('click', () => {
      if (streamTimer) { clearInterval(streamTimer); streamTimer = 0; }
      jCtx.history = []; jCtx.lastTopic = ''; jCtx.pendingYes = ''; jCtx.trivia = null;
      log.innerHTML = '';
      add(`<p>Conversación reiniciada ✨ ¿En qué te ayudo ahora?</p>`);
    });
    box.querySelector('[data-jchips-tog]').addEventListener('click', (e) => {
      const cb = box.querySelector('#jchips-box');
      if (!cb) return;
      const collapsed = cb.classList.toggle('collapsed');
      e.currentTarget.textContent = collapsed ? 'Mostrar atajos ▴' : 'Ocultar ▾';
    });
    box.querySelector('.jchips').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) ask(b.dataset.jchipQ || b.textContent);
    });
    box.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); const i = box.querySelector('input'); ask(i.value); i.value = ''; });
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    box.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-form]')) close();
      const f = e.target.closest('[data-feopen]'); if (f && window.JUMA_FE) { close(); window.JUMA_FE.abrir(f.dataset.feopen); }
      const mk = e.target.closest('[data-mapk]'); if (mk && window.JUMA_FE) { close(); window.JUMA_FE.paisMapa(mk.dataset.mapk); }
      const lg = e.target.closest('[data-launch-game]'); if (lg) { close(); abrirJuego(lg.dataset.launchGame); }
      const lm = e.target.closest('[data-launch-music]'); if (lm && window.JUMA_MUSICA) { close(); window.JUMA_MUSICA.openWithQuery(lm.dataset.launchMusic || ''); }
      const lb = e.target.closest('[data-launch-book]'); if (lb) { close(); abrirLibro(lb.dataset.launchBook); }
      /* Los botones de Joriel abren el bloque del inicio que haga falta y bajan hasta la sección */
      const g = e.target.closest('[data-goto]'); if (g) { close(); switchSection(String(g.dataset.goto || '').replace(/^#/, '')); }
      const gp = e.target.closest('[data-goto-posada]'); if (gp) {
        const val = gp.dataset.gotoPosada;
        const pNum = Number(val);
        close();
        if (pNum >= 1 && pNum <= 9 && typeof advSortedItems === 'function') {
          const match = advSortedItems().find((it) => typeof advResolvePosadaNum === 'function' && advResolvePosadaNum(it) === pNum);
          if (match) { abrirPosadaDesdeJoriel(match.id); return; }
        }
        abrirPosadaDesdeJoriel(val);
      }
      const ja = e.target.closest('[data-jask]'); if (ja) ask(ja.dataset.jask);
    });
    if (first) {
      first = false;
      const reg = getRegisteredUserRecord();
      const isCelebrant = reg && isUserBirthdayToday(reg);
      const bdayList = getCumpleanosList(cfg).filter((c) => c.esHoy);
      const primerNom = reg ? (reg.nombre || ((reg.datos && reg.datos.nombres) || '')).trim().split(/\s+/)[0] : '';

      const prox = proxPosadaInfo();
      const posadaMsgHtml = prox
        ? `🕯️ <b>Recordatorio de Adviento (${esc(prox.etiqueta)}):</b> tenemos <b>${esc(prox.item.titulo || 'Posada')}</b>${prox.pNum ? ` (${prox.pNum}ª Posada)` : ''}. Punto de encuentro: <b>${esc(prox.item.refNombre || 'Por confirmar')}</b>${prox.item.refHora ? ` a las <b>${esc(advFmtHora(prox.item.refHora))}</b>` : ''} · Casa: <b>${esc(prox.item.casaNombre || 'Por confirmar')}</b>. <button type="button" class="jbtn" style="display:block" data-goto-posada="${esc(prox.item.id)}">🕯️ Ver Posada</button>`
        : ((new Date().getMonth() === 11) ? '🕯️ ¡Estamos en tiempo de <b>Posadas de Adviento</b>! Puedes revisar las fechas y la guía en la sección Adviento. <button type="button" class="jbtn" style="display:block" data-goto="#adviento">Ver Posadas</button>' : '');

      let jMsg = [];
      if (isCelebrant) {
        jMsg = [
          `¡Feliz cumpleaños, <b>${esc(primerNom || 'misionero(a)')}</b>! 🎂🎉`,
          'Hoy el cielo y toda la familia de JUMA Duaca celebramos tu vida. Que Dios y Nuestra Madre la Virgen Consolata te colmen de bendiciones, salud y santidad en tu caminar misionero. ¡Te mando un fuerte abrazo! 🎈🎁✨',
          posadaMsgHtml,
          '¿En qué te puedo ayudar hoy en tu día especial?'
        ];
      } else if (bdayList.length > 0) {
        const nombresHoy = bdayList.map((c) => c.nombre).join(', ');
        const isCoord = isCoordinatorOrMaster();
        const firstIsFem = detectGender(bdayList[0]) === 'Mujer';
        const pronFelicitar = bdayList.length === 1 ? (firstIsFem ? 'felicitarla' : 'felicitarlo') : 'felicitarles';
        const waChatBtns = bdayList.map((c) => {
          const pNom = c.nombre.split(/\s+/)[0] || c.nombre;
          const isCFem = detectGender(c) === 'Mujer';
          const hermanoTxt = isCFem ? 'hermana' : 'hermano';
          const msgWa = `🎉🎂 ¡Feliz cumpleaños, *${c.nombre}*! Que Dios y Nuestra Madre la Virgen Consolata te bendigan siempre en tu camino como ${hermanoTxt} misionero(a). ¡Un gran abrazo de parte de toda tu familia de JUMA Duaca! 💙✨`;
          const link = c.waUrl || `https://wa.me/?text=${encodeURIComponent(msgWa)}`;
          const cId = c.id || ('extra-' + (c.extraIdx !== undefined ? c.extraIdx : ''));
          return `<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">
            <a href="${esc(link)}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;background:#17824A;color:#fff;font-size:13px;font-weight:800;padding:8px 14px;border-radius:12px;text-decoration:none;box-shadow:0 4px 14px rgba(23,130,74,0.3)">📲 Felicitar a ${esc(pNom)} por WhatsApp</a>
            ${isCoord ? `<button type="button" class="btn btn-sm" data-share-flyer-id="${esc(cId)}" style="min-height:34px;padding:0 14px;font-size:13px;font-weight:800;background:#F5C518;color:#061536;border:0;border-radius:12px;box-shadow:0 4px 14px rgba(245,197,24,0.35);cursor:pointer">🎉 Felicitar en el Grupo</button>` : ''}
          </div>`;
        }).join('');
        jMsg = [
          `¡Hola${primerNom ? ', <b>' + esc(primerNom) + '</b>' : ''}! Soy <b>Joriel</b> 👋.`,
          `Hoy tenemos una gran fiesta misionera en JUMA: ¡<b>${esc(nombresHoy)}</b> está de cumpleaños hoy! 🎂🎈 No olvides ${pronFelicitar}.`,
          waChatBtns,
          posadaMsgHtml,
          'Te cuento sobre nuestros encuentros, formación, oraciones y cómo participar. ¿Qué quieres saber?'
        ];
      } else {
        jMsg = [
          `¡Hola${primerNom ? ', <b>' + esc(primerNom) + '</b>' : ''}! Soy <b>Joriel</b>, joven misionero de JUMA Duaca. 👋`,
          posadaMsgHtml,
          'Te cuento cuándo nos reunimos, las posadas, cómo inscribirte, cómo es la formación y quiénes son nuestros santos. ¿Qué quieres saber?'
        ];
      }
      add(`<img class="jfull" src="${FULL}" alt="Joriel saludando">` + P(jMsg));
    }
    setTimeout(() => { try { box.querySelector('input').focus({ preventScroll: true }); } catch (e) {} }, 50);
  }
  function close() { if (!box) return; box.style.display = 'none'; syncJorielDockUI(); if (!isJorielHidden()) btn.focus(); else if (topJorielBtn) topJorielBtn.focus(); }
  btn.addEventListener('click', () => { if (Date.now() < suppressOpenUntil) return; hideHello(); open(); });

  /* Saludo de presentación al abrir la página (una vez por visita). */
  let hello = null;
  function hideHello() { if (!hello) return; hello.remove(); hello = null; try { sessionStorage.setItem('juma-hola', '1'); } catch (e) {} }
  function showHello() {
    if (isJorielHidden()) return;
    try { if (sessionStorage.getItem('juma-hola')) return; } catch (e) {}
    if (box || hello || modalRoot.firstChild || $('#juma-cumple-modal')) return;
    const reg = getRegisteredUserRecord();
    const isCelebrant = reg && isUserBirthdayToday(reg);
    const bdayList = getCumpleanosList(cfg).filter((c) => c.esHoy);
    const primerNom = reg ? (reg.nombre || ((reg.datos && reg.datos.nombres) || '')).trim().split(/\s+/)[0] : '';

    const prox = proxPosadaInfo();
    let bTitle = '¡Hola! Soy Joriel 👋';
    let bText = 'Bienvenido a JUMA Duaca. Si quieres saber cuándo nos reunimos o cómo unirte, pregúntame.';
    let bBtn = 'Hablar con Joriel';
    let bPosadaHtml = '';

    if (prox) {
      const detalleHora = prox.item.refHora ? ` a las ${esc(advFmtHora(prox.item.refHora))}` : '';
      const detalleRef = prox.item.refNombre ? ` · Salida: ${esc(prox.item.refNombre)}` : '';
      const detalleCasa = prox.item.casaNombre ? ` → 🏠 ${esc(prox.item.casaNombre)}` : '';
      bPosadaHtml = `<div style="margin:6px 0 8px;padding:8px 10px;border-radius:10px;background:#EEF4FF;border:1px solid #BFDBFE;font-size:12.8px;line-height:1.4;color:#061536">
        <b>🕯️ Posada ${esc(prox.etiqueta)}:</b> ${esc(prox.item.titulo || 'Posada')}${detalleHora}${detalleRef}${detalleCasa}
        <div style="margin-top:6px"><button type="button" class="btn btn-primary btn-sm" style="min-height:30px;padding:0 12px;font-size:12px" data-hello-posada="${esc(prox.item.id)}">🕯️ Abrir Posada</button></div>
      </div>`;
    }

    if (isCelebrant) {
      const isFemMe = reg ? (detectGender(reg) === 'Mujer') : false;
      const termMe = isFemMe ? 'misionera' : 'misionero';
      bTitle = `🎉 ¡Feliz cumpleaños, ${esc(primerNom || termMe)}! 🎂`;
      bText = '¡Soy Joriel! Hoy es tu día especial y toda la familia JUMA Duaca celebramos tu vida. ¡Que Dios te bendiga siempre! 🙏✨';
      bBtn = 'Hablar con Joriel';
    } else if (bdayList.length > 0) {
      const nomCumple = bdayList.map((c) => c.nombre).join(', ');
      const firstIsFem = detectGender(bdayList[0]) === 'Mujer';
      const pronFelicitar = bdayList.length === 1 ? (firstIsFem ? 'felicitarla' : 'felicitarlo') : 'felicitarles';
      bTitle = primerNom ? `¡Hola, ${esc(primerNom)}! Soy Joriel 👋` : '¡Hola! Soy Joriel 👋';
      bText = `🎉 ¡Hoy está de cumpleaños ${esc(nomCumple)}! 🎂🎈 No olvides ${pronFelicitar} en este día tan especial.`;
    } else if (prox) {
      bTitle = `🕯️ ¡Recuerda la Posada (${esc(prox.etiqueta)})!`;
      bText = `Soy Joriel: no te pierdas «${esc(prox.item.titulo || 'la Posada')}»${prox.item.casaNombre ? ' en ' + esc(prox.item.casaNombre) : ''}.`;
    } else if (new Date().getMonth() === 11) {
      bTitle = primerNom ? `🕯️ ¡Hola, ${esc(primerNom)}! Soy Joriel` : '🕯️ ¡Hola! Soy Joriel 👋';
      bText = 'Estamos en Adviento y Posadas. Toca aquí para ver la guía o pregúntame cuándo nos reunimos.';
    }

    let bWaHtml = '';
    if (bdayList.length > 0 && !isCelebrant) {
      const isCoord = isCoordinatorOrMaster();
      const waButtons = bdayList.map((c) => {
        const pNom = c.nombre.split(/\s+/)[0] || c.nombre;
        const isCFem = detectGender(c) === 'Mujer';
        const hermanoTxt = isCFem ? 'hermana' : 'hermano';
        const msgWa = `🎉🎂 ¡Feliz cumpleaños, *${c.nombre}*! Que Dios y Nuestra Madre la Virgen Consolata te bendigan siempre en tu camino como ${hermanoTxt} misionero(a). ¡Un gran abrazo de parte de toda tu familia de JUMA Duaca! 💙✨`;
        const link = c.waUrl || `https://wa.me/?text=${encodeURIComponent(msgWa)}`;
        const cId = c.id || ('extra-' + (c.extraIdx !== undefined ? c.extraIdx : ''));
        return `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">
          <a class="jhello-wa" href="${esc(link)}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;background:#17824A;color:#fff;font-size:12px;font-weight:800;padding:6px 12px;border-radius:99px;text-decoration:none;box-shadow:0 4px 12px rgba(23,130,74,0.35)">📲 Felicitar a ${esc(pNom)} por WhatsApp</a>
          ${isCoord ? `<button type="button" class="btn btn-sm" data-share-flyer-id="${esc(cId)}" style="min-height:30px;padding:0 12px;font-size:12px;font-weight:800;background:#F5C518;color:#061536;border:0;border-radius:99px;box-shadow:0 3px 10px rgba(245,197,24,0.35);cursor:pointer">🎉 Felicitar en el Grupo</button>` : ''}
        </div>`;
      }).join('');
      if (waButtons) {
        bWaHtml = `<div style="display:flex;flex-direction:column;gap:6px;margin:8px 0 4px">${waButtons}</div>`;
      }
    }

    hello = document.createElement('div'); hello.className = 'jhello'; hello.setAttribute('role', 'status');
    hello.innerHTML = `<img src="${FULL}" alt="" class="jhello-img"><div class="jhello-b"><button type="button" class="jhello-x" aria-label="Cerrar saludo">${ic('x')}</button><b>${bTitle}</b><p>${bText}</p>${bWaHtml}<div id="jhello-posada-slot">${bPosadaHtml}</div><button type="button" class="jhello-go" style="margin-top:4px">${bBtn}</button></div>`;
    document.body.appendChild(hello);
    hello.querySelector('.jhello-x').addEventListener('click', hideHello);
    hello.querySelector('.jhello-go').addEventListener('click', () => { hideHello(); open(); });
    hello.querySelector('.jhello-img').addEventListener('click', () => { hideHello(); open(); });
    const wireHelloPosada = () => {
      const hpBtn = hello && hello.querySelector('[data-hello-posada]');
      if (hpBtn) hpBtn.addEventListener('click', () => { const id = hpBtn.dataset.helloPosada; hideHello(); abrirPosadaDesdeJoriel(id); });
    };
    wireHelloPosada();
    window.__jorielOnAdviento = () => {
      if (!hello) return;
      const p2 = proxPosadaInfo();
      const slot = hello.querySelector('#jhello-posada-slot');
      if (!p2 || !slot) return;
      const dHora = p2.item.refHora ? ` a las ${esc(advFmtHora(p2.item.refHora))}` : '';
      const dRef = p2.item.refNombre ? ` · Salida: ${esc(p2.item.refNombre)}` : '';
      const dCasa = p2.item.casaNombre ? ` → 🏠 ${esc(p2.item.casaNombre)}` : '';
      slot.innerHTML = `<div style="margin:6px 0 8px;padding:8px 10px;border-radius:10px;background:#EEF4FF;border:1px solid #BFDBFE;font-size:12.8px;line-height:1.4;color:#061536">
        <b>🕯️ Posada ${esc(p2.etiqueta)}:</b> ${esc(p2.item.titulo || 'Posada')}${dHora}${dRef}${dCasa}
        <div style="margin-top:6px"><button type="button" class="btn btn-primary btn-sm" style="min-height:30px;padding:0 12px;font-size:12px" data-hello-posada="${esc(p2.item.id)}">🕯️ Abrir Posada</button></div>
      </div>`;
      wireHelloPosada();
    };
    /* El saludo se va solo: a los 12 segundos o cuando la persona empieza a desplazarse (pasados 2,5 s) */
    const t0 = Date.now();
    const alDesplazar = () => { if (Date.now() - t0 > 2500) { hideHello(); window.removeEventListener('scroll', alDesplazar); } };
    window.addEventListener('scroll', alDesplazar, { passive: true });
    setTimeout(() => { hideHello(); window.removeEventListener('scroll', alDesplazar); }, 12000);
  }
  setTimeout(showHello, 1800);
})();

/* ===================== encuestas y votaciones (solo inscritos; estilo Google Forms; monitor en tiempo real para coordinadores) ===================== */
const ENC_COLORS = ['#2452C8', '#16A34A', '#F59E0B', '#DC2626', '#7C3AED', '#0891B2', '#DB2777', '#4F46E5', '#65A30D', '#EA580C'];
let encuestasList = [];
let encuestasCargadas = false;
let encSelId = '';
let encVistaTab = 'votar'; // 'votar' | 'resultados' | 'crear' | 'sorteo'
const encBorradores = new Map();
const encErrores = new Set();
let encEnviando = false;
let rifaData = { motivo: '', visible: false, excluidos: [], ultimoGanador: null, historial: [], spin: null };
let rifaMotivo = '';
let rifaSearch = '';
let rifaExcluidos = new Set();
let rifaExcluidosTouched = false;
let rifaSpinning = false;
let rifaWinner = null;
let rifaSlotsCache = [];
let rifaAnimRaf = 0;
let rifaActiveSpinId = '';
let rifaHandledSpinIds = new Set();
let rifaSpinArrivalPerf = new Map();
let rifaSortListenReady = false;
let rifaToastSpinId = '';
let rifaLastRest = null;
const misVotosEncuestas = new Map();
const misVotosUnsubs = new Map();
let encListUnsub = null;
const encCoordVotos = new Map();
let encCoordVotosUnsub = null;
let encCoordVotosId = '';
let encMonitorSearch = '';
let encMonitorFilter = '';
let encBuilder = null;
let encBuilderSaving = false;
let encTickTimer = 0;

function encTimeMs(v) {
  if (!v) return 0;
  if (typeof v.toMillis === 'function') return v.toMillis();
  if (typeof v.seconds === 'number') return v.seconds * 1000;
  if (v.creado && typeof v.creado.toMillis === 'function') return v.creado.toMillis();
  if (v.creado && typeof v.creado.seconds === 'number') return v.creado.seconds * 1000;
  return Date.parse(v.fecha || v.actualizado || '') || 0;
}
function encInicioMs(enc) {
  if (!enc) return 0;
  if (enc.inicioAt) return encTimeMs(enc.inicioAt);
  return enc.fechaInicio ? (Date.parse(enc.fechaInicio) || 0) : 0;
}
function encCierreMs(enc) {
  if (!enc) return 0;
  if (enc.cierreAt) return encTimeMs(enc.cierreAt);
  return enc.fechaLimite ? (Date.parse(enc.fechaLimite) || 0) : 0;
}
function encFmtMs(ms) {
  if (!ms) return '';
  try {
    return new Date(ms).toLocaleString('es-VE', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  } catch (e) { return ''; }
}
function encRestante(targetMs, now = Date.now()) {
  const diff = targetMs - now;
  if (diff <= 0) return '0m';
  const mins = Math.ceil(diff / 60000);
  if (mins < 60) return `${mins} min`;
  const hrs = Math.floor(mins / 60);
  const remM = mins % 60;
  if (hrs < 24) return remM ? `${hrs}h ${remM}m` : `${hrs}h`;
  const days = Math.floor(hrs / 24);
  const remH = hrs % 24;
  return remH ? `${days}d ${remH}h` : `${days}d`;
}
function encToLocalInput(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  if (isNaN(d.getTime())) return '';
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
function encEstado(enc, now = Date.now()) {
  const inicioMs = encInicioMs(enc);
  const cierreMs = encCierreMs(enc);
  if (!enc || enc.activa === false) {
    return { code: 'cerrada', label: 'Cerrada', pillCls: 'closed', open: false, inicioMs, cierreMs };
  }
  if (inicioMs && now < inicioMs) {
    return { code: 'programada', label: 'Programada', pillCls: 'sched', open: false, inicioMs, cierreMs };
  }
  if (cierreMs && now > cierreMs) {
    return { code: 'vencida', label: 'Finalizada', pillCls: 'closed', open: false, inicioMs, cierreMs };
  }
  return { code: 'abierta', label: 'Abierta', pillCls: 'open', open: true, inicioMs, cierreMs };
}
function encFmtFecha(v) {
  const ms = encTimeMs(v);
  if (!ms) return 'Reciente';
  return encFmtMs(ms);
}
function getPendingEncuestasCount() {
  if (!currentUser || !isMemberUI()) return 0;
  return encuestasList.filter((e) => e && encEstado(e).open && !misVotosEncuestas.get(e.id)).length;
}
function encNuevoBorradorBuilder(src = null) {
  if (src) {
    return {
      editId: src.id,
      titulo: String(src.titulo || ''),
      descripcion: String(src.descripcion || ''),
      activa: src.activa !== false,
      fechaInicio: encToLocalInput(encInicioMs(src)),
      fechaLimite: encToLocalInput(encCierreMs(src)),
      preguntas: (Array.isArray(src.preguntas) ? src.preguntas : []).map((q, qi) => ({
        id: String(q.id || ('q' + (qi + 1))),
        texto: String(q.texto || ''),
        tipo: q.tipo === 'multiple' ? 'multiple' : 'single',
        obligatoria: q.obligatoria !== false,
        opciones: (Array.isArray(q.opciones) && q.opciones.length ? q.opciones : ['', '']).map((o) => String(o || ''))
      }))
    };
  }
  return {
    editId: '',
    titulo: '',
    descripcion: '',
    activa: true,
    fechaInicio: '',
    fechaLimite: '',
    preguntas: [{ id: 'q_' + Date.now().toString(36), texto: '', tipo: 'single', obligatoria: true, opciones: ['', ''] }]
  };
}
function encValidarEncuestaActual() {
  if (!encuestasList.length) { encSelId = ''; return null; }
  let cur = encuestasList.find((e) => e.id === encSelId);
  if (!cur) {
    cur = encuestasList.find((e) => encEstado(e).open && !misVotosEncuestas.get(e.id))
      || encuestasList.find((e) => encEstado(e).open)
      || encuestasList.find((e) => encEstado(e).code === 'programada')
      || encuestasList[0];
    encSelId = cur ? cur.id : '';
  }
  return cur || null;
}
function pararEncuestaCoordVotos() {
  if (encCoordVotosUnsub) { try { encCoordVotosUnsub(); } catch (e) {} encCoordVotosUnsub = null; }
  encCoordVotosId = '';
}
function syncEncuestaCoordVotos() {
  if (!coordUI() || !fb || !fb.db || !fb.onSnapshot || !encSelId || encVistaTab !== 'resultados') {
    pararEncuestaCoordVotos();
    return;
  }
  if (encCoordVotosId === encSelId && encCoordVotosUnsub) return;
  pararEncuestaCoordVotos();
  const targetId = encSelId;
  encCoordVotosId = targetId;
  try {
    encCoordVotosUnsub = fb.onSnapshot(fb.collection(fb.db, 'encuestas', targetId, 'votos'), (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push(Object.assign({ id: d.id }, d.data())));
      arr.sort((a, b) => encTimeMs(b) - encTimeMs(a));
      encCoordVotos.set(targetId, arr);
      if (currentSection === 'encuestas' && encVistaTab === 'resultados' && encSelId === targetId) {
        renderEncuestasView();
      }
    }, () => {});
  } catch (e) {}
}
function sincronizarMisVotosListeners() {
  if (!currentUser || !isMemberUI() || !fb || !fb.db || !fb.onSnapshot) return;
  const uid = currentUser.uid;
  const activos = new Set(encuestasList.map((e) => e.id));
  for (const [eid, un] of misVotosUnsubs.entries()) {
    if (!activos.has(eid)) {
      try { un(); } catch (e) {}
      misVotosUnsubs.delete(eid);
      misVotosEncuestas.delete(eid);
    }
  }
  encuestasList.forEach((enc) => {
    if (misVotosUnsubs.has(enc.id)) return;
    try {
      const un = fb.onSnapshot(fb.doc(fb.db, 'encuestas', enc.id, 'votos', uid), (snap) => {
        misVotosEncuestas.set(enc.id, snap.exists() ? Object.assign({ id: snap.id }, snap.data()) : null);
        refreshBadges();
        if (currentSection === 'encuestas' && encVistaTab === 'votar') renderEncuestasView();
      }, () => {});
      misVotosUnsubs.set(enc.id, un);
    } catch (e) {}
  });
}
function encOrdenarLista() {
  const rank = { abierta: 0, programada: 1, vencida: 2, cerrada: 3 };
  encuestasList.sort((a, b) => {
    const ea = encEstado(a), eb = encEstado(b);
    const ra = rank[ea.code] ?? 9, rb = rank[eb.code] ?? 9;
    if (ra !== rb) return ra - rb;
    if (ea.code === 'programada') return (ea.inicioMs || 0) - (eb.inicioMs || 0);
    return encTimeMs(b) - encTimeMs(a);
  });
}
function encAsegurarTimer() {
  if (encTickTimer) return;
  encTickTimer = setInterval(() => {
    const hayTemporizador = encuestasList.some((e) => encInicioMs(e) > 0 || encCierreMs(e) > 0);
    if (!hayTemporizador) return;
    encOrdenarLista();
    refreshBadges();
    if (currentSection === 'encuestas' && encVistaTab !== 'crear' && !rifaSpinning) renderEncuestasView();
  }, 15000);
}
function iniciarEscuchasEncuestas() {
  if (encListUnsub || !currentUser || !isMemberUI() || !fb || !fb.db || !fb.onSnapshot) return;
  encAsegurarTimer();
  try {
    encListUnsub = fb.onSnapshot(fb.collection(fb.db, 'encuestas'), (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push(Object.assign({ id: d.id }, d.data())));
      encuestasList = arr;
      encOrdenarLista();
      encuestasCargadas = true;
      sincronizarMisVotosListeners();
      refreshBadges();
      if (currentSection === 'encuestas' && encVistaTab !== 'crear' && !rifaSpinning) {
        if (coordUI() && encVistaTab === 'resultados') syncEncuestaCoordVotos();
        renderEncuestasView();
      }
    }, () => { encuestasCargadas = true; });
  } catch (e) {}
}
function pararEscuchasEncuestas() {
  if (encTickTimer) { clearInterval(encTickTimer); encTickTimer = 0; }
  if (rifaAnimRaf) { cancelAnimationFrame(rifaAnimRaf); rifaAnimRaf = 0; }
  rifaSpinning = false;
  rifaActiveSpinId = '';
  rifaLastRest = null;
  if (encListUnsub) { try { encListUnsub(); } catch (e) {} encListUnsub = null; }
  for (const un of misVotosUnsubs.values()) { try { un(); } catch (e) {} }
  misVotosUnsubs.clear();
  misVotosEncuestas.clear();
  pararEncuestaCoordVotos();
  encCoordVotos.clear();
  encuestasList = [];
  encuestasCargadas = false;
  encSelId = '';
  encVistaTab = 'votar';
  encBorradores.clear();
  encErrores.clear();
  encBuilder = null;
  encMonitorSearch = '';
  encMonitorFilter = '';
}
function encDonutSvg(counts, totalSelections) {
  const r = 56, cx = 74, cy = 74, circ = 2 * Math.PI * r;
  if (!totalSelections) {
    return `<svg width="148" height="148" viewBox="0 0 148 148" role="img" aria-label="Sin votos aún">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="22"/>
      <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="22" font-weight="900" fill="#061536">0</text>
      <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" font-weight="700" fill="#64748B">votos</text>
    </svg>`;
  }
  let offset = 0;
  const segs = counts.map((c, idx) => {
    if (!c) return '';
    const len = (c / totalSelections) * circ;
    const color = ENC_COLORS[idx % ENC_COLORS.length];
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="22" stroke-dasharray="${len.toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    offset += len;
    return el;
  }).join('');
  return `<svg width="148" height="148" viewBox="0 0 148 148" role="img" aria-label="Gráfica de cantidades">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#EEF2F7" stroke-width="22"/>
    ${segs}
    <text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="22" font-weight="900" fill="#061536">${totalSelections}</text>
    <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" font-weight="700" fill="#64748B">selecciones</text>
  </svg>`;
}
function encResponderMapa(voto, qid) {
  const r = voto && voto.respuestas && voto.respuestas[qid];
  return Array.isArray(r) ? r.map(Number).filter((n) => Number.isInteger(n) && n >= 0) : [];
}
function encClaveNombre(n) {
  return String(n || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
}
function encInscritosUnicos() {
  const fuente = [].concat(miembros || [], (allInscripciones || []).map((r) => normalizeMember(r)).filter(Boolean));
  const conCuenta = new Set(fuente.filter((x) => x && !x.sinCuenta && x.nombre).map((x) => encClaveNombre(x.nombre)));
  const map = new Map();
  fuente.forEach((m) => {
    const id = m && (m.uid || m.id);
    if (!id) return;
    const nombre = String(m.nombre || m.primerNombre || ((m.datos && (m.datos.nombres || '') + ' ' + (m.datos.apellidos || '')) || '')).trim() || 'Inscrito';
    if (m.sinCuenta && conCuenta.has(encClaveNombre(nombre))) return;
    const foto = String(m.foto || (typeof fotoDeAutor === 'function' ? fotoDeAutor(m) : '') || '');
    const prev = map.get(id);
    if (!prev || (!m.sinCuenta && prev.sinCuenta) || (foto && !prev.foto)) {
      map.set(id, { uid: id, nombre, foto: foto || (prev ? prev.foto : ''), sinCuenta: !!(prev ? (prev.sinCuenta && m.sinCuenta) : m.sinCuenta) });
    }
  });
  return Array.from(map.values()).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}
function encTotalInscritosEstimado() {
  return encInscritosUnicos().length;
}
function encNoHanVotado(votos) {
  const votedUids = new Set((votos || []).map((v) => v.uid || v.id));
  const votedNames = new Set((votos || []).map((v) => encClaveNombre(v.nombre)).filter(Boolean));
  return encInscritosUnicos().filter((m) => !votedUids.has(m.uid) && (!m.sinCuenta || !votedNames.has(encClaveNombre(m.nombre))));
}
function encVotosFiltradosHtml(enc, votos) {
  const qTxt = encMonitorSearch.toLowerCase().trim();
  const [fQid, fOptStr] = encMonitorFilter ? encMonitorFilter.split(':') : ['', ''];
  const fOpt = fOptStr !== '' && fOptStr != null ? Number(fOptStr) : -1;
  const preguntas = Array.isArray(enc.preguntas) ? enc.preguntas : [];
  const filtrados = (votos || []).filter((v) => {
    if (qTxt && !String(v.nombre || '').toLowerCase().includes(qTxt)) return false;
    if (fQid && fOpt >= 0) {
      if (!encResponderMapa(v, fQid).includes(fOpt)) return false;
    }
    return true;
  });
  if (!filtrados.length) {
    return `<div style="padding:18px;text-align:center;color:var(--muted);font-size:14px;background:var(--paper);border-radius:12px;border:1px dashed var(--line-2)">No hay votos que coincidan con este filtro.</div>`;
  }
  return filtrados.map((v) => {
    const resumen = preguntas.map((q, qi) => {
      const idxs = encResponderMapa(v, q.id);
      const opts = Array.isArray(q.opciones) ? q.opciones : [];
      const txt = idxs.map((i) => opts[i]).filter(Boolean).join(', ') || 'Sin respuesta';
      return `<div style="font-size:13px;color:var(--ink);line-height:1.4"><b>${qi + 1}. ${esc(q.texto)}:</b> <span style="color:var(--royal-d);font-weight:700">${esc(txt)}</span></div>`;
    }).join('');
    const ini = String(v.nombre || 'M').trim().charAt(0).toUpperCase();
    return `<div class="person" style="flex-direction:column;align-items:stretch;gap:8px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:10px;min-width:0">
          <span class="avatar" style="width:36px;height:36px;font-size:14px;flex:0 0 auto"><span aria-hidden="true">${esc(ini)}</span></span>
          <div style="min-width:0">
            <b style="font-size:14.5px;color:var(--navy);display:block">${esc(v.nombre || 'Inscrito')}</b>
            <small style="font-size:12px;color:var(--muted)">${esc(v.rol || 'Participante')}</small>
          </div>
        </div>
        <span style="font-size:12px;color:var(--muted);font-weight:600">${esc(encFmtFecha(v))}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:4px;padding:8px 10px;border-radius:10px;background:var(--paper);border:1px solid var(--line)">${resumen}</div>
    </div>`;
  }).join('');
}
function renderEncuestasBuilderHtml() {
  if (!encBuilder) encBuilder = encNuevoBorradorBuilder();
  const b = encBuilder;
  return `
    <div class="enc-gf-wrap">
      <div class="enc-gf-head">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
          <span class="enc-pill voted">${ic('edit')}${b.editId ? 'Editar encuesta' : 'Nueva encuesta'}</span>
          <button type="button" class="btn btn-ghost btn-sm" data-enc-cancel-builder>${ic('back')}Volver</button>
        </div>
        <h2 style="margin-bottom:14px">${b.editId ? 'Editar preguntas de la encuesta' : 'Crear encuesta o votación'}</h2>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div>
            <label for="enc-b-title" style="display:block;font-size:13px;font-weight:800;color:var(--navy);margin-bottom:4px">Título de la encuesta *</label>
            <input id="enc-b-title" type="text" maxlength="140" value="${esc(b.titulo)}" placeholder="Ej: Elección de fecha para el próximo retiro" class="chat-input" style="width:100%;min-height:44px;background:var(--paper)" data-enc-b-title>
          </div>
          <div>
            <label for="enc-b-desc" style="display:block;font-size:13px;font-weight:800;color:var(--navy);margin-bottom:4px">Descripción o instrucciones (opcional)</label>
            <textarea id="enc-b-desc" rows="2" maxlength="1000" placeholder="Explica brevemente de qué trata esta votación…" class="chat-input" style="width:100%;padding:10px 12px;background:var(--paper);resize:vertical" data-enc-b-desc>${esc(b.descripcion)}</textarea>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px">
            <div>
              <label for="enc-b-inicio" style="display:block;font-size:13px;font-weight:800;color:var(--navy);margin-bottom:4px">Programar apertura (opcional)</label>
              <input id="enc-b-inicio" type="datetime-local" value="${esc(b.fechaInicio || '')}" class="chat-input" style="width:100%;min-height:42px;background:var(--paper)" data-enc-b-inicio>
              <small style="display:block;margin-top:3px;font-size:11.5px;color:var(--muted)">Si lo dejas vacío, abre de inmediato.</small>
            </div>
            <div>
              <label for="enc-b-cierre" style="display:block;font-size:13px;font-weight:800;color:var(--navy);margin-bottom:4px">Hora límite de cierre (opcional)</label>
              <input id="enc-b-cierre" type="datetime-local" value="${esc(b.fechaLimite || '')}" class="chat-input" style="width:100%;min-height:42px;background:var(--paper)" data-enc-b-cierre>
              <small style="display:block;margin-top:3px;font-size:11.5px;color:var(--muted)">Al llegar esta hora se cierra sola.</small>
            </div>
          </div>
          <label style="display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:700;color:var(--ink);cursor:pointer">
            <input type="checkbox" ${b.activa ? 'checked' : ''} data-enc-b-active style="width:18px;height:18px;accent-color:var(--royal)">
            <span>Encuesta habilitada (desmarca si quieres mantenerla pausada)</span>
          </label>
        </div>
      </div>

      ${b.preguntas.map((q, qi) => `
        <div class="enc-q-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;flex-wrap:wrap">
            <b style="font-size:14px;color:var(--royal)">Pregunta ${qi + 1}</b>
            <div style="display:flex;align-items:center;gap:8px">
              <select class="chat-input" style="min-height:36px;padding:0 10px;background:var(--paper);font-size:13px;font-weight:700" data-enc-b-qtype="${qi}" aria-label="Tipo de pregunta">
                <option value="single"${q.tipo === 'single' ? ' selected' : ''}>Opción única (1 voto)</option>
                <option value="multiple"${q.tipo === 'multiple' ? ' selected' : ''}>Opción múltiple (varias)</option>
              </select>
              ${b.preguntas.length > 1 ? `<button type="button" class="btn btn-ghost btn-sm" style="min-height:36px;padding:0 10px;color:#B91C1C" data-enc-b-del-q="${qi}" title="Quitar pregunta">${ic('trash')}Quitar</button>` : ''}
            </div>
          </div>
          <input type="text" maxlength="220" value="${esc(q.texto)}" placeholder="Escribe la pregunta aquí…" class="chat-input" style="width:100%;min-height:44px;background:var(--paper);margin-bottom:12px" data-enc-b-qtxt="${qi}">
          <div style="display:flex;flex-direction:column;gap:8px">
            ${q.opciones.map((opt, oi) => `
              <div style="display:flex;align-items:center;gap:8px">
                <span style="font-size:13px;font-weight:800;color:var(--muted);width:20px;text-align:center">${oi + 1}.</span>
                <input type="text" maxlength="140" value="${esc(opt)}" placeholder="Opción ${oi + 1}" class="chat-input" style="flex:1;min-height:40px;background:var(--paper)" data-enc-b-opt="${qi}:${oi}">
                ${q.opciones.length > 2 ? `<button type="button" class="x-btn" style="width:36px;height:36px;min-height:36px" data-enc-b-del-opt="${qi}:${oi}" aria-label="Quitar opción">${ic('x')}</button>` : ''}
              </div>
            `).join('')}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;flex-wrap:wrap">
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:36px" data-enc-b-add-opt="${qi}">${ic('plus')}Agregar opción</button>
              <button type="button" class="btn btn-ghost btn-sm" style="min-height:36px" data-enc-b-fill-members="${qi}" title="Carga los nombres de los inscritos como opciones para premios">${ic('users')}Cargar inscritos</button>
            </div>
            <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--muted);cursor:pointer">
              <input type="checkbox" ${q.obligatoria ? 'checked' : ''} data-enc-b-qreq="${qi}" style="width:16px;height:16px;accent-color:var(--royal)">
              <span>Obligatoria</span>
            </label>
          </div>
        </div>
      `).join('')}

      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:4px">
        <button type="button" class="btn btn-ghost" data-enc-b-add-q>${ic('plus')}Agregar otra pregunta</button>
        <button type="button" class="btn btn-primary" data-enc-b-save ${encBuilderSaving ? 'disabled' : ''}>${ic('check')}${encBuilderSaving ? 'Guardando…' : (b.editId ? 'Guardar cambios' : 'Publicar encuesta')}</button>
      </div>
    </div>`;
}
function renderEncuestasFormularioHtml(enc) {
  const miVoto = misVotosEncuestas.get(enc.id) || null;
  const preguntas = Array.isArray(enc.preguntas) ? enc.preguntas : [];
  const borrador = encBorradores.get(enc.id) || {};
  const est = encEstado(enc);
  const tiempoInfo = est.code === 'programada'
    ? `Abre el ${encFmtMs(est.inicioMs)} (en ${encRestante(est.inicioMs)})`
    : (est.cierreMs ? (est.code === 'abierta' ? `Hora límite: ${encFmtMs(est.cierreMs)} · quedan ${encRestante(est.cierreMs)}` : `Cerró: ${encFmtMs(est.cierreMs)}`) : '');
  const header = `
    <div class="enc-gf-head">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="enc-pill ${est.pillCls}">${est.open ? 'Votación abierta' : (est.code === 'programada' ? 'Programada' : 'Votación cerrada')}</span>
          ${tiempoInfo ? `<span style="font-size:12.5px;color:var(--royal-d);font-weight:700">${ic('clock')} ${esc(tiempoInfo)}</span>` : ''}
        </div>
        <span style="font-size:12.5px;color:var(--muted);font-weight:700">${preguntas.length} pregunta${preguntas.length === 1 ? '' : 's'}</span>
      </div>
      <h2>${esc(enc.titulo)}</h2>
      ${enc.descripcion ? `<p>${esc(enc.descripcion)}</p>` : ''}
      <div style="margin-top:12px;padding:9px 12px;border-radius:10px;background:#F8FAFC;border:1px solid var(--line);font-size:12.5px;color:var(--muted);display:flex;align-items:center;gap:8px">
        <span style="color:var(--royal);display:inline-flex">${ic('lock')}</span>
        <span>Tu voto es privado para los demás inscritos. Solo la coordinación puede ver el conteo y quién gana.</span>
      </div>
    </div>`;

  if (miVoto) {
    return `
      <div class="enc-gf-wrap">
        ${header}
        <div class="enc-done">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
            <span class="ico-badge" style="background:#DCFCE7;color:#166534">${ic('check')}</span>
            <div>
              <h3 style="margin:0;font-size:20px;color:var(--navy)">¡Tu voto ha sido registrado!</h3>
              <small style="color:var(--muted);font-size:13px">Enviado el ${esc(encFmtFecha(miVoto))}</small>
            </div>
          </div>
          <p style="margin:6px 0 14px;font-size:14.5px;color:var(--muted)">Gracias por participar. Los resultados no son públicos para mantener la imparcialidad de la votación.</p>
          <details class="profile-acc" style="border:1px solid var(--line);border-radius:12px;background:var(--paper)">
            <summary style="padding:11px 14px;font-size:13.5px">Ver lo que elegiste</summary>
            <div style="padding:0 14px 12px;display:flex;flex-direction:column;gap:8px">
              ${preguntas.map((q, qi) => {
                const idxs = encResponderMapa(miVoto, q.id);
                const opts = Array.isArray(q.opciones) ? q.opciones : [];
                const txt = idxs.map((i) => opts[i]).filter(Boolean).join(', ') || 'Sin respuesta';
                return `<div style="font-size:13.5px;color:var(--ink)"><b>${qi + 1}. ${esc(q.texto)}</b><br><span style="color:var(--royal);font-weight:700">${esc(txt)}</span></div>`;
              }).join('')}
            </div>
          </details>
        </div>
      </div>`;
  }

  if (!est.open) {
    const tit = est.code === 'programada'
      ? `Esta votación abre el ${encFmtMs(est.inicioMs)}`
      : (est.code === 'vencida' ? 'Tiempo límite cumplido' : 'Esta votación ya fue cerrada');
    const desc = est.code === 'programada'
      ? `Está programada para iniciar automáticamente en ${encRestante(est.inicioMs)}.`
      : (est.code === 'vencida'
        ? `El plazo para votar terminó el ${encFmtMs(est.cierreMs)}.`
        : 'La coordinación cerró la recepción de respuestas para esta encuesta.');
    return `
      <div class="enc-gf-wrap">
        ${header}
        <div class="enc-q-card" style="text-align:center;padding:28px 20px">
          <span class="ico-big" aria-hidden="true">${ic(est.code === 'programada' ? 'clock' : 'lock')}</span>
          <b style="display:block;font-size:17px;color:var(--navy);margin-bottom:4px">${esc(tit)}</b>
          <p style="margin:0;font-size:14px;color:var(--muted)">${esc(desc)}</p>
        </div>
      </div>`;
  }

  return `
    <form class="enc-gf-wrap" id="enc-vote-form" data-enc-id="${esc(enc.id)}">
      ${header}
      ${preguntas.map((q, qi) => {
        const sel = Array.isArray(borrador[q.id]) ? borrador[q.id] : [];
        const isMulti = q.tipo === 'multiple';
        const isErr = encErrores.has(q.id);
        const opts = Array.isArray(q.opciones) ? q.opciones : [];
        return `
          <div class="enc-q-card${isErr ? ' is-err' : ''}" data-enc-qcard="${esc(q.id)}">
            <div class="enc-q-title">
              <span class="enc-q-num">${qi + 1}</span>
              <span>${esc(q.texto)}${q.obligatoria !== false ? '<span class="enc-req" title="Obligatoria">*</span>' : ''}</span>
            </div>
            <div style="font-size:12.5px;color:var(--muted);margin:-6px 0 12px;font-weight:600">${isMulti ? 'Puedes marcar varias opciones' : 'Elige una sola opción'}</div>
            <div class="enc-opts">
              ${opts.map((opt, oi) => {
                const checked = sel.includes(oi);
                return `<label class="enc-opt${checked ? ' sel' : ''}">
                  <input type="${isMulti ? 'checkbox' : 'radio'}" name="enc-q-${esc(q.id)}" value="${oi}" data-enc-opt="${esc(enc.id)}:${esc(q.id)}:${oi}:${isMulti ? 'm' : 's'}" ${checked ? 'checked' : ''}>
                  <span>${esc(opt)}</span>
                </label>`;
              }).join('')}
            </div>
            ${isErr ? `<div style="margin-top:10px;font-size:12.5px;font-weight:700;color:#DC2626">Esta pregunta es obligatoria.</div>` : ''}
          </div>`;
      }).join('')}
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:6px 2px">
        <button type="button" class="btn btn-ghost btn-sm" data-enc-clear-draft="${esc(enc.id)}">Limpiar selección</button>
        <button type="submit" class="btn btn-primary" ${encEnviando ? 'disabled' : ''}>${ic('send')}${encEnviando ? 'Enviando voto…' : 'Enviar voto'}</button>
      </div>
    </form>`;
}
function encAnalizarPregunta(q, votos) {
  const opts = Array.isArray(q.opciones) ? q.opciones : [];
  const counts = opts.map(() => 0);
  const votersByOpt = opts.map(() => []);
  let totalSelections = 0;
  let qVotersCount = 0;
  (votos || []).forEach((v) => {
    const sel = encResponderMapa(v, q.id);
    if (sel.length) qVotersCount++;
    sel.forEach((idx) => {
      if (idx >= 0 && idx < opts.length) {
        counts[idx]++;
        totalSelections++;
        votersByOpt[idx].push(v);
      }
    });
  });
  const maxCount = counts.length ? Math.max(...counts) : 0;
  const ganadoresIdx = maxCount > 0 ? counts.map((c, i) => (c === maxCount ? i : -1)).filter((i) => i >= 0) : [];
  const denom = q.tipo === 'multiple' ? (qVotersCount || 1) : (totalSelections || 1);
  return { opts, counts, votersByOpt, totalSelections, qVotersCount, maxCount, ganadoresIdx, denom };
}
function renderEncuestasResultadosHtml(enc) {
  const votos = encCoordVotos.get(enc.id) || [];
  const totalVotos = votos.length;
  const totalInscritos = encTotalInscritosEstimado();
  const pctPart = totalInscritos > 0 ? Math.min(100, Math.round((totalVotos / totalInscritos) * 100)) : 0;
  const preguntas = Array.isArray(enc.preguntas) ? enc.preguntas : [];
  const faltan = encNoHanVotado(votos);
  const est = encEstado(enc);
  const analisis = preguntas.map((q) => encAnalizarPregunta(q, votos));
  const labelGana = est.open ? 'Va ganando' : 'Ganador';

  return `
    <div style="display:flex;flex-direction:column;gap:18px">
      <div class="com-card" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <span class="enc-pill live"><i></i>Monitor en tiempo real</span>
            <span class="enc-pill ${est.pillCls}">${est.label}</span>
            ${est.cierreMs ? `<span style="font-size:12.5px;color:var(--muted);font-weight:700">${est.open ? 'Cierra ' + esc(encFmtMs(est.cierreMs)) + ' (' + esc(encRestante(est.cierreMs)) + ')' : 'Límite: ' + esc(encFmtMs(est.cierreMs))}</span>` : ''}
            ${est.code === 'programada' ? `<span style="font-size:12.5px;color:var(--royal-d);font-weight:700">Abre: ${esc(encFmtMs(est.inicioMs))}</span>` : ''}
          </div>
          <h2 style="margin:4px 0 0;font-size:22px;color:var(--navy)">${esc(enc.titulo)}</h2>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button type="button" class="btn btn-ghost btn-sm" data-enc-toggle-active="${esc(enc.id)}">${ic(enc.activa ? 'lock' : 'check')}${enc.activa ? 'Cerrar votación' : 'Reabrir votación'}</button>
          <button type="button" class="btn btn-ghost btn-sm" data-enc-edit="${esc(enc.id)}">${ic('edit')}Editar</button>
          <button type="button" class="btn btn-ghost btn-sm" data-enc-csv="${esc(enc.id)}">${ic('download')}CSV</button>
          <button type="button" class="btn btn-ghost btn-sm" style="color:#B91C1C" data-enc-delete="${esc(enc.id)}">${ic('trash')}Eliminar</button>
        </div>
      </div>

      <div class="enc-kpis">
        <div class="enc-kpi"><small>Total de votos</small><b>${totalVotos}</b></div>
        <div class="enc-kpi"><small>Inscritos en directorio</small><b>${totalInscritos || '—'}</b></div>
        <div class="enc-kpi"><small>Participación</small><b>${totalInscritos ? pctPart + '%' : '—'}</b></div>
      </div>

      <div class="com-card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px">
          <div>
            <b class="com-h">${ic('star')}${est.open ? 'Quién va ganando por categoría' : 'Ganadores de la encuesta'}</b>
            <small style="font-size:12.5px;color:var(--muted);display:block">${est.open ? 'Liderazgo actual en tiempo real (solo visible para coordinadores).' : 'Resultado final según los votos recibidos.'}</small>
          </div>
        </div>
        <div class="enc-win-grid">
          ${preguntas.map((q, qi) => {
            const a = analisis[qi];
            if (!a.ganadoresIdx.length) {
              return `<div class="enc-win-card empty"><small style="font-size:12px;font-weight:700;color:var(--muted)">${qi + 1}. ${esc(q.texto)}</small><b style="font-size:14.5px;color:var(--muted)">Sin votos aún</b></div>`;
            }
            const empate = a.ganadoresIdx.length > 1;
            const nombres = a.ganadoresIdx.map((i) => a.opts[i]).join(' · ');
            const pct = a.totalSelections ? Math.min(100, Math.round((a.maxCount / a.denom) * 100)) : 0;
            return `<div class="enc-win-card${empate ? ' tie' : ''}">
              <small style="font-size:12px;font-weight:800;color:${empate ? '#1E40AF' : '#92400E'}">${qi + 1}. ${esc(q.texto)}</small>
              <b style="font-size:16px;color:var(--navy)">${empate ? '⚖️ Empate: ' : '🏆 '}${esc(nombres)}</b>
              <span style="font-size:12.5px;font-weight:700;color:var(--ink)">${a.maxCount} voto${a.maxCount === 1 ? '' : 's'} (${pct}%)${empate ? ' c/u' : ''}</span>
            </div>`;
          }).join('')}
        </div>
      </div>

      ${preguntas.map((q, qi) => {
        const { opts, counts, votersByOpt, totalSelections, qVotersCount, ganadoresIdx, denom } = analisis[qi];
        const hayEmpate = ganadoresIdx.length > 1;
        return `
          <div class="com-card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:16px">
              <div>
                <span style="font-size:12px;font-weight:800;color:var(--royal);text-transform:uppercase;letter-spacing:.04em">Pregunta ${qi + 1} · ${q.tipo === 'multiple' ? 'Opción múltiple' : 'Opción única'}</span>
                <h3 style="margin:3px 0 0;font-size:18px;color:var(--navy)">${esc(q.texto)}</h3>
              </div>
              <span style="font-size:13px;font-weight:700;color:var(--muted)">${qVotersCount} respuesta${qVotersCount === 1 ? '' : 's'}</span>
            </div>
            <div class="enc-chart-grid">
              <div class="enc-bars">
                ${opts.map((opt, oi) => {
                  const c = counts[oi];
                  const pct = totalSelections ? Math.min(100, Math.round((c / denom) * 100)) : 0;
                  const color = ENC_COLORS[oi % ENC_COLORS.length];
                  const esTop = ganadoresIdx.includes(oi);
                  return `
                    <div class="enc-bar-row">
                      <div class="enc-bar-top">
                        <span class="enc-bar-lbl"><i class="enc-dot" style="background:${color}"></i><span>${esc(opt)}</span>${esTop ? `<span class="enc-pill win" style="padding:2px 8px;font-size:11px">${hayEmpate ? '⚖️ Empate' : '🏆 ' + labelGana}</span>` : ''}</span>
                        <span class="enc-bar-val">${c} voto${c === 1 ? '' : 's'} (${pct}%)</span>
                      </div>
                      <div class="enc-bar-track"><div class="enc-bar-fill" style="width:${pct}%;background:${color}"></div></div>
                    </div>`;
                }).join('')}
              </div>
              <div class="enc-donut-wrap">
                ${encDonutSvg(counts, totalSelections)}
                <small style="font-size:12px;color:var(--muted);font-weight:600">Distribución visual</small>
              </div>
            </div>
            <div class="enc-voters-box">
              <b style="font-size:13.5px;color:var(--navy)">¿Quiénes votaron por cada opción?</b>
              ${opts.map((opt, oi) => {
                const list = votersByOpt[oi];
                const color = ENC_COLORS[oi % ENC_COLORS.length];
                return `
                  <details class="enc-voters-opt"${list.length > 0 && list.length <= 20 ? ' open' : ''}>
                    <summary>
                      <span style="display:flex;align-items:center;gap:8px"><i class="enc-dot" style="background:${color}"></i>${esc(opt)}</span>
                      <span style="color:var(--royal);font-weight:800">${list.length}</span>
                    </summary>
                    ${list.length ? `<div class="enc-chips">${list.map((v) => `<span class="enc-chip">${esc(v.nombre || 'Inscrito')} <small>· ${esc(encFmtFecha(v))}</small></span>`).join('')}</div>` : `<div style="margin-top:6px;font-size:12.5px;color:var(--muted)">Nadie ha votado por esta opción todavía.</div>`}
                  </details>`;
              }).join('')}
            </div>
          </div>`;
      }).join('')}

      <div class="com-card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px">
          <div>
            <b class="com-h">${ic('users')}Monitor individual de votantes (${totalVotos})</b>
            <small style="font-size:12.5px;color:var(--muted);display:block">Filtra por nombre o por la opción que eligieron.</small>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:14px">
          <input type="search" id="enc-mon-search" value="${esc(encMonitorSearch)}" placeholder="Buscar votante por nombre…" class="chat-input" style="flex:1 1 200px;min-height:42px;background:var(--paper)">
          <select id="enc-mon-filter" class="chat-input" style="flex:1 1 220px;min-height:42px;background:var(--paper);font-size:13.5px" aria-label="Filtrar por opción votada">
            <option value="">Todas las respuestas</option>
            ${preguntas.map((q, qi) => (Array.isArray(q.opciones) ? q.opciones : []).map((opt, oi) => {
              const key = `${q.id}:${oi}`;
              return `<option value="${esc(key)}"${encMonitorFilter === key ? ' selected' : ''}>P${qi + 1}: ${esc(opt)}</option>`;
            }).join('')).join('')}
          </select>
        </div>
        <div id="enc-mon-voters-list" style="display:flex;flex-direction:column;gap:10px">
          ${encVotosFiltradosHtml(enc, votos)}
        </div>
      </div>

      <div class="com-card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px">
          <div>
            <b class="com-h">${ic('calcheck')}Control de participación: quién votó y quién no</b>
            <small style="font-size:12.5px;color:var(--muted);display:block">Seguimiento en tiempo real de todos los inscritos.</small>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:14px">
          <div style="padding:12px 14px;border-radius:14px;background:#F0FDF4;border:1px solid #BBF7D0">
            <b style="display:flex;align-items:center;justify-content:space-between;font-size:14px;color:#166534;margin-bottom:8px">
              <span>Ya votaron</span><span>${totalVotos}</span>
            </b>
            ${votos.length ? `<div class="enc-chips">${votos.map((v) => `<span class="enc-chip" style="border-color:#BBF7D0">${esc(v.nombre || 'Inscrito')} <small>· ${esc(encFmtFecha(v))}</small></span>`).join('')}</div>` : `<p style="margin:0;font-size:13px;color:#166534;opacity:.8">Nadie ha votado todavía.</p>`}
          </div>
          <div style="padding:12px 14px;border-radius:14px;background:#F8FAFC;border:1px solid var(--line)">
            <b style="display:flex;align-items:center;justify-content:space-between;font-size:14px;color:var(--navy);margin-bottom:8px">
              <span>No han votado</span><span>${faltan.length}</span>
            </b>
            ${faltan.length ? `<div class="enc-chips">${faltan.map((m) => `<span class="enc-chip">${esc(m.nombre)}${m.sinCuenta ? ' <small>(sin cuenta)</small>' : ''}</span>`).join('')}</div>` : `<p style="margin:0;font-size:13px;color:var(--muted)">¡Todos los inscritos del directorio han votado!</p>`}
          </div>
        </div>
      </div>
    </div>`;
}
function rifaRandomInt(max) {
  if (max <= 1) return 0;
  if (window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    let r = 0;
    do {
      window.crypto.getRandomValues(arr);
      r = arr[0];
    } while (r >= limit);
    return r % max;
  }
  return Math.floor(Math.random() * max);
}

function rifaShuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = rifaRandomInt(i + 1);
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function rifaElegibles() {
  return encInscritosUnicos().filter((m) => !rifaExcluidos.has(m.uid));
}

function encRenderSorteoPoolHtml(allMembers) {
  const q = rifaSearch.toLowerCase().trim();
  const list = q ? allMembers.filter((m) => m.nombre.toLowerCase().includes(q)) : allMembers;
  if (!list.length) {
    return `<div style="padding:14px;text-align:center;color:var(--muted);font-size:13px">No hay registrados que coincidan con "${esc(rifaSearch)}".</div>`;
  }
  return list.map((m) => {
    const excl = rifaExcluidos.has(m.uid);
    const ini = (m.nombre || 'J').trim().charAt(0).toUpperCase();
    return `<button type="button" class="rifa-p-btn${excl ? ' excluded' : ''}" data-rifa-toggle="${esc(m.uid)}">
      ${avatarHtml(m.foto, ini)}
      <span style="min-width:0;flex:1">
        <b>${esc(m.nombre)}</b>
        <small>${excl ? '✕ No participa' : '✓ Participa'}</small>
      </span>
    </button>`;
  }).join('');
}

function rifaBuildDisplaySlots(pool) {
  if (!pool.length) return [];
  const slots = [];
  while (slots.length < 18) {
    slots.push(...rifaShuffle(pool));
  }
  return slots.slice(0, Math.max(18, pool.length));
}

function rifaSpinServerMs(spin) {
  if (!spin || typeof spin !== 'object') return 0;
  const sv = spin.iniciadoServer;
  if (sv && typeof sv.toMillis === 'function') return sv.toMillis();
  if (sv && typeof sv.seconds === 'number') return sv.seconds * 1000;
  return Number(spin.iniciadoEnMs) || 0;
}

function rifaSpinElapsedMs(spin) {
  if (!spin || !spin.id) return Infinity;
  if (rifaSpinArrivalPerf.has(spin.id)) {
    return Math.max(0, performance.now() - rifaSpinArrivalPerf.get(spin.id));
  }
  const serverMs = rifaSpinServerMs(spin);
  const dur = Number(spin.durationMs) || 6400;
  if (!serverMs) return Infinity;
  const age = Date.now() - serverMs;
  if (age > dur + 6000) return Infinity;
  return Math.max(0, age);
}

function rifaHasLiveSpin() {
  const sp = rifaData && rifaData.spin;
  if (!sp || !sp.id || sp.estado !== 'girando') return false;
  if (rifaHandledSpinIds.has(sp.id)) return false;
  const dur = Number(sp.durationMs) || 6400;
  return rifaSpinElapsedMs(sp) < dur;
}

function rifaResolverSlotsDesdeSpin(spin) {
  if (!spin || !Array.isArray(spin.slotUids) || !spin.slotUids.length) return [];
  const all = encInscritosUnicos();
  const byUid = new Map();
  for (const m of all) {
    if (m && m.uid) byUid.set(m.uid, m);
  }
  const g = spin.ganador && spin.ganador.uid ? spin.ganador : null;
  const resolved = spin.slotUids.map((uid) => {
    const found = byUid.get(uid);
    if (found) return found;
    if (g && g.uid === uid) return { uid: g.uid, nombre: g.nombre || 'Ganador', foto: g.foto || '' };
    return { uid: String(uid || ''), nombre: 'Participante', foto: '' };
  });
  const tIdx = Number(spin.targetSlotIdx);
  if (g && Number.isInteger(tIdx) && tIdx >= 0 && tIdx < resolved.length) {
    resolved[tIdx] = { uid: g.uid, nombre: g.nombre || resolved[tIdx].nombre, foto: g.foto || resolved[tIdx].foto || '' };
  }
  return resolved;
}

function encRenderSorteoHtml() {
  const isCoord = coordUI();
  const sorteoVisible = !!rifaData.visible;
  const liveSpin = rifaHasLiveSpin() ? rifaData.spin : null;
  const isSpinNow = rifaSpinning || !!liveSpin;
  const allMembers = encInscritosUnicos();
  const eligibles = allMembers.filter((m) => !rifaExcluidos.has(m.uid));
  const motivoActual = (liveSpin && liveSpin.motivo) || rifaMotivo || rifaData.motivo || '';
  const shownWinner = isSpinNow ? null : (rifaWinner || rifaData.ultimoGanador || null);
  let slots = [];
  if (liveSpin) {
    slots = rifaResolverSlotsDesdeSpin(liveSpin);
    if (slots.length) rifaSlotsCache = slots;
  }
  if (!slots.length) {
    slots = rifaSlotsCache.length ? rifaSlotsCache : rifaBuildDisplaySlots(eligibles);
  }

  if (!isCoord && !sorteoVisible) {
    return `<div class="com-card" style="text-align:center;padding:36px 20px">
      <h2 style="margin:0 0 6px;font-size:20px;color:var(--navy)">No hay sorteos publicados en este momento</h2>
      <p style="margin:0 auto;max-width:46ch;color:var(--muted);font-size:14.5px">Cuando los coordinadores habiliten un sorteo o rifa, aparecerá aquí.</p>
    </div>`;
  }

  const slotsHtml = slots.length ? slots.map((m, idx) => {
    const ini = (m.nombre || 'J').trim().charAt(0).toUpperCase();
    return `<div class="rifa-slot" data-rifa-slot="${idx}">
      ${avatarHtml(m.foto, ini)}
      <b>${esc(m.nombre)}</b>
    </div>`;
  }).join('') : `<div style="padding:34px 20px;color:#E2E8F0;text-align:center;width:100%;font-size:14.5px">Activa al menos 2 participantes para ver la ruleta.</div>`;

  const winnerHtml = shownWinner ? `
    <div class="rifa-winner" id="rifa-winner-box">
      <span class="enc-pill win">🏆 ¡Ganador del sorteo al azar!</span>
      ${avatarHtml(shownWinner.foto || '', String(shownWinner.nombre || 'G').trim().charAt(0).toUpperCase())}
      <div>
        <h3 style="margin:0;font-size:22px;color:var(--navy)">${esc(shownWinner.nombre)}</h3>
        ${shownWinner.motivo ? `<p style="margin:4px 0 0;font-size:14.5px;font-weight:700;color:#92400E">🎁 Motivo: ${esc(shownWinner.motivo)}</p>` : ''}
        ${shownWinner.fecha ? `<small style="display:block;margin-top:4px;color:var(--muted)">Sorteado el ${esc(encFmtMs(Date.parse(shownWinner.fecha)))}</small>` : ''}
      </div>
      ${isCoord && !isSpinNow ? `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:4px">
        <button type="button" class="btn btn-ghost btn-sm" data-rifa-exclude-uid="${esc(shownWinner.uid || '')}">Excluir este ganador</button>
        <button type="button" class="btn btn-primary btn-sm" data-rifa-spin>Girar de nuevo</button>
      </div>` : ''}
    </div>` : '';

  const historial = Array.isArray(rifaData.historial) ? rifaData.historial : [];
  const histHtml = historial.length ? `
    <div class="com-card">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
        <b class="com-h">${ic('star')}Historial de ganadores recientes (${historial.length})</b>
        ${isCoord ? `<button type="button" class="btn btn-ghost btn-sm" style="color:#B91C1C" data-rifa-clear-hist>Limpiar historial</button>` : ''}
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${historial.map((h) => {
          const ini = String(h.nombre || 'G').trim().charAt(0).toUpperCase();
          return `<div class="person" style="justify-content:space-between;gap:10px">
            <div style="display:flex;align-items:center;gap:10px;min-width:0">
              ${avatarHtml(h.foto || '', ini)}
              <div style="min-width:0">
                <b style="font-size:14.5px;color:var(--navy);display:block">${esc(h.nombre)}</b>
                <small style="color:var(--muted)">${esc(h.motivo || 'Sorteo JUMA')}</small>
              </div>
            </div>
            <small style="color:var(--muted);white-space:nowrap">${esc(encFmtMs(Date.parse(h.fecha || '')))}</small>
          </div>`;
        }).join('')}
      </div>
    </div>` : '';

  return `
    <div style="display:flex;flex-direction:column;gap:18px">
      <div class="com-card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px">
          <div>
            <span class="enc-pill open">🎲 100% al azar</span>
            ${isSpinNow ? `<span class="enc-pill win" style="margin-left:6px">🔴 Girando en vivo…</span>` : ''}
            ${isCoord ? `<span class="enc-pill ${sorteoVisible ? 'open' : 'closed'}" style="margin-left:6px">${sorteoVisible ? '👁️ Visible para todos' : '🔒 Oculto (solo coordinadores)'}</span>` : ''}
            <h2 style="margin:6px 0 2px;font-size:21px;color:var(--navy)">Sorteo y Ruleta de Participantes</h2>
            <small style="color:var(--muted)">La ruleta gira en vivo mostrando las caras de los registrados activos y se detiene progresivamente hasta revelar al ganador.</small>
          </div>
          <span class="enc-pill voted" id="rifa-count-pill">Participan ${eligibles.length} de ${allMembers.length}</span>
        </div>

        ${isCoord ? `
          <div style="padding:12px 14px;border-radius:14px;background:${sorteoVisible ? '#ECFDF5' : '#FEF3C7'};border:1px solid ${sorteoVisible ? '#A7F3D0' : '#FDE68A'};margin-bottom:14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
            <div style="min-width:0;flex:1 1 220px">
              <b style="display:block;font-size:13.5px;color:${sorteoVisible ? '#065F46' : '#92400E'}">${sorteoVisible ? 'El sorteo está habilitado y visible para todos los inscritos.' : 'El sorteo está oculto: nadie más puede verlo todavía.'}</b>
              <small style="color:${sorteoVisible ? '#047857' : '#B45309'}">${sorteoVisible ? 'Cuando pulses Girar ruleta, todos los conectados verán la ruleta girar en vivo.' : 'Configura el premio y participantes; cuando estés listo, pulsa «Habilitar para todos».'}</small>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-sm ${sorteoVisible ? 'btn-ghost' : 'btn-primary'}" style="${sorteoVisible ? 'color:#B91C1C;border-color:#FCA5A5' : ''}" data-rifa-toggle-vis ${isSpinNow ? 'disabled' : ''}>${sorteoVisible ? '🔒 Ocultar a todos' : '👁️ Habilitar para todos'}</button>
              <button type="button" class="btn btn-ghost btn-sm" data-rifa-new ${isSpinNow ? 'disabled' : ''}>➕ Crear nuevo</button>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px">
            <div>
              <label for="rifa-motivo" style="display:block;font-size:13px;font-weight:800;color:var(--navy);margin-bottom:4px">Motivo de la rifa o premio *</label>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <input id="rifa-motivo" type="text" maxlength="140" value="${esc(motivoActual)}" placeholder="Ej. Rifa navideña de Adviento · Premio sorpresa" class="chat-input" style="flex:1 1 220px;min-height:44px;background:var(--paper)" ${isSpinNow ? 'disabled' : ''}>
                <button type="button" class="btn btn-soft btn-sm" data-rifa-save ${isSpinNow ? 'disabled' : ''}>💾 Guardar sorteo</button>
              </div>
            </div>
          </div>` : (motivoActual ? `<div style="margin-bottom:12px;padding:10px 14px;border-radius:12px;background:#EEF4FF;border:1px solid #BFDBFE;font-weight:700;color:var(--navy)">🎁 Motivo: ${esc(motivoActual)}</div>` : '')}

        <div class="rifa-stage" id="rifa-stage">
          <div class="rifa-needle" id="rifa-needle"></div>
          <div class="rifa-spotlight"></div>
          <div class="rifa-track" id="rifa-track">${slotsHtml}</div>
        </div>

        ${isCoord ? `
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:14px">
            <button type="button" class="btn btn-primary" style="min-width:220px;font-size:15.5px" data-rifa-spin ${isSpinNow || eligibles.length < 2 ? 'disabled' : ''}>
              ${isSpinNow ? 'Girando ruleta en vivo…' : '🎰 Girar ruleta al azar'}
            </button>
          </div>` : ''}

        <div id="rifa-winner-slot">${winnerHtml}</div>
      </div>

      ${isCoord ? `
        <div class="com-card">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px">
            <div>
              <b class="com-h">${ic('users')}Seleccionar quiénes NO participan (${rifaExcluidos.size} excluidos)</b>
              <small style="display:block;font-size:12.5px;color:var(--muted)">Toca a una persona registrada para excluirla o volverla a incluir en el sorteo.</small>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="btn btn-ghost btn-sm" data-rifa-all-in ${isSpinNow ? 'disabled' : ''}>Participan todos</button>
              <button type="button" class="btn btn-ghost btn-sm" data-rifa-all-out ${isSpinNow ? 'disabled' : ''}>Excluir todos</button>
            </div>
          </div>
          <input type="search" id="rifa-search" value="${esc(rifaSearch)}" placeholder="Buscar registrado por nombre…" class="chat-input" style="width:100%;min-height:40px;background:var(--paper);margin-bottom:10px">
          <div class="rifa-pool" id="rifa-pool">${encRenderSorteoPoolHtml(allMembers)}</div>
        </div>` : ''}

      ${histHtml}
    </div>`;
}

function rifaAplicarPosFinalEnDom() {
  if (!rifaLastRest) return;
  const stage = $('#rifa-stage');
  const track = $('#rifa-track');
  if (!stage || !track) return;
  const slotW = 124;
  const stageW = stage.clientWidth || 320;
  const endX = -(rifaLastRest.targetSlotIdx * slotW + slotW / 2 - stageW / 2) + (Number(rifaLastRest.jitter) || 0);
  track.style.transform = `translate3d(${endX.toFixed(2)}px,0,0)`;
  const winSlotEl = track.querySelector(`[data-rifa-slot="${rifaLastRest.targetSlotIdx}"]`);
  if (winSlotEl) winSlotEl.classList.add('is-win');
}

function rifaMontarLoopRuleta(opts) {
  const { spinId, targetSlotIdx, durationMs, jitter, initialElapsedMs, onComplete } = opts;
  const stage = $('#rifa-stage');
  const track = $('#rifa-track');
  const needle = $('#rifa-needle');
  if (!stage || !track) {
    rifaSpinning = false;
    return;
  }

  const slotW = 124;
  const stageW = stage.clientWidth || 320;
  const startX = -(2 * slotW + slotW / 2 - stageW / 2);
  const endX = -(targetSlotIdx * slotW + slotW / 2 - stageW / 2) + (Number(jitter) || 0);

  const elapsed0 = Math.max(0, Number(initialElapsedMs) || 0);
  const t0 = performance.now() - elapsed0;
  const initialEase = 1 - Math.pow(1 - Math.min(1, elapsed0 / durationMs), 4.35);
  track.style.transform = `translate3d(${(startX + (endX - startX) * initialEase).toFixed(2)}px,0,0)`;
  let lastCenter = -1;
  let finished = false;

  if (rifaAnimRaf) cancelAnimationFrame(rifaAnimRaf);
  rifaSpinning = true;
  rifaActiveSpinId = spinId;

  const step = (now) => {
    if (finished) return;
    const t = Math.min(1, (now - t0) / durationMs);
    const inSorteoView = currentSection === 'encuestas' && encVistaTab === 'sorteo' && document.body.contains(track);
    if (!inSorteoView && t < 1 && !opts.isOwner) {
      /* Si el participante sale de la pestaña, detenemos el bucle sin marcar como finalizado para poder retomarlo si vuelve a tiempo */
      rifaAnimRaf = 0;
      rifaSpinning = false;
      rifaActiveSpinId = '';
      return;
    }

    const ease = 1 - Math.pow(1 - t, 4.35);
    const curX = startX + (endX - startX) * ease;
    if (document.body.contains(track)) {
      track.style.transform = `translate3d(${curX.toFixed(2)}px,0,0)`;
      const centerSlot = Math.round((-curX + stageW / 2 - slotW / 2) / slotW);
      if (centerSlot !== lastCenter) {
        lastCenter = centerSlot;
        if (needle) {
          needle.classList.add('tick');
          setTimeout(() => needle && needle.classList.remove('tick'), 75);
        }
      }
    }

    if (t < 1) {
      rifaAnimRaf = requestAnimationFrame(step);
      return;
    }

    finished = true;
    rifaAnimRaf = 0;
    const winSlotEl = document.body.contains(track) ? track.querySelector(`[data-rifa-slot="${targetSlotIdx}"]`) : null;
    if (winSlotEl) winSlotEl.classList.add('is-win');
    onComplete();
  };
  rifaAnimRaf = requestAnimationFrame(step);
}

function rifaSyncAnimacionEnDom() {
  if (currentSection !== 'encuestas' || encVistaTab !== 'sorteo') return;
  const liveSpin = rifaHasLiveSpin() ? rifaData.spin : null;
  if (liveSpin) {
    if (rifaSpinning && rifaActiveSpinId === liveSpin.id && rifaAnimRaf) return;
    const elapsed = rifaSpinElapsedMs(liveSpin);
    const dur = Number(liveSpin.durationMs) || 6400;
    if (elapsed >= dur) return;
    const winRecord = liveSpin.ganador || null;
    rifaMontarLoopRuleta({
      spinId: liveSpin.id,
      targetSlotIdx: Number(liveSpin.targetSlotIdx) || 0,
      durationMs: dur,
      jitter: Number(liveSpin.jitter) || 0,
      initialElapsedMs: elapsed,
      isOwner: false,
      onComplete: () => {
        rifaSpinning = false;
        rifaHandledSpinIds.add(liveSpin.id);
        rifaActiveSpinId = '';
        rifaLastRest = {
          targetSlotIdx: Number(liveSpin.targetSlotIdx) || 0,
          jitter: Number(liveSpin.jitter) || 0
        };
        rifaWinner = (rifaData && rifaData.ultimoGanador) || winRecord;
        renderEncuestasView();
        const wBox = $('#rifa-winner-slot');
        if (wBox) wBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
    return;
  }
  if (!rifaSpinning && rifaLastRest && rifaWinner) {
    rifaAplicarPosFinalEnDom();
  }
}

async function rifaGuardarEstado(nextData) {
  rifaData = Object.assign({ spin: null }, nextData);
  if (!coordUI() || !fb || !fb.db) return;
  try {
    await fb.setDoc(fb.doc(fb.db, 'site', 'sorteos'), Object.assign({}, nextData, { actualizado: new Date().toISOString() }), { merge: true });
  } catch (e) {}
}

function rifaIniciarRuleta() {
  if (!coordUI() || rifaSpinning) return;
  const eligibles = rifaElegibles();
  if (eligibles.length < 2) {
    showToast('Debe haber al menos 2 participantes activos para sortear.');
    return;
  }
  const motivo = (rifaMotivo || rifaData.motivo || '').trim() || 'Sorteo JUMA';
  if (!rifaMotivo) rifaMotivo = motivo;

  const winIdx = rifaRandomInt(eligibles.length);
  const ganador = eligibles[winIdx];

  /* Construye una cinta larga con caras mezcladas y ubica al ganador al final tras desaceleración progresiva */
  const slots = [];
  while (slots.length < 54) slots.push(...rifaShuffle(eligibles));
  const targetSlotIdx = slots.length - 6;
  slots[targetSlotIdx] = ganador;
  if (eligibles.length > 1) {
    if (slots[targetSlotIdx - 1].uid === ganador.uid) {
      slots[targetSlotIdx - 1] = eligibles[(winIdx + 1) % eligibles.length];
    }
    if (slots[targetSlotIdx + 1].uid === ganador.uid) {
      slots[targetSlotIdx + 1] = eligibles[(winIdx + eligibles.length - 1) % eligibles.length];
    }
  }

  const durationMs = 6400;
  const jitter = rifaRandomInt(23) - 11;
  const startedAt = Date.now();
  const spinId = `${startedAt}_${rifaRandomInt(999999)}`;
  const winRecord = {
    uid: ganador.uid,
    nombre: ganador.nombre,
    foto: ganador.foto || '',
    motivo,
    fecha: new Date(startedAt + durationMs).toISOString()
  };
  const spinBase = {
    id: spinId,
    estado: 'girando',
    durationMs,
    jitter,
    targetSlotIdx,
    slotUids: slots.map((s) => s.uid),
    motivo,
    ganador: winRecord,
    iniciadoEnMs: startedAt
  };
  const spinWrite = Object.assign({}, spinBase, {
    iniciadoServer: fb && fb.serverTimestamp ? fb.serverTimestamp() : startedAt
  });

  rifaSlotsCache = slots;
  rifaWinner = null;
  rifaLastRest = null;
  rifaSpinning = true;
  rifaActiveSpinId = spinId;
  rifaSpinArrivalPerf.set(spinId, performance.now());

  const prevWinner = rifaData && rifaData.ultimoGanador ? rifaData.ultimoGanador : null;
  const prevHist = Array.isArray(rifaData.historial) ? rifaData.historial : [];
  const nextExcl = Array.from(rifaExcluidos);

  /* Publica el giro en vivo a Firestore de inmediato para que los demás vean la misma ruleta girando */
  rifaData = {
    motivo,
    visible: !!rifaData.visible,
    excluidos: nextExcl,
    ultimoGanador: prevWinner,
    historial: prevHist,
    spin: spinBase
  };
  if (coordUI() && fb && fb.db) {
    fb.setDoc(fb.doc(fb.db, 'site', 'sorteos'), {
      motivo,
      visible: !!rifaData.visible,
      excluidos: nextExcl,
      ultimoGanador: prevWinner,
      historial: prevHist,
      spin: spinWrite,
      actualizado: new Date(startedAt).toISOString()
    }, { merge: true }).catch(() => {});
  }

  renderEncuestasView();

  rifaMontarLoopRuleta({
    spinId,
    targetSlotIdx,
    durationMs,
    jitter,
    initialElapsedMs: 0,
    isOwner: true,
    onComplete: () => {
      rifaSpinning = false;
      rifaHandledSpinIds.add(spinId);
      rifaActiveSpinId = '';
      rifaLastRest = { targetSlotIdx, jitter };
      rifaWinner = winRecord;
      const nextHist = [winRecord].concat(rifaData.historial || []).slice(0, 20);
      rifaGuardarEstado({
        motivo,
        visible: !!rifaData.visible,
        excluidos: Array.from(rifaExcluidos),
        ultimoGanador: winRecord,
        historial: nextHist,
        spin: Object.assign({}, spinBase, { estado: 'finalizado' })
      });
      if (currentSection === 'encuestas' && encVistaTab === 'sorteo') {
        renderEncuestasView();
        const wBox = $('#rifa-winner-slot');
        if (wBox) wBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  });
}

function renderEncuestasView() {
  const el = $('#view-encuestas');
  if (!el) return;
  if (!currentUser) {
    el.innerHTML = `
      <div class="wrap" style="padding:60px 20px;text-align:center">
        <span class="ico-big" aria-hidden="true">${ic('vote')}</span>
        <h2 class="h-display h-lg">Encuestas y Votaciones · Solo Inscritos</h2>
        <p class="body" style="max-width:54ch;margin:12px auto 24px">Inicia sesión con tu cuenta de JUMA Duaca para participar en las votaciones activas.</p>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          <button type="button" class="btn btn-primary" data-open-auth>${ic('login')}Iniciar sesión</button>
          <button type="button" class="btn btn-ghost" data-open-form>${ic('userplus')}Quiero ser parte</button>
        </div>
      </div>`;
    return;
  }
  if (!isMemberUI()) {
    el.innerHTML = `
      <div class="wrap" style="padding:60px 20px;text-align:center">
        <span class="ico-big" aria-hidden="true">${ic('edit')}</span>
        <h2 class="h-display h-lg">Solo los inscritos pueden votar</h2>
        <p class="body" style="max-width:56ch;margin:12px auto 24px">Ya iniciaste sesión como <b>${esc(currentUser.email || currentUser.displayName || 'usuario')}</b>, pero necesitas completar tu planilla de inscripción en JUMA para poder votar en las encuestas.</p>
        <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap">
          <button type="button" class="btn btn-primary" data-open-form>${ic('edit')}Llenar mi planilla</button>
          <button type="button" class="btn btn-ghost" data-open-auth>${ic('user')}Ver mi cuenta</button>
        </div>
      </div>`;
    return;
  }
  if (!fb || !fb.db) {
    el.innerHTML = `
      <div class="wrap" style="padding:60px 20px;text-align:center">
        <span class="ico-big" aria-hidden="true">${ic('vote')}</span>
        <h2 class="h-display h-lg">Encuestas y votaciones</h2>
        <p class="body" style="max-width:54ch;margin:12px auto 0">Conéctate a internet para cargar las encuestas activas y enviar tu voto.</p>
      </div>`;
    return;
  }

  const isCoord = coordUI();
  const sorteoVisible = !!rifaData.visible;
  if (!isCoord && (!sorteoVisible ? encVistaTab !== 'votar' : (encVistaTab !== 'votar' && encVistaTab !== 'sorteo'))) encVistaTab = 'votar';
  const cur = encValidarEncuestaActual();
  if (isCoord && encVistaTab === 'resultados' && cur) syncEncuestaCoordVotos();
  else pararEncuestaCoordVotos();

  const headerHtml = `
    <div class="enc-head">
      <div>
        <p class="eyebrow" style="margin:0 0 6px">Participación JUMA</p>
        <h1 class="h-display h-lg" style="margin:0">Encuestas y votaciones</h1>
      </div>
      ${isCoord ? `<button type="button" class="btn btn-primary btn-sm" data-enc-new>${ic('plus')}Nueva encuesta</button>` : ''}
    </div>
    ${isCoord ? `
      <div class="enc-subtabs">
        <button type="button" class="enc-tab${encVistaTab === 'votar' ? ' active' : ''}" data-enc-tab="votar">${ic('vote')}Formulario (Votar)</button>
        <button type="button" class="enc-tab${encVistaTab === 'resultados' ? ' active' : ''}" data-enc-tab="resultados">${ic('chart')}Resultados en vivo</button>
        <button type="button" class="enc-tab${encVistaTab === 'crear' ? ' active' : ''}" data-enc-tab="crear">${ic('plus')}${encBuilder && encBuilder.editId ? 'Editar encuesta' : 'Cargar preguntas'}</button>
        <button type="button" class="enc-tab${encVistaTab === 'sorteo' ? ' active' : ''}" data-enc-tab="sorteo">${ic('star')}Sorteo / Rifa ${sorteoVisible ? '' : '🔒'}</button>
      </div>` : (sorteoVisible ? `
      <div class="enc-subtabs">
        <button type="button" class="enc-tab${encVistaTab !== 'sorteo' ? ' active' : ''}" data-enc-tab="votar">${ic('vote')}Votaciones</button>
        <button type="button" class="enc-tab${encVistaTab === 'sorteo' ? ' active' : ''}" data-enc-tab="sorteo">${ic('star')}Sorteo / Rifa${rifaHasLiveSpin() ? ' 🔴 En vivo' : ''}</button>
      </div>` : '')}`;

  if (isCoord && encVistaTab === 'crear') {
    el.innerHTML = `<div class="enc-wrap">${headerHtml}${renderEncuestasBuilderHtml()}</div>`;
    return;
  }

  if (encVistaTab === 'sorteo') {
    el.innerHTML = `<div class="enc-wrap">${headerHtml}${encRenderSorteoHtml()}</div>`;
    if (typeof rifaSyncAnimacionEnDom === 'function') rifaSyncAnimacionEnDom();
    return;
  }

  if (!encuestasCargadas && !encuestasList.length) {
    el.innerHTML = `<div class="enc-wrap">${headerHtml}<div class="com-card" style="text-align:center;padding:36px 20px"><div class="loading" aria-label="Cargando encuestas"><i></i><i></i><i></i></div><p style="margin:8px 0 0;color:var(--muted);font-size:14px">Cargando encuestas…</p></div></div>`;
    return;
  }

  if (!encuestasList.length) {
    el.innerHTML = `<div class="enc-wrap">${headerHtml}
      <div class="com-card" style="text-align:center;padding:42px 20px">
        <span class="ico-big" aria-hidden="true">${ic('vote')}</span>
        <h2 style="margin:0 0 6px;font-size:20px;color:var(--navy)">No hay encuestas publicadas todavía</h2>
        <p style="margin:0 auto;max-width:48ch;color:var(--muted);font-size:14.5px">${isCoord ? 'Pulsa «Nueva encuesta» para cargar las preguntas y abrir la primera votación.' : 'Cuando los coordinadores publiquen una votación, aparecerá aquí para que puedas participar.'}</p>
      </div></div>`;
    return;
  }

  const listHtml = `
    <div class="enc-list">
      ${encuestasList.map((e) => {
        const yaVote = !!misVotosEncuestas.get(e.id);
        const sel = cur && cur.id === e.id;
        const pCount = Array.isArray(e.preguntas) ? e.preguntas.length : 0;
        const est = encEstado(e);
        const subTime = est.code === 'programada'
          ? `Abre: ${encFmtMs(est.inicioMs)}`
          : (est.cierreMs ? `${est.open ? 'Límite' : 'Cerró'}: ${encFmtMs(est.cierreMs)}` : encFmtFecha(e));
        return `
          <div class="enc-item${sel ? ' active' : ''}">
            <div class="enc-item-top">
              <span class="enc-pill ${est.pillCls}">${est.label}</span>
              ${yaVote ? `<span class="enc-pill voted">${ic('check')}Votado</span>` : ''}
            </div>
            <b style="font-size:16.5px;color:var(--navy);line-height:1.25">${esc(e.titulo)}</b>
            <small style="color:var(--muted);font-size:12.5px">${pCount} pregunta${pCount === 1 ? '' : 's'} · ${esc(subTime)}</small>
            <div style="display:flex;gap:8px;margin-top:auto;padding-top:4px;flex-wrap:wrap">
              <button type="button" class="btn ${sel && encVistaTab === 'votar' ? 'btn-primary' : 'btn-ghost'} btn-sm" style="flex:1;min-height:38px" data-enc-select="${esc(e.id)}">${yaVote ? 'Ver mi voto' : (est.open ? 'Votar' : 'Ver')}</button>
              ${isCoord ? `<button type="button" class="btn ${sel && encVistaTab === 'resultados' ? 'btn-primary' : 'btn-ghost'} btn-sm" style="min-height:38px" data-enc-results="${esc(e.id)}" title="Resultados en vivo">${ic('chart')}Resultados</button>` : ''}
            </div>
          </div>`;
      }).join('')}
    </div>`;

  const bodyHtml = cur
    ? (isCoord && encVistaTab === 'resultados' ? renderEncuestasResultadosHtml(cur) : renderEncuestasFormularioHtml(cur))
    : '';

  el.innerHTML = `<div class="enc-wrap">${headerHtml}${listHtml}${bodyHtml}</div>`;
}
async function encGuardarBuilder() {
  if (!coordUI() || !fb || !fb.db || encBuilderSaving || !encBuilder) return;
  const b = encBuilder;
  const titulo = b.titulo.trim();
  if (!titulo) { showToast('Escribe un título para la encuesta.'); return; }
  const preguntasLimpias = b.preguntas.map((q, qi) => ({
    id: String(q.id || ('q' + (qi + 1))),
    texto: String(q.texto || '').trim(),
    tipo: q.tipo === 'multiple' ? 'multiple' : 'single',
    obligatoria: q.obligatoria !== false,
    opciones: (q.opciones || []).map((o) => String(o || '').trim()).filter(Boolean)
  }));
  for (let i = 0; i < preguntasLimpias.length; i++) {
    if (!preguntasLimpias[i].texto) { showToast(`Escribe el texto de la pregunta ${i + 1}.`); return; }
    if (preguntasLimpias[i].opciones.length < 2) { showToast(`La pregunta ${i + 1} necesita al menos 2 opciones.`); return; }
  }
  const inicioDate = b.fechaInicio ? new Date(b.fechaInicio) : null;
  const cierreDate = b.fechaLimite ? new Date(b.fechaLimite) : null;
  if (inicioDate && isNaN(inicioDate.getTime())) { showToast('Fecha de inicio no válida.'); return; }
  if (cierreDate && isNaN(cierreDate.getTime())) { showToast('Hora límite de cierre no válida.'); return; }
  if (inicioDate && cierreDate && cierreDate.getTime() <= inicioDate.getTime()) {
    showToast('La hora límite de cierre debe ser posterior a la hora de inicio.');
    return;
  }
  encBuilderSaving = true;
  renderEncuestasView();
  try {
    const { fullName } = datosCabecera();
    const ahora = new Date().toISOString();
    const toTs = (d) => (d ? (fb.Timestamp && fb.Timestamp.fromDate ? fb.Timestamp.fromDate(d) : d) : null);
    const payload = {
      titulo: titulo.slice(0, 140),
      descripcion: b.descripcion.trim().slice(0, 1000),
      preguntas: preguntasLimpias,
      activa: !!b.activa,
      fechaInicio: inicioDate ? inicioDate.toISOString() : '',
      fechaLimite: cierreDate ? cierreDate.toISOString() : '',
      inicioAt: toTs(inicioDate),
      cierreAt: toTs(cierreDate),
      creadoPorUid: miUid(),
      creadoPorNombre: fullName.slice(0, 80),
      actualizado: fb.serverTimestamp(),
      fecha: ahora
    };
    if (b.editId) {
      await fb.updateDoc(fb.doc(fb.db, 'encuestas', b.editId), payload);
      encSelId = b.editId;
      showToast('Encuesta actualizada.');
    } else {
      payload.creado = fb.serverTimestamp();
      const ref = await fb.addDoc(fb.collection(fb.db, 'encuestas'), payload);
      encSelId = ref.id;
      showToast('Encuesta publicada para todos los inscritos.');
    }
    encBuilder = null;
    encVistaTab = 'votar';
  } catch (err) {
    showToast('No se pudo guardar la encuesta. Verifica tu conexión o permisos.');
  } finally {
    encBuilderSaving = false;
    renderEncuestasView();
  }
}
async function encEliminarEncuesta(eid) {
  if (!coordUI() || !fb || !fb.db || !eid) return;
  if (!confirm('¿Eliminar esta encuesta y todos sus votos? Esta acción no se puede deshacer.')) return;
  try {
    const votosSnap = await fb.getDocs(fb.collection(fb.db, 'encuestas', eid, 'votos'));
    await Promise.all(votosSnap.docs.map((d) => fb.deleteDoc(d.ref)));
    await fb.deleteDoc(fb.doc(fb.db, 'encuestas', eid));
    encCoordVotos.delete(eid);
    if (encSelId === eid) encSelId = '';
    encVistaTab = 'votar';
    showToast('Encuesta eliminada.');
    renderEncuestasView();
  } catch (err) {
    showToast('No se pudo eliminar la encuesta.');
  }
}
function encExportarCsv(eid) {
  const enc = encuestasList.find((e) => e.id === eid);
  const votos = encCoordVotos.get(eid) || [];
  if (!enc) return;
  const preguntas = Array.isArray(enc.preguntas) ? enc.preguntas : [];
  const csvEsc = (v) => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  const headers = ['Votante', 'Rol', 'Fecha y hora'].concat(preguntas.map((q, i) => `P${i + 1}: ${q.texto}`));
  const rows = [headers.map(csvEsc).join(',')];
  votos.forEach((v) => {
    const cols = [v.nombre || 'Inscrito', v.rol || 'Participante', encFmtFecha(v)];
    preguntas.forEach((q) => {
      const opts = Array.isArray(q.opciones) ? q.opciones : [];
      const txt = encResponderMapa(v, q.id).map((i) => opts[i]).filter(Boolean).join(' | ');
      cols.push(txt);
    });
    rows.push(cols.map(csvEsc).join(','));
  });
  const blob = new Blob(['\uFEFF' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `resultados-${String(enc.titulo || 'encuesta').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40)}.csv`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

document.addEventListener('click', async (e) => {
  const rootEnc = $('#view-encuestas');
  if (!rootEnc || !rootEnc.contains(e.target)) return;

  const selBtn = e.target.closest('[data-enc-select]');
  if (selBtn) {
    encSelId = selBtn.dataset.encSelect;
    encVistaTab = 'votar';
    encErrores.clear();
    renderEncuestasView();
    return;
  }
  const resBtn = e.target.closest('[data-enc-results]');
  if (resBtn && coordUI()) {
    encSelId = resBtn.dataset.encResults;
    encVistaTab = 'resultados';
    encMonitorSearch = '';
    encMonitorFilter = '';
    renderEncuestasView();
    return;
  }
  const tabBtn = e.target.closest('[data-enc-tab]');
  if (tabBtn) {
    const t = tabBtn.dataset.encTab;
    if (!coordUI() && t !== 'votar' && !(t === 'sorteo' && rifaData.visible)) return;
    if (rifaSpinning) return;
    encVistaTab = t;
    if (t === 'crear' && coordUI() && !encBuilder) encBuilder = encNuevoBorradorBuilder();
    renderEncuestasView();
    return;
  }
  if (e.target.closest('[data-rifa-toggle-vis]') && coordUI() && !rifaSpinning) {
    const nextVis = !rifaData.visible;
    await rifaGuardarEstado({
      motivo: (rifaMotivo || rifaData.motivo || '').trim(),
      visible: nextVis,
      excluidos: Array.from(rifaExcluidos),
      ultimoGanador: rifaWinner || rifaData.ultimoGanador || null,
      historial: Array.isArray(rifaData.historial) ? rifaData.historial : [],
      spin: rifaData.spin || null
    });
    showToast(nextVis ? 'Sorteo habilitado: ahora todos pueden verlo.' : 'Sorteo oculto: nadie más puede verlo.');
    renderEncuestasView();
    return;
  }
  if (e.target.closest('[data-rifa-save]') && coordUI() && !rifaSpinning) {
    await rifaGuardarEstado({
      motivo: (rifaMotivo || '').trim(),
      visible: !!rifaData.visible,
      excluidos: Array.from(rifaExcluidos),
      ultimoGanador: rifaWinner || rifaData.ultimoGanador || null,
      historial: Array.isArray(rifaData.historial) ? rifaData.historial : [],
      spin: rifaData.spin || null
    });
    showToast('Configuración del sorteo guardada.');
    renderEncuestasView();
    return;
  }
  if (e.target.closest('[data-rifa-new]') && coordUI() && !rifaSpinning) {
    rifaWinner = null;
    rifaMotivo = '';
    rifaSlotsCache = [];
    rifaLastRest = null;
    await rifaGuardarEstado({
      motivo: '',
      visible: !!rifaData.visible,
      excluidos: Array.from(rifaExcluidos),
      ultimoGanador: null,
      historial: Array.isArray(rifaData.historial) ? rifaData.historial : [],
      spin: null
    });
    showToast('Nuevo sorteo preparado. Escribe el motivo y habilítalo cuando quieras.');
    renderEncuestasView();
    return;
  }
  if (e.target.closest('[data-rifa-spin]')) {
    rifaIniciarRuleta();
    return;
  }
  const rifaTog = e.target.closest('[data-rifa-toggle]');
  if (rifaTog && coordUI() && !rifaSpinning) {
    const uid = rifaTog.dataset.rifaToggle;
    rifaExcluidosTouched = true;
    if (rifaExcluidos.has(uid)) rifaExcluidos.delete(uid); else rifaExcluidos.add(uid);
    rifaSlotsCache = [];
    rifaLastRest = null;
    renderEncuestasView();
    return;
  }
  if (e.target.closest('[data-rifa-all-in]') && coordUI() && !rifaSpinning) {
    rifaExcluidosTouched = true;
    rifaExcluidos.clear();
    rifaSlotsCache = [];
    rifaLastRest = null;
    renderEncuestasView();
    return;
  }
  if (e.target.closest('[data-rifa-all-out]') && coordUI() && !rifaSpinning) {
    rifaExcluidosTouched = true;
    rifaExcluidos = new Set(encInscritosUnicos().map((m) => m.uid));
    rifaSlotsCache = [];
    rifaLastRest = null;
    renderEncuestasView();
    return;
  }
  const rifaExclWin = e.target.closest('[data-rifa-exclude-uid]');
  if (rifaExclWin && coordUI() && !rifaSpinning) {
    const uid = rifaExclWin.dataset.rifaExcludeUid;
    if (uid) {
      rifaExcluidosTouched = true;
      rifaExcluidos.add(uid);
      rifaSlotsCache = [];
      rifaLastRest = null;
      showToast('Ganador excluido del próximo sorteo.');
      renderEncuestasView();
    }
    return;
  }
  if (e.target.closest('[data-rifa-clear-hist]') && coordUI() && !rifaSpinning) {
    rifaWinner = null;
    rifaLastRest = null;
    await rifaGuardarEstado({ motivo: rifaMotivo || '', visible: !!rifaData.visible, excluidos: Array.from(rifaExcluidos), ultimoGanador: null, historial: [], spin: null });
    showToast('Historial del sorteo limpiado.');
    renderEncuestasView();
    return;
  }
  if (e.target.closest('[data-enc-new]') && coordUI()) {
    encBuilder = encNuevoBorradorBuilder();
    encVistaTab = 'crear';
    renderEncuestasView();
    return;
  }
  if (e.target.closest('[data-enc-cancel-builder]')) {
    encBuilder = null;
    encVistaTab = 'votar';
    renderEncuestasView();
    return;
  }
  const editBtn = e.target.closest('[data-enc-edit]');
  if (editBtn && coordUI()) {
    const enc = encuestasList.find((x) => x.id === editBtn.dataset.encEdit);
    if (enc) {
      encBuilder = encNuevoBorradorBuilder(enc);
      encVistaTab = 'crear';
      renderEncuestasView();
    }
    return;
  }
  const toggleBtn = e.target.closest('[data-enc-toggle-active]');
  if (toggleBtn && coordUI() && fb && fb.db) {
    const enc = encuestasList.find((x) => x.id === toggleBtn.dataset.encToggleActive);
    if (enc) {
      try {
        await fb.updateDoc(fb.doc(fb.db, 'encuestas', enc.id), { activa: !enc.activa, actualizado: fb.serverTimestamp() });
        showToast(enc.activa ? 'Votación cerrada.' : 'Votación abierta.');
      } catch (err) { showToast('No se pudo cambiar el estado.'); }
    }
    return;
  }
  const delBtn = e.target.closest('[data-enc-delete]');
  if (delBtn && coordUI()) {
    encEliminarEncuesta(delBtn.dataset.encDelete);
    return;
  }
  const csvBtn = e.target.closest('[data-enc-csv]');
  if (csvBtn && coordUI()) {
    encExportarCsv(csvBtn.dataset.encCsv);
    return;
  }
  const clrBtn = e.target.closest('[data-enc-clear-draft]');
  if (clrBtn) {
    encBorradores.delete(clrBtn.dataset.encClearDraft);
    encErrores.clear();
    renderEncuestasView();
    return;
  }
  if (e.target.closest('[data-enc-b-add-q]') && encBuilder) {
    encBuilder.preguntas.push({ id: 'q_' + Date.now().toString(36) + '_' + encBuilder.preguntas.length, texto: '', tipo: 'single', obligatoria: true, opciones: ['', ''] });
    renderEncuestasView();
    return;
  }
  const delQ = e.target.closest('[data-enc-b-del-q]');
  if (delQ && encBuilder && encBuilder.preguntas.length > 1) {
    encBuilder.preguntas.splice(+delQ.dataset.encBDelQ, 1);
    renderEncuestasView();
    return;
  }
  const addOpt = e.target.closest('[data-enc-b-add-opt]');
  if (addOpt && encBuilder) {
    const q = encBuilder.preguntas[+addOpt.dataset.encBAddOpt];
    if (q && q.opciones.length < 60) { q.opciones.push(''); renderEncuestasView(); }
    return;
  }
  const fillMem = e.target.closest('[data-enc-b-fill-members]');
  if (fillMem && encBuilder) {
    const q = encBuilder.preguntas[+fillMem.dataset.encBFillMembers];
    const inscritos = encInscritosUnicos().map((m) => m.nombre).filter(Boolean).slice(0, 60);
    if (q && inscritos.length >= 2) {
      q.opciones = inscritos;
      renderEncuestasView();
      showToast(`Se cargaron ${inscritos.length} inscritos como opciones.`);
    } else {
      showToast('Aún no hay suficientes inscritos cargados en el directorio.');
    }
    return;
  }
  const delOpt = e.target.closest('[data-enc-b-del-opt]');
  if (delOpt && encBuilder) {
    const [qi, oi] = delOpt.dataset.encBDelOpt.split(':').map(Number);
    const q = encBuilder.preguntas[qi];
    if (q && q.opciones.length > 2) { q.opciones.splice(oi, 1); renderEncuestasView(); }
    return;
  }
  if (e.target.closest('[data-enc-b-save]') && coordUI()) {
    encGuardarBuilder();
  }
});

document.addEventListener('change', (e) => {
  const rootEnc = $('#view-encuestas');
  if (!rootEnc || !rootEnc.contains(e.target)) return;

  const optIn = e.target.closest('[data-enc-opt]');
  if (optIn) {
    const [eid, qid, oiStr, mode] = optIn.dataset.encOpt.split(':');
    const oi = Number(oiStr);
    const draft = Object.assign({}, encBorradores.get(eid) || {});
    if (mode === 'm') {
      const prev = new Set(Array.isArray(draft[qid]) ? draft[qid] : []);
      if (optIn.checked) prev.add(oi); else prev.delete(oi);
      draft[qid] = Array.from(prev).sort((a, b) => a - b);
    } else {
      draft[qid] = [oi];
    }
    encBorradores.set(eid, draft);
    encErrores.delete(qid);
    const card = optIn.closest('[data-enc-qcard]');
    if (card) {
      card.classList.remove('is-err');
      $$('.enc-opt', card).forEach((lbl) => {
        const inp = lbl.querySelector('input');
        lbl.classList.toggle('sel', !!(inp && inp.checked));
      });
    }
    return;
  }

  if (e.target.id === 'enc-mon-filter') {
    encMonitorFilter = e.target.value;
    const enc = encValidarEncuestaActual();
    const listEl = $('#enc-mon-voters-list');
    if (enc && listEl) listEl.innerHTML = encVotosFiltradosHtml(enc, encCoordVotos.get(enc.id) || []);
    return;
  }

  if (encBuilder) {
    if (e.target.hasAttribute('data-enc-b-inicio')) { encBuilder.fechaInicio = e.target.value; return; }
    if (e.target.hasAttribute('data-enc-b-cierre')) { encBuilder.fechaLimite = e.target.value; return; }
    if (e.target.hasAttribute('data-enc-b-active')) { encBuilder.activa = e.target.checked; return; }
    if (e.target.hasAttribute('data-enc-b-qtype')) {
      const qi = +e.target.dataset.encBQtype;
      if (encBuilder.preguntas[qi]) encBuilder.preguntas[qi].tipo = e.target.value === 'multiple' ? 'multiple' : 'single';
      return;
    }
    if (e.target.hasAttribute('data-enc-b-qreq')) {
      const qi = +e.target.dataset.encBQreq;
      if (encBuilder.preguntas[qi]) encBuilder.preguntas[qi].obligatoria = e.target.checked;
      return;
    }
  }
});

document.addEventListener('input', (e) => {
  const rootEnc = $('#view-encuestas');
  if (!rootEnc || !rootEnc.contains(e.target)) return;

  if (e.target.id === 'enc-mon-search') {
    encMonitorSearch = e.target.value;
    const enc = encValidarEncuestaActual();
    const listEl = $('#enc-mon-voters-list');
    if (enc && listEl) listEl.innerHTML = encVotosFiltradosHtml(enc, encCoordVotos.get(enc.id) || []);
    return;
  }
  if (e.target.id === 'rifa-motivo') {
    rifaMotivo = e.target.value;
    return;
  }
  if (e.target.id === 'rifa-search') {
    rifaSearch = e.target.value;
    const poolEl = $('#rifa-pool');
    if (poolEl) poolEl.innerHTML = encRenderSorteoPoolHtml(encInscritosUnicos());
    return;
  }
  if (!encBuilder) return;
  if (e.target.hasAttribute('data-enc-b-title')) { encBuilder.titulo = e.target.value; return; }
  if (e.target.hasAttribute('data-enc-b-desc')) { encBuilder.descripcion = e.target.value; return; }
  if (e.target.hasAttribute('data-enc-b-inicio')) { encBuilder.fechaInicio = e.target.value; return; }
  if (e.target.hasAttribute('data-enc-b-cierre')) { encBuilder.fechaLimite = e.target.value; return; }
  if (e.target.hasAttribute('data-enc-b-qtxt')) {
    const qi = +e.target.dataset.encBQtxt;
    if (encBuilder.preguntas[qi]) encBuilder.preguntas[qi].texto = e.target.value;
    return;
  }
  if (e.target.hasAttribute('data-enc-b-opt')) {
    const [qi, oi] = e.target.dataset.encBOpt.split(':').map(Number);
    if (encBuilder.preguntas[qi] && encBuilder.preguntas[qi].opciones) encBuilder.preguntas[qi].opciones[oi] = e.target.value;
  }
});

document.addEventListener('submit', async (e) => {
  const formEl = e.target.closest('#enc-vote-form');
  if (!formEl) return;
  e.preventDefault();
  if (encEnviando || !currentUser || !isMemberUI() || !fb || !fb.db) return;
  const eid = formEl.dataset.encId;
  const enc = encuestasList.find((x) => x.id === eid);
  const est = enc ? encEstado(enc) : null;
  if (!enc || !est || !est.open) {
    showToast(est && est.code === 'programada' ? 'Esta votación aún no ha abierto.' : 'Esta votación ya fue cerrada.');
    return;
  }
  if (misVotosEncuestas.get(eid)) { showToast('Ya registraste tu voto en esta encuesta.'); return; }

  const draft = encBorradores.get(eid) || {};
  const preguntas = Array.isArray(enc.preguntas) ? enc.preguntas : [];
  encErrores.clear();
  preguntas.forEach((q) => {
    const sel = Array.isArray(draft[q.id]) ? draft[q.id] : [];
    if (q.obligatoria !== false && sel.length === 0) encErrores.add(q.id);
  });
  if (encErrores.size > 0) {
    renderEncuestasView();
    const firstErr = formEl.querySelector('.is-err');
    if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Responde las preguntas obligatorias marcadas con *.');
    return;
  }

  const respuestas = {};
  preguntas.forEach((q) => {
    respuestas[q.id] = Array.isArray(draft[q.id]) ? draft[q.id] : [];
  });

  encEnviando = true;
  renderEncuestasView();
  try {
    const { fullName } = datosCabecera();
    const rolTxt = privRole === 'admin' ? 'Cuenta maestra' : roleLabel(myRole());
    await fb.setDoc(fb.doc(fb.db, 'encuestas', eid, 'votos', currentUser.uid), {
      uid: currentUser.uid,
      nombre: fullName.slice(0, 100) || 'Inscrito',
      rol: rolTxt,
      respuestas,
      creado: fb.serverTimestamp(),
      fecha: new Date().toISOString()
    });
    encBorradores.delete(eid);
    encErrores.clear();
    showToast('¡Tu voto ha sido registrado!');
  } catch (err) {
    showToast('No se pudo enviar tu voto. Verifica tu conexión e intenta de nuevo.');
  } finally {
    encEnviando = false;
    renderEncuestasView();
  }
});

/* ===================== adviento y posadas (mapa de Duaca) ===================== */
const DUACA_BOUNDS = [[10.260, -69.194], [10.310, -69.130]];
const DUACA_CENTER = [10.2836, -69.1618];
const DUACA_LUGARES = [
  { id: 'plaza', nombre: 'Plaza Bolívar de Duaca', lat: 10.28358, lng: -69.16178 },
  { id: 'iglesia', nombre: 'Iglesia San Juan Bautista (Centro)', lat: 10.28395, lng: -69.16205 },
  { id: 'menca', nombre: 'Urb. Menca de Leoni', lat: 10.27409, lng: -69.18147 },
  { id: 'guape', nombre: 'Sector Guape', lat: 10.29127, lng: -69.15165 },
  { id: 'centro', nombre: 'Centro de Duaca', lat: 10.28644, lng: -69.16148 },
  { id: 'orenti', nombre: 'Sector Padre Orenti / Cancha Moroturo', lat: 10.27980, lng: -69.17050 },
  { id: 'campo', nombre: 'Campo de Fútbol Simón Bolívar', lat: 10.29150, lng: -69.16360 }
];

function advLocalIsoDate(offsetDays = 0) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function advDefaultTemplate() {
  const anio = new Date().getMonth() === 11 ? new Date().getFullYear() : 2026;
  const destinos = [
    ['Plaza Bolívar de Duaca', 10.28358, -69.16178, 'Sector Centro · Casa anfitriona (por confirmar)', 10.28550, -69.16020],
    ['Plaza Bolívar de Duaca', 10.28358, -69.16178, 'Sector Padre Orenti (por confirmar)', 10.27980, -69.17050],
    ['Cancha Moroturo / Padre Orenti', 10.27980, -69.17050, 'Urb. Menca de Leoni (por confirmar)', 10.27409, -69.18147],
    ['Plaza Bolívar de Duaca', 10.28358, -69.16178, 'Sector Guape (por confirmar)', 10.29127, -69.15165],
    ['Centro de Duaca', 10.28644, -69.16148, 'Cerca del Campo Simón Bolívar (por confirmar)', 10.29150, -69.16360],
    ['Iglesia San Juan Bautista', 10.28395, -69.16205, 'Sector Este de Duaca (por confirmar)', 10.28420, -69.15480]
  ];
  const out = [];
  for (let diaMes = 15; diaMes <= 31; diaMes++) {
    const fecha = `${anio}-12-${String(diaMes).padStart(2, '0')}`;
    const idx = diaMes - 15;
    const d = destinos[idx % destinos.length];
    let etiqueta = `${diaMes} dic`;
    let titulo = `Actividad de diciembre · ${diaMes} de dic`;
    let casaNombre = d[3];
    let casaLat = d[4], casaLng = d[5];
    if (diaMes <= 23) {
      const n = diaMes - 14;
      etiqueta = `${diaMes} dic · ${n}ª Posada`;
      titulo = n === 1 ? '1ª Posada · Inicio en Duaca' : `${n}ª Posada en Duaca`;
    } else if (diaMes === 24) {
      etiqueta = '24 dic · Nochebuena';
      titulo = 'Posada de Nochebuena y Misa de Gallo';
      casaNombre = 'Iglesia San Juan Bautista de Duaca';
      casaLat = 10.28395; casaLng = -69.16205;
    } else if (diaMes === 25) {
      etiqueta = '25 dic · Navidad';
      titulo = 'Encuentro de Navidad en Duaca';
    } else if (diaMes === 31) {
      etiqueta = '31 dic · Fin de Año';
      titulo = 'Cierre del año en Duaca';
    }
    out.push({
      id: `dic-${diaMes}`,
      dia: etiqueta,
      fecha,
      titulo,
      posadaNum: (diaMes >= 15 && diaMes <= 23) ? (diaMes - 14) : 0,
      nota: 'Traer aguinaldos, cantos y linterna o vela. Los coordinadores pueden editar fecha, sector y horarios.',
      refNombre: d[0],
      refHora: '17:30',
      refLat: d[1],
      refLng: d[2],
      paradas: [],
      casaNombre,
      casaHora: '18:00',
      casaLat,
      casaLng
    });
  }
  return out;
}

function advPickInitialSelected(items) {
  if (!items || !items.length) return '';
  return items[0].id;
}

let advItems = [];
let advSelectedId = '';
let advEditing = null;
let advPickMode = null; /* 'ref' | 'casa' | null */
let advMapOpen = false;
let advBaseLayer = 'calles'; /* 'calles' | 'satelite' */
let advSaving = false;
let advMap = null;
let advTileLayer = null;
let advRouteGroup = null;
let advRouteReqId = 0;
const advRouteCache = new Map();
function advDestroyMap() {
  if (advMap) { try { advMap.remove(); } catch (e) {} advMap = null; advTileLayer = null; advRouteGroup = null; }
}

function advIsValidDuacaCoord(lat, lng) {
  return Number.isFinite(lat) && Number.isFinite(lng) &&
    lat >= 9.9 && lat <= 10.6 && lng >= -69.6 && lng <= -68.8;
}

function advParseCoords(raw) {
  if (!raw) return null;
  const s = String(raw).trim();
  const patterns = [
    /@(-?\d+\.\d+),(-?\d+\.\d+)/,
    /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/,
    /[?&](?:q|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/,
    /^\s*(-?\d+\.\d+)\s*[,;\s]\s*(-?\d+\.\d+)\s*$/
  ];
  for (const re of patterns) {
    const m = s.match(re);
    if (m) {
      const lat = parseFloat(m[1]), lng = parseFloat(m[2]);
      if (Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
        return { lat: +lat.toFixed(6), lng: +lng.toFixed(6) };
      }
    }
  }
  return null;
}

function advFmtFecha(fecha) {
  if (!fecha) return '';
  const m = String(fecha).match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(fecha);
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
  if (isNaN(d.getTime())) return String(fecha);
  try {
    const txt = d.toLocaleDateString('es-VE', { weekday: 'long', day: 'numeric', month: 'long' });
    return txt.charAt(0).toUpperCase() + txt.slice(1);
  } catch (e) {
    return fecha;
  }
}

function advFmtHora(hora) {
  if (!hora) return '';
  const m = String(hora).match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return String(hora);
  let h = Number(m[1]);
  const min = m[2];
  const suf = h >= 12 ? 'p. m.' : 'a. m.';
  if (h === 0) h = 12;
  else if (h > 12) h -= 12;
  return `${h}:${min} ${suf}`;
}

function advCollectStops(item) {
  const pts = [];
  if (item && advIsValidDuacaCoord(Number(item.refLat), Number(item.refLng))) {
    pts.push({
      kind: 'ref',
      label: '1',
      nombre: item.refNombre || 'Punto de referencia',
      hora: item.refHora || '',
      lat: Number(item.refLat),
      lng: Number(item.refLng)
    });
  }
  if (item && Array.isArray(item.paradas)) {
    item.paradas.forEach((p, i) => {
      if (p && advIsValidDuacaCoord(Number(p.lat), Number(p.lng))) {
        pts.push({
          kind: 'stop',
          label: String(pts.length + 1),
          nombre: p.nombre || ('Parada ' + (i + 1)),
          hora: p.hora || '',
          lat: Number(p.lat),
          lng: Number(p.lng)
        });
      }
    });
  }
  if (item && advIsValidDuacaCoord(Number(item.casaLat), Number(item.casaLng))) {
    pts.push({
      kind: 'casa',
      label: '★',
      nombre: item.casaNombre || 'Casa de la Posada',
      hora: item.casaHora || '',
      lat: Number(item.casaLat),
      lng: Number(item.casaLng)
    });
  }
  return pts;
}

function advGoogleMapsUrl(item, fromMyLocation = false) {
  if (!item) return '#';
  const dLat = Number(item.casaLat), dLng = Number(item.casaLng);
  if (!Number.isFinite(dLat) || !Number.isFinite(dLng)) return '#';
  const params = new URLSearchParams({
    api: '1',
    destination: `${dLat},${dLng}`,
    travelmode: 'walking'
  });
  if (!fromMyLocation && Number.isFinite(Number(item.refLat)) && Number.isFinite(Number(item.refLng))) {
    params.set('origin', `${Number(item.refLat)},${Number(item.refLng)}`);
    if (Array.isArray(item.paradas) && item.paradas.length) {
      const wps = item.paradas
        .filter((p) => Number.isFinite(Number(p.lat)) && Number.isFinite(Number(p.lng)))
        .map((p) => `${Number(p.lat)},${Number(p.lng)}`);
      if (wps.length) params.set('waypoints', wps.join('|'));
    }
  }
  return 'https://www.google.com/maps/dir/?' + params.toString();
}

function advGoogleEarthUrl(item) {
  if (!item) return '#';
  const lat = Number(item.casaLat), lng = Number(item.casaLng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return '#';
  return `https://earth.google.com/web/search/${lat},${lng}`;
}

function advSetBaseLayer(kind) {
  advBaseLayer = kind === 'satelite' ? 'satelite' : 'calles';
  if (!advMap || typeof L === 'undefined') return;
  if (advTileLayer) { advMap.removeLayer(advTileLayer); advTileLayer = null; }
  const url = advBaseLayer === 'satelite'
    ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
  const attr = advBaseLayer === 'satelite' ? 'Esri World Imagery · Duaca' : '© OpenStreetMap · Duaca';
  advTileLayer = L.tileLayer(url, { maxZoom: 19, minZoom: 14, attribution: attr }).addTo(advMap);
}

function advCalcPathMeters(points) {
  if (!Array.isArray(points) || points.length < 2) return 0;
  let total = 0;
  const R = 6371000;
  for (let i = 1; i < points.length; i++) {
    const p1 = points[i - 1], p2 = points[i];
    const lat1 = Number(p1.lat), lng1 = Number(p1.lng);
    const lat2 = Number(p2.lat), lng2 = Number(p2.lng);
    if (!Number.isFinite(lat1) || !Number.isFinite(lng1) || !Number.isFinite(lat2) || !Number.isFinite(lng2)) continue;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * (Math.sin(dLng / 2) ** 2);
    total += R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
  return total;
}

function advEnsureMap() {
  const box = $('#adv-map-box');
  if (!box || typeof L === 'undefined') return null;
  if (advMap && advMap.getContainer() !== box) {
    try { advMap.remove(); } catch (e) {}
    advMap = null;
    advTileLayer = null;
    advRouteGroup = null;
  }
  if (!advMap) {
    advMap = L.map(box, {
      center: DUACA_CENTER,
      zoom: 15,
      minZoom: 14,
      maxZoom: 19,
      maxBounds: DUACA_BOUNDS,
      maxBoundsViscosity: 1.0,
      zoomControl: true
    });
    advSetBaseLayer(advBaseLayer);
    advRouteGroup = L.layerGroup().addTo(advMap);
    advMap.on('click', (ev) => {
      if (!advPickMode || !advEditing) return;
      advSyncEditingFromInputs();
      const lat = +ev.latlng.lat.toFixed(6);
      const lng = +ev.latlng.lng.toFixed(6);
      if (advPickMode === 'ruta') {
        if (!Array.isArray(advEditing.rutaManual)) advEditing.rutaManual = [];
        advEditing.rutaManual.push({ lat, lng });
        advDrawRoute(advEditing, false);
        const cntEl = $('#adv-ruta-banner-count');
        if (cntEl) cntEl.textContent = String(advEditing.rutaManual.length);
        const infoEl = $('#adv-ruta-editor-info');
        if (infoEl) {
          const m = Math.round(advCalcPathMeters(advEditing.rutaManual));
          infoEl.textContent = `Recorrido manual: ${advEditing.rutaManual.length} puntos · ${m} m`;
        }
        return;
      }
      if (advPickMode === 'ref') {
        advEditing.refLat = lat;
        advEditing.refLng = lng;
      } else if (advPickMode === 'casa') {
        advEditing.casaLat = lat;
        advEditing.casaLng = lng;
      } else if (advPickMode.startsWith('stop-')) {
        const idx = Number(advPickMode.slice(5));
        if (Array.isArray(advEditing.paradas) && advEditing.paradas[idx]) {
          advEditing.paradas[idx].lat = lat;
          advEditing.paradas[idx].lng = lng;
        }
      }
      advPickMode = null;
      showToast('Ubicación marcada en Duaca.');
      renderAdvientoView();
    });
  }
  requestAnimationFrame(() => { if (advMap) advMap.invalidateSize(); });
  return advMap;
}

function advDrawRoute(item, fit = true) {
  const map = advEnsureMap();
  if (!map || !advRouteGroup) return;
  advRouteGroup.clearLayers();
  const pts = advCollectStops(item);
  const manual = Array.isArray(item && item.rutaManual)
    ? item.rutaManual.filter((p) => p && advIsValidDuacaCoord(Number(p.lat), Number(p.lng)))
    : [];
  const metaEl = $('#adv-route-meta');
  if (!pts.length && !manual.length) {
    map.setView(DUACA_CENTER, 15);
    if (metaEl) metaEl.textContent = 'Sin coordenadas definidas todavía en Duaca.';
    return;
  }

  if (advEditing && advEditing.id === (item && item.id) && manual.length) {
    const ptIcon = L.divIcon({ className: '', html: '<div class="adv-pin ruta-pt"></div>', iconSize: [14, 14], iconAnchor: [7, 7] });
    manual.forEach((p, idx) => {
      L.marker([Number(p.lat), Number(p.lng)], { icon: ptIcon })
        .bindPopup(`<b>Punto ${idx + 1} del recorrido</b>`)
        .addTo(advRouteGroup);
    });
  }

  pts.forEach((p, idx) => {
    const cls = p.kind === 'casa' ? 'casa' : (p.kind === 'stop' ? 'stop' : 'ref');
    const size = p.kind === 'casa' ? 34 : 30;
    const icon = L.divIcon({
      className: '',
      html: `<div class="adv-pin ${cls}">${esc(p.label)}</div>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    });
    const rol = p.kind === 'ref' ? 'Punto de referencia' : (p.kind === 'casa' ? 'Casa de la Posada' : `Parada ${idx}`);
    const horaHtml = p.hora ? `<br><b>Llegada:</b> ${esc(advFmtHora(p.hora))}` : '';
    L.marker([p.lat, p.lng], { icon })
      .bindPopup(`<b>${esc(p.nombre)}</b><br><small>${esc(rol)}</small>${horaHtml}`)
      .addTo(advRouteGroup);
  });

  if (fit) {
    const allCoords = pts.map((p) => [p.lat, p.lng]).concat(manual.map((m) => [Number(m.lat), Number(m.lng)]));
    if (allCoords.length === 1) {
      map.setView(allCoords[0], 16);
    } else if (allCoords.length > 1) {
      const b = L.latLngBounds(allCoords);
      map.fitBounds(b.pad(0.24), { maxZoom: 17 });
    }
  }

  if (manual.length >= 2) {
    const latlngs = manual.map((m) => [Number(m.lat), Number(m.lng)]);
    L.polyline(latlngs, { color: '#2452C8', weight: 5.5, opacity: 0.92 }).addTo(advRouteGroup);
    const distMeters = advCalcPathMeters(manual);
    if (metaEl) {
      const distTxt = distMeters >= 1000 ? `${(distMeters / 1000).toFixed(2)} km` : `${Math.round(distMeters)} m`;
      const mins = Math.max(1, Math.round((distMeters / 1.25) / 60));
      metaEl.textContent = `Recorrido calle por calle · ${distTxt} · ~${mins} min caminando`;
    }
    return;
  }

  if (pts.length < 2) {
    if (metaEl) metaEl.textContent = 'Agrega punto de referencia y casa para trazar la ruta.';
    return;
  }

  const coordsKey = pts.map((p) => `${p.lng.toFixed(5)},${p.lat.toFixed(5)}`).join(';');
  const applyLine = (latlngs, dashed, distMeters, durSec) => {
    if (!advRouteGroup) return;
    L.polyline(latlngs, {
      color: '#2452C8',
      weight: 5,
      opacity: dashed ? 0.72 : 0.9,
      dashArray: dashed ? '8 8' : null
    }).addTo(advRouteGroup);
    if (metaEl) {
      if (distMeters != null) {
        const distTxt = distMeters >= 1000 ? `${(distMeters / 1000).toFixed(2)} km` : `${Math.round(distMeters)} m`;
        const mins = Math.max(1, Math.round((durSec || (distMeters / 1.25)) / 60));
        metaEl.textContent = `Ruta peatonal en Duaca · ${distTxt} · ~${mins} min caminando`;
      } else {
        metaEl.textContent = 'Recorrido directo en Duaca (sin cálculo de calles en línea).';
      }
    }
  };

  if (advRouteCache.has(coordsKey)) {
    const cached = advRouteCache.get(coordsKey);
    applyLine(cached.latlngs, false, cached.distance, cached.duration);
    return;
  }

  const reqId = ++advRouteReqId;
  if (metaEl) metaEl.textContent = 'Calculando ruta por las calles de Duaca...';
  const fallbackPts = pts.map((p) => [p.lat, p.lng]);

  fetch(`https://router.project-osrm.org/route/v1/foot/${coordsKey}?overview=full&geometries=geojson`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (reqId !== advRouteReqId) return;
      const route = data && data.routes && data.routes[0];
      if (route && route.geometry && Array.isArray(route.geometry.coordinates)) {
        const latlngs = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
        advRouteCache.set(coordsKey, { latlngs, distance: route.distance, duration: route.duration });
        applyLine(latlngs, false, route.distance, route.duration);
      } else {
        applyLine(fallbackPts, true, null, null);
      }
    })
    .catch(() => {
      if (reqId !== advRouteReqId) return;
      applyLine(fallbackPts, true, null, null);
    });
}

const ADV_PETICION_PARES = [
  {
    num: 1,
    afuera: '1. En el nombre del cielo,\nos pido posada,\npues no puede andar\nmi esposa amada.',
    adentro: '1. Aquí no es mesón,\nsigan adelante,\nyo no puedo abrir\nno sea algún tunante.'
  },
  {
    num: 2,
    afuera: '2. Venimos rendidos\ndesde Nazaret;\nyo soy carpintero\nde nombre José.',
    adentro: '2. No me importa el nombre,\ndéjenme dormir,\npues ya les he dicho\nque no voy a abrir.'
  },
  {
    num: 3,
    afuera: '3. Posada te pide,\namado casero,\npor solo una noche,\nla Reina del Cielo.',
    adentro: '3. Pues si es una reina\nquien lo solicita,\n¿cómo es que de noche\nanda tan solita?'
  },
  {
    num: 4,
    afuera: '4. Mi esposa es María,\nes Reina del Cielo\ny Madre va a ser\ndel Divino Verbo.',
    adentro: '4. ¿Eres tú, José?\n¿Tu esposa es María?\nEntren peregrinos,\nno los conocía.'
  },
  {
    num: 5,
    afuera: '5. Dios pague, Señores,\nsu gran caridad\ny los colme el cielo\nde felicidad.',
    adentro: '5. Dichosa la casa\nque alberga este día\na la Virgen Pura,\nla hermosa María.'
  }
];

const ADV_TUN_TUN_CORO = 'Tun, tun. ¿Quién es?\nGente de paz,\nábranos la puerta que ya es Navidad. (Bis)';

const ADV_POSADAS_GUION = {
  entrada: 'En el nombre del Padre y del Hijo y del Espíritu Santo. Amén.\nHermanos, estamos aquí reunidos esta noche para recordar el camino de María y José a Belén. Así como Dios preparó al pueblo de Israel para recibir al Salvador, hoy nos preparamos juntos en comunidad para celebrar la Navidad, fiesta de la venida de Dios entre nosotros.',
  ritoPenitencial: 'Hermanos, pidámosle perdón a Dios por nuestros pecados, especialmente cuando hemos sido egoístas, indiferentes o nos ha costado abrirle la puerta a quienes nos necesitan. Digamos todos juntos la oración de arrepentimiento:\n\n«Jesús, mi Señor y Redentor, yo me arrepiento de todos los pecados que he cometido hasta hoy, y me pesa de todo corazón, porque con ellos ofendí a un Dios tan bueno. Propongo firmemente no volver a pecar, y confío en que, por tu infinita misericordia, me has de conceder el perdón de mis culpas y me has de llevar a la vida eterna. Amén.»',
  decenaRosario: {
    titulo: 'Decena del Santo Rosario (10 Avemarías)',
    intro: 'Después de escuchar el Evangelio y la reflexión, rezamos juntos una decena del Santo Rosario (1 Padre Nuestro, 10 Avemarías y 1 Gloria) en la casa anfitriona (sin procesión), ofreciendo cada Avemaría por una intención especial.',
    distribucion: 'Distribución entre los presentes:\nEsta oración se realiza entre 10 personas: cada persona presenta en voz alta una petición o intención personal (por su familia, los enfermos, los jóvenes, la paz o nuestra comunidad) y enseguida guía o reza 1 Avemaría. Así completamos 1 petición y 1 Avemaría por persona hasta llegar a las 10 Avemarías, cerrando con el «Gloria al Padre...».'
  },
  antifona: 'Bajo tu amparo nos acogemos, Santa Madre de Dios. No deseches las súplicas que te dirigimos en nuestras necesidades; antes bien, líbranos de todos los peligros, oh Virgen gloriosa y bendita. Ruega por nosotros, Santa Madre de Dios, para que merezcamos alcanzar las gracias prometidas por Nuestro Señor Jesucristo. Amén.',
  oracionFinal: 'Oremos. Infunde tu gracia en nuestros corazones, Señor, para que habiendo conocido por el anuncio del ángel la encarnación de tu Hijo, seamos llevados, por su Pasión y su muerte, a la gloria de la resurrección. Por Jesucristo Nuestro Señor. Amén.\n\nEn el nombre del Padre y del Hijo y del Espíritu Santo. Amén.'
};

const ADV_POSADAS_HISTORIA = {
  historia: 'Los primeros misioneros españoles en México, en el siglo XVI, trataron de enseñar a los indios los misterios de nuestra religión por medio de representaciones teatrales parecidas a los «actos de fe» de nuestro país.\n\nSe atribuye a Fray Diego de Soria, a finales del siglo XVI, la celebración de las primeras «jornadas» (como se llamaban entonces), en el convento de Acolman, para recordar el camino que hicieron José y María de Nazaret a Belén.\n\nLa celebración se fue enriqueciendo de la costumbre franciscana de representar con imágenes a José y María.\n\nDe estas celebraciones y de los Actos de Fe europeos surgieron las pastorelas y los cantos para pedir posada. Poco a poco la celebración salió de las Iglesias a las casas y el canto religioso fue sustituido por la música popular. La liturgia se mezcló con el folklore popular, haciendo que estas fiestas se arraigaran en el corazón del pueblo mexicano con el nombre de las Posadas.',
  queSon: 'Las Posadas no son otra cosa que la novena de Navidad. Comienzan el 16 de diciembre y terminan el 24.\n\nLa ceremonia consiste en una procesión desde la Iglesia a las casas particulares. En esta procesión se lleva en andas las imágenes de María y José acompañados de un burro y guiados por un ángel, que en México son conocidos como los Santos Peregrinos.\n\nDurante la procesión, los participantes iluminados por velas caminan detrás de los Santos peregrinos rezando el Santo Rosario. Llegados a la «posada» se solicita posada una y otra vez hasta que finalmente se abre una puerta dando entrada a los Santos Peregrinos.\n\nDurante la novena las familias se reparten las posadas, es decir cada noche una familia distinta organiza la posada. En los patios de las casas se cuelgan piñatas con la forma de una estrella de siete picos que representan los siete pecados capitales. Golpear y romper cada pico representa vencer al pecado y recibir los dones de Dios representados por la fruta y los dulces que caen de la piñata.',
  notaJuma: 'Adaptación en JUMA Duaca: nosotros nos reunimos directamente en el punto de encuentro y en la casa anfitriona (sin realizar procesión en calle), manteniendo el rezo del Santo Rosario, el canto tradicional de petición de posada (Afuera y Adentro + coro Tun, Tun), la lectura bíblica del día, la reflexión, la oración universal y el compartir fraterno.'
};

const ADV_POSADAS_GUION_INTRO = 'Presentamos aquí una forma de celebrarlas ya que no hay un modelo establecido. Se le puede modificar, quitar o añadir elementos, pero hay que conservar su carácter comunitario y festivo, así como su espíritu de oración, en directa referencia al misterio de la Navidad.';

const ADV_POSADAS_LITURGIA = [
  null,
  {
    num: 1,
    nombre: 'Primera Posada',
    lectura: 'Lucas 1, 26-33',
    evangelioInicio: 'Lectura del Santo Evangelio según San Lucas',
    versiculos: [
      { v: 26, t: 'Al sexto mes, el ángel Gabriel fue enviado por Dios a una ciudad de Galilea llamada Nazaret,' },
      { v: 27, t: 'a una virgen desposada con un hombre llamado José, de la casa de David; el nombre de la virgen era María.' },
      { v: 28, t: 'Y entrando el ángel a donde ella estaba, le dijo: «Alégrate, llena de gracia, el Señor está contigo».' },
      { v: 29, t: 'Al oír estas palabras, ella se turbó y se preguntaba qué significaría este saludo.' },
      { v: 30, t: 'El ángel le dijo: «No temas, María, porque has hallado gracia delante de Dios;' },
      { v: 31, t: 'vas a concebir en el seno y darás a luz un hijo, a quien pondrás por nombre Jesús.' },
      { v: 32, t: 'Él será grande y será llamado Hijo del Altísimo. El Señor Dios le dará el trono de David, su padre;' },
      { v: 33, t: 'reinará sobre la casa de Jacob para siempre y su reino no tendrá fin».' }
    ],
    autor: 'San Cirilo de Jerusalén',
    reflexion: 'El Evangelio de hoy abre la puerta del misterio más grande de la historia en un rincón discreto llamado Nazaret (v. 26). Dios no busca un palacio ni ruido para empezar su obra, sino el corazón disponible de María, a quien llama «llena de gracia» y asegura: «No temas» (vv. 28-30). Ese nombre anunciado —Jesús, que significa «Dios salva»— anuncia un Reino sin fin que nace en la humildad (vv. 31-33).\n\nComo enseñaba San Cirilo de Jerusalén, este anuncio nos invita a mirar las dos venidas de Cristo: la primera en la historia, escondida en el vientre de María y recostada en un pesebre; y la segunda al final de los tiempos, en el esplendor abierto de su gloria. Si entonces vino en silencio como lluvia suave sobre la tierra, un día vendrá rodeado de ángeles para plenificar el Reino que hoy comienza.\n\nPor eso esta Primera Posada no es mera nostalgia del pasado: preparamos nuestra casa y nuestra vida para acoger al Señor que sigue viniendo hoy, y aprendemos a vivir despiertos y sin miedo sabiendo que su gracia nos sostiene.',
    explicacion: '¿Qué nos enseña hoy? La Navidad no es solo recordar un nacimiento de hace dos mil años. Como en Nazaret con María, Dios sigue tocando a nuestra puerta en lo cotidiano (nuestra familia, estudios, amigos y comunidad) y nos dice: «No temas, el Señor está contigo». Abrirle el corazón en este Adviento es dejar que Jesús reine de verdad en nuestra vida.',
    respuestaOracion: 'Ven Señor, no tardes.',
    peticiones: [
      'Para que, recorriendo junto a María y José este camino hacia Belén, perdamos el miedo y abramos de par en par nuestro corazón a Cristo.',
      'Para que nuestra comunidad JUMA y nuestras familias sepan recibir con alegría y sencillez al Hijo del Altísimo en esta Navidad.',
      'Para que por medio de los Sacramentos, la reconciliación y la vida de gracia preparemos un hogar digno para recibir a Jesús.'
    ]
  },
  {
    num: 2,
    nombre: 'Segunda Posada',
    lectura: 'Lucas 1, 34-38',
    evangelioInicio: 'Lectura del Santo Evangelio según San Lucas',
    versiculos: [
      { v: 34, t: 'María respondió al ángel: «¿Cómo será esto, si no conozco varón?»' },
      { v: 35, t: 'El ángel le respondió: «El Espíritu Santo vendrá sobre ti y el poder del Altísimo te cubrirá con su sombra; por eso el que ha de nacer será santo y será llamado Hijo de Dios.' },
      { v: 36, t: 'Mira que también Isabel, tu parienta, ha concebido un hijo en su vejez, y este es el sexto mes de la que era tenida por estéril,' },
      { v: 37, t: 'porque ninguna cosa es imposible para Dios».' },
      { v: 38, t: 'Entonces María dijo: «He aquí la sierva del Señor; hágase en mí según tu palabra». Y el ángel se fue de su presencia.' }
    ],
    autor: 'San Juan Pablo II',
    reflexion: 'En estos pocos versículos contemplamos el diálogo íntimo que cambió el rumbo de la humanidad. María pregunta con honestidad: «¿Cómo será esto?» (v. 34). No pregunta por desconfianza ni terquedad, sino porque anhela comprender cómo colaborar con el plan de Dios. Y el ángel le revela el secreto: será obra del Espíritu Santo, «porque ninguna cosa es imposible para Dios» (vv. 35-37).\n\nComo meditaba San Juan Pablo II, esa actitud interior de María expresa lo que la Escritura llama «buscar el rostro del Señor». Nadie puede ser fiel a un camino si antes no busca con sinceridad conocer lo que Dios sueña para su vida. Cuando las dudas o los retos parecen demasiado grandes, recordar que nada es imposible para Dios devuelve la calma al corazón.\n\nAl final, todo se resume en la respuesta valiente del versículo 38: «He aquí la sierva del Señor; hágase en mí según tu palabra». La fidelidad de María no es pasiva; es el «sí» libre y confiado que permite que Dios tome carne en nuestra historia.',
    explicacion: '¿Qué nos enseña hoy? Hacerle preguntas a Dios cuando no entendemos algo («¿Señor, cómo será esto?») no es falta de fe, sino señal de amistad real con Él. María nos enseña que cuando escuchamos a Dios en la oración y confiamos en que para Él nada es imposible, encontramos fuerzas para decir «sí» a lo que nos pide.',
    respuestaOracion: 'Te rogamos, Señor.',
    peticiones: [
      'Para que, al igual que María, tengamos un corazón dócil y disponible para escuchar la voz de Dios sin excusas.',
      'Para que por medio de la oración diaria descubramos nuestra vocación y el propósito con que Dios nos llama.',
      'Para que en los momentos difíciles recordemos que ninguna cosa es imposible para Dios y sepamos decir «hágase en mí tu palabra».'
    ]
  },
  {
    num: 3,
    nombre: 'Tercera Posada',
    lectura: 'Mateo 1, 18-21',
    evangelioInicio: 'Lectura del Santo Evangelio según San Mateo',
    versiculos: [
      { v: 18, t: 'El nacimiento de Jesucristo fue de esta manera: María, su madre, estaba desposada con José y, antes de empezar a vivir juntos, se encontró encinta por obra del Espíritu Santo.' },
      { v: 19, t: 'Su marido, José, que era justo y no quería ponerla en evidencia, resolvió repudiarla en secreto.' },
      { v: 20, t: 'Así lo tenía planeado, cuando el Ángel del Señor se le apareció en sueños y le dijo: «José, hijo de David, no temas tomar contigo a María tu mujer, porque lo engendrado en ella es del Espíritu Santo.' },
      { v: 21, t: 'Dará a luz un hijo, y tú le pondrás por nombre Jesús, porque él salvará a su pueblo de sus pecados».' }
    ],
    autor: 'San Atanasio',
    reflexion: 'El Evangelio de San Mateo nos muestra la prueba silenciosa de San José: ante una situación que no logra explicarse, decide actuar con bondad y justicia para no dañar la dignidad de María (v. 19). Justo en esa noche de incertidumbre llega la luz de Dios en sueños: «No temas... él salvará a su pueblo de sus pecados» (vv. 20-21).\n\nSan Atanasio explicaba por qué Dios eligió entrar en el mundo haciéndose hombre verdadero en el seno de María y confiado al cuidado de José: aunque es invisible e inmortal, el Hijo eterno no soportó ver destruida su creación por el pecado y la muerte. Habría podido salvarnos desde lejos, pero prefirió tomar un cuerpo exactamente como el nuestro, habitar entre nosotros y compartir nuestra vida de cerca.\n\nAsí comprendemos el nombre «Jesús»: Dios no se queda mirando nuestras heridas desde arriba; entra dentro de nuestra historia y de nuestras familias para sanarnos, perdonarnos y devolvernos la vida nueva.',
    explicacion: '¿Qué nos enseña hoy? Primero, que como San José somos llamados a cuidar la fama y el corazón de los demás antes de juzgar deprisa. Segundo, que Jesús no salvó al mundo con discursos lejanos: compartió nuestro propio cuerpo humano y nuestra vida diaria, dándole valor sagrado a cada hogar.',
    respuestaOracion: 'Te rogamos, Señor.',
    peticiones: [
      'Para que el nacimiento de Cristo renueve nuestra alma, nos limpie del pecado y nos llene de esperanza.',
      'Para que, a ejemplo de San José, actuemos siempre con justicia, prudencia y respeto hacia las personas que nos rodean.',
      'Para que con nuestros actos diarios seamos testigos cercanos de que Jesús vive en medio de nosotros.'
    ]
  },
  {
    num: 4,
    nombre: 'Cuarta Posada',
    lectura: 'Lucas 1, 39-45',
    evangelioInicio: 'Lectura del Santo Evangelio según San Lucas',
    versiculos: [
      { v: 39, t: 'En aquellos mismos días, María se levantó y se puso en camino de prisa hacia la montaña, a una ciudad de Judá;' },
      { v: 40, t: 'entró en casa de Zacarías y saludó a Isabel.' },
      { v: 41, t: 'Aconteció que, en cuanto Isabel oyó el saludo de María, saltó la criatura en su vientre. Se llenó Isabel de Espíritu Santo' },
      { v: 42, t: 'y, levantando la voz, exclamó: «¡Bendita tú entre las mujeres, y bendito el fruto de tu vientre!' },
      { v: 43, t: '¿Quién soy yo para que me visite la madre de mi Señor?' },
      { v: 44, t: 'Pues, en cuanto tu saludo llegó a mis oídos, la criatura saltó de alegría en mi vientre.' },
      { v: 45, t: '¡Bienaventurada la que ha creído, porque lo que le ha dicho el Señor se cumplirá!».' }
    ],
    autor: 'San Pablo VI',
    reflexion: 'Apenas recibe el anuncio del ángel, María no se encierra en sí misma para sentirse importante: «se levantó y se puso en camino de prisa» hacia la montaña para servir a su prima Isabel (v. 39). Al entrar en la casa y saludar, el solo eco de su voz llena de Espíritu Santo aquel hogar e hace saltar de gozo al niño en el vientre (vv. 40-44).\n\nComo contemplaba el Papa San Pablo VI, en María admiramos la auténtica belleza interior de quien lleva a Dios consigo: como un espejo limpio refleja fielmente la luz del sol, su vida transparente deja ver la ternura y bondad de Cristo. Y la razón de su alegría la resume Isabel en el versículo 45: «¡Bienaventurada la que ha creído!».\n\nLa fe verdadera siempre se nota en los pies: nos pone en movimiento hacia los demás, convierte cualquier visita cotidiana en un encuentro lleno de gracia y nos recuerda que lo prometido por Dios se cumple en quienes confían en Él.',
    explicacion: '¿Qué nos enseña hoy? La verdadera grandeza no está en esperar que otros nos sirvan, sino en levantarse deprisa como María para ayudar a quien lo necesita. Cuando llevamos a Jesús dentro, hasta un saludo cariñoso o una visita oportuna transmiten paz y alegría a toda una familia.',
    respuestaOracion: 'Escúchanos, Señor.',
    peticiones: [
      'Para que imitemos la prontitud y la fe confiada de la Santísima Virgen María al responder a Dios.',
      'Para que, dejando atrás la pereza o el egoísmo, vayamos con alegría al encuentro de quienes necesitan compañía y servicio.',
      'Para que, como Juan el Bautista en casa de Zacarías, sepamos alegrarnos por la presencia viva del Señor en nuestra comunidad.'
    ]
  },
  {
    num: 5,
    nombre: 'Quinta Posada',
    lectura: 'Mateo 1, 22-25',
    evangelioInicio: 'Lectura del Santo Evangelio según San Mateo',
    versiculos: [
      { v: 22, t: 'Todo esto sucedió para que se cumpliese el oráculo del Señor por medio del profeta:' },
      { v: 23, t: '«Mirad: la virgen concebirá y dará a luz un hijo, y le pondrán por nombre Emmanuel», que traducido significa: «Dios con nosotros».' },
      { v: 24, t: 'Despertando José del sueño, hizo como el ángel del Señor le había mandado, y tomó consigo a su mujer.' },
      { v: 25, t: 'Y no la conoció hasta que dio a luz un hijo, a quien puso por nombre Jesús.' }
    ],
    autor: 'San Bernardino de Siena',
    reflexion: 'El Evangelio de hoy proclama la promesa más consoladora de toda la Escritura: el Niño que nacerá se llama Emmanuel, es decir, «Dios con nosotros» (v. 23). Nunca más volveremos a caminar solos en nuestras luchas ni en nuestras noches oscuras. Y enseguida vemos cómo responde San José al despertar: sin discursos ni demoras, «hizo como el ángel del Señor le había mandado» (v. 24).\n\nSan Bernardino de Siena meditaba sobre la misión singular de José: después de la Virgen María, toda la Iglesia le debe gratitud inmensa, porque en sus manos paternales culminó la espera de los profetas. Muchos reyes y justos anhelaron ver al Mesías desde lejos; José tuvo el privilegio de acogerlo bajo su techo, protegerlo, trabajar para él y ponerle por nombre Jesús (v. 25).\n\nSu obediencia silenciosa permitió que el Emmanuel creciera seguro en un hogar humano. Hoy también Dios cuenta con nuestra obediencia sencilla para hacerse «Dios con nosotros» en medio de nuestra familia y comunidad.',
    explicacion: '¿Qué nos enseña hoy? San José casi no pronuncia palabras en la Biblia, pero demuestra su fe actuando de inmediato cuando Dios lo llama. Nos enseña que amar a Dios y a la familia se demuestra con hechos concretos: cuidando, siendo responsables, cumpliendo nuestra palabra y confiando en que Dios camina con nosotros.',
    respuestaOracion: 'Padre, escúchanos.',
    peticiones: [
      'Para que imitemos a San José en su obediencia pronta, humilde y confiada a los planes de Dios.',
      'Para que nuestros hogares sean lugares donde se sienta la presencia del Emmanuel, «Dios con nosotros».',
      'Para que aprendamos de San José a cuidar con responsabilidad, respeto y amor verdadero a nuestras familias y amigos.'
    ]
  },
  {
    num: 6,
    nombre: 'Sexta Posada',
    lectura: 'Lucas 2, 1-7',
    evangelioInicio: 'Lectura del Santo Evangelio según San Lucas',
    versiculos: [
      { v: 1, t: 'Sucedió en aquellos días que salió un decreto del emperador Augusto, ordenando que se empadronase todo el mundo.' },
      { v: 2, t: 'Este primer empadronamiento se hizo siendo Quirino gobernador de Siria.' },
      { v: 3, t: 'Y todos iban a empadronarse, cada cual a su ciudad.' },
      { v: 4, t: 'Subió también José desde Galilea, de la ciudad de Nazaret, a Judea, a la ciudad de David, que se llama Belén, por ser él de la casa y familia de David,' },
      { v: 5, t: 'para empadronarse con María, su esposa, que estaba encinta.' },
      { v: 6, t: 'Y sucedió que, mientras estaban allí, se le cumplieron los días del alumbramiento,' },
      { v: 7, t: 'y dio a luz a su hijo primogénito, lo envolvió en pañales y lo recostó en un pesebre, porque no había sitio para ellos en la posada.' }
    ],
    autor: 'San Agustín',
    reflexion: 'Contrastando el poder ruidoso del emperador Augusto que mueve provincias enteras (vv. 1-3), el Señor de la historia nace en el silencio de una aldea pequeña llamada Belén. Tras el largo viaje de José y María encinta (vv. 4-5), llega la frase que toca el alma cada Navidad: «lo envolvió en pañales y lo recostó en un pesebre, porque no había sitio para ellos en la posada» (v. 7).\n\nFrente a esa pobreza tan tierna exclamaba San Agustín: «¡Despierta, tú que duermes, porque por ti Dios se hizo hombre!». El Creador del universo aceptó nacer sin comodidades, envuelto en pobres pañales y acostado donde comían los animales, porque quiso alcanzarnos allí donde nadie más podía rescatarnos.\n\nNo nos quedemos distraídos ni con la puerta cerrada como aquella posada de Belén. Cada vez que recibimos con amor al necesitado y abrimos espacio a la oración, le preparamos al Niño Jesús la cuna que el mundo le negó.',
    explicacion: '¿Qué nos enseña hoy? Muchas veces la Navidad pasa entre compras, prisas y preocupaciones y dejamos que en nuestra agenda o en nuestro corazón siga pasando lo del versículo 7: «no había sitio para ellos en la posada». Hoy Dios nos recuerda: «Todo esto lo hice por ti»; hagámosle espacio real a Jesús y al hermano que está solo.',
    respuestaOracion: 'Señor, escucha nuestra oración.',
    peticiones: [
      'Para que no seamos indiferentes al nacimiento de Cristo ni dejemos nuestro corazón cerrado como aquella posada.',
      'Para que la humildad de Jesús en el pesebre transforme nuestra forma de tratar a los demás con mayor sencillez y cariño.',
      'Para que quienes sufren pobreza, soledad o falta de hogar encuentren en nuestra solidaridad un signo vivo del amor de Dios.'
    ]
  },
  {
    num: 7,
    nombre: 'Séptima Posada',
    lectura: 'Lucas 2, 8-18',
    evangelioInicio: 'Lectura del Santo Evangelio según San Lucas',
    versiculos: [
      { v: 8, t: 'Había en la misma comarca unos pastores, que dormían al raso y vigilaban por turno durante la noche su rebaño.' },
      { v: 9, t: 'Se les presentó el Ángel del Señor, y la gloria del Señor los envolvió en su luz; y se llenaron de gran temor.' },
      { v: 10, t: 'El ángel les dijo: «No temáis, pues os anuncio una gran alegría, que lo será para todo el pueblo:' },
      { v: 11, t: 'os ha nacido hoy, en la ciudad de David, un Salvador, que es el Cristo Señor;' },
      { v: 12, t: 'y esto os servirá de señal: encontraréis un niño envuelto en pañales y acostado en un pesebre».' },
      { v: 13, t: 'Y de pronto se juntó con el ángel una multitud del ejército celestial, que alababa a Dios, diciendo:' },
      { v: 14, t: '«Gloria a Dios en las alturas y en la tierra paz a los hombres en quienes él se complace».' },
      { v: 15, t: 'Cuando los ángeles, dejándoles, se fueron al cielo, los pastores se decían unos a otros: «Vayamos, pues, hasta Belén y veamos lo que ha sucedido y el Señor nos ha manifestado».' },
      { v: 16, t: 'Y fueron a toda prisa, y encontraron a María y a José, y al niño acostado en el pesebre.' },
      { v: 17, t: 'Al verlo, dieron a conocer lo que les habían dicho acerca de aquel niño;' },
      { v: 18, t: 'y todos los que lo oyeron se maravillaban de lo que los pastores les decían.' }
    ],
    autor: 'San Pablo VI',
    reflexion: 'El cielo entero se abre en Belén, pero ¿a quién escoge Dios para dar la primera noticia del nacimiento del Salvador? No a los palacios ni a los poderosos, sino a unos pastores sencillos que velaban de noche cuidando su rebaño (v. 8). El ángel les ofrece una señal sorprendente: no un trono dorado, sino «un niño envuelto en pañales y acostado en un pesebre» (vv. 10-12).\n\nComo reflexionaba San Pablo VI, esos pastores no se quedaron solo escuchando música celestial: fueron «a toda prisa» a comprobar lo que Dios les había dicho, encontraron a la Sagrada Familia y salieron a contar la Buena Noticia por todas partes (vv. 15-18). Así comienza la misión de la Iglesia: ver a Cristo de cerca, llenarse de asombro y compartir esa alegría con los demás.\n\nPor eso esta noche también la comunidad canta el «Gloria a Dios en las alturas y paz en la tierra» (v. 14): Dios confía sus tesoros más grandes a los corazones sencillos y humildes.',
    explicacion: '¿Qué nos enseña hoy? Los pastores eran gente trabajadora y sencilla, y por su humildad fueron los primeros misioneros de la Navidad. Como jóvenes de JUMA, estamos llamados a hacer lo mismo: acercarnos primero a Jesús en la oración y luego ir con entusiasmo a anunciar su paz y alegría a los demás.',
    respuestaOracion: 'Te rogamos, Señor.',
    peticiones: [
      'Para que tengamos un corazón humilde, atento y vigilante como los pastores de Belén.',
      'Para que, después de encontrar a Jesús en esta Posada, seamos testigos alegres de su nacimiento entre quienes nos rodean.',
      'Para que la paz anunciada por los ángeles reine en nuestras familias, en nuestra parroquia y en el mundo entero.'
    ]
  },
  {
    num: 8,
    nombre: 'Octava Posada',
    lectura: 'Mateo 2, 1-12',
    evangelioInicio: 'Lectura del Santo Evangelio según San Mateo',
    versiculos: [
      { v: 1, t: 'Nacido Jesús en Belén de Judea, en tiempo del rey Herodes, unos magos que venían del Oriente se presentaron en Jerusalén,' },
      { v: 2, t: 'diciendo: «¿Dónde está el Rey de los judíos que ha nacido? Pues vimos su estrella en el Oriente y hemos venido a adorarle».' },
      { v: 3, t: 'Al oír esto, el rey Herodes se sobresaltó y con él toda Jerusalén.' },
      { v: 4, t: 'Convocó a todos los sumos sacerdotes y escribas del pueblo, y por ellos se estuvo informando del lugar donde había de nacer el Cristo.' },
      { v: 5, t: 'Ellos le dijeron: «En Belén de Judea, porque así está escrito por medio del profeta:' },
      { v: 6, t: 'Y tú, Belén, tierra de Judá, no eres, no, la menor entre los principales clanes de Judá; porque de ti saldrá un caudillo que apacentará a mi pueblo Israel».' },
      { v: 7, t: 'Entonces Herodes llamó aparte a los magos y por sus datos precisó el tiempo de la aparición de la estrella.' },
      { v: 8, t: 'Después, enviándolos a Belén, les dijo: «Id e indagad cuidadosamente sobre ese niño; y cuando le encontréis, comunicádmelo, para ir también yo a adorarle».' },
      { v: 9, t: 'Ellos, después de oír al rey, se pusieron en camino, y he aquí que la estrella que habían visto en el Oriente iba delante de ellos, hasta que llegó y se detuvo encima del lugar donde estaba el niño.' },
      { v: 10, t: 'Al ver la estrella se llenaron de inmensa alegría.' },
      { v: 11, t: 'Entraron en la casa; vieron al niño con María su madre y, postrándose, le adoraron; abrieron luego sus cofres y le ofrecieron dones de oro, incienso y mirra.' },
      { v: 12, t: 'Y, avisados en sueños que no volvieran donde Herodes, se retiraron a su país por otro camino.' }
    ],
    autor: 'A. Pronzato',
    reflexion: 'Este Evangelio contrapone dos actitudes frente a Dios: la de Herodes, que conoce la profecía pero siente miedo y recelo de perder su poder (vv. 3-8), y la de los Magos de Oriente, que dejan su tierra, estudian los signos y emprenden un largo viaje hasta ver que la estrella se detiene sobre la casa donde está el Niño (vv. 9-10).\n\nComo comentaba Alessandro Pronzato, resulta mucho más fácil quedarse deslumbrado admirando una estrella brillante en el cielo que saber postrarse en adoración cuando se entra en una casa sencilla y solo se ve a una madre joven con su bebé en brazos (v. 11). Ahí es donde brilla la verdadera fe: saber reconocer la grandeza infinita de Dios escondida dentro de lo humilde.\n\nDespués de ofrecer sus mejores tesoros —oro, incienso y mirra—, los Magos vuelven a casa «por otro camino» (v. 12), porque quien encuentra de verdad a Jesús nunca regresa a su vida igual que antes.',
    explicacion: '¿Qué nos enseña hoy? A veces esperamos señales espectaculares para creer y pasamos por alto que Dios nos habla cada día en lo sencillo: una buena amistad, una persona que pide ayuda, el consejo de nuestros padres o nuestra comunidad. Y cuando encontramos a Cristo, nuestra vida cambia y tomamos «otro camino» mejor.',
    respuestaOracion: 'Ven Señor, no tardes.',
    peticiones: [
      'Para que nuestros corazones estén despiertos y abiertos a reconocer los signos con que Dios nos guía cada día.',
      'Para que, al igual que los Magos de Oriente, sigamos la luz de la fe con perseverancia hasta encontrarnos con Jesús.',
      'Para que, después de adorar al Señor en esta Navidad, sepamos ofrecerle lo mejor de nuestra vida y caminar siempre por el camino del bien.'
    ]
  },
  {
    num: 9,
    nombre: 'Novena Posada',
    lectura: 'Juan 1, 1-12',
    evangelioInicio: 'Lectura del Santo Evangelio según San Juan',
    versiculos: [
      { v: 1, t: 'En el principio existía la Palabra y la Palabra estaba con Dios, y la Palabra era Dios.' },
      { v: 2, t: 'Ella estaba en el principio con Dios.' },
      { v: 3, t: 'Todo se hizo por ella y sin ella no se hizo nada de cuanto existe.' },
      { v: 4, t: 'En ella estaba la vida y la vida era la luz de los hombres.' },
      { v: 5, t: 'Y la luz brilla en las tinieblas, y las tinieblas no la vencieron.' },
      { v: 6, t: 'Hubo un hombre, enviado por Dios: se llamaba Juan.' },
      { v: 7, t: 'Este vino para un testimonio, para dar testimonio de la luz, para que todos creyeran por él.' },
      { v: 8, t: 'No era él la luz, sino quien debía dar testimonio de la luz.' },
      { v: 9, t: 'La Palabra era la luz verdadera que ilumina a todo hombre que viene a este mundo.' },
      { v: 10, t: 'En el mundo estaba, y el mundo fue hecho por ella, y el mundo no la conoció.' },
      { v: 11, t: 'Vino a su casa, y los suyos no la recibieron.' },
      { v: 12, t: 'Pero a todos los que la recibieron les dio poder de hacerse hijos de Dios, a los que creen en su nombre.' }
    ],
    autor: 'San Pablo VI',
    reflexion: 'En la Novena Posada, a las puertas de la Nochebuena, el Evangelio de San Juan nos eleva hasta el principio de todo: aquel Niño que nace en Belén es la Palabra eterna que estaba con Dios desde siempre, la Fuente de la vida y «la luz que brilla en las tinieblas, y las tinieblas no la vencieron» (vv. 1-5).\n\nComo proclamaba San Pablo VI, la alegría cristiana no consiste en esperar algo incierto, sino en celebrar que Cristo ya ha venido a habitar nuestra historia. Sin embargo, los versículos 10 y 11 dejan un llamado serio para cada uno: la Luz llegó a su propia casa y muchos no la conocieron ni la recibieron.\n\nPor eso el versículo 12 sella toda nuestra novena con una promesa luminosa: «A todos los que la recibieron les dio poder de hacerse hijos de Dios». Todo nuestro camino de Posadas culmina hoy diciendo en familia: Señor, en nuestra casa sí te recibimos.',
    explicacion: '¿Qué nos enseña hoy? Hoy cerramos las nueve Posadas listos para la Nochebuena. Mientras mucha gente celebra la Navidad solo con ruido exterior y sin recibir a Quien nace, nosotros elegimos recibir a Jesús —la Luz verdadera— en nuestro corazón y vivir con la alegría de sabernos hijos de Dios.',
    respuestaOracion: 'Escúchanos, Padre.',
    peticiones: [
      'Para que en la sencillez de la Nochebuena sepamos contemplar la grandeza inmensa del amor de Dios.',
      'Para que recibamos a Cristo con fe viva en nuestro corazón y en cada hogar de nuestra comunidad.',
      'Para que la luz de Cristo venza toda tiniebla, disipe nuestros miedos y nos haga testigos alegres de su amor.'
    ]
  }
];

function advResolvePosadaNum(item) {
  if (!item) return 0;
  if (item.posadaNum !== undefined && item.posadaNum !== null && item.posadaNum !== '') {
    const n = Number(item.posadaNum);
    return Number.isFinite(n) && n >= 0 && n <= 9 ? n : 0;
  }
  const m = String(item.fecha || '').match(/^\d{4}-12-(\d{2})$/);
  if (m) {
    const day = Number(m[1]);
    if (day >= 15 && day <= 23) return day - 14;
  }
  return 0;
}

function advSortedItems() {
  const ahora = new Date();
  const hoy = advLocalIsoDate(0);
  const hhmm = `${String(ahora.getHours()).padStart(2, '0')}:${String(ahora.getMinutes()).padStart(2, '0')}`;
  const key = (x) => `${String(x.fecha || '9999-12-31')} ${String(x.refHora || x.casaHora || '23:59')}`;
  const esProxima = (x) => {
    const f = String(x.fecha || '');
    if (!f) return true;
    if (f > hoy) return true;
    if (f < hoy) return false;
    const hFin = String(x.casaHora || x.refHora || '23:59');
    return hFin >= hhmm;
  };
  return [...advItems].sort((a, b) => {
    const pa = esProxima(a), pb = esProxima(b);
    if (pa !== pb) return pa ? -1 : 1;
    return pa ? key(a).localeCompare(key(b)) : key(b).localeCompare(key(a));
  });
}

function advSyncEditingFromInputs() {
  if (!advEditing) return;
  const g = (id) => { const el = $('#' + id); return el ? el.value : undefined; };
  const fecha = g('adv-f-fecha');
  if (fecha !== undefined) {
    advEditing.fecha = fecha.trim();
    if (advEditing.fecha) {
      const partes = advEditing.fecha.split('-');
      const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
      const d = Number(partes[2]), m = Number(partes[1]);
      if (d && m) advEditing.dia = `${d} ${meses[m - 1] || ''}`.trim();
    }
  }
  const posNum = g('adv-f-posada-num'); if (posNum !== undefined) advEditing.posadaNum = Number(posNum) || 0;
  const titulo = g('adv-f-titulo'); if (titulo !== undefined) advEditing.titulo = titulo.trim();
  const nota = g('adv-f-nota'); if (nota !== undefined) advEditing.nota = nota.trim();
  const refN = g('adv-f-ref-nombre'); if (refN !== undefined) advEditing.refNombre = refN.trim();
  const refH = g('adv-f-ref-hora'); if (refH !== undefined) advEditing.refHora = refH.trim();
  const casaN = g('adv-f-casa-nombre'); if (casaN !== undefined) advEditing.casaNombre = casaN.trim();
  const casaH = g('adv-f-casa-hora'); if (casaH !== undefined) advEditing.casaHora = casaH.trim();
}

async function advSaveAllToFirestore(nextItems, msg) {
  if (!coordUI()) return false;
  if (!fb.db) { showToast('Sin conexión a Firebase.'); return false; }
  advSaving = true;
  renderAdvientoView();
  try {
    await fb.setDoc(fb.doc(fb.db, 'site', 'adviento'), {
      items: nextItems,
      actualizado: new Date().toISOString()
    }, { merge: true });
    advItems = nextItems;
    showToast(msg || 'Posadas guardadas en vivo.');
    return true;
  } catch (err) {
    showToast('No se pudo guardar Adviento. Revisa tu conexión.');
    return false;
  } finally {
    advSaving = false;
    renderAdvientoView();
  }
}

function advPosadaSelectOptions(selectedNum) {
  const cur = Number(selectedNum) || 0;
  let opts = `<option value="0" ${cur === 0 ? 'selected' : ''}>Actividad general (sin liturgia de posada)</option>`;
  for (let i = 1; i <= 9; i++) {
    const lit = ADV_POSADAS_LITURGIA[i];
    opts += `<option value="${i}" ${cur === i ? 'selected' : ''}>${esc(lit.nombre)} (${esc(lit.lectura)})</option>`;
  }
  return opts;
}

function advRenderPosadaGuia(active) {
  const pNum = active ? advResolvePosadaNum(active) : 0;
  const lit = pNum > 0 ? ADV_POSADAS_LITURGIA[pNum] : null;
  const coordSelect = active && coordUI() && !advEditing ? `
    <div style="display:flex;flex-direction:column;gap:10px;padding:12px;border-radius:14px;background:#EEF4FF;border:1px solid #BFDBFE">
      <div style="display:flex;flex-direction:column;gap:5px">
        <label for="adv-quick-posada" style="font-size:13px;font-weight:800;color:var(--navy)">Posada de este día:</label>
        <select id="adv-quick-posada" data-adv-quick-posada="${esc(active.id)}" style="width:100%;min-width:0;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:#fff;font:inherit;font-size:13.5px;font-weight:600">
          ${advPosadaSelectOptions(pNum)}
        </select>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <label for="adv-quick-casa" style="font-size:13px;font-weight:800;color:var(--navy);width:100%">Casa anfitriona:</label>
        <input id="adv-quick-casa" type="text" value="${esc(active.casaNombre || '')}" placeholder="Ej. Casa de Valeria" style="flex:1 1 160px;min-width:0;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:#fff;font:inherit;font-size:13.5px">
        <button type="button" class="btn btn-primary btn-sm" data-adv-quick-casa-save="${esc(active.id)}">Guardar</button>
      </div>
    </div>` : '';

  const pairsHtml = ADV_PETICION_PARES.map((p) => `
    <div class="adv-turn-pair">
      <div class="adv-bubble afuera"><span class="adv-speaker">Afuera</span>\n${esc(p.afuera)}</div>
      <div class="adv-bubble adentro"><span class="adv-speaker">Adentro</span>\n${esc(p.adentro)}</div>
    </div>`).join('');

  const guionPaso = (num, titulo, bodyHtml) => `
    <div style="padding:12px 14px;border-radius:14px;background:var(--paper);border:1px solid var(--line)">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
        <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:999px;background:var(--royal);color:#fff;font-size:12.5px;font-weight:800;flex-shrink:0">${num}</span>
        <strong style="color:var(--royal);font-size:15px">${esc(titulo)}</strong>
      </div>
      ${bodyHtml}
    </div>`;

  const versiculosHtml = lit && Array.isArray(lit.versiculos) ? lit.versiculos.map((vr) => `
    <div style="display:flex;gap:8px;align-items:flex-start;margin:5px 0;line-height:1.62">
      <span style="display:inline-block;min-width:24px;font-size:11.5px;font-weight:800;color:var(--royal);background:#EEF4FF;border-radius:6px;padding:1px 5px;text-align:center;flex-shrink:0;margin-top:3px">${vr.v}</span>
      <span>${esc(vr.t)}</span>
    </div>`).join('') : '';

  const liturgiaPalabraBody = lit ? `
    <div class="adv-reading" style="margin-top:4px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
        <span class="adv-day">${esc(lit.nombre)}</span>
        <strong style="color:var(--royal);font-size:14px">📖 ${esc(lit.lectura)}</strong>
      </div>
      <div style="margin:6px 0 14px;padding:12px 14px;border-radius:12px;background:#fff;border-left:4px solid var(--royal);font-size:14.2px;color:var(--ink)">
        <p style="margin:0 0 8px;font-weight:800;color:var(--royal);font-size:13.5px">✞ ${esc(lit.evangelioInicio)}</p>
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);font-style:italic">Todos: Gloria a ti, Señor.</p>
        ${versiculosHtml}
        <p style="margin:12px 0 2px;font-weight:800;color:var(--royal);font-size:14px">Palabra del Señor.</p>
        <p style="margin:0;font-size:12.5px;color:var(--muted);font-style:italic">Todos: Gloria a ti, Señor Jesús.</p>
      </div>
      <h4 style="margin:8px 0 6px;color:var(--navy);font-size:14.8px">Reflexión (${esc(lit.autor)})</h4>
      <p style="margin:0 0 12px;color:var(--ink);white-space:pre-line;line-height:1.65;font-size:14.2px">${esc(lit.reflexion)}</p>
      ${lit.explicacion ? `
        <div style="padding:11px 13px;border-radius:12px;background:#FEF9C3;border:1px solid #FDE047;font-size:13.8px;line-height:1.6;color:#713F12">
          <strong style="display:block;margin-bottom:4px">💡 Para entenderlo mejor:</strong>
          <span>${esc(lit.explicacion)}</span>
        </div>` : ''}
    </div>` : `
    <p style="margin:4px 0 0;color:var(--muted);font-size:14px">Este día está marcado como actividad general. Selecciona una Posada (1 a 9) en el selector de coordinador para proclamar el Evangelio y la reflexión correspondiente.</p>`;

  const oracionUniversalBody = lit ? `
    <div style="display:flex;flex-direction:column;gap:8px">
      <div style="padding:9px 12px;border-radius:10px;background:#EEF4FF;border:1px solid #BFDBFE;font-size:13.8px;color:var(--navy)">
        <strong>Ante cada petición respondemos:</strong> «${esc(lit.respuestaOracion)}»
      </div>
      <p style="margin:2px 0 0;font-weight:700;font-size:14px;color:var(--ink)">Oremos:</p>
      <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:14px;line-height:1.55;color:var(--ink)">
        ${(lit.peticiones || []).map((pt) => `<li>${esc(pt)} <span style="color:var(--royal);font-weight:700">— ${esc(lit.respuestaOracion)}</span></li>`).join('')}
      </ul>
      <div style="margin-top:4px;padding:10px 12px;border-radius:10px;background:#ECFDF5;border:1px solid #A7F3D0;font-size:13.5px;line-height:1.55;color:#065F46">
        <strong>🕊️ Peticiones espontáneas:</strong> Si alguno de los presentes desea expresar en voz alta una petición o acción de gracias por su familia o comunidad, <strong>este es el momento</strong>. Luego de cada intención respondemos todos: <em>«${esc(lit.respuestaOracion)}»</em>.
      </div>
    </div>` : `
    <p style="margin:4px 0 0;color:var(--muted);font-size:14px">Se elevan las peticiones del día y se deja un momento abierto para peticiones espontáneas de la comunidad.</p>`;

  return `<section class="adv-lit-card" aria-label="Celebración de la Posada">
    <div>
      <span class="adv-day">${lit ? esc(lit.nombre) : 'Adviento en Duaca'}</span>
      <h2 style="margin:6px 0 2px;font-size:19px;color:var(--navy)">Guión fluido de la Posada</h2>
      <small style="color:var(--muted)">Orden de celebración en vivo: Canción inicial → Tun, Tun → Guión completo paso a paso.</small>
    </div>
    ${coordSelect}
    <details class="adv-det" open>
      <summary>🎵 1. Canción inicial: Petición de Posada (Afuera y Adentro)</summary>
      <div class="adv-dialogue">
        ${pairsHtml}
      </div>
    </details>
    <details class="adv-det" open>
      <summary>🚪 2. Canto final de entrada: Tun, Tun (Solo el coro · Todos los días)</summary>
      <div class="adv-dialogue">
        <div class="adv-coro-box">
          <strong style="display:block;font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px">Todos cantan el coro al terminar la petición</strong>
          <div style="font-size:15.5px;font-weight:700;white-space:pre-line">${esc(ADV_TUN_TUN_CORO)}</div>
        </div>
        <small style="color:var(--muted)">Abierta la puerta y recibidos los peregrinos en la casa anfitriona, pasamos inmediatamente al guión de oración.</small>
      </div>
    </details>
    <details class="adv-det" open>
      <summary>🙏 3. Guión de la celebración ${lit ? `· ${esc(lit.nombre)}` : ''}</summary>
      <div style="display:flex;flex-direction:column;gap:10px">
        <p style="margin:0 0 2px;font-size:13.2px;line-height:1.5;color:var(--muted)">${esc(ADV_POSADAS_GUION_INTRO)}</p>
        ${guionPaso(1, 'Entrada', `<p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-line;color:var(--ink)">${esc(ADV_POSADAS_GUION.entrada)}</p>`)}
        ${guionPaso(2, 'Rito Penitencial (Jesús, mi Señor y Redentor)', `<p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-line;color:var(--ink)">${esc(ADV_POSADAS_GUION.ritoPenitencial)}</p>`)}
        ${guionPaso(3, `Liturgia de la Palabra${lit ? ` · ${lit.lectura}` : ''}`, liturgiaPalabraBody)}
        ${guionPaso(4, ADV_POSADAS_GUION.decenaRosario.titulo, `
          <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:var(--ink)">${esc(ADV_POSADAS_GUION.decenaRosario.intro)}</p>
          <div style="padding:10px 12px;border-radius:10px;background:#EEF4FF;border:1px solid #BFDBFE;font-size:13.6px;line-height:1.58;white-space:pre-line;color:var(--navy)">${esc(ADV_POSADAS_GUION.decenaRosario.distribucion)}</div>`)}
        ${guionPaso(5, 'Antífona (Bajo tu amparo)', `<p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-line;color:var(--ink)">${esc(ADV_POSADAS_GUION.antifona)}</p>`)}
        ${guionPaso(6, 'Oración Universal', oracionUniversalBody)}
        ${guionPaso(7, 'Oración Final', `<p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-line;color:var(--ink)">${esc(ADV_POSADAS_GUION.oracionFinal)}</p><small style="display:block;margin-top:6px;color:var(--muted)">Al concluir, se pasa al compartir fraterno de la posada.</small>`)}
      </div>
    </details>
    <details class="adv-det">
      <summary>📜 Historia de las Posadas · ¿Qué son y cómo se celebran?</summary>
      <div style="display:flex;flex-direction:column;gap:12px;font-size:14px;line-height:1.62;color:var(--ink)">
        <div><strong>Historia de las Posadas:</strong><p style="margin:4px 0 0;white-space:pre-line">${esc(ADV_POSADAS_HISTORIA.historia)}</p></div>
        <div><strong>¿Qué son las posadas y cómo se celebran?:</strong><p style="margin:4px 0 0;white-space:pre-line">${esc(ADV_POSADAS_HISTORIA.queSon)}</p></div>
        ${ADV_POSADAS_HISTORIA.notaJuma ? `<div style="padding:10px 12px;border-radius:12px;background:#EEF4FF;border:1px solid #BFDBFE;font-size:13.5px"><strong>📌 ${esc(ADV_POSADAS_HISTORIA.notaJuma)}</strong></div>` : ''}
      </div>
    </details>
  </section>`;
}

function advRenderEditorPanel() {
  const e = advEditing;
  const pNum = advResolvePosadaNum(e);
  const tieneRef = advIsValidDuacaCoord(Number(e.refLat), Number(e.refLng));
  const tieneCasa = advIsValidDuacaCoord(Number(e.casaLat), Number(e.casaLng));
  const esExistente = advItems.some((x) => x.id === e.id);
  const placeOpts = '<option value="">Usar sitio conocido de Duaca (opcional)…</option>' +
    DUACA_LUGARES.map((l) => `<option value="${esc(l.id)}">${esc(l.nombre)}</option>`).join('');

  return `<div class="enc-q-card" style="margin-bottom:16px">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
      <h3 style="margin:0;color:var(--navy)">${esExistente ? 'Editar posada' : 'Añadir posada'}</h3>
      <button type="button" class="btn btn-ghost btn-sm" data-adv-cancel-edit>Cancelar</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px">
      <div class="field-row" style="gap:10px">
        <div class="field" style="flex:1"><label>Fecha *</label><input id="adv-f-fecha" type="date" value="${esc(e.fecha || '')}"></div>
        <div class="field" style="flex:1"><label>Hora de encuentro *</label><input id="adv-f-ref-hora" type="time" value="${esc(e.refHora || '')}"></div>
        <div class="field" style="flex:1"><label>Hora en la casa</label><input id="adv-f-casa-hora" type="time" value="${esc(e.casaHora || '')}"></div>
      </div>
      <div class="field-row" style="gap:10px">
        <div class="field" style="flex:1.2"><label>Nombre de la posada / actividad *</label><input id="adv-f-titulo" type="text" value="${esc(e.titulo || '')}" placeholder="Ej. 1ª Posada · Casa de Valeria"></div>
        <div class="field" style="flex:1"><label>Lectura del día</label><select id="adv-f-posada-num">${advPosadaSelectOptions(pNum)}</select></div>
      </div>
      <div class="field-row" style="gap:10px">
        <div class="field" style="flex:1">
          <label>Punto de encuentro (salida)</label>
          <input id="adv-f-ref-nombre" type="text" value="${esc(e.refNombre || '')}" placeholder="Ej. Plaza Bolívar de Duaca">
          <select data-adv-preset="ref" style="margin-top:6px">${placeOpts}</select>
        </div>
        <div class="field" style="flex:1">
          <label>Casa o lugar de llegada</label>
          <input id="adv-f-casa-nombre" type="text" value="${esc(e.casaNombre || '')}" placeholder="Ej. Casa de Valeria">
          <select data-adv-preset="casa" style="margin-top:6px">${placeOpts}</select>
        </div>
      </div>
      <div style="padding:12px 14px;border-radius:14px;background:#F8FAFC;border:1px solid var(--line);display:flex;flex-direction:column;gap:8px">
        <strong style="font-size:13.5px;color:var(--navy)">Ubicación en el mapa de Duaca (para el botón «Cómo llegar»)</strong>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn ${advPickMode === 'ref' ? 'btn-primary' : 'btn-soft'} btn-sm" data-adv-pick="ref">
            ${advPickMode === 'ref' ? '👆 Toca la salida en el mapa…' : (tieneRef ? '📍 Salida marcada (cambiar)' : '📍 Marcar salida en mapa')}
          </button>
          ${tieneRef ? '<button type="button" class="btn btn-ghost btn-sm" data-adv-clear-pin="ref" title="Quitar pin de salida">✕</button>' : ''}
          <button type="button" class="btn ${advPickMode === 'casa' ? 'btn-primary' : 'btn-soft'} btn-sm" data-adv-pick="casa">
            ${advPickMode === 'casa' ? '👆 Toca la casa en el mapa…' : (tieneCasa ? '🏠 Casa marcada (cambiar)' : '🏠 Marcar casa en mapa')}
          </button>
          ${tieneCasa ? '<button type="button" class="btn btn-ghost btn-sm" data-adv-clear-pin="casa" title="Quitar pin de casa">✕</button>' : ''}
        </div>
        <small style="color:var(--muted)">Opcional: toca uno de los botones y luego señala directamente el punto sobre el mapa de Duaca.</small>
      </div>
      <div class="field"><label>Indicaciones (opcional)</label><textarea id="adv-f-nota" rows="2" placeholder="Ej. Traer aguinaldos o compartir…">${esc(e.nota || '')}</textarea></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end">
        ${esExistente ? `<button type="button" class="btn btn-ghost btn-sm" style="color:#DC2626" data-adv-del="${esc(e.id)}">🗑️ Eliminar</button>` : ''}
        <button type="button" class="btn btn-primary" data-adv-save ${advSaving ? 'disabled' : ''}>${advSaving ? 'Guardando…' : 'Guardar posada'}</button>
      </div>
    </div>
  </div>`;
}

function renderAdvientoView() {
  const root = $('#view-adviento');
  if (!root) return;
  const items = advSortedItems();
  const hoyIso = advLocalIsoDate(0);
  const mananaIso = advLocalIsoDate(1);
  if (advSelectedId && !items.some((x) => x.id === advSelectedId)) {
    advSelectedId = '';
  }
  const activeRaw = advSelectedId ? (items.find((x) => x.id === advSelectedId) || null) : null;
  const active = advEditing || activeRaw;
  const showMap = !!(active && (advMapOpen || (advEditing && advPickMode)));

  const coordBar = coordUI() ? `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
      <button type="button" class="btn btn-primary btn-sm" data-adv-new>+ Añadir posada</button>
      ${items.length > 0 ? `<button type="button" class="btn btn-ghost btn-sm" style="color:#DC2626" data-adv-clear-all>Vaciar lista</button>` : ''}
    </div>` : '';

  const listHtml = items.length ? items.map((it) => {
    const f = String(it.fecha || '');
    const relTag = f === hoyIso
      ? '<span class="adv-time-tag" style="background:#DCFCE7;color:#166534">Hoy</span>'
      : (f === mananaIso
        ? '<span class="adv-time-tag" style="background:#DBEAFE;color:#1E40AF">Mañana</span>'
        : (f && f < hoyIso ? '<span class="adv-time-tag" style="background:#F1F5F9;color:#64748B">Pasada</span>' : ''));
    const pNum = advResolvePosadaNum(it);
    return `<button type="button" class="adv-item" data-adv-sel="${esc(it.id)}">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="adv-day">${esc(advFmtFecha(it.fecha) || it.dia || 'Posada')}</span>
          ${relTag}
        </div>
        ${it.refHora ? `<span class="adv-time-tag">${esc(advFmtHora(it.refHora))}</span>` : ''}
      </div>
      <strong style="font-size:15.5px;color:var(--navy);line-height:1.3">${esc(it.titulo || 'Posada')}</strong>
      <div style="font-size:13.5px;font-weight:700;color:#15803D">🏠 ${esc(it.casaNombre || 'Por confirmar')}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:2px">
        <span style="font-size:12.5px;color:var(--muted)">${pNum ? `${pNum}ª Posada · ` : ''}📍 ${esc(it.refNombre || 'Punto de encuentro')}</span>
        <span style="font-size:12.5px;font-weight:800;color:var(--royal)">Abrir posada →</span>
      </div>
    </button>`;
  }).join('') : `<div class="enc-q-card"><p style="margin:0;color:var(--muted)">No hay posadas publicadas todavía.${coordUI() ? ' Pulsa «+ Añadir posada» para crear la primera.' : ''}</p></div>`;

  let detailHtml = '';
  if (active && !advEditing) {
    const stops = advCollectStops(active);
    const hasCoords = stops.length > 0;
    const timelineHtml = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:12px">
        <div style="padding:10px 12px;border-radius:12px;background:#F8FAFC;border:1px solid var(--line)">
          <small style="color:var(--muted);font-weight:700">📍 Punto de encuentro</small>
          <div style="font-weight:800;color:var(--navy);margin-top:2px">${esc(active.refNombre || 'Por confirmar')}</div>
          ${active.refHora ? `<small style="color:var(--royal);font-weight:700">🕒 ${esc(advFmtHora(active.refHora))}</small>` : ''}
        </div>
        <div style="padding:10px 12px;border-radius:12px;background:#F0FDF4;border:1px solid #BBF7D0">
          <small style="color:#166534;font-weight:700">🏠 Casa / Llegada</small>
          <div style="font-weight:800;color:#14532D;margin-top:2px">${esc(active.casaNombre || 'Por confirmar')}</div>
          ${active.casaHora ? `<small style="color:#15803D;font-weight:700">🕒 ${esc(advFmtHora(active.casaHora))}</small>` : ''}
        </div>
      </div>`;

    detailHtml = `
      <div class="adv-map-card">
        <div style="padding:16px 18px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap">
            <div>
              <span class="adv-day">${esc(advFmtFecha(active.fecha) || active.dia || 'Adviento')}</span>
              <h2 style="margin:6px 0 4px;font-size:20px;color:var(--navy)">${esc(active.titulo || 'Posada')}</h2>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="btn ${advMapOpen ? 'btn-soft' : 'btn-primary'} btn-sm" data-adv-toggle-map>
                ${advMapOpen ? '✕ Ocultar mapa' : (hasCoords ? '🗺️ Cómo llegar' : '🗺️ Ver mapa de Duaca')}
              </button>
              ${coordUI() ? `<button type="button" class="btn btn-ghost btn-sm" data-adv-edit="${esc(active.id)}">✏️ Editar</button><button type="button" class="btn btn-ghost btn-sm" style="color:#DC2626" data-adv-del="${esc(active.id)}">🗑️</button>` : ''}
            </div>
          </div>
          ${active.nota ? `<p style="margin:8px 0 0;color:var(--muted);font-size:14px">${esc(active.nota)}</p>` : ''}
          ${timelineHtml}
        </div>
        ${showMap ? `
          <div class="adv-map-bar" style="border-top:1px solid var(--line)">
            <small id="adv-route-meta" style="color:var(--muted)">Mapa interactivo de Duaca</small>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <button type="button" class="btn btn-sm ${advBaseLayer === 'calles' ? 'btn-primary' : 'btn-ghost'}" data-adv-layer="calles">Calles</button>
              <button type="button" class="btn btn-sm ${advBaseLayer === 'satelite' ? 'btn-primary' : 'btn-ghost'}" data-adv-layer="satelite">Satélite</button>
              <button type="button" class="btn btn-ghost btn-sm" data-adv-center>Centrar</button>
              <button type="button" class="btn btn-ghost btn-sm" data-adv-toggle-map>✕</button>
            </div>
          </div>
          <div class="adv-map-box" id="adv-map-box"></div>` : ''}
      </div>`;
  } else if (advEditing && coordUI() && showMap) {
    detailHtml = `
      <div class="adv-map-card" style="margin-bottom:16px">
        <div class="adv-map-bar">
          <strong style="font-size:14px;color:var(--navy)">👆 Toca en el mapa para marcar ${advPickMode === 'ref' ? 'la Salida' : 'la Casa'}</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm ${advBaseLayer === 'calles' ? 'btn-primary' : 'btn-ghost'}" data-adv-layer="calles">Calles</button>
            <button type="button" class="btn btn-sm ${advBaseLayer === 'satelite' ? 'btn-primary' : 'btn-ghost'}" data-adv-layer="satelite">Satélite</button>
            <button type="button" class="btn btn-ghost btn-sm" data-adv-pick-cancel>Listo</button>
          </div>
        </div>
        <div class="adv-map-box picking" id="adv-map-box"></div>
      </div>`;
  }

  const backBarTop = `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:14px">
    <button type="button" class="btn btn-soft btn-sm" data-adv-back>← Volver a todas las posadas</button>
  </div>`;

  root.innerHTML = `
    <div class="adv-wrap">
      <div class="page-head" style="margin-bottom:20px">
        <div class="crumb"><button type="button" data-view-target="inicio">Inicio</button> / <span>Adviento y Posadas</span></div>
        <h1>Adviento y Posadas en Duaca</h1>
        <p class="lead">${active && !advEditing ? 'Detalle y guía completa de esta posada.' : 'Toca una posada programada para abrir su información, ruta y guía completa.'}</p>
        ${coordBar}
      </div>
      ${advEditing && coordUI() ? `
        <div style="display:flex;flex-direction:column;gap:16px">
          ${detailHtml + advRenderEditorPanel()}
        </div>` : (active ? `
        <div style="display:flex;flex-direction:column;gap:16px">
          ${backBarTop}
          ${detailHtml}
          ${advRenderPosadaGuia(active)}
          <div style="display:flex;justify-content:center;padding-top:4px">
            <button type="button" class="btn btn-soft btn-sm" data-adv-back>← Volver a ver las otras posadas</button>
          </div>
        </div>` : `
        <div class="adv-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:12px">${listHtml}</div>`)}
    </div>`;

  if (showMap && active) advDrawRoute(active, true);
  else advDestroyMap();
}

document.addEventListener('change', async (e) => {
  const quickPosEl = e.target.closest('[data-adv-quick-posada]');
  if (quickPosEl && coordUI() && !advSaving) {
    const id = quickPosEl.dataset.advQuickPosada;
    const pNum = Number(quickPosEl.value) || 0;
    const next = clone(advItems);
    const idx = next.findIndex((x) => x.id === id);
    if (idx >= 0) {
      next[idx].posadaNum = pNum;
      await advSaveAllToFirestore(next, pNum ? `Asignada la ${pNum}ª Posada a este día.` : 'Día actualizado sin liturgia de posada.');
    }
    return;
  }
  const presetEl = e.target.closest('[data-adv-preset]');
  if (presetEl && advEditing) {
    const place = DUACA_LUGARES.find((l) => l.id === presetEl.value);
    if (!place) return;
    advSyncEditingFromInputs();
    if (presetEl.dataset.advPreset === 'ref') {
      advEditing.refNombre = place.nombre;
      advEditing.refLat = place.lat;
      advEditing.refLng = place.lng;
    } else if (presetEl.dataset.advPreset === 'casa') {
      advEditing.casaNombre = place.nombre;
      advEditing.casaLat = place.lat;
      advEditing.casaLng = place.lng;
    }
    renderAdvientoView();
    return;
  }
  const coordIn = e.target.closest('#adv-f-ref-coord, #adv-f-casa-coord, [id^="adv-f-stop-c-"]');
  if (coordIn && advEditing) {
    const parsed = advParseCoords(coordIn.value);
    if (parsed) {
      advSyncEditingFromInputs();
      advDrawRoute(advEditing, true);
    }
  }
});

document.addEventListener('click', async (e) => {
  const quickCasaBtn = e.target.closest('[data-adv-quick-casa-save]');
  if (quickCasaBtn && coordUI() && !advSaving) {
    e.preventDefault();
    const id = quickCasaBtn.dataset.advQuickCasaSave;
    const inp = $('#adv-quick-casa');
    const casa = inp ? inp.value.trim() : '';
    if (!casa) { showToast('Escribe el nombre de la casa o lugar.'); return; }
    const next = clone(advItems);
    const idx = next.findIndex((x) => x.id === id);
    if (idx >= 0) {
      next[idx].casaNombre = casa;
      await advSaveAllToFirestore(next, `Casa actualizada a "${casa}".`);
    }
    return;
  }
  if (e.target.closest('[data-adv-back]')) {
    e.preventDefault();
    advEditing = null;
    advPickMode = null;
    advMapOpen = false;
    advSelectedId = '';
    renderAdvientoView();
    const rootEl = $('#view-adviento');
    if (rootEl) rootEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const sel = e.target.closest('[data-adv-sel]');
  if (sel) {
    e.preventDefault();
    advEditing = null;
    advPickMode = null;
    advMapOpen = false;
    advSelectedId = sel.dataset.advSel;
    renderAdvientoView();
    const rootEl = $('#view-adviento');
    if (rootEl) rootEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  if (e.target.closest('[data-adv-toggle-map]')) {
    e.preventDefault();
    advMapOpen = !advMapOpen;
    renderAdvientoView();
    return;
  }

  const clearPinBtn = e.target.closest('[data-adv-clear-pin]');
  if (clearPinBtn && advEditing) {
    e.preventDefault();
    advSyncEditingFromInputs();
    if (clearPinBtn.dataset.advClearPin === 'ref') { advEditing.refLat = null; advEditing.refLng = null; }
    else { advEditing.casaLat = null; advEditing.casaLng = null; }
    advPickMode = null;
    renderAdvientoView();
    return;
  }

  const layerBtn = e.target.closest('[data-adv-layer]');
  if (layerBtn) {
    e.preventDefault();
    advSetBaseLayer(layerBtn.dataset.advLayer);
    $$('[data-adv-layer]').forEach((b) => {
      b.classList.toggle('btn-primary', b.dataset.advLayer === advBaseLayer);
      b.classList.toggle('btn-ghost', b.dataset.advLayer !== advBaseLayer);
    });
    return;
  }

  if (e.target.closest('[data-adv-center]')) {
    e.preventDefault();
    const active = advEditing || advSortedItems().find((x) => x.id === advSelectedId);
    if (active) advDrawRoute(active, true);
    return;
  }

  if (e.target.closest('[data-adv-new]')) {
    e.preventDefault();
    if (!coordUI()) return;
    advPickMode = null;
    advMapOpen = false;
    const fechaHoy = advLocalIsoDate(0);
    advEditing = {
      id: 'posada-' + Date.now(),
      dia: '',
      fecha: fechaHoy,
      posadaNum: advResolvePosadaNum({ fecha: fechaHoy }) || 1,
      titulo: '',
      nota: '',
      refNombre: '',
      refHora: '17:30',
      refLat: null,
      refLng: null,
      paradas: [],
      casaNombre: '',
      casaHora: '18:00',
      casaLat: null,
      casaLng: null
    };
    renderAdvientoView();
    return;
  }

  const editBtn = e.target.closest('[data-adv-edit]');
  if (editBtn) {
    e.preventDefault();
    if (!coordUI()) return;
    const found = advItems.find((x) => x.id === editBtn.dataset.advEdit);
    if (!found) return;
    advPickMode = null;
    advEditing = clone(found);
    if (!Array.isArray(advEditing.paradas)) advEditing.paradas = [];
    renderAdvientoView();
    return;
  }

  const dupBtn = e.target.closest('[data-adv-dup]');
  if (dupBtn) {
    e.preventDefault();
    if (!coordUI()) return;
    const found = advItems.find((x) => x.id === dupBtn.dataset.advDup);
    if (!found) return;
    advPickMode = null;
    advEditing = clone(found);
    advEditing.id = 'posada-' + Date.now();
    advEditing.titulo = (advEditing.titulo || 'Posada') + ' (copia)';
    if (!Array.isArray(advEditing.paradas)) advEditing.paradas = [];
    renderAdvientoView();
    return;
  }

  if (e.target.closest('[data-adv-cancel-edit]')) {
    e.preventDefault();
    advEditing = null;
    advPickMode = null;
    renderAdvientoView();
    return;
  }

  const pickBtn = e.target.closest('[data-adv-pick]');
  if (pickBtn && advEditing) {
    e.preventDefault();
    advSyncEditingFromInputs();
    const target = pickBtn.dataset.advPick;
    advPickMode = advPickMode === target ? null : target;
    advMapOpen = !!advPickMode;
    renderAdvientoView();
    if (advPickMode) { const mb = $('#adv-map-box'); if (mb) mb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    return;
  }

  if (e.target.closest('[data-adv-ruta-undo]') && advEditing) {
    e.preventDefault();
    advSyncEditingFromInputs();
    if (Array.isArray(advEditing.rutaManual) && advEditing.rutaManual.length) {
      advEditing.rutaManual.pop();
    }
    renderAdvientoView();
    return;
  }

  if (e.target.closest('[data-adv-ruta-finish]') && advEditing) {
    e.preventDefault();
    advSyncEditingFromInputs();
    if (!Array.isArray(advEditing.rutaManual)) advEditing.rutaManual = [];
    if (advIsValidDuacaCoord(Number(advEditing.casaLat), Number(advEditing.casaLng))) {
      advEditing.rutaManual.push({ lat: Number(advEditing.casaLat), lng: Number(advEditing.casaLng) });
      advPickMode = null;
      showToast('Recorrido cerrado en la casa.');
    } else {
      showToast('Primero define las coordenadas de la casa.');
    }
    renderAdvientoView();
    return;
  }

  if (e.target.closest('[data-adv-ruta-clear]') && advEditing) {
    e.preventDefault();
    advSyncEditingFromInputs();
    advEditing.rutaManual = [];
    if (advPickMode === 'ruta') advPickMode = null;
    showToast('Trazo manual limpiado.');
    renderAdvientoView();
    return;
  }

  if (e.target.closest('[data-adv-pick-cancel]')) {
    e.preventDefault();
    advPickMode = null;
    renderAdvientoView();
    return;
  }

  if (e.target.closest('[data-adv-add-stop]') && advEditing) {
    e.preventDefault();
    advSyncEditingFromInputs();
    if (!Array.isArray(advEditing.paradas)) advEditing.paradas = [];
    advEditing.paradas.push({ nombre: 'Punto de encuentro', hora: '17:45', lat: 10.2845, lng: -69.1612 });
    renderAdvientoView();
    return;
  }

  const delStopBtn = e.target.closest('[data-adv-del-stop]');
  if (delStopBtn && advEditing) {
    e.preventDefault();
    advSyncEditingFromInputs();
    const idx = Number(delStopBtn.dataset.advDelStop);
    if (Array.isArray(advEditing.paradas)) advEditing.paradas.splice(idx, 1);
    if (advPickMode === 'stop-' + idx) advPickMode = null;
    renderAdvientoView();
    return;
  }

  if (e.target.closest('[data-adv-save]') && advEditing) {
    e.preventDefault();
    if (!coordUI() || advSaving) return;
    advSyncEditingFromInputs();
    if (!advEditing.titulo && advEditing.casaNombre) advEditing.titulo = advEditing.casaNombre;
    if (!advEditing.titulo) { showToast('Escribe el nombre de la posada o la casa.'); return; }
    const next = clone(advItems);
    const idx = next.findIndex((x) => x.id === advEditing.id);
    const savedId = advEditing.id;
    const itemToSave = clone(advEditing);
    if (idx >= 0) next[idx] = itemToSave; else next.push(itemToSave);
    advEditing = null;
    advPickMode = null;
    advMapOpen = false;
    advSelectedId = savedId;
    await advSaveAllToFirestore(next, 'Posada guardada en vivo.');
    return;
  }

  const delBtn = e.target.closest('[data-adv-del]');
  if (delBtn) {
    e.preventDefault();
    if (!coordUI() || advSaving) return;
    const next = advItems.filter((x) => x.id !== delBtn.dataset.advDel);
    advEditing = null;
    advPickMode = null;
    advSelectedId = '';
    await advSaveAllToFirestore(next, 'Posada eliminada.');
    return;
  }

  if (e.target.closest('[data-adv-clear-all]')) {
    e.preventDefault();
    if (!coordUI() || advSaving) return;
    advEditing = null;
    advPickMode = null;
    advMapOpen = false;
    advSelectedId = '';
    await advSaveAllToFirestore([], 'Lista de posadas vaciada.');
  }
});

/* ===================== arranque ===================== */
let newestSeen = '', oldFiles = [];
async function loadContenido() {
  /* Si la computadora guardó el archivo como «contenido (1).json», «contenido (2).json»…,
     también se lee: gana el que tenga la fecha de guardado más reciente. */
  const names = ['contenido.json'].concat([1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => 'contenido%20(' + n + ').json'));
  const got = await Promise.all(names.map(async (n) => {
    try { const r = await fetch(n + '?t=' + Date.now(), { cache: 'no-store' }); return r.ok ? await r.json() : null; } catch (e) { return null; }
  }));
  let best = got[0] || null;
  got.forEach((c) => { if (c && String(c.actualizado || '') > String((best && best.actualizado) || '')) best = c; });
  /* Si Firebase ya trajo una versión publicada más nueva (site/config), el archivo viejo no la pisa */
  if (best && String(best.actualizado || '') >= String((pub && pub.actualizado) || '')) pub = best;
  newestSeen = String((best && best.actualizado) || '');
  oldFiles = names.slice(1).filter((n, i) => got[i + 1]).map((n) => decodeURIComponent(n));
  cfg = clone(pub);
  if (isEditor()) { showFab(); const d = pickDraft(); if (d) cfg = cleanContent(d); }
  renderAll();
  setTimeout(() => checkUpcomingReminders(false), 1200);
}
(function boot() {
  /* Arranca como invitado: la sesión (y con ella el perfil, el chat y los avisos) llega desde Firebase Auth */
  renderAll(); setupUnroll(); updateAuthUI(); lock(false);
  actualizarMas();
  /* Enlace directo (#domingos, #mapa, #fe, #testimonios, #comunidad…): se abren los bloques hasta esa parte y se baja */
  const initHash = location.hash ? location.hash.slice(1) : 'inicio';
  switchSection(initHash, false);
  window.addEventListener('hashchange', () => {
    if (location.hash) switchSection(location.hash.slice(1), false);
  });
  // Photo gate disabled
  setTimeout(() => checkBirthdayCelebration(), 750);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  loadContenido();
  /* La cuenta ya usada en este teléfono se carga al instante (sin esperar a Firebase ni a internet) */
  usarSesionGuardada();
  initFirebase();
})();
