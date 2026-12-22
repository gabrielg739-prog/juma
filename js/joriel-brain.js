/* =========================================================================
   JORIEL BRAIN — Motor conversacional, cálculo matemático, Evangelio del día,
   oración personalizada, trivia interactiva y control total de la app JUMA.
   ========================================================================= */
(function (global) {
  'use strict';

  function fold(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* =========================================================================
     1. MOTOR MATEMÁTICO Y CONTABLE (Parser recursivo seguro sin eval)
     ========================================================================= */
  const WORD_NUMS = {
    cero: 0, uno: 1, un: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5,
    seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12,
    trece: 13, catorce: 14, quince: 15, dieciseis: 16, diecisiete: 17,
    dieciocho: 18, diecinueve: 19, veinte: 20, veintiuno: 21, veintidos: 22,
    veintitres: 23, veinticuatro: 24, veinticinco: 25, veintiseis: 26,
    veintisiete: 27, veintiocho: 28, veintinueve: 29, treinta: 30,
    cuarenta: 40, cincuenta: 50, sesenta: 60, setenta: 70, ochenta: 80,
    noventa: 90, cien: 100, ciento: 100, doscientos: 200, trescientos: 300,
    cuatrocientos: 400, quinientos: 500, seiscientos: 600, setecientos: 700,
    ochocientos: 800, novecientos: 900, mil: 1000
  };

  function wordsToNumbers(txt) {
    const tokens = txt.split(/\s+/);
    const out = [];
    let i = 0;
    while (i < tokens.length) {
      let acc = 0;
      let cur = 0;
      let matched = false;
      let j = i;
      while (j < tokens.length) {
        const w = tokens[j];
        if (w === 'y' && matched && j + 1 < tokens.length && WORD_NUMS[tokens[j + 1]] !== undefined && WORD_NUMS[tokens[j + 1]] < 10) {
          j++;
          continue;
        }
        if (WORD_NUMS[w] !== undefined) {
          const val = WORD_NUMS[w];
          if (val === 1000) {
            cur = (cur === 0 ? 1 : cur) * 1000;
            acc += cur;
            cur = 0;
          } else {
            cur += val;
          }
          matched = true;
          j++;
        } else {
          break;
        }
      }
      if (matched) {
        out.push(String(acc + cur));
        i = j;
      } else {
        out.push(tokens[i]);
        i++;
      }
    }
    return out.join(' ');
  }

  function formatNum(n) {
    if (!Number.isFinite(n)) return 'Indefinido';
    const clean = Math.abs(n) < 1e-12 ? 0 : Math.round(n * 1e8) / 1e8;
    if (Number.isInteger(clean)) return clean.toLocaleString('es-VE');
    return clean.toLocaleString('es-VE', { maximumFractionDigits: 6 });
  }

  function evalMathExpr(expr) {
    const tokens = [];
    let i = 0;
    while (i < expr.length) {
      const ch = expr[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/[+\-*/^%()]/.test(ch)) { tokens.push({ t: ch }); i++; continue; }
      if (/[0-9.]/.test(ch)) {
        let numStr = '';
        let dots = 0;
        while (i < expr.length && /[0-9.]/.test(expr[i])) {
          if (expr[i] === '.') dots++;
          if (dots > 1) return null;
          numStr += expr[i++];
        }
        const v = Number(numStr);
        if (!Number.isFinite(v)) return null;
        tokens.push({ t: 'num', v });
        continue;
      }
      if (expr.slice(i, i + 4) === 'sqrt') {
        tokens.push({ t: 'sqrt' });
        i += 4;
        continue;
      }
      return null;
    }
    if (!tokens.length) return null;

    let pos = 0;
    const peek = () => tokens[pos];
    const next = () => tokens[pos++];

    function parseExpr() {
      let left = parseTerm();
      while (peek() && (peek().t === '+' || peek().t === '-')) {
        const op = next().t;
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parsePow();
      while (peek() && (peek().t === '*' || peek().t === '/' || peek().t === '%')) {
        const op = next().t;
        const right = parsePow();
        if (op === '*') left *= right;
        else if (op === '/') {
          if (right === 0) throw new Error('DIV_ZERO');
          left /= right;
        } else {
          if (right === 0) throw new Error('DIV_ZERO');
          left %= right;
        }
      }
      return left;
    }

    function parsePow() {
      let base = parseUnary();
      if (peek() && peek().t === '^') {
        next();
        const exp = parsePow();
        base = Math.pow(base, exp);
      }
      return base;
    }

    function parseUnary() {
      if (peek() && peek().t === '+') { next(); return parseUnary(); }
      if (peek() && peek().t === '-') { next(); return -parseUnary(); }
      if (peek() && peek().t === 'sqrt') {
        next();
        const val = parseUnary();
        if (val < 0) throw new Error('NEG_SQRT');
        return Math.sqrt(val);
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const tk = peek();
      if (!tk) throw new Error('BAD_SYNTAX');
      if (tk.t === 'num') {
        next();
        if (peek() && peek().t === '(') {
          return tk.v * parsePrimary();
        }
        return tk.v;
      }
      if (tk.t === '(') {
        next();
        const val = parseExpr();
        if (!peek() || peek().t !== ')') throw new Error('UNCLOSED_PAREN');
        next();
        return val;
      }
      throw new Error('UNEXPECTED');
    }

    const result = parseExpr();
    if (pos !== tokens.length || !Number.isFinite(result)) throw new Error('BAD_END');
    return result;
  }

  function solveMath(rawQuery) {
    const raw = String(rawQuery || '').trim();
    if (!raw) return null;
    const f = fold(raw).replace(/,/g, '.');

    // Escenario práctico comunitario: "si somos X y cada uno pone Y..." / "Y para X personas"
    const mGroup = f.match(/(?:si somos|somos|entre|hay)\s+(\d+(?:\.\d+)?)\s+(?:jovenes|misioneros|personas|integrantes|chamos|amigos)?\s*(?:y|c\/u|cada uno|pone|aportan?)\s+(?:cada uno\s+)?(?:pone|aporta|da|paga|lleva)?\s*(\d+(?:\.\d+)?)/);
    if (mGroup) {
      const people = Number(mGroup[1]);
      const each = Number(mGroup[2]);
      if (people > 0 && Number.isFinite(each)) {
        const total = people * each;
        return {
          expr: `${formatNum(people)} × ${formatNum(each)}`,
          result: formatNum(total),
          steps: `Multiplicamos ${formatNum(people)} personas por ${formatNum(each)} cada una.`,
          html: `🧮 <b>Cuenta rápida:</b><br><b>Operación:</b> ${formatNum(people)} × ${formatNum(each)}<br><b>Resultado:</b> <span style="font-size:1.15em;color:#0A235C"><b>${formatNum(total)}</b></span><br><small>Con ${formatNum(people)} integrantes aportando ${formatNum(each)} cada uno reúnen <b>${formatNum(total)}</b> en total.</small>`
        };
      }
    }

    // División de gastos / vaca entre personas: "gastamos 120 entre 8", "repartir 500 entre 12"
    const mSplit = f.match(/(?:gastamos|fueron|son|total|repartir|dividir|pagar)\s+(\d+(?:\.\d+)?)\s+(?:bolivares|bs|dolares|usd|\$|pesos)?\s*(?:entre|para)\s+(\d+(?:\.\d+)?)\s*(?:personas|jovenes|misioneros|amigos|integrantes|chamos)?/);
    if (mSplit) {
      const total = Number(mSplit[1]);
      const people = Number(mSplit[2]);
      if (people > 0 && Number.isFinite(total)) {
        const each = total / people;
        return {
          expr: `${formatNum(total)} ÷ ${formatNum(people)}`,
          result: formatNum(each),
          steps: `Dividimos ${formatNum(total)} entre ${formatNum(people)} personas.`,
          html: `🧮 <b>División entre el grupo:</b><br><b>Total:</b> ${formatNum(total)} ÷ ${formatNum(people)} personas<br><b>Toca por persona:</b> <span style="font-size:1.15em;color:#0A235C"><b>${formatNum(each)}</b></span><br><small>Si cada quien aporta <b>${formatNum(each)}</b> completan exactamente ${formatNum(total)}.</small>`
        };
      }
    }

    // Porcentajes tipo: "25% de 800", "15 por ciento de 400"
    const mPct = f.match(/(\d+(?:\.\d+)?)\s*(?:%|por ciento)\s*(?:de|del)\s*(\d+(?:\.\d+)?)/);
    if (mPct) {
      const pct = Number(mPct[1]);
      const base = Number(mPct[2]);
      const val = (pct / 100) * base;
      return {
        expr: `${pct}% de ${formatNum(base)}`,
        result: formatNum(val),
        steps: `(${pct} ÷ 100) × ${formatNum(base)} = ${formatNum(val)}`,
        html: `🧮 <b>Cálculo de porcentaje:</b><br><b>Operación:</b> ${pct}% de ${formatNum(base)}<br><b>Fórmula:</b> (${pct} ÷ 100) × ${formatNum(base)}<br><b>Resultado:</b> <span style="font-size:1.15em;color:#0A235C"><b>${formatNum(val)}</b></span><br><small>Sumado al total sería <b>${formatNum(base + val)}</b> · Restado (descuento) sería <b>${formatNum(base - val)}</b>.</small>`
      };
    }

    // Convertir números escritos en palabras y operadores hablados
    let norm = wordsToNumbers(f)
      .replace(/cuanto es|cuanto da|calcula(?:me)?|resuelve(?:me)?|dime el resultado de|haz(?:me)? esta cuenta|por favor|profavor|el resultado de/g, ' ')
      .replace(/raiz cuadrada de\s*(\d+(?:\.\d+)?)/g, 'sqrt($1)')
      .replace(/raiz de\s*(\d+(?:\.\d+)?)/g, 'sqrt($1)')
      .replace(/(\d+(?:\.\d+)?)\s+al cuadrado/g, '($1^2)')
      .replace(/(\d+(?:\.\d+)?)\s+al cubo/g, '($1^3)')
      .replace(/(\d+(?:\.\d+)?)\s+elevado a\s+(\d+(?:\.\d+)?)/g, '($1^$2)')
      .replace(/mas/g, '+')
      .replace(/menos/g, '-')
      .replace(/\b(?:por|multiplicado por|veces)\b/g, '*')
      .replace(/[×x]/g, (m, offset, str) => {
        const before = str[offset - 1] || '';
        const after = str[offset + 1] || '';
        return (/[\d)\s]/.test(before) && /[\d(\s]/.test(after)) ? '*' : m;
      })
      .replace(/÷/g, '/')
      .replace(/\b(?:entre|dividido entre|dividido por|dividido|para)\b/g, '/')
      .replace(/(\d+(?:\.\d+)?)\s*%/g, '($1/100)');

    // Extrae solo expresión matemática válida si existe
    const exprMatch = norm.match(/(?:sqrt\s*\([^)]+\)|[0-9()+.\-*/^%sqrt\s])+/g);
    if (!exprMatch) return null;

    // Tomar el candidato con operadores reales
    const candidate = exprMatch
      .map((s) => s.trim())
      .filter((s) => /[+\-*/^]|sqrt/.test(s) && /\d/.test(s))
      .sort((a, b) => b.length - a.length)[0];

    if (!candidate) return null;

    // Evitar falsos positivos como fechas "16-12-2026" o "16/12/2026" si pregunta por fecha o posada
    if (/^\d{1,2}\s*[/-]\s*\d{1,2}(?:\s*[/-]\s*\d{2,4})?$/.test(candidate) && /(?:posada|fecha|dia|evangelio|hoy|manana)/.test(f)) {
      return null;
    }

    // Asegurar que la consulta no tenga demasiado texto ajeno si solo había un guion suelto
    const cleaned = candidate.replace(/\s+/g, '');
    if (!/^[\d().+\-*/^sqrt]+$/.test(cleaned)) return null;

    try {
      const value = evalMathExpr(cleaned);
      if (value === null) return null;
      const prettyExpr = cleaned
        .replace(/sqrt\(/g, '√(')
        .replace(/\*/g, ' × ')
        .replace(/\//g, ' ÷ ')
        .replace(/\+/g, ' + ')
        .replace(/(?!^)-/g, ' - ');
      return {
        expr: prettyExpr,
        result: formatNum(value),
        html: `🧮 <b>Resultado matemático:</b><br><b>Expresión:</b> <code>${escHtml(prettyExpr)}</code><br><b>Resultado:</b> <span style="font-size:1.18em;color:#0A235C"><b>${formatNum(value)}</b></span><br><small>Si necesitas otro cálculo, porcentajes o dividir gastos de misión, escríbeme la cuenta directo.</small>`
      };
    } catch (err) {
      if (err && err.message === 'DIV_ZERO') {
        return {
          expr: cleaned,
          result: 'Error (÷ 0)',
          html: '🧮 No es posible dividir entre <b>cero</b> en matemáticas. Revisa el divisor e intenta de nuevo.'
        };
      }
      if (err && err.message === 'NEG_SQRT') {
        return {
          expr: cleaned,
          result: 'Error (√ negativa)',
          html: '🧮 En los números reales no existe raíz cuadrada de un número negativo.'
        };
      }
      return null;
    }
  }

  /* =========================================================================
     2. EVANGELIO DEL DÍA (100% funcional offline + cita católica exacta)
     ========================================================================= */
  const ADV_MAYORES = {
    17: { cita: 'Mateo 1, 1-17', ant: 'Oh Sabiduría', tema: 'La genealogía de Jesús muestra que Dios teje su salvación dentro de la historia real, con personas sencillas y pecadoras.', reto: 'Agradece hoy por tu familia y recuerda que Dios también escribe cosas grandes con tu historia.' },
    18: { cita: 'Mateo 1, 18-24', ant: 'Oh Adonai', tema: 'José acoge con fe el misterio de Jesús concebido por el Espíritu Santo: Emmanuel, Dios con nosotros.', reto: 'Cuando algo te confunda hoy, guarda silencio, ora como San José y actúa con bondad.' },
    19: { cita: 'Lucas 1, 5-25', ant: 'Oh Renuevo de Jesé', tema: 'El anuncio del nacimiento de Juan el Bautista a Zacarías enseña que la oración perseverante siempre da fruto.', reto: 'Dedica hoy cinco minutos extra de oración por alguien que perdió la esperanza.' },
    20: { cita: 'Lucas 1, 26-38', ant: 'Oh Llave de David', tema: 'La Anunciación: María responde «Hágase en mí según tu palabra» y abre la puerta al Salvador.', reto: 'Di hoy tu «sí» generoso a Dios en el servicio que te toque hacer en casa o en JUMA.' },
    21: { cita: 'Lucas 1, 39-45', ant: 'Oh Sol que naces', tema: 'La Visitación: María lleva a Jesús en su seno y corre a servir a Isabel, llenando su hogar de alegría.', reto: 'Visita o escribe hoy a alguien que necesite ánimo; lleva alegría misionera.' },
    22: { cita: 'Lucas 1, 46-56', ant: 'Oh Rey de las naciones', tema: 'El Magníficat: María canta las maravillas del Señor, que levanta a los humildes y colma de bienes a los sencillos.', reto: 'Haz hoy una lista de tres gracias concretas que Dios te regaló esta semana.' },
    23: { cita: 'Lucas 1, 57-66', ant: 'Oh Emmanuel', tema: 'Nacimiento de Juan el Bautista: la fidelidad de Isabel y Zacarías abre la boca para bendecir a Dios.', reto: 'Usa hoy tus palabras únicamente para animar, bendecir y construir comunidad.' },
    24: { cita: 'Lucas 1, 67-79', ant: 'Víspera de Navidad', tema: 'El Benedictus de Zacarías anuncia la visita del Sol que nace de lo alto para iluminar la paz.', reto: 'Prepara tu corazón y tu familia para recibir al Niño Jesús con reconciliación y paz.' }
  };

  const FIJAS_EVANGELIO = {
    '1-1':  { cita: 'Lucas 2, 16-21', tema: 'Solemnidad de Santa María Madre de Dios: los pastores encuentran a María, José y al Niño en el pesebre.' },
    '1-6':  { cita: 'Mateo 2, 1-12', tema: 'Epifanía del Señor: la estrella guía a los Magos de Oriente a adorar al Rey recién nacido.' },
    '2-2':  { cita: 'Lucas 2, 22-40', tema: 'Presentación del Señor: Simeón proclama a Jesús como «Luz para alumbrar a las naciones».' },
    '3-19': { cita: 'Mateo 1, 16.18-21.24', tema: 'Solemnidad de San José: el custodio fiel de la Sagrada Familia obedece con amor silencioso.' },
    '3-25': { cita: 'Lucas 1, 26-38', tema: 'Solemnidad de la Anunciación: el Verbo se hace carne por el «sí» confiado de María.' },
    '6-29': { cita: 'Mateo 16, 13-19', tema: 'San Pedro y San Pablo: «Tú eres el Mesías, el Hijo de Dios vivo», roca viva de la Iglesia.' },
    '8-15': { cita: 'Lucas 1, 39-56', tema: 'Asunción de la Virgen María: «Proclama mi alma la grandeza del Señor».' },
    '11-1': { cita: 'Mateo 5, 1-12', tema: 'Todos los Santos: las Bienaventuranzas trazan el camino alegre de la santidad cotidiana.' },
    '12-8': { cita: 'Lucas 1, 26-38', tema: 'Inmaculada Concepción: María, llena de gracia desde el primer instante, nos guía hacia Cristo.' },
    '12-12': { cita: 'Lucas 1, 39-47', tema: 'Nuestra Señora de Guadalupe: «¿No estoy yo aquí que soy tu madre?».' },
    '12-25': { cita: 'Lucas 2, 1-14 (Misa de Noche) / Juan 1, 1-18 (Misa del Día)', tema: '¡Natividad del Señor! «El Verbo se hizo carne y habitó entre nosotros» llenando la tierra de esperanza.' }
  };

  const EVANGELIOS_TIEMPO = {
    Adviento: [
      { cita: 'Mateo 24, 37-44', tema: '«Estén preparados, porque a la hora que menos piensen viene el Hijo del hombre». El Adviento nos invita a despertar el corazón.' },
      { cita: 'Mateo 3, 1-12', tema: 'Juan el Bautista clama: «Preparen el camino del Señor, enderecen sus senderos». Tiempo de conversión alegre.' },
      { cita: 'Mateo 11, 2-11', tema: 'Domingo Gaudete: Jesús señala sus obras de amor y misericordia como señal de la llegada del Reino.' }
    ],
    Navidad: [
      { cita: 'Lucas 2, 15-20', tema: 'María guardaba todas estas cosas meditándolas en su corazón, mientras los pastores glorificaban a Dios.' },
      { cita: 'Juan 1, 1-18', tema: 'La Luz verdadera que ilumina a todo hombre vino al mundo para hacernos hijos de Dios.' }
    ],
    Cuaresma: [
      { cita: 'Mateo 4, 1-11', tema: 'Jesús en el desierto vence la tentación apoyado en la Palabra de Dios, enseñándonos fidelidad.' },
      { cita: 'Lucas 15, 1-3.11-32', tema: 'El Padre misericordioso sale corriendo a abrazar al hijo que vuelve: Dios nunca se cansa de perdonar.' },
      { cita: 'Juan 11, 1-45', tema: '«Yo soy la resurrección y la vida»: Cristo vence toda tristeza y nos llama a salir de lo que nos ata.' }
    ],
    Pascua: [
      { cita: 'Juan 20, 1-9', tema: 'El sepulcro vacío y el anuncio luminoso: ¡Jesús ha resucitado y camina delante de sus discípulos!' },
      { cita: 'Lucas 24, 13-35', tema: 'Los discípulos de Emaús reconocen al Señor resucitado al partir el pan y sienten arder su corazón.' },
      { cita: 'Mateo 28, 16-20', tema: '«Vayan y hagan discípulos a todos los pueblos... Yo estoy con ustedes todos los días hasta el fin del mundo».' }
    ],
    Ordinario: [
      { cita: 'Mateo 5, 13-16', tema: '«Ustedes son la sal de la tierra y la luz del mundo»: que la alegría de JUMA ilumine a todos.' },
      { cita: 'Lucas 10, 25-37', tema: 'El Buen Samaritano nos enseña a mirar al prójimo con compasión concreta, sin pasar de largo.' },
      { cita: 'Marcos 10, 42-45', tema: '«El Hijo del hombre no vino a ser servido, sino a servir»: el liderazgo cristiano se mide en amor.' },
      { cita: 'Juan 15, 9-17', tema: '«Ámense unos a otros como yo los he amado»: la amistad con Jesús da fruto que permanece.' },
      { cita: 'Mateo 14, 13-21', tema: 'Cuando compartimos lo poco que tenemos en manos de Jesús, Él lo multiplica para saciar a muchos.' },
      { cita: 'Lucas 6, 27-38', tema: '«Sean misericordiosos como su Padre es misericordioso»: vencer el mal a fuerza de bien.' },
      { cita: 'Marcos 8, 34-38', tema: 'Seguir a Jesús cada día con valentía y alegría misionera da pleno sentido a nuestra juventud.' }
    ]
  };

  function gospelOfDay(dateOpt, posadasList) {
    const dt = dateOpt instanceof Date ? dateOpt : new Date();
    const fe = global.JUMA_FE;
    const L = fe && typeof fe.liturgia === 'function'
      ? fe.liturgia(dt)
      : { texto: dt.toLocaleDateString('es-VE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), nombre: 'Día litúrgico', tiempo: 'Ordinario', color: { n: 'Verde', hex: '#1E7A4C' }, ciclo: 'A', par: 'Par' };
    const mis = fe && typeof fe.misteriosHoy === 'function' ? fe.misteriosHoy(dt) : null;

    const m = dt.getMonth() + 1;
    const d = dt.getDate();
    const key = `${m}-${d}`;

    let cita = '';
    let titulo = L.fiesta || L.nombre;
    let resumen = '';
    let reto = 'Comparte una palabra amable hoy y ofrece un Ave María por las misiones.';
    let extraBtn = '';

    // 1. Días 16 al 24 de diciembre: conecta con las Posadas JUMA + Ferias Mayores de Adviento
    if (m === 12 && d >= 16 && d <= 24) {
      const posIdx = d - 15; // 16 -> Posada 1 .. 24 -> Posada 9
      const pos = Array.isArray(posadasList) ? posadasList[posIdx] : null;
      const may = ADV_MAYORES[d];
      cita = (may && may.cita) || (pos && pos.lectura) || 'Lucas 1, 26-38';
      resumen = (may ? `${may.ant}: ${may.tema}` : '') + (pos ? `<br><br><b>🕯️ Posada #${posIdx} (${escHtml(pos.lectura)}):</b> ${escHtml(pos.explicacion)}` : '');
      reto = (may && may.reto) || reto;
      extraBtn = `<button type="button" class="jact-btn" data-goto-posada="${posIdx}">🕯️ Abrir Posada ${posIdx}</button>`;
    } else if (FIJAS_EVANGELIO[key]) {
      cita = FIJAS_EVANGELIO[key].cita;
      resumen = FIJAS_EVANGELIO[key].tema;
    } else {
      const tiempoKey = /Adviento/i.test(L.tiempo) ? 'Adviento'
        : /Navidad/i.test(L.tiempo) ? 'Navidad'
        : /Cuaresma/i.test(L.tiempo) ? 'Cuaresma'
        : /Pascua/i.test(L.tiempo) ? 'Pascua'
        : 'Ordinario';
      const pool = EVANGELIOS_TIEMPO[tiempoKey] || EVANGELIOS_TIEMPO.Ordinario;
      const doy = Math.floor((dt - new Date(dt.getFullYear(), 0, 0)) / 86400000);
      const pick = pool[doy % pool.length];
      cita = pick.cita;
      resumen = pick.tema;
    }

    const html = `
      <div style="border-left:4px solid ${escHtml(L.color && L.color.hex ? L.color.hex : '#1B57D6')};padding-left:10px;margin:4px 0">
        <b>📖 Evangelio y Liturgia de hoy</b><br>
        <small>${escHtml(L.texto)} · Color: <b>${escHtml((L.color && L.color.n) || 'Litúrgico')}</b> · Ciclo ${escHtml(L.ciclo || 'A')}</small><br>
        <b>${escHtml(titulo)}</b><br>
        <span><b>Cita sugerida:</b> ${escHtml(cita)}</span>
        <p style="margin:6px 0">${resumen}</p>
        <p style="margin:4px 0"><b>🌟 Propósito JUMA:</b> ${escHtml(reto)}</p>
        ${mis ? `<small>📿 <b>Rosario de hoy:</b> ${escHtml(mis.n)}</small><br>` : ''}
      </div>
      <div class="jact">
        ${extraBtn}
        <button type="button" class="jact-btn" data-goto="#lecturas">📖 Palabra Viva (Lecturas de hoy)</button>
        <button type="button" class="jact-btn" data-feopen="hoy">📅 Sección Fe</button>
        <button type="button" class="jact-btn" data-launch-book="biblia-catolica">📚 Abrir Biblia</button>
      </div>`;

    return { titulo, cita, resumen, html, L };
  }

  /* =========================================================================
     3. CONTROL TOTAL DE LA APP (Juegos, Libros, Secciones, Posadas, Tablas)
     ========================================================================= */
  const APP_SECTIONS = [
    { id: 'lecturas', label: 'Palabra Viva · Lecturas de Hoy', kw: ['palabra viva', 'lecturas de hoy', 'lecturas del dia', 'misal', 'liturgia de las horas', 'evangelio completo'] },
    { id: 'musica', label: 'Música Católica JUMA', kw: ['musica catolica', 'reproductor', 'escuchar musica', 'canciones catolicas', 'playlist', 'radio juma', 'alabanzas'] },
    { id: 'adviento', label: 'Adviento y Posadas', kw: ['adviento', 'posada', 'posadas', 'pesebre', 'novena'] },
    { id: 'juegos', label: 'Juegos Misioneros', kw: ['juegos', 'juego', 'arcade', 'jugar algo', 'seccion de juegos'] },
    { id: 'biblioteca', label: 'Biblioteca JUMA', kw: ['biblioteca', 'libros', 'libro', 'documentos', 'lecturas juma'] },
    { id: 'encuestas', label: 'Encuestas y Sorteos', kw: ['encuesta', 'encuestas', 'votacion', 'votaciones', 'sorteo', 'rifa', 'ruleta'] },
    { id: 'comunidad', label: 'Mi Perfil y Comunidad', kw: ['perfil', 'comunidad', 'mi cuenta', 'carnet', 'qr', 'ranking', 'tabla', 'comparativa', 'cumpleanos'] },
    { id: 'fe', label: 'Fe, Oraciones y Liturgia', kw: ['seccion fe', 'liturgia', 'catequesis', 'colores liturgicos', 'la misa'] },
    { id: 'formacion', label: 'Formación (5 Años)', kw: ['formacion', 'escuela', 'etapas', 'colores de juma', 'anos de formacion'] },
    { id: 'santos', label: 'Santos Jóvenes', kw: ['santos jovenes', 'galeria de santos', 'carlo acutis', 'clare crockett', 'domingo savio'] },
    { id: 'mapa', label: 'Mapa Consolata Mundial', kw: ['mapa', 'paises', 'misiones en el mundo', 'continentes'] },
    { id: 'consolata', label: 'Misioneros de la Consolata', kw: ['consolata', 'allamano', 'imc'] },
    { id: 'testimonios', label: 'Testimonios', kw: ['testimonios', 'experiencias'] },
    { id: 'inicio', label: 'Inicio', kw: ['inicio', 'portada', 'principal', 'arriba'] }
  ];

  const APP_GAMES = [
    { url: 'juegos/chinchon.html', label: 'Chinchón JUMA', kw: ['chinchon', 'baraja espanola', 'conga', 'jugar chinchon'] },
    { url: 'juegos/uno-juma.html', label: 'UNO JUMA', kw: ['uno juma', 'jugar uno', 'cartas uno', 'regla 7 0'] },
    { url: 'juegos/piano-juma.html', label: 'Piano Tiles JUMA', kw: ['piano', 'tiles', 'teclas', 'canciones de piano'] },
    { url: 'juegos/huyendo-del-pecado.html', label: 'Huyendo del pecado', kw: ['huyendo', 'grinch', 'patineta', 'subway', 'santa claus'] },
    { url: 'juegos/gran-premio-de-la-fe.html', label: 'Gran Premio de la Fe', kw: ['gran premio', 'carrera', 'carros', 'karts', 'pistas', 'conducir'] },
    { url: 'juegos/camino-del-misionero.html', label: 'Camino del misionero', kw: ['camino del misionero', 'aventura 3d', 'rutas', 'saltar'] },
    { url: 'juegos/palabras-juma.html', label: 'Palabras JUMA', kw: ['palabras juma', 'crucigrama', 'rueda de letras', 'sopa de letras'] },
    { url: 'juegos/rueda-y-pinta.html', label: 'Rueda y pinta', kw: ['rueda y pinta', 'esfera', 'pintar camino'] },
    { url: 'juegos/sacristan.html', label: 'Sacristán', kw: ['sacristan', 'monaguillo', 'altar', 'caliz'] },
    { url: 'juegos/bloques-de-fe.html', label: 'Bloques de fe', kw: ['bloques', 'tetris'] },
    { url: 'juegos/memoria-santos.html', label: 'Memoria de santos', kw: ['memoria de santos', 'parejas', 'cartas de santos'] },
    { url: 'juegos/cuentas-de-gracia.html', label: 'Cuentas de gracia', kw: ['cuentas de gracia', 'tres en linea', 'match 3'] },
    { url: 'juegos/luz-contra-el-pecado.html', label: 'Luz contra el pecado', kw: ['luz contra el pecado', 'pecados capitales', 'primera persona'] },
    { url: 'juegos/angel-que-vuela.html', label: 'Ángel que vuela', kw: ['angel que vuela', 'flappy', 'volar'] }
  ];

  const APP_BOOKS = [
    { id: 'biblia-catolica', label: 'Sagrada Biblia Católica (73 libros)', kw: ['biblia catolica', 'sagrada biblia', 'leer biblia', 'biblia straubinger', 'biblia en biblioteca', 'la biblia'] },
    { id: 'cancionero-aguinaldos', label: 'Cancionero de Aguinaldos (46 cantos y acordes)', kw: ['cancionero', 'aguinaldos', 'travolta', 'letras de aguinaldos'] },
    { id: 'manual-juma', label: 'Manual JUMA', kw: ['manual juma', 'manual de juma', 'libro manual'] },
    { id: 'los-quiero-asi', label: '«Los quiero así» (San José Allamano)', kw: ['los quiero asi', 'libro de allamano', 'asi los quiero'] }
  ];

  const CATHOLIC_ARTISTS_OR_SONGS = [
    { q: 'hakuna', label: 'Hakuna Group Music' },
    { q: 'sencillamente', label: 'Sencillamente · Hakuna' },
    { q: 'dime padre', label: 'Dime Padre · Hakuna' },
    { q: 'baila y dejate', label: 'Baila y Déjate de Historias · Hakuna' },
    { q: 'forofos', label: 'Forofos · Hakuna' },
    { q: 'para quien soy yo', label: '¿Para Quién Soy Yo? · Hakuna' },
    { q: 'siervas', label: 'Siervas' },
    { q: 'hoy despierto', label: 'Hoy Despierto · Siervas' },
    { q: 'like the shepherds', label: 'Like The Shepherds · Siervas' },
    { q: 'athenas', label: 'Athenas' },
    { q: 'te seguire', label: 'Te Seguiré · Athenas' },
    { q: 'alfareros', label: 'Alfareros' },
    { q: 'nadie que no seas tu', label: 'Nadie Que No Seas Tú · Alfareros' },
    { q: 'beepeame', label: 'Beepeame Señor · Alfareros' },
    { q: 'son by four', label: 'Son By Four' },
    { q: 'la fe de maria', label: 'La Fe de María · Son By Four' },
    { q: 'seremos santos', label: 'Seremos Santos · Son By Four' },
    { q: 'veronica sanfilippo', label: 'Verónica Sanfilippo' },
    { q: 'derrama tu gracia', label: 'Derrama Tu Gracia · Verónica Sanfilippo' },
    { q: 'por la fe', label: 'Por La Fe · Verónica Sanfilippo' },
    { q: 'magnificat', label: 'Magnificat · Trisagión' },
    { q: 'alma misionera', label: 'Alma Misionera (Rock)' },
    { q: 'burrito de belen', label: 'El Burrito de Belén' },
    { q: 'travolta de petare', label: 'El Travolta de Petare' },
    { q: 'hasta el fin', label: 'Hasta El Fin · Gabriel Eshel' },
    { q: 'por que lloras', label: '¿Por Qué Lloras? · María Magdalena' }
  ];

  const FE_TABS = [
    { id: 'ros', label: 'Cómo rezar el Rosario', kw: ['como rezar el rosario', 'pasos del rosario', 'misterios de hoy'] },
    { id: 'rmi', label: 'Rosario Misionero', kw: ['rosario misionero', 'colores del rosario'] },
    { id: 'misa', label: 'La Santa Misa', kw: ['partes de la misa', 'la misa', 'cantos de misa'] },
    { id: 'ora', label: 'Oraciones Católicas', kw: ['oraciones', 'jesus mi senor', 'padrenuestro', 'credo', 'salve'] },
    { id: 'cat', label: 'Catequesis y Fe', kw: ['catequesis', 'mandamientos', 'sacramentos', 'obras de misericordia'] },
    { id: 'col', label: 'Colores Litúrgicos', kw: ['colores liturgicos', 'casulla', 'morado', 'verde', 'blanco', 'rojo'] }
  ];

  function detectAppAction(rawQuery) {
    const f = fold(rawQuery);
    const hasImperative = /\b(abre|abrir|abreme|lleva|llevame|ve a|ir a|entra|entrar|carga|cargar|inicia|iniciar|pon|ponme|reproduce|reproducir|escuchar|toca|ponernos|muestra|muestrame|jugar|juguemos|quiero jugar|quiero leer|quiero ver|quiero escuchar)\b/.test(f);
    if (!hasImperative) return null;

    // 0. Canción o artista específico para el Reproductor de Música Católica
    for (const ms of CATHOLIC_ARTISTS_OR_SONGS) {
      if (f.includes(ms.q) && !/piano|tiles/.test(f)) {
        return {
          type: 'music',
          target: ms.q,
          label: ms.label,
          autoRun: true,
          html: `🎵 ¡Con gusto! Abriendo el <b>Reproductor de Música Católica</b> y buscando <b>${escHtml(ms.label)}</b>.<div class="jact"><button type="button" class="jact-btn" data-launch-music="${escHtml(ms.q)}">▶️ Escuchar ${escHtml(ms.label)}</button></div>`
        };
      }
    }
    if (/(?:musica catolica|reproductor|alabanza|adoracion|escuchar musica|playlist|cantos)/.test(f) && !/piano|tiles|cancionero/.test(f)) {
      const catHint = /adorac/.test(f) ? 'Adoración' : (/alaban/.test(f) ? 'Alabanza' : (/navid|aguinald/.test(f) ? 'Navidad' : (/alegr/.test(f) ? 'Alegría' : '')));
      return {
        type: 'music',
        target: catHint,
        label: 'Música Católica JUMA',
        autoRun: true,
        html: `🎵 ¡Claro! Abriendo <b>Música Católica JUMA</b>${catHint ? ` (filtro <b>${escHtml(catHint)}</b>)` : ''} para que sigas navegando con música de fondo.<div class="jact"><button type="button" class="jact-btn" data-launch-music="${escHtml(catHint)}">🎵 Abrir Reproductor</button></div>`
      };
    }

    // 1. Posada específica ("abre la posada 3" o "posada de hoy")
    const mPos = f.match(/(?:posada|novena)\s*(?:#|numero|nro|n)?\s*(\d)/);
    if (mPos) {
      const n = Number(mPos[1]);
      if (n >= 1 && n <= 9) {
        return {
          type: 'posada',
          target: n,
          label: `Posada ${n}`,
          autoRun: true,
          html: `🕯️ ¡Claro! Abriendo la <b>Posada #${n}</b> en Adviento.<div class="jact"><button type="button" class="jact-btn" data-goto-posada="${n}">Abrir Posada ${n}</button></div>`
        };
      }
    }

    // 2. Juego específico
    for (const g of APP_GAMES) {
      if (g.kw.some((k) => f.includes(k))) {
        return {
          type: 'game',
          target: g.url,
          label: g.label,
          autoRun: true,
          html: `🎮 ¡Excelente elección! Abriendo <b>${escHtml(g.label)}</b> ahora mismo para ti. ¡Mucha suerte misionera!<div class="jact"><button type="button" class="jact-btn" data-launch-game="${escHtml(g.url)}">🎮 Jugar ${escHtml(g.label)}</button></div>`
        };
      }
    }

    // 3. Libro específico
    for (const b of APP_BOOKS) {
      if (b.kw.some((k) => f.includes(k))) {
        return {
          type: 'book',
          target: b.id,
          label: b.label,
          autoRun: true,
          html: `📖 ¡De una vez! Abriendo <b>${escHtml(b.label)}</b> en el lector de Biblioteca.<div class="jact"><button type="button" class="jact-btn" data-launch-book="${escHtml(b.id)}">📖 Abrir libro</button></div>`
        };
      }
    }

    // 4. Pestaña específica de Fe
    for (const ft of FE_TABS) {
      if (ft.kw.some((k) => f.includes(k))) {
        return {
          type: 'fe',
          target: ft.id,
          label: ft.label,
          autoRun: true,
          html: `✝️ Te llevo directo a <b>${escHtml(ft.label)}</b>.<div class="jact"><button type="button" class="jact-btn" data-feopen="${escHtml(ft.id)}">Abrir ${escHtml(ft.label)}</button></div>`
        };
      }
    }

    // 5. Sección general de la app
    for (const s of APP_SECTIONS) {
      if (s.kw.some((k) => f.includes(k))) {
        return {
          type: 'section',
          target: s.id,
          label: s.label,
          autoRun: true,
          html: `🚀 ¡Listo! Te llevo directo a la sección <b>${escHtml(s.label)}</b>.<div class="jact"><button type="button" class="jact-btn" data-goto="#${escHtml(s.id)}">Ir a ${escHtml(s.label)}</button></div>`
        };
      }
    }

    return null;
  }

  /* =========================================================================
     4. ORACIÓN PERSONALIZADA Y TRIVIA BÍBLICA / JUMA INTERACTIVA
     ========================================================================= */
  function buildCustomPrayer(rawQuery) {
    const f = fold(rawQuery);
    const m = rawQuery.match(/(?:ora|reza|oracion|pedir|pide|encomienda)\s+(?:a dios\s+)?por\s+(.{3,100})/i);
    const intencion = m ? m[1].replace(/[?.!]+$/g, '').trim() : '';
    if (!intencion) return null;

    let cierre = 'Llénanos de tu Espíritu Santo, regálanos serenidad y haz que caminemos siempre tomados de tu mano junto a la Virgen Consolata y San José Allamano.';
    if (/salud|enferm|mama|papa|abuel|hospital|dolor|recuper/.test(f)) {
      cierre = 'Envía tu bálsamo de consuelo y sanación sobre su cuerpo y su corazón, fortalece a quienes la cuidan y renueva la esperanza de toda la familia.';
    } else if (/examen|estudio|universidad|liceo|colegio|trabajo|proyecto/.test(f)) {
      cierre = 'Ilumina la mente con claridad, quita el miedo y los nervios, y bendice todo el esfuerzo puesto con responsabilidad y humildad.';
    } else if (/paz|familia|problema|triste|miedo|ansiedad|angustia/.test(f)) {
      cierre = 'Calma la tormenta interior como lo hiciste en el lago de Galilea y pon tu paz profunda donde hoy hay inquietud.';
    }

    return `🙏 <b>Oración por ${escHtml(intencion)}</b><br><br><i>«Señor Jesús, Buen Pastor, hoy ponemos confiadamente en tus manos <b>${escHtml(intencion)}</b>. ${cierre} María Consoladora de los Afligidos, ruega por nosotros. Amén.»</i><div class="jact"><button type="button" class="jact-btn" data-feopen="ora">📿 Ver más oraciones</button></div>`;
  }

  const TRIVIA_BANK = [
    { q: '¿Qué significa el nombre JUMA?', opts: ['Juventud Misionera Allamano', 'Jóvenes Unidos por María', 'Juventud Mariana Activa'], ans: 0, exp: 'JUMA significa Juventud Misionera Allamano, inspirada en el carisma del Padre Fundador.' },
    { q: '¿En qué ciudad de Venezuela funciona nuestra comunidad JUMA?', opts: ['Barquisimeto centro', 'Duaca (Lara)', 'Quíbor'], ans: 1, exp: '¡En Duaca, municipio Crespo del estado Lara!' },
    { q: '¿Qué color representa a Europa en el Rosario Misionero y los años de JUMA?', opts: ['Amarillo', 'Verde', 'Blanco'], ans: 2, exp: 'Blanco por el Papa y Europa; Verde África; Rojo América; Amarillo Asia; Azul Oceanía.' },
    { q: '¿En qué fecha se celebra la fiesta litúrgica de San José Allamano?', opts: ['16 de febrero', '12 de octubre', '20 de junio'], ans: 0, exp: 'El 16 de febrero celebramos a nuestro fundador, canonizado el 20 de octubre de 2024.' },
    { q: '¿Cuántos misterios tiene cada tipo (Gozosos, Dolorosos, Gloriosos, Luminosos) del Rosario?', opts: ['4 misterios', '5 misterios', '7 misterios'], ans: 1, exp: 'Cada grupo tiene 5 misterios y en cada uno se medita una escena del Evangelio con un Padrenuestro y diez Avemarías.' },
    { q: '¿Cuál es el nombre completo de nuestra Virgen Patrona?', opts: ['Nuestra Señora del Carmen', 'Nuestra Señora de la Consolata', 'Virgen de la Paz'], ans: 1, exp: 'María Consoladora de los Afligidos (Consolata), celebrada con fervor cada 20 de junio.' },
    { q: '¿Cómo se llama el apodo espiritual de San Carlo Acutis por su amor a Jesús Hostia?', opts: ['El peregrino de Asís', 'El ciberapóstol de la Eucaristía', 'El joven de Lisieux'], ans: 1, exp: 'Carlo Acutis amaba programar sitios web para difundir los milagros eucarísticos en el mundo.' },
    { q: '¿Cuántos días duran tradicionalmente las Posadas de Adviento antes de Navidad?', opts: ['7 días', '9 días (del 16 al 24 de diciembre)', '12 días'], ans: 1, exp: 'Son 9 días simbolizando los 9 meses de embarazo de María caminando hacia Belén.' },
    { q: '¿Cuál frase resume el lema de San José Allamano sobre la vida misionera?', opts: ['Solo importa llegar primero', 'Primero santos, después misioneros', 'Rezar poco y viajar mucho'], ans: 1, exp: '«Primero santos, después misioneros»: la misión nace de un corazón lleno de Dios.' },
    { q: '¿Qué Evangelio inicia con el Prólogo «En el principio existía el Verbo»?', opts: ['San Marcos', 'San Lucas', 'San Juan'], ans: 2, exp: 'El Evangelio según San Juan (Jn 1, 1-18) se proclama en la Misa del Día de Navidad.' },
    { q: '¿De qué color litúrgico se viste el altar en Adviento y Cuaresma?', opts: ['Rojo', 'Morado', 'Verde'], ans: 1, exp: 'Morado indica preparación, espera vigilante y conversión; en Domingo Gaudete puede usarse rosado.' },
    { q: '¿Qué joven francesa se dedicaba a la música y ayudó en hospitales antes de ofrecer su vida con alegría?', opts: ['Santa Lucía', 'Clare Crockett', 'Santa Mónica'], ans: 1, exp: 'La hermana Clare Crockett entregó su vida con alegría, música y amor a los jóvenes; ¡también está en la galería de JUMA!' },
    { q: '¿Cuántos libros tiene en total la Sagrada Biblia Católica (AT + NT)?', opts: ['66 libros', '73 libros', '80 libros'], ans: 1, exp: 'Tiene 73 libros canónicos: 46 del Antiguo Testamento (incluidos los 7 deuterocanónicos) y 27 del Nuevo Testamento.' },
    { q: '¿Cuál es el sacramento que instituyó Jesús en la Última Cena al decir «Hagan esto en memoria mía»?', opts: ['La Eucaristía', 'El Bautismo', 'La Confirmación'], ans: 0, exp: 'En el Jueves Santo Jesús instituyó la Eucaristía y el Sacerdocio ministerial.' },
    { q: '¿Qué día de la semana rezamos tradicionalmente los Misterios Luminosos del Rosario?', opts: ['Lunes', 'Jueves', 'Domingo'], ans: 1, exp: 'Los jueves contemplamos los Misterios Luminosos (Bautismo, Caná, Anuncio del Reino, Transfiguración y Eucaristía).' },
    { q: '¿Cuál fue el primer milagro público de Jesús narrado en el Evangelio de San Juan?', opts: ['Multiplicar los panes', 'Las bodas de Caná', 'Caminar sobre el agua'], ans: 1, exp: 'En Caná de Galilea (Jn 2, 1-11), por intercesión de María, Jesús transformó el agua en vino.' },
    { q: '¿Qué santo joven italiano exclamó «¡Prefiero morir antes que pecar!»?', opts: ['San Domingo Savio', 'San Tarcisio', 'San Francisco Marto'], ans: 0, exp: 'San Domingo Savio, alumno de San Juan Bosco, falleció con apenas 14 años viviendo su santidad con alegría.' },
    { q: '¿Cuáles son las tres Virtudes Teologales?', opts: ['Prudencia, Justicia y Fortaleza', 'Fe, Esperanza y Caridad', 'Pobreza, Castidad y Obediencia'], ans: 1, exp: 'Fe, Esperanza y Caridad (1 Cor 13, 13) son infundidas por Dios directamente en el alma en el Bautismo.' },
    { q: '¿Cuántos días después de la Resurrección celebramos la fiesta de Pentecostés?', opts: ['40 días', '50 días', '30 días'], ans: 1, exp: '50 días después de Pascua desciende el Espíritu Santo sobre los Apóstoles y María (Hch 2).' }
  ];

  function startTrivia(ctx) {
    const idx = Math.floor(Math.random() * TRIVIA_BANK.length);
    const item = TRIVIA_BANK[idx];
    ctx.trivia = { item, score: ctx.trivia ? ctx.trivia.score : 0, asked: ctx.trivia ? ctx.trivia.asked : 0 };
    const btns = item.opts.map((opt, i) =>
      `<button type="button" class="jact-btn" data-jask="TRIVIA_${i}">${String.fromCharCode(65 + i)}) ${escHtml(opt)}</button>`
    ).join('');
    return `🎯 <b>Reto Trivia JUMA</b>${ctx.trivia.asked > 0 ? ` <small>(Puntaje: ${ctx.trivia.score}/${ctx.trivia.asked})</small>` : ''}<br><br><b>${escHtml(item.q)}</b><div class="jact">${btns}</div>`;
  }

  function resolveTrivia(rawQuery, ctx) {
    if (!ctx.trivia || !ctx.trivia.item) return null;
    const f = fold(rawQuery).trim();
    let pick = -1;
    const mToken = rawQuery.trim().match(/^TRIVIA_(\d)$/);
    if (mToken) pick = Number(mToken[1]);
    else if (/^(a|opcion a|la a|1)$/.test(f)) pick = 0;
    else if (/^(b|opcion b|la b|2)$/.test(f)) pick = 1;
    else if (/^(c|opcion c|la c|3)$/.test(f)) pick = 2;

    if (pick < 0 || pick >= ctx.trivia.item.opts.length) return null;

    const item = ctx.trivia.item;
    ctx.trivia.asked += 1;
    const ok = pick === item.ans;
    if (ok) ctx.trivia.score += 1;
    ctx.trivia.item = null;

    const letter = String.fromCharCode(65 + item.ans);
    const head = ok
      ? `🎉 <b>¡Correcto!</b> Sumas un punto (${ctx.trivia.score}/${ctx.trivia.asked}).`
      : `💡 <b>Casi...</b> La respuesta correcta era <b>${letter}) ${escHtml(item.opts[item.ans])}</b> (${ctx.trivia.score}/${ctx.trivia.asked}).`;
    return `${head}<br>${escHtml(item.exp)}<div class="jact"><button type="button" class="jact-btn" data-jask="otra pregunta de trivia">🎲 Otra pregunta</button></div>`;
  }

  /* =========================================================================
     4B. CHISTES SANOS (Humor juvenil, misionero y larense)
     ========================================================================= */
  const CHISTES = [
    '😂 Un monaguillo le pregunta al padre: «Padre, ¿por qué en la misa siempre cantamos Santo, Santo, Santo?». Y el padre sonríe: «¡Porque a Dios le gusta que confirmemos tres veces la señal como en el Wi-Fi!» 📶✝️',
    '😄 ¿Cuál es el colmo de un misionero de JUMA en Duaca? Perderse yendo a la Posada... ¡teniendo el mapa interactivo de la app abierto en la mano! 🗺️😅',
    '🎹 ¿Por qué San Carlo Acutis nunca perdía en Piano Tiles JUMA? ¡Porque tenía reflejos celestiales y conexión directa con la nube de Dios! ☁️✨',
    '🥖 Llegan dos panecillos al cielo y uno le dice al otro: «¡Oye, qué paz hay aquí!». Y el otro responde: «¡Claro, si estamos en la Casa del Pan, en Belén!» 🏠🎄',
    '🐑 Un joven llega tarde al ensayo del coro de JUMA y dice apenado: «Disculpen, es que el Espíritu es pronto, ¡pero la buseta de Duaca es lenta!» 🚌😂',
    '📱 ¿Cuál fue la primera red social de la historia? ¡La de Pedro y Andrés, cuando Jesús les dijo que dejaran las redes y los haría pescadores de hombres! 🎣😁',
    '🎸 ¿Qué hace un aguinaldo cuando se pone nervioso antes de la Posada? ¡Se afina en Do de «Don de Dios» y se toma un cafecito guaro! ☕🎶',
    '🏃‍♂️ En Huyendo del Pecado, ¿por qué el Grinch nunca alcanza al misionero cuando agarra la patineta? ¡Porque la gracia divina va en turbo celestial! 🛹⚡',
    '🐪 ¿Qué le dijo un camello de los Reyes Magos al otro en medio del desierto? «¡Aguanta un poquito más, que ya vamos llegando a la Primera Estrella!» ⭐🐪',
    '🙏 Un niño rezaba antes de dormir: «Señor, si no me puedes hacer más flaco, por favor haz que mis amigos parezcan más gorditos». ¡Oración creativa! 😄',
    '📚 ¿Por qué el Manual JUMA siempre anda feliz? ¡Porque está lleno de buenas noticias de principio a fin! 📖💙',
    '🎤 Pregunta seria de misionero: ¿Por qué en los juegos de JUMA no hay trampa que valga? ¡Porque Dios todo lo ve... y el coordinador revisa el ranking! 🏆👀'
  ];

  function tellJoke(ctx) {
    const idx = ctx && Number.isInteger(ctx.jokeIdx) ? ctx.jokeIdx % CHISTES.length : Math.floor(Math.random() * CHISTES.length);
    if (ctx) ctx.jokeIdx = (idx + 1) % CHISTES.length;
    return `😄 <b>¡Hora de sonreír en JUMA!</b><br><br>${CHISTES[idx]}<div class="jact"><button type="button" class="jact-btn" data-jask="cuéntame otro chiste">😂 Otro chiste</button><button type="button" class="jact-btn" data-jask="juguemos trivia">🎯 Reto trivia</button></div>`;
  }

  /* =========================================================================
     4C. MODO ASISTENTE VIRTUAL PERSONAL (Resumen inteligente del día)
     ========================================================================= */
  function assistantBriefing(opts) {
    const o = opts || {};
    const name = o.name ? `, <b>${escHtml(o.name)}</b>` : '';
    const hora = new Date().getHours();
    const saludoHora = hora < 12 ? '¡Buenos días' : (hora < 19 ? '¡Buenas tardes' : '¡Buenas noches');
    const fe = global.JUMA_FE;
    const L = fe && typeof fe.liturgia === 'function' ? fe.liturgia(new Date()) : null;
    const mis = fe && typeof fe.misteriosHoy === 'function' ? fe.misteriosHoy(new Date()) : null;
    return `🤖 <b>${saludoHora}${name}!</b> Aquí tienes tu resumen de asistente virtual JUMA:<br>
      ${L ? `📅 <b>Hoy:</b> ${escHtml(L.fiesta || L.nombre)} (${escHtml(L.color && L.color.n || '')})<br>` : ''}
      ${mis ? `📿 <b>Rosario:</b> ${escHtml(mis.n)}<br>` : ''}
      ${o.posadaHtml ? `${o.posadaHtml}<br>` : ''}
      ${o.puntos !== undefined ? `🏆 <b>Tus puntos misioneros:</b> ${escHtml(String(o.puntos))}<br>` : ''}
      ${o.encuestasPend > 0 ? `🗳️ <b>Tienes ${o.encuestasPend} encuesta(s) abierta(s)</b> por responder.<br>` : ''}
      <br>Puedo hacer cuentas (<i>«25% de 800»</i>), decirte el Evangelio de hoy, contar chistes, rezar contigo por alguien, retarte en trivia o abrir cualquier sección o juego.<div class="jact"><button type="button" class="jact-btn" data-jask="evangelio de hoy">📖 Evangelio de hoy</button><button type="button" class="jact-btn" data-jask="cuéntame un chiste">😂 Chiste</button><button type="button" class="jact-btn" data-jask="cuanto es 15% de 400">🧮 Hacer cuenta</button></div>`;
  }

  /* =========================================================================
     4D. CONOCIMIENTO CATÓLICO PROFUNDO Y COMPAÑERO ESPIRITUAL (5x MÁS INTELIGENTE)
     ========================================================================= */
  const BIBLE_VERSES_MOOD = [
    { mood: /triste|llor|dolor|duelo|desanim|deprim/, cita: 'Salmo 34 (33), 19', texto: '«El Señor está cerca de los que tienen quebrantado el corazón, y salva a los de espíritu abatido.»', tip: 'No escondas tu tristeza ante Jesús: cuéntasela tal cual en silencio.', song: 'sencillamente' },
    { mood: /miedo|ansiedad|nervi|angust|estres|preocup|panico/, cita: 'Filipenses 4, 6-7', texto: '«No se angustien por nada; presenten en todo momento sus peticiones a Dios con oración y súplica, y la paz de Dios custodiará sus corazones.»', tip: 'Inhala lento 4 segundos, exhala 6 diciendo: «Jesús, en Ti confío».', song: 'derrama tu gracia' },
    { mood: /solo|soledad|rechaz|incomprend/, cita: 'Mateo 28, 20', texto: '«Y sepan que yo estoy con ustedes todos los días, hasta el fin del mundo.»', tip: 'En JUMA eres parte de una familia real; escríbele hoy a un hermano del grupo.', song: 'para quien soy yo' },
    { mood: /fuerza|cansad|debil|rendir|agotad/, cita: 'Isaías 40, 31', texto: '«Los que esperan en el Señor renuevan sus fuerzas, despliegan alas como las águilas; corren y no se cansan.»', tip: 'Descansa en Dios sin culpa; hasta Jesús se apartaba a descansar y orar.', song: 'hoy despierto' },
    { mood: /perdon|rencor|rabia|enojo|odio/, cita: 'Efesios 4, 32', texto: '«Sean buenos y compasivos unos con otros, perdonándose mutuamente como Dios los perdonó en Cristo.»', tip: 'Perdonar no es olvidar el daño, es soltar el peso para ser libre.', song: 'dime padre' },
    { mood: /examen|estudio|prueba|trabajo|futuro|decision/, cita: 'Santiago 1, 5', texto: '«Si a alguno de ustedes le falta sabiduría, pídasela a Dios, que da a todos generosamente y sin reproche, y se la dará.»', tip: 'Haz tu parte con disciplina y pon el resultado en manos de Dios.', song: 'te seguire' }
  ];

  const EXTRA_VERSES = [
    { cita: 'Jeremías 29, 11', texto: '«Porque yo sé bien los planes que tengo para ustedes —oráculo del Señor—: planes de paz y no de desgracia, para darles un futuro y una esperanza.»', song: 'seremos santos' },
    { cita: '1 Timoteo 4, 12', texto: '«Que nadie te menosprecie por ser joven; al contrario, sé un modelo para los creyentes en palabra, conducta, amor, fe y pureza.»', song: 'alma misionera' },
    { cita: 'Josué 1, 9', texto: '«¿No te lo he mandado yo? ¡Sé valiente y firme! No temas ni te acobardes, porque contigo está el Señor, tu Dios, adondequiera que vayas.»', song: 'baila y dejate' },
    { cita: 'Romanos 8, 28', texto: '«Sabemos que en todas las cosas interviene Dios para bien de los que lo aman.»', song: 'nadie que no seas tu' },
    { cita: 'Juan 15, 13', texto: '«Nadie tiene amor más grande que el que da la vida por sus amigos.»', song: 'la fe de maria' }
  ];

  const CATHOLIC_QA_DB = [
    {
      test: (f) => /\b(mandamientos|10 mandamientos|diez mandamientos|ley de dios)\b/.test(f),
      html: () => `📜 <b>Los 10 Mandamientos (Éxodo 20 · Catecismo):</b><br>
        1. Amarás a Dios sobre todas las cosas.<br>
        2. No tomarás el Nombre de Dios en vano.<br>
        3. Santificarás las fiestas.<br>
        4. Honrarás a tu padre y a tu madre.<br>
        5. No matarás.<br>
        6. No cometerás actos impuros.<br>
        7. No robarás.<br>
        8. No dirás falso testimonio ni mentirás.<br>
        9. No consentirás pensamientos ni deseos impuros.<br>
        10. No codiciarás los bienes ajenos.<br>
        <small>Jesús los resume en dos: amar a Dios con todo el corazón y al prójimo como a ti mismo (Mt 22, 37-39).</small>
        <div class="jact"><button type="button" class="jact-btn" data-feopen="cat">✝️ Ver en Catequesis</button><button type="button" class="jact-btn" data-jask="cómo confesarme bien">🕊️ Cómo confesarse</button></div>`
    },
    {
      test: (f) => /\b(sacramentos|7 sacramentos|siete sacramentos)\b/.test(f),
      html: () => `⛪ <b>Los 7 Sacramentos de la Iglesia Católica:</b><br>
        • <b>Iniciación cristiana:</b> 1) Bautismo, 2) Confirmación, 3) Eucaristía.<br>
        • <b>Sanación:</b> 4) Reconciliación (Confesión), 5) Unción de los Enfermos.<br>
        • <b>Servicio a la comunidad:</b> 6) Orden Sacerdotal, 7) Matrimonio.<br>
        <small>Todos fueron instituidos por Cristo para comunicarnos su gracia en cada etapa de la vida.</small>
        <div class="jact"><button type="button" class="jact-btn" data-feopen="cat">✝️ Abrir Catequesis</button></div>`
    },
    {
      test: (f) => /(?:como me confieso|pasos.*confes|confesarme|examen de conciencia|hacer una buena confesion)/.test(f),
      html: () => `🕊️ <b>5 Pasos para hacer una buena Confesión:</b><br>
        1. <b>Examen de conciencia:</b> repasa tus acciones con sinceridad a la luz de los 10 Mandamientos y el Evangelio.<br>
        2. <b>Dolor de los pecados:</b> arrepentimiento sincero de haber herido a Dios y a los demás.<br>
        3. <b>Propósito de enmienda:</b> decisión firme de evitar el pecado y cambiar con la gracia de Dios.<br>
        4. <b>Confesión al sacerdote:</b> decir con claridad y humildad tus pecados (Jesús escucha y perdona a través de él).<br>
        5. <b>Cumplir la penitencia</b> y dar gracias con paz.<br>
        <div class="jact"><button type="button" class="jact-btn" data-jask="acto de contricion">🙏 Rezar Acto de Contrición</button><button type="button" class="jact-btn" data-feopen="ora">📿 Ver oraciones</button></div>`
    },
    {
      test: (f) => /\b(bienaventuranzas|dichosos|sermon del monte)\b/.test(f),
      html: () => `🏔️ <b>Las Bienaventuranzas (Mateo 5, 1-12):</b><br>
        Son el «autorretrato» de Jesús y el mapa de la felicidad verdadera:<br>
        • Pobres de espíritu (suyo es el Reino).<br>
        • Los que lloran (serán consolados).<br>
        • Los mansos (heredarán la tierra).<br>
        • Quienes tienen hambre y sed de justicia.<br>
        • Los misericordiosos.<br>
        • Los limpios de corazón (verán a Dios).<br>
        • Los que trabajan por la paz.<br>
        • Los perseguidos por causa de la justicia.<br>
        <div class="jact"><button type="button" class="jact-btn" data-launch-book="biblia-catolica">📖 Leer en la Biblia</button></div>`
    },
    {
      test: (f) => /\b(obras de misericordia|misericordia corporal|misericordia espiritual)\b/.test(f),
      html: () => `🤲 <b>Las 14 Obras de Misericordia:</b><br>
        <b>Corporales (7):</b> dar de comer al hambriento, dar de beber al sediento, vestir al desnudo, acoger al forastero, asistir a los enfermos, visitar a los presos y enterrar a los muertos.<br>
        <b>Espirituales (7):</b> enseñar al que no sabe, dar buen consejo al que lo necesita, corregir al que se equivoca, perdonar las injurias, consolar al triste, sufrir con paciencia los defectos del prójimo y rezar por vivos y difuntos.<br>
        <div class="jact"><button type="button" class="jact-btn" data-feopen="cat">✝️ Ver en Fe</button></div>`
    },
    {
      test: (f) => /\b(dones del espiritu|frutos del espiritu|espiritu santo)\b/.test(f),
      html: () => `🔥 <b>El Espíritu Santo en nosotros:</b><br>
        • <b>7 Dones (Is 11, 2):</b> Sabiduría, Entendimiento, Consejo, Fortaleza, Ciencia, Piedad y Temor de Dios.<br>
        • <b>12 Frutos (Gal 5, 22-23):</b> Caridad, gozo, paz, paciencia, longanimidad, bondad, benignidad, mansedumbre, fidelidad, modestia, continencia y castidad.<br>
        <small>Se fortalecen especialmente en la Confirmación y en la oración diaria.</small>`
    },
    {
      test: (f) => /\b(virtudes|virtudes teologales|virtudes cardinales)\b/.test(f),
      html: () => `✨ <b>Virtudes Cristianas:</b><br>
        • <b>Teologales (3):</b> Fe, Esperanza y Caridad (nos unen directo con Dios).<br>
        • <b>Cardinales (4):</b> Prudencia, Justicia, Fortaleza y Templanza (ordenan nuestros actos humanos).`
    },
    {
      test: (f) => /\b(pecados capitales|7 pecados|siete pecados)\b/.test(f),
      html: () => `🛡️ <b>Los 7 Pecados Capitales y la virtud que los vence:</b><br>
        1. Soberbia → <b>Humildad</b><br>
        2. Avaricia → <b>Generosidad</b><br>
        3. Lujuria → <b>Castidad / Pureza</b><br>
        4. Ira → <b>Paciencia / Mansedumbre</b><br>
        5. Gula → <b>Templanza</b><br>
        6. Envidia → <b>Caridad / Alegría por el bien ajeno</b><br>
        7. Pereza → <b>Diligencia / Fervor</b><br>
        <div class="jact"><button type="button" class="jact-btn" data-launch-game="juegos/luz-contra-el-pecado.html">⚔️ Jugar Luz contra el pecado</button></div>`
    },
    {
      test: (f) => /(?:cuantos libros.*biblia|biblia catolica|biblia.*protestante|deuterocanonicos|antiguo.*nuevo testamento|edicion platense|straubinger)/.test(f),
      html: () => `📖 <b>La Sagrada Biblia Católica (73 libros):</b><br>
        • <b>Antiguo Testamento (46 libros):</b> Pentateuco, Históricos (incluyendo <i>Tobías, Judit, 1-2 Macabeos</i>), Poéticos y Sapienciales (incluyendo <i>Sabiduría y Eclesiástico</i>) y Profetas (incluyendo <i>Baruc</i>).<br>
        • <b>Nuevo Testamento (27 libros):</b> 4 Evangelios, Hechos, Cartas y Apocalipsis.<br>
        En la <b>Biblioteca de JUMA</b> ya tienes la <b>Sagrada Biblia Católica completa (Edición Platense · Mons. Juan Straubinger)</b> con buscador por versículos.<div class="jact"><button type="button" class="jact-btn" data-launch-book="biblia-catolica">📖 Abrir Biblia Católica</button></div>`
    },
    {
      test: (f) => /\b(semana santa|triduo pascual|jueves santo|viernes santo|vigilia pascual|miercoles de ceniza|cuaresma|pentecostes)\b/.test(f),
      html: () => `✝️ <b>Tiempos clave del Año Litúrgico:</b><br>
        • <b>Adviento y Navidad:</b> espera alegre y nacimiento de Jesús.<br>
        • <b>Cuaresma (40 días):</b> desde Miércoles de Ceniza, tiempo de oración, ayuno y limosna.<br>
        • <b>Triduo Pascual:</b> Jueves Santo (Eucaristía y Lavatorio), Viernes Santo (Pasión y Cruz) y Vigilia Pascual / Domingo de Resurrección.<br>
        • <b>Pentecostés (50 días después):</b> venida del Espíritu Santo.<div class="jact"><button type="button" class="jact-btn" data-feopen="col">🎨 Ver colores litúrgicos</button></div>`
    },
    {
      test: (f) => /\b(chinchon|baraja espanola|baraja inglesa|como se juega chinchon|reglas.*chinchon|conga)\b/.test(f),
      html: () => `🃏 <b>Chinchón JUMA (2 a 6 jugadores):</b><br>
        • Puedes elegir entre <b>Baraja Inglesa (52 cartas, predeterminada)</b> y <b>Baraja Española (40 o 48 cartas)</b>, con opción de 2 comodines, contra <b>Bots</b> o con amigos por código/QR.<br>
        • Forma tríos, cuartetos o escaleras del mismo palo, usa <b>✨ Agrupar</b> para ver tus ligues, cierra con una carta baja (o resta <b>−10 pts</b> ligando las 7) y haz <b>¡Chinchón!</b> para ganar al instante.<div class="jact"><button type="button" class="jact-btn" data-launch-game="juegos/chinchon.html">🃏 Abrir Chinchón JUMA</button></div>`
    },
    {
      test: (f) => /\b(uno juma|juego uno|como se juega uno|reglas.*uno|regla 7)\b/.test(f),
      html: () => `🃏 <b>UNO JUMA (¡hasta 12 jugadores!):</b><br>
        • Puedes jugar solo contra <b>Bots</b> o en sala en vivo con amigos (2 a 12 personas por código o QR).<br>
        • Incluye cartas especiales (+2, +4 acumulables, Reversa, Salto, Comodín), <b>regla 7-0</b>, reto trivia bíblica opcional y cuando te quede 1 carta debes pulsar <b>«¡JUMA!»</b> antes de que te descubran.<div class="jact"><button type="button" class="jact-btn" data-launch-game="juegos/uno-juma.html">🃏 Abrir UNO JUMA</button></div>`
    },
    {
      test: (f) => /\b(ruleta|sorteo en vivo|como funciona el sorteo)\b/.test(f),
      html: () => `🎲 <b>Sorteo y Ruleta en Vivo de JUMA:</b><br>
        Cuando un coordinador habilita un sorteo en <b>Encuestas → Sorteo / Rifa</b> y pulsa girar, <b>todos los conectados ven girar la ruleta en vivo al mismo tiempo</b> con las fotos de los inscritos activos hasta detenerse en el ganador.<div class="jact"><button type="button" class="jact-btn" data-goto="#encuestas">🎲 Ir a Encuestas y Sorteo</button></div>`
    },
    {
      test: (f) => /\b(musica catolica|reproductor|canciones catolicas|escuchar alabanzas|artistas catolicos)\b/.test(f),
      html: () => `🎵 <b>Reproductor de Música Católica JUMA:</b><br>
        Tenemos una sección dedicada con <b>20 cantos católicos</b> listos para escuchar sin salir de la app (Hakuna, Siervas, Athenas, Alfareros, Son By Four, Verónica Sanfilippo, Trisagión y aguinaldos), con listas por estado de ánimo, favoritos ❤️, temporizador y mini-reproductor flotante.<div class="jact"><button type="button" class="jact-btn" data-launch-music="">🎵 Abrir Música Católica</button></div>`
    },
    {
      test: (f) => /(?:cambiar tono|transponer|acordes|catire limpiabotas|trasladar.*acorde)/.test(f),
      html: () => `🎸 <b>Acordes y Transpositor del Cancionero:</b><br>
        En el <b>Cancionero de Aguinaldos</b> todas las canciones tienen cifrado armónico completo en todas sus estrofas (incluyendo <i>El Travolta de Petare</i> y el <i>Catire Limpiabotas</i> en las posadas), y puedes subir o bajar el tono (ej. de Sol a La) respetando automáticamente la armonía con los botones de tono dentro del lector.<div class="jact"><button type="button" class="jact-btn" data-launch-book="cancionero-aguinaldos">🎶 Abrir Cancionero</button></div>`
    },
    {
      test: (f) => /\b(eucaristia|hora santa|adoracion|santisimo|ostia|comunion)\b/.test(f),
      html: () => `✨ <b>La Eucaristía y la Adoración:</b><br>
        Para los católicos, la Eucaristía no es solo un símbolo: es <b>Jesús vivo y presente</b> en Cuerpo, Sangre, Alma y Divinidad. San Carlo Acutis decía: <i>«Cuanto más Eucaristía recibamos, más nos pareceremos a Jesús»</i>.<div class="jact"><button type="button" class="jact-btn" data-launch-music="Adoración">🎵 Escuchar música de Adoración</button><button type="button" class="jact-btn" data-feopen="misa">⛪ Partes de la Misa</button></div>`
    },
    {
      test: (f) => /(?:quien creo|quien hizo|desarrollador|creador|administrador|due[nñ]o de la app)/.test(f),
      html: () => `💙 Esta app fue creada y mantenida para la comunidad de <b>JUMA Duaca</b> (Juventud Misionera Allamaniana, Misioneros de la Consolata en Duaca, Estado Lara) con el trabajo de coordinación de <b>Gabriel Gómez</b> y el equipo de coordinación parroquial.`
    }
  ];

  function answerCatholicQA(rawQuery) {
    const f = fold(rawQuery);
    for (const item of CATHOLIC_QA_DB) {
      if (item.test(f)) return item.html();
    }
    return null;
  }

  function buildSpiritualSupport(rawQuery) {
    const f = fold(rawQuery);
    const wantsVerse = /\b(versiculo|cita biblica|palabra de dios|frase de la biblia|dame un verso)\b/.test(f);
    for (const m of BIBLE_VERSES_MOOD) {
      if (m.mood.test(f)) {
        return `📖 <b>Palabra de Dios para este momento (${escHtml(m.cita)}):</b><br><br><i>${escHtml(m.texto)}</i><br><br>💡 <b>Consejo de Joriel:</b> ${escHtml(m.tip)}<div class="jact"><button type="button" class="jact-btn" data-launch-music="${escHtml(m.song)}">🎵 Escuchar canto de paz</button><button type="button" class="jact-btn" data-jask="ora por mi tranquilidad y fuerza">🙏 Orar por esto</button></div>`;
      }
    }
    if (wantsVerse) {
      const pick = EXTRA_VERSES[Math.floor(Math.random() * EXTRA_VERSES.length)];
      return `📖 <b>Versículo para tu caminar (${escHtml(pick.cita)}):</b><br><br><i>${escHtml(pick.texto)}</i><div class="jact"><button type="button" class="jact-btn" data-jask="dame otro versículo">🔄 Otro versículo</button><button type="button" class="jact-btn" data-launch-music="${escHtml(pick.song)}">🎵 Canto relacionado</button><button type="button" class="jact-btn" data-launch-book="biblia-catolica">📚 Abrir Biblia</button></div>`;
    }
    return null;
  }

  /* =========================================================================
     5. COMPOSITOR DE FLUIDEZ CONVERSACIONAL (Estilo LLM sin alucinar)
     ========================================================================= */
  const OPENERS_WARM = [
    'Con gusto te ayudo,',
    '¡Qué buena pregunta!',
    'Aquí tienes lo que necesitas:',
    'Te lo explico clarito,',
    '¡Claro que sí!'
  ];

  function personalizeName(rawQuery, ctx, userObj) {
    const mName = String(rawQuery || '').match(/(?:me llamo|soy|puedes decirme)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ]{2,18})(?:\s|$|,|\.)/i);
    if (mName && !/^(de|en|un|una|el|la|nuevo|nueva|joven|misionero|misionera|catolico|catolica)$/i.test(mName[1])) {
      ctx.userName = mName[1].charAt(0).toUpperCase() + mName[1].slice(1).toLowerCase();
    }
    if (ctx.userName) return ctx.userName;
    if (userObj && userObj.nombre) return String(userObj.nombre).split(/\s+/)[0];
    return '';
  }

  function composeFluent(html, opts) {
    const o = opts || {};
    const name = o.name ? ` <b>${escHtml(o.name)}</b>` : '';
    const turn = Number(o.turn || 0);
    // Evitar envolver respuestas que ya traen cabecera o bloque estructurado propio
    const alreadyRich = /^(<div|🧮|📖|🕯️|🎮|🎯|🙏|🎉|💡|🚀|✝️)/.test(String(html || '').trim());
    if (alreadyRich || !o.warm) return html;
    const opener = OPENERS_WARM[turn % OPENERS_WARM.length];
    return `${opener}${name}: ${html}`;
  }

  global.JORIEL_BRAIN = {
    solveMath,
    gospelOfDay,
    detectAppAction,
    buildCustomPrayer,
    answerCatholicQA,
    buildSpiritualSupport,
    startTrivia,
    resolveTrivia,
    tellJoke,
    assistantBriefing,
    personalizeName,
    composeFluent,
    APP_GAMES,
    APP_BOOKS,
    APP_SECTIONS,
    CATHOLIC_ARTISTS_OR_SONGS
  };
})(typeof window !== 'undefined' ? window : globalThis);
