document.addEventListener('DOMContentLoaded', () => {
  // ---------- ICONS (as SVG strings) ----------
  const icons = {
    database: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
    bookOpen: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    shield: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    listChecks: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/></svg>`,
    lock: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    workflow: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>`,
    clipboardCheck: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>`,
    shieldCheck: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    table2: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0-18h10a2 2 0 0 1 2 2v4m0 6v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m0-6v4m6 6H5a2 2 0 0 1-2-2v-4m6 6v10m0-18v18"/></svg>`,
    fileSearch: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><circle cx="10" cy="15" r="3"/><path d="m12.5 17.5 2.5 2.5"/></svg>`,
    arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ml-auto w-4 h-4 opacity-60"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  };

  // ---------- DATA ----------
  const initialRows = [
    { id: 1, nombre: "Juan Pérez", docTipo: "DNI", docNumero: "12345678", fechaNacimiento: "1990-05-10", edadDeclarada: 35, correo: "juan.perez@example.com", nacionalidad: "Peruana", polizaTipo: "Salud", estadoPoliza: "Vigente", prima: 9500, supervisorAprob: false, cci: "00212345678901234567", tarjeta: "4111111111111111" },
    { id: 2, nombre: "Ana García", docTipo: "DNI", docNumero: "", fechaNacimiento: "1985-12-01", edadDeclarada: 39, correo: "ana@@mail..com", nacionalidad: "Peruana", polizaTipo: "Autos", estadoPoliza: "Vigente", prima: 12000, supervisorAprob: false, cci: "0020000", tarjeta: "5555444433332222" },
    { id: 3, nombre: "Carlos Ruiz", docTipo: "RUC", docNumero: "20123456789", fechaNacimiento: "1990-08-20", edadDeclarada: 34, correo: "carlos.ruiz@empresa.com", nacionalidad: "Extranjera", polizaTipo: "Salud", estadoPoliza: "Vigente", prima: 5000, supervisorAprob: false, cci: "00212345678901234567", tarjeta: "" },
    { id: 4, nombre: 'Lucía Torres, "Jefa"', docTipo: "DNI", docNumero: "12345678", fechaNacimiento: "2010-03-15", edadDeclarada: 35, correo: "lucia.torres@example.com", nacionalidad: "Peruana", polizaTipo: "Salud", estadoPoliza: "Vigente", prima: 4000, supervisorAprob: false, cci: "00212345678901234567", tarjeta: "4111111111111111" },
    { id: 5, nombre: "María López", docTipo: "DNI", docNumero: "87654321", fechaNacimiento: "1990-01-01", edadDeclarada: 15, correo: "maria.lopez@example.com", nacionalidad: "Peruana", polizaTipo: "Salud", estadoPoliza: "Vigente", prima: 8000, supervisorAprob: false, cci: "00212345678901234567", tarjeta: "" },
    { id: 6, nombre: "Empresa SAC", docTipo: "RUC", docNumero: "20111111111", fechaNacimiento: "1970-01-01", edadDeclarada: 55, correo: "contacto@empresa.com", nacionalidad: "Peruana", polizaTipo: "Riesgos", estadoPoliza: "Vigente", prima: 15000, supervisorAprob: true, cci: "00212345678901234567", tarjeta: "" },
    { id: 7, nombre: "Pedro Gómez", docTipo: "DNI", docNumero: "9999ABCD", fechaNacimiento: "1993-07-07", edadDeclarada: 31, correo: "pedro.gomez@example.com", nacionalidad: "Peruana", polizaTipo: "Salud", estadoPoliza: "Vigente", prima: 3000, supervisorAprob: false, cci: "", tarjeta: "4000123412341234" },
  ];

  // ---------- STATE ----------
  let state = {
    rows: initialRows,
    filtrarInvalidos: false,
    enmascarar: true,
    issues: new Map(),
    dark: false,
  };

  // ---------- UTILS & VALIDATION ----------
  const fmt = new Intl.DateTimeFormat("es-PE", { dateStyle: "long" });
  function ageFrom(birthDateStr) { const d = new Date(birthDateStr); if (isNaN(+d)) return null; const now = new Date(); let age = now.getFullYear() - d.getFullYear(); const m = now.getMonth() - d.getMonth(); if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--; return age; }
  function mask(value = "", visible = 4) { if (!value) return ""; const v = String(value); return v.length <= visible ? v : "*".repeat(Math.max(0, v.length - visible)) + v.slice(-visible); }
  function escapeCSV(value) { const str = String(value ?? ''); if (/[",\n]/.test(str)) { return `"${str.replace(/"/g, '""')}"`; } return str; }
  function runValidations(rows) {
    const issues = new Map();
    const add = (id, key, msg) => { if (!issues.has(id)) issues.set(id, []); issues.get(id).push({ key, msg }); };
    const byDoc = new Map();
    rows.forEach((r) => { const k = `${r.docTipo}|${r.docNumero}`; if (r.docNumero && !byDoc.has(k)) byDoc.set(k, []); if(r.docNumero) byDoc.get(k).push(r.id); });
    const saludByPerson = new Map();
    rows.forEach((r) => { const k = `${r.docNumero}|${r.nombre}`; if (!saludByPerson.has(k)) saludByPerson.set(k, []); if (r.polizaTipo === "Salud" && r.estadoPoliza === "Vigente") { saludByPerson.get(k).push(r.id); } });
    for (const r of rows) {
      const required = ["nombre", "docTipo", "docNumero", "fechaNacimiento", "correo"];
      for (const f of required) { if (!r[f] || String(r[f]).trim() === "") add(r.id, f, `El campo ${f} es obligatorio.`); }
      if (r.docNumero && byDoc.get(`${r.docTipo}|${r.docNumero}`)?.length > 1) { add(r.id, "unicidad", "Documento duplicado (tipo+número)."); }
      if (r.docTipo === "DNI" && !/^\d{8}$/.test(r.docNumero || "")) { add(r.id, "docNumero", "El DNI debe tener 8 dígitos."); }
      if (r.docTipo === "RUC" && !/^\d{11}$/.test(r.docNumero || "")) { add(r.id, "docNumero", "El RUC debe tener 11 dígitos."); }
      if (r.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(r.correo)) { add(r.id, "correo", "Correo con formato inválido."); }
      if (r.edadDeclarada != null) { const calc = ageFrom(r.fechaNacimiento); if (calc != null && Math.abs(calc - Number(r.edadDeclarada)) > 1) { add(r.id, "edad", `Edad declarada (${r.edadDeclarada}) inconsistente con fecha de nacimiento (${calc}).`); } }
      if (r.docTipo === "RUC" && r.nacionalidad !== "Peruana") { add(r.id, "reglaRUC", "Si el tipo de documento es RUC, la nacionalidad debe ser 'Peruana'."); }
      if (Number(r.prima) > 10000 && !r.supervisorAprob) { add(r.id, "prima", "Prima supera el umbral: requiere aprobación de supervisor."); }
      const k = `${r.docNumero}|${r.nombre}`;
      if (saludByPerson.get(k)?.length > 1 && r.polizaTipo === "Salud" && r.estadoPoliza === "Vigente") { add(r.id, "saludUnica", "Solo una póliza de Salud vigente por cliente."); }
      if (r.cci && !/^\d{20}$/.test(r.cci)) { add(r.id, "cci", "CCI con longitud inválida (esperado 20 dígitos)."); }
    }
    return issues;
  }

  // ---------- RENDER FUNCTIONS ----------
  function buildPillar(icon, title, desc) {
    return `<div class="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-gradient-to-b from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-950">
      <div class="flex items-center gap-2 mb-2">${icon}<h4 class="font-semibold">${title}</h4></div>
      <p class="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">${desc}</p>
    </div>`;
  }

  function buildCard(title, content) {
      return `<div class="rounded-xl border bg-card text-card-foreground shadow"><div class="flex flex-col space-y-1.5 p-6"><h3 class="text-base font-semibold">${title}</h3></div><div class="p-6 pt-0 text-sm"><p>${content}</p></div></div>`;
  }

  function buildValidableTableHTML() {
    state.issues = runValidations(state.rows);
    const isInvalid = (id) => (state.issues.get(id)?.length || 0) > 0;
    const visibles = state.rows.filter((r) => (state.filtrarInvalidos ? isInvalid(r.id) : true));

    const tableRowsHTML = visibles.map(r => {
      const errs = state.issues.get(r.id) || [];
      const getErrClass = (key) => errs.some(e => e.key.includes(key)) ? 'text-red-700 dark:text-red-300' : '';
      const getUnderlineClass = (key) => errs.some(e => e.key.includes(key)) ? 'underline decoration-red-400' : '';
      return `<tr class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted ${isInvalid(r.id) ? 'bg-red-50/40 dark:bg-red-950/20' : ''}">
          <td class="p-4 align-middle">${isInvalid(r.id) ? '<span class="inline-flex items-center rounded-md bg-red-500 px-2 py-1 text-xs font-medium text-white">Inválido</span>' : '<span class="inline-flex items-center rounded-md bg-green-500 px-2 py-1 text-xs font-medium text-white">Válido</span>'}</td>
          <td class="p-4 align-middle ${getErrClass('nombre')}">${r.nombre}</td>
          <td class="p-4 align-middle ${getErrClass('docTipo')}">${r.docTipo}</td>
          <td class="p-4 align-middle ${getErrClass('docNumero')} ${getUnderlineClass('docNumero')}">${r.docNumero || '—'}</td>
          <td class="p-4 align-middle">${r.fechaNacimiento}</td>
          <td class="p-4 align-middle ${getErrClass('edad')}">${r.edadDeclarada ?? '—'}</td>
          <td class="p-4 align-middle ${getErrClass('correo')} ${getUnderlineClass('correo')}">${r.correo}</td>
          <td class="p-4 align-middle ${getErrClass('reglaRUC')}">${r.nacionalidad}</td>
          <td class="p-4 align-middle ${getErrClass('saludUnica')}">${r.polizaTipo}</td>
          <td class="p-4 align-middle ${getErrClass('prima')}">${r.prima.toLocaleString("es-PE", { style: "currency", currency: "PEN" }).replace("S/", "S/ ")}</td>
          <td class="p-4 align-middle ${getErrClass('cci')}">${state.enmascarar ? mask(r.cci) : r.cci || '—'}</td>
          <td class="p-4 align-middle">${state.enmascarar ? mask(r.tarjeta) : r.tarjeta || '—'}</td>
          <td class="p-4 align-middle">${r.supervisorAprob ? '<span class="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 bg-secondary text-secondary-foreground">Sí</span>' : 'No'}</td>
        </tr>`;
    }).join('');

    const errorDetailsHTML = state.rows.map(r => `
      <div>
        <div class="font-semibold">#${r.id} — ${r.nombre}</div>
        <ul class="list-disc pl-6 text-sm">${(state.issues.get(r.id) || []).map(e => `<li>${e.msg}</li>`).join('') || '<li>Sin hallazgos.</li>'}</ul>
      </div>`).join('');

    return `<div class="space-y-3">
        <div class="flex flex-wrap items-center gap-3">
          <div class="flex items-center gap-2">
            <button type="button" id="filtro-inv" role="switch" aria-checked="${state.filtrarInvalidos}" class="group relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-input transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${state.filtrarInvalidos ? 'bg-primary' : 'bg-input'}">
              <span class="pointer-events-none inline-block h-4 w-4 transform rounded-full bg-background shadow-lg ring-0 transition-transform ${state.filtrarInvalidos ? 'translate-x-4' : 'translate-x-0'}"></span>
            </button>
            <label for="filtro-inv" class="cursor-pointer text-sm font-medium">Mostrar solo inválidos</label>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="mask" role="switch" aria-checked="${state.enmascarar}" class="group relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-input transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${state.enmascarar ? 'bg-primary' : 'bg-input'}">
              <span class="pointer-events-none inline-block h-4 w-4 transform rounded-full bg-background shadow-lg ring-0 transition-transform ${state.enmascarar ? 'translate-x-4' : 'translate-x-0'}"></span>
            </button>
            <label for="mask" class="cursor-pointer text-sm font-medium">Enmascarar CCI/Tarjeta</label>
          </div>
          <button id="download-csv" class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 ml-auto">Descargar CSV</button>
        </div>
        <div class="rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden"><div class="relative w-full overflow-auto">
          <table class="w-full caption-bottom text-sm">
            <thead class="[&_tr]:border-b"><tr class="border-b transition-colors hover:bg-muted/50">
              <th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Estado</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Nombre</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Tipo Doc.</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">N° Doc.</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Nacimiento</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Edad</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Correo</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Nacionalidad</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Póliza</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Prima</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">CCI</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Tarjeta</th><th class="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Aprob. Sup.</th>
            </tr></thead>
            <tbody class="[&_tr:last-child]:border-0">${tableRowsHTML}</tbody>
          </table>
        </div></div>
        <details class="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800">
          <summary class="font-medium cursor-pointer">Errores detectados por fila (explicación)</summary>
          <div class="mt-2 space-y-2">${errorDetailsHTML}</div>
        </details>
      </div>`;
  }

  const sections = [
    { id: "portada", title: "Portada", icon: icons.database, subtitle: "Una guía práctica con reglas de carga, validaciones, trazabilidad y lineamientos de Gobierno de Datos.", content: `<div class="grid md:grid-cols-3 gap-4 items-center"><div class="md:col-span-2 space-y-3"><p class="leading-relaxed">Autor: <span class="font-semibold">Miguel Jonathan Mogrovejo Cárdenas</span>.</p><p class="leading-relaxed">Presentación profesional y estructurada para organizaciones modernas, con foco en contextos empresariales y aseguradores. Diseño moderno, visualmente atractivo, con íconos, flujos y ejemplos prácticos.</p><div class="flex gap-2 flex-wrap"><span class="bg-secondary text-secondary-foreground inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold">Calidad de Datos</span><span class="bg-secondary text-secondary-foreground inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold">Trazabilidad</span><span class="bg-secondary text-secondary-foreground inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold">Gobernanza</span><span class="bg-secondary text-secondary-foreground inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold">Seguridad</span></div></div><div class="md:col-span-1"><div class="rounded-xl border bg-card text-card-foreground shadow h-full border-dashed"><div class="flex flex-col space-y-1.5 p-6"><h3 class="text-base font-semibold flex items-center gap-2">${icons.shieldCheck} Beneficio Clave</h3></div><div class="p-6 pt-0 text-sm leading-relaxed"><p>Reduce errores operativos y riesgos regulatorios aplicando reglas desde el origen, con trazabilidad extremo a extremo y cultura de datos.</p></div></div></div></div>` },
    { id: "introduccion", title: "Introducción al rol del Data Steward", icon: icons.bookOpen, content: `<p class="leading-relaxed">El <strong>Data Steward</strong> es el guardián operativo del dato: define y aplica reglas, monitorea calidad, coordina con dueños y custodios, y asegura que el dato esté disponible, íntegro y seguro para su uso.</p><div class="grid md:grid-cols-2 gap-4">${buildCard('¿Por qué es clave?', 'Sustenta decisiones confiables, acelera analítica y evita reprocesos. En contextos regulados, es esencial para cumplimiento y auditoría.')}${buildCard('Ejemplo en aseguradora', 'Asegura que datos de <em>pólizas</em> y <em>clientes</em> estén libres de errores para evitar problemas en la atención de <em>siniestros</em>.')}</div><div class="grid md:grid-cols-3 gap-3">${buildPillar(icons.shieldCheck, 'Calidad', 'Define reglas, valida nulidad/totalidad/unicidad/consistencia y monitorea alertas.')}${buildPillar(icons.lock, 'Seguridad', 'Clasifica criticidad y restringe accesos (PII, financieros, médicos).')}${buildPillar(icons.fileSearch, 'Trazabilidad', 'Documenta el linaje: origen → transformación → consumo.')}</div>` },
    { id: "principios", title: "Principios de Gobierno de Datos", icon: icons.shield, content: `<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-3">${buildPillar(icons.shieldCheck, 'Integridad', 'Un cliente no puede tener dos DNIs distintos; el dato debe ser exacto y completo.')}${buildPillar(icons.database, 'Disponibilidad', 'Datos listos para análisis cuando se necesiten, con SLA definidos.')}${buildPillar(icons.listChecks, 'Calidad', 'Datos correctos, consistentes y útiles para el propósito.')}${buildPillar(icons.lock, 'Seguridad', 'Protección según sensibilidad; cifrado, enmascaramiento y control de accesos.')}${buildPillar(icons.fileSearch, 'Cumplimiento', 'Alineado a regulaciones (SBS, ISO) y políticas internas.')}</div><hr class="my-4 border-neutral-200 dark:border-neutral-800"><h4 class="font-semibold">Relación con otros roles</h4><ul class="list-disc pl-6 text-sm leading-relaxed"><li><strong>Data Owner</strong> (dueño): responsable final del valor y las políticas del dato.</li><li><strong>Data Custodian</strong> (custodio): encargado técnico de la plataforma y la seguridad.</li><li><strong>Data Enabler</strong> (facilitador): habilita el uso (catálogo, democratización, educación de datos).</li></ul>` },
    { id: "reglas-carga", title: "Reglas de Carga de Datos con ejemplos", icon: icons.listChecks, content: `<div class="grid md:grid-cols-2 gap-3 text-sm">${buildCard('Nulidad', 'Campos críticos no pueden quedar vacíos. <em>Ejemplo:</em> DNI no puede ser nulo.')}${buildCard('Totalidad', 'Completar todos los obligatorios. <em>Ejemplo:</em> nombre completo, fecha de nacimiento, tipo de documento.')}${buildCard('Unicidad', 'Evitar duplicados. <em>Ejemplo:</em> mismo DNI no se registra dos veces.')}${buildCard('Consistencia', 'Coherencia entre campos. <em>Ejemplo:</em> si nació en 1990, no puede tener 15 años.')}${buildCard('Formato & tipos', 'Respetar definiciones técnicas. <em>Ejemplo:</em> correo con formato válido.')}${buildCard('Codificación estándar', 'Guardar en UTF-8 sin caracteres inválidos.')}</div>` },
    { id: "datos-criticos", title: "Identificación de Datos Críticos o Sensibles", icon: icons.lock, content: `<div class="grid md:grid-cols-2 gap-3 text-sm">${buildCard('Datos personales', 'Nombres, DNI, correo, teléfono. <em>Ejemplo:</em> no guardar correos en campo "dirección".')}${buildCard('Datos financieros', 'CCI, cuentas, tarjeta. <em>Ejemplo:</em> enmascarar en reportes.')}${buildCard('Datos médicos', 'Diagnósticos, historia clínica. <em>Ejemplo:</em> acceso restringido.')}${buildCard('Datos regulatorios', 'Requeridos por la SBS u organismos de control. <em>Ejemplo:</em> clasificación de riesgo.')}</div><p class="text-sm leading-relaxed">Un <strong>catálogo de criticidad</strong> permite priorizar controles y accesos sobre los datos más sensibles.</p>` },
    { id: "trazabilidad", title: "Trazabilidad de los Datos (Data Lineage)", icon: icons.workflow, content: `<p class="leading-relaxed text-sm">Sigue el rastro del dato desde su origen hasta su consumo. <em>Ejemplo:</em> un número de póliza se captura en un formulario, pasa por ETL y llega a un dashboard de gestión.</p><div class="w-full overflow-x-auto"><svg viewBox="0 0 1100 220" class="w-full min-w-[700px]"><g><rect x="30" y="60" width="200" height="100" rx="16" class="fill-indigo-100 dark:fill-indigo-900/50 stroke-indigo-200 dark:stroke-indigo-800" /><text x="130" y="110" text-anchor="middle" class="fill-current" style="font-size: 14px; font-weight: 600;">Captura</text><text x="130" y="130" text-anchor="middle" class="fill-current" style="font-size: 12px;">Formularios / APIs</text></g><g><line x1="230" y1="110" x2="320" y2="110" stroke="currentColor" stroke-width="2" /><polygon points="320,110 305,103 305,117" class="fill-current" /></g><g><rect x="320" y="45" width="220" height="130" rx="16" class="fill-cyan-100 dark:fill-cyan-900/50 stroke-cyan-200 dark:stroke-cyan-800" /><text x="430" y="95" text-anchor="middle" style="font-size: 14px; font-weight: 600;">Integración / ETL</text><text x="430" y="115" text-anchor="middle" style="font-size: 12px;">Reglas de calidad + catálogo</text></g><g><line x1="540" y1="110" x2="640" y2="110" stroke="currentColor" stroke-width="2" /><polygon points="640,110 625,103 625,117" class="fill-current" /></g><g><rect x="640" y="30" width="190" height="160" rx="16" class="fill-green-100 dark:fill-green-900/50 stroke-green-200 dark:stroke-green-800" /><text x="735" y="95" text-anchor="middle" style="font-size: 14px; font-weight: 600;">Data Warehouse</text><text x="735" y="115" text-anchor="middle" style="font-size: 12px;">Histórico + Metadatos</text></g><g><line x1="830" y1="110" x2="960" y2="110" stroke="currentColor" stroke-width="2" /><polygon points="960,110 945,103 945,117" class="fill-current" /></g><g><rect x="960" y="60" width="110" height="100" rx="16" class="fill-orange-100 dark:fill-orange-900/50 stroke-orange-200 dark:stroke-orange-800" /><text x="1015" y="100" text-anchor="middle" style="font-size: 14px; font-weight: 600;">Reportes</text><text x="1015" y="120" text-anchor="middle" style="font-size: 12px;">Dashboards / BI</text></g></svg></div><div class="text-sm leading-relaxed"><strong>Beneficios:</strong> auditoría, transparencia y cumplimiento normativo.</div>` },
    { id: "reglas-negocio", title: "Reglas de Negocio con ejemplos aplicados", icon: icons.clipboardCheck, content: `<ul class="list-disc pl-6 text-sm leading-relaxed space-y-1"><li>El documento de identidad debe existir en <strong>RENIEC</strong>. <em>Ejemplo:</em> rechazar carga de DNI no válido.</li><li>Validación de relación entre campos. <em>Ejemplo:</em> si el tipo de documento es <strong>RUC</strong>, la nacionalidad debe ser “Peruana”.</li><li>Restricciones de negocio. <em>Ejemplo:</em> un cliente solo puede tener una póliza de cierto tipo vigente al mismo tiempo.</li><li>Umbrales. <em>Ejemplo:</em> si la <strong>prima</strong> supera un umbral, requiere aprobación de supervisor.</li></ul>` },
    { id: "lineamientos", title: "Lineamientos de Gobierno de Datos", icon: icons.shieldCheck, content: `<div class="grid md:grid-cols-2 gap-4"><div class="space-y-2 text-sm"><h4 class="font-semibold">Políticas internas</h4><p>Definir políticas de calidad, seguridad y uso; roles y responsabilidades; procedimientos de alta/baja de datos críticos.</p><h4 class="font-semibold mt-4">Ciclo de vida</h4><div class="grid grid-cols-1 md:grid-cols-5 gap-3">${[{t:"Creación"},{t:"Almacenamiento"},{t:"Uso"},{t:"Archivo"},{t:"Eliminación segura"}].map((s,i)=>`<div class="flex items-center gap-2 p-3 rounded-xl border bg-neutral-50 dark:bg-neutral-900/60 border-neutral-200 dark:border-neutral-800"><span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary text-secondary-foreground text-xs font-bold">${i+1}</span><span class="font-medium">${s.t}</span>${i<4?icons.arrowRight:''}</div>`).join('')}</div><p class="mt-2">Ejemplo: datos de clientes se eliminan después de <strong>10 años</strong> de finalizada la relación contractual, según políticas.</p></div><div class="space-y-2 text-sm"><h4 class="font-semibold">Herramientas de apoyo</h4><ul class="list-disc pl-6"><li><strong>Data Catalog</strong></li><li><strong>Metadata Management</strong></li><li><strong>Data Quality Tools</strong></li></ul>${buildCard('Buenas prácticas', 'Versionar reglas, documentar linaje, automatizar controles y reportes de calidad, y educar a las áreas usuarias.')}</div></div>` },
    { id: "ejemplos", title: "Ejemplos prácticos y ejercicios", icon: icons.table2, content: buildValidableTableHTML() },
    { id: "dia-a-dia", title: "Un Día en la Vida de un Data Steward", icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M12 11v4"/><path d="M12 11a2 2 0 0 0-2-2H8"/><path d="M12 11a2 2 0 0 1 2-2h2"/></svg>`,
      content: `
        <p class="text-sm leading-relaxed">Más allá de la teoría, el rol del Data Steward es eminentemente práctico. A continuación, se describen las actividades y habilidades que definen su quehacer diario.</p>
        <div class="grid md:grid-cols-2 gap-6 mt-4">
          <div>
            <h4 class="font-semibold text-lg">Actividades Clave</h4>
            <ul class="list-disc pl-6 space-y-2 text-sm mt-2">
              <li><strong>Monitorear Dashboards de Calidad:</strong> Revisar diariamente los indicadores de calidad de datos para dominios críticos (clientes, productos) e identificar anomalías o tendencias negativas.</li>
              <li><strong>Investigar y Resolver Incidencias:</strong> Atender tickets o solicitudes de usuarios que reportan datos incorrectos. Implica investigar la causa raíz del problema (ej. un error en un ETL, un fallo en la validación de un formulario).</li>
              <li><strong>Gestionar el Catálogo de Datos:</strong> Enriquecer y mantener el glosario de negocio, documentando nuevas métricas, actualizando definiciones y certificando activos de datos como "fuente de verdad".</li>
              <li><strong>Colaborar con Proyectos:</strong> Participar en reuniones de nuevos proyectos para asegurar que los requerimientos de datos, la calidad y el gobierno se consideren desde el inicio.</li>
              <li><strong>Facilitar la Gobernanza:</strong> Preparar material y participar en los comités de gobierno de datos, ayudando a los Data Owners a tomar decisiones informadas sobre políticas y estándares.</li>
            </ul>
          </div>
          <div>
            <h4 class="font-semibold text-lg">Habilidades Blandas Esenciales</h4>
            <div class="space-y-3 mt-2">
              ${buildPillar(icons.clipboardCheck, 'Comunicación', 'Traducir problemas técnicos complejos a un lenguaje que el negocio pueda entender y viceversa.')}
              ${buildPillar(icons.shield, 'Negociación y Diplomacia', 'Mediar entre departamentos que pueden tener intereses o definiciones de datos conflictivas.')}
              ${buildPillar(icons.fileSearch, 'Pensamiento Analítico', 'Tener la curiosidad y la capacidad de "conectar los puntos" para encontrar la causa raíz de un problema de datos.')}
            </div>
          </div>
        </div>
      `
    },
    { id: "caso-de-estudio", title: "Estudio de Caso: Saneando Datos", icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 2H8.6c-.4 0-.8.2-1.1.5-.3.3-.5.7-.5 1.1V21c0 .6.4 1 1 1h7.8c.6 0 1-.4 1-1V5.4c0-.4-.2-.8-.5-1.1l-3-3z"/><path d="M15.5 2v3.5c0 .3.2.5.5.5h3.5"/><path d="m10.5 17-2-2 2-2"/><path d="m14.5 13 2 2-2 2"/></svg>`,
      content: `
        <p class="text-sm leading-relaxed">Este caso práctico ilustra cómo un Data Steward aborda un problema de negocio real aplicando los principios y herramientas de la gestión de datos.</p>
        <div class="p-4 border rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border-neutral-200 dark:border-neutral-800 mt-4">
          <h4 class="font-semibold text-lg">El Problema: Campaña de Marketing en Riesgo</h4>
          <p class="text-sm mt-1">El departamento de Marketing planea lanzar una campaña de email y SMS para ofrecer un nuevo seguro a 10,000 clientes existentes. Sin embargo, en campañas anteriores, la tasa de rebote de correos fue del 30% y muchos SMS no se pudieron entregar. Marketing acude al equipo de Gobierno de Datos en busca de ayuda. Se le asigna el caso a usted, el Data Steward del dominio "Clientes".</p>
        </div>
        <h4 class="font-semibold text-lg mt-6">El Proceso del Data Steward</h4>
        <ol class="relative border-l border-neutral-200 dark:border-neutral-700 mt-4 space-y-6">
          <li class="ml-6">
            <span class="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-8 ring-white dark:ring-neutral-900 dark:bg-blue-900"><p class="text-sm">1</p></span>
            <h5 class="font-semibold">Perfilado y Diagnóstico</h5>
            <p class="text-sm">Usando una herramienta de Data Quality, perfila la tabla de clientes. Descubre que: 1) 25% de los correos tienen un formato inválido (como 'sin_correo@dominio.com'). 2) 15% de los teléfonos no tienen el prefijo correcto de 9 dígitos. 3) Hay un 5% de clientes duplicados por DNI.</p>
          </li>
          <li class="ml-6">
            <span class="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-8 ring-white dark:ring-neutral-900 dark:bg-blue-900"><p class="text-sm">2</p></span>
            <h5 class="font-semibold">Análisis de Causa Raíz</h5>
            <p class="text-sm">Investiga el linaje de los datos. Descubre que los datos de clientes provienen de dos fuentes: el sistema de ventas web (con validaciones estrictas) y un formulario de carga manual usado por el call center (sin validaciones). La mayoría de los errores provienen de la carga manual.</p>
          </li>
          <li class="ml-6">
            <span class="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-8 ring-white dark:ring-neutral-900 dark:bg-blue-900"><p class="text-sm">3</p></span>
            <h5 class="font-semibold">Plan de Remediación y Gobernanza</h5>
            <p class="text-sm">Presenta sus hallazgos al Data Owner de Clientes. Juntos, definen un plan: 1) Corregir los datos existentes mediante un script de limpieza. 2) Implementar validaciones obligatorias en el formulario del call center. 3) Establecer una regla de negocio en el Catálogo de Datos: "Todo nuevo cliente debe tener un correo y teléfono con formato válido".</p>
          </li>
           <li class="ml-6">
            <span class="absolute flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full -left-3 ring-8 ring-white dark:ring-neutral-900 dark:bg-blue-900"><p class="text-sm">4</p></span>
            <h5 class="font-semibold">Monitoreo y Resultados</h5>
            <p class="text-sm">Una vez implementadas las correcciones, crea un dashboard de calidad de datos para el dominio de Clientes. El dashboard muestra que la validez de correos y teléfonos subió al 98%. Marketing puede ahora lanzar su campaña con una base de datos confiable, mejorando su efectividad y reduciendo costos.</p>
          </li>
        </ol>
      `
    },
    { id: "dama-ejercicios", title: "DAMA en la Práctica: Ejercicios", icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h0a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3Z"/><path d="M6.5 8.5A3 3 0 0 0 8 13h8a3 3 0 0 0 1.5-4.5L14 6Z"/><path d="M14 13h-4a4 4 0 0 0-4 4v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4Z"/></svg>`,
      content: `
        <p class="text-sm leading-relaxed">El framework DAMA-DMBOK es el estándar de la industria para la gestión de datos. Aquí profundizamos en conceptos clave y aplicamos el conocimiento con ejercicios prácticos.</p>

        <h4 class="font-semibold text-lg mt-4">Dimensiones de Calidad de Datos</h4>
        <p class="text-sm">La calidad de datos no es un concepto único. DAMA la descompone en varias dimensiones medibles. Veamos algunas aplicadas a nuestra tabla de ejemplo:</p>
        <ul class="list-disc pl-6 space-y-2 text-sm mt-2">
          <li><strong>Completitud:</strong> ¿Están presentes todos los datos requeridos? <br><em>Ejemplo: La Fila #2 tiene un <code>docNumero</code> vacío. Esto viola la completitud de un campo crítico.</em></li>
          <li><strong>Unicidad:</strong> ¿Hay registros duplicados? <br><em>Ejemplo: Las Filas #1 y #4 tienen el mismo DNI ('12345678'), lo que viola la unicidad si la regla es un DNI por persona.</em></li>
          <li><strong>Validez / Conformidad:</strong> ¿Los datos se ajustan a los formatos o reglas definidas? <br><em>Ejemplo: La Fila #7 tiene un DNI '9999ABCD' que no se conforma al formato de 8 dígitos numéricos. La Fila #2 tiene un correo ('ana@@mail..com') con formato inválido.</em></li>
          <li><strong>Consistencia:</strong> ¿Hay contradicciones entre datos relacionados? <br><em>Ejemplo: La Fila #5 muestra una edad declarada de 15 años, pero la fecha de nacimiento es de 1990. Estos datos son inconsistentes.</em></li>
          <li><strong>Exactitud:</strong> ¿El dato representa correctamente la realidad? <br><em>Ejemplo: Si supiéramos que Juan Pérez (Fila #1) en realidad nació en 1991, el dato '1990-05-10' sería inexacto. La exactitud a menudo requiere una fuente externa de verdad (source of truth).</em></li>
          <li><strong>Puntualidad (Timeliness):</strong> ¿El dato está disponible cuando se necesita? <br><em>Ejemplo: Si una póliza nueva se registra en el sistema una semana después de su firma, podría causar problemas si el cliente tiene un siniestro en ese lapso. Esto sería una falla de puntualidad.</em></li>
        </ul>

        <h4 class="font-semibold text-lg mt-6">Gestión de Metadatos</h4>
        <p class="text-sm">Los metadatos son "datos sobre los datos". Son cruciales para el gobierno de datos, ya que proporcionan contexto y confianza. Un Data Steward es un curador clave de los metadatos.</p>
        <ul class="list-disc pl-6 space-y-2 text-sm mt-2">
            <li><strong>Metadatos de Negocio:</strong> Definen el significado y uso del dato. <em>Ejemplo: La definición de "Estado Póliza" como "Vigente", "Cancelada" o "Expirada".</em></li>
            <li><strong>Metadatos Técnicos:</strong> Describen la estructura del dato. <em>Ejemplo: El campo <code>prima</code> es de tipo numérico (decimal), con una precisión de (10, 2).</em></li>
            <li><strong>Metadatos Operacionales:</strong> Trazabilidad y linaje del dato. <em>Ejemplo: El campo <code>supervisorAprob</code> fue modificado por el usuario 'supervisor01' el día 2024-08-21.</em></li>
        </ul>

        <h4 class="font-semibold text-lg mt-6">Ejercicios de Escenario</h4>
        <div class="space-y-3">
          <div class="p-4 border rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border-neutral-200 dark:border-neutral-800">
            <p class="font-semibold">Escenario 1: Conflicto de Definiciones</p>
            <p class="text-sm mt-1">El equipo de Marketing considera a un cliente como "Activo" si ha comprado en los últimos 12 meses. El equipo de Finanzas lo considera "Activo" solo si no tiene deudas pendientes. Como Data Steward, ¿qué problema identifica y cómo procedería?</p>
            <details class="text-sm mt-2">
              <summary class="cursor-pointer text-blue-600 dark:text-blue-400 hover:underline">Ver Solución</summary>
              <div class="p-2 mt-2 border-t border-neutral-200 dark:border-neutral-700">
                <p><strong>Problema:</strong> Falta de una definición única y gobernada para un término de negocio crítico ("Cliente Activo"). Esto viola la dimensión de <strong>Consistencia</strong> a nivel de toda la organización.</p>
                <p><strong>Procedimiento:</strong></p>
                <ol class="list-decimal pl-5">
                  <li>Documentar ambas definiciones y los stakeholders involucrados.</li>
                  <li>Facilitar una reunión con los Data Owners de Marketing y Finanzas para negociar una definición estándar para toda la empresa.</li>
                  <li>Una vez acordada, registrar la nueva definición oficial en el Glosario de Negocio del Catálogo de Datos.</li>
                  <li>Comunicar la nueva definición a todos los equipos relevantes.</li>
                </ol>
              </div>
            </details>
          </div>
          <div class="p-4 border rounded-lg bg-neutral-50 dark:bg-neutral-900/60 border-neutral-200 dark:border-neutral-800">
            <p class="font-semibold">Escenario 2: Dato Sensible Expuesto</p>
            <p class="text-sm mt-1">Un analista de negocio le informa que un reporte de ventas enviado por correo electrónico incluye el número de tarjeta de crédito completo de los clientes. ¿Qué principio de gobierno de datos se está violando y qué acción inmediata tomaría?</p>
            <details class="text-sm mt-2">
              <summary class="cursor-pointer text-blue-600 dark:text-blue-400 hover:underline">Ver Solución</summary>
              <div class="p-2 mt-2 border-t border-neutral-200 dark:border-neutral-700">
                <p><strong>Principio Violado:</strong> <strong>Seguridad de Datos</strong>. Un dato personal y financiero altamente sensible (PCI) está siendo expuesto en un canal no seguro.</p>
                <p><strong>Acción Inmediata:</strong></p>
                <ol class="list-decimal pl-5">
                  <li>Solicitar al equipo de TI que detenga la distribución de ese reporte inmediatamente.</li>
                  <li>Clasificar el campo "tarjeta" como "Dato Crítico/Sensible" en el catálogo de datos, si no lo estaba ya.</li>
                  <li>Trabajar con el Data Custodian (TI) para aplicar una técnica de enmascaramiento (como la función <code>mask()</code> que usamos en la tabla) al campo de la tarjeta en la fuente del reporte.</li>
                  <li>Asegurarse de que la nueva versión del reporte se distribuya y la antigua se elimine.</li>
                </ol>
              </div>
            </details>
          </div>
        </div>
      `
    },
    { id: "conclusiones", title: "Conclusiones y Recomendaciones", icon: icons.fileSearch, content: `<ul class="list-disc pl-6 text-sm leading-relaxed space-y-1"><li>El Data Steward es el guardián de la <strong>calidad</strong> y la <strong>trazabilidad</strong>.</li><li>Su trabajo evita errores operativos, riesgos regulatorios y pérdidas económicas.</li><li>Recomendación: aplicar validaciones desde la entrada de datos, definir lineamientos claros y fomentar cultura de datos.</li></ul>`},
    { id: "referencias", title: "Referencias Bibliográficas", icon: icons.bookOpen, content: `<ul class="list-disc pl-6 text-sm leading-relaxed"><li><strong>DAMA International</strong> — DAMA-DMBOK: Data Management Body of Knowledge.</li><li><strong>ISO 8000</strong> — Data Quality.</li><li><strong>ISO/IEC 38505</strong> — Gobernanza de Datos.</li><li><strong>Data Governance Institute (DGI)</strong>.</li><li><strong>Experiencia profesional</strong> de Miguel Jonathan Mogrovejo Cárdenas en proyectos de Gobierno de Datos y Calidad de la Información.</li></ul>` },
  ];

  function render() {
    const mainContent = document.getElementById('main-content');
    const sidebarNav = document.getElementById('sidebar-nav');
    if (!mainContent || !sidebarNav) return;

    mainContent.innerHTML = sections.map(s => {
      const subtitleHTML = s.subtitle ? `<p class="mt-1 text-neutral-600 dark:text-neutral-400">${s.subtitle}</p>` : '';
      return `<section id="${s.id}" class="scroll-mt-24">
        <div class="rounded-xl border bg-card text-card-foreground shadow border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/70 backdrop-blur">
          <div class="flex flex-row items-center gap-3 p-6">
            <div class="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800">${s.icon}</div>
            <div>
              <h2 class="text-2xl font-semibold leading-none tracking-tight">${s.title}</h2>
              ${subtitleHTML}
            </div>
          </div>
          <div class="p-6 pt-0 space-y-4">${s.content}</div>
        </div>
      </section>`;
    }).join('');

    sidebarNav.innerHTML = sections.map(s => `<a href="#${s.id}" class="block px-3 py-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900 text-sm">${s.title}</a>`).join('');
  }

  function setupEventListeners() {
    document.getElementById('theme-toggle-btn').addEventListener('click', () => { state.dark = !state.dark; updateTheme(); });
    document.getElementById('print-btn').addEventListener('click', () => window.print());

    // Use event delegation for table controls since they are re-rendered
    document.body.addEventListener('click', (e) => {
        const filtroSwitch = e.target.closest('#filtro-inv');
        const maskSwitch = e.target.closest('#mask');
        const downloadBtn = e.target.closest('#download-csv');

        if (filtroSwitch) {
            state.filtrarInvalidos = !state.filtrarInvalidos;
            render(); // Re-render the whole content to update the table
        }
        if (maskSwitch) {
            state.enmascarar = !state.enmascarar;
            render(); // Re-render
        }
        if (downloadBtn) {
            const headers = Object.keys(initialRows[0]);
            const csvRows = state.rows.map(r => headers.map(h => escapeCSV(r[h])).join(","));
            const csv = [headers.join(",")].concat(csvRows).join("\n");
            const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "muestra_clientes.csv";
            a.click();
            URL.revokeObjectURL(url);
        }
    });
  }

  function updateTheme() {
    const htmlRoot = document.getElementById('html-root');
    const sunIcon = document.getElementById('theme-icon-sun');
    const moonIcon = document.getElementById('theme-icon-moon');
    if (state.dark) {
      htmlRoot.classList.add('dark');
      if(sunIcon) sunIcon.classList.add('hidden');
      if(moonIcon) moonIcon.classList.remove('hidden');
      localStorage.setItem('theme', 'dark');
    } else {
      htmlRoot.classList.remove('dark');
      if(sunIcon) sunIcon.classList.remove('hidden');
      if(moonIcon) moonIcon.classList.add('hidden');
      localStorage.setItem('theme', 'light');
    }
  }

  function init() {
    const savedTheme = localStorage.getItem('theme');
    state.dark = savedTheme === 'dark' || (savedTheme === null && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.getElementById('header-date').textContent += ` — ${fmt.format(new Date())}`;
    document.getElementById('footer-year').textContent = new Date().getFullYear();
    render();
    updateTheme();
    setupEventListeners();
  }

  init();
});
