import { useMemo, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Database,
  ShieldCheck,
  Lock,
  FileSearch,
  Workflow,
  ClipboardCheck,
  Table2,
  BookOpen,
  Printer,
  Moon,
  SunMedium,
  Filter,
  Download,
  ListChecks,
  ArrowRight,
  Shield,
} from "lucide-react";

// ---------- Utilidades ----------
const fmt = new Intl.DateTimeFormat("es-PE", { dateStyle: "long" });

function ageFrom(birthDateStr) {
  const d = new Date(birthDateStr);
  if (isNaN(+d)) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age;
}

function mask(value = "", visible = 4) {
  if (!value) return "";
  const v = String(value);
  return v.length <= visible ? v : "*".repeat(Math.max(0, v.length - visible)) + v.slice(-visible);
}

// ---------- Dataset de ejemplo ----------
const initialRows = [
  {
    id: 1,
    nombre: "Juan Pérez",
    docTipo: "DNI",
    docNumero: "12345678",
    fechaNacimiento: "1990-05-10",
    edadDeclarada: 35,
    correo: "juan.perez@example.com",
    nacionalidad: "Peruana",
    polizaTipo: "Salud",
    estadoPoliza: "Vigente",
    prima: 9500,
    supervisorAprob: false,
    cci: "00212345678901234567",
    tarjeta: "4111111111111111",
  },
  {
    id: 2,
    nombre: "Ana García",
    docTipo: "DNI",
    docNumero: "",
    fechaNacimiento: "1985-12-01",
    edadDeclarada: 39,
    correo: "ana@@mail..com",
    nacionalidad: "Peruana",
    polizaTipo: "Autos",
    estadoPoliza: "Vigente",
    prima: 12000,
    supervisorAprob: false,
    cci: "0020000",
    tarjeta: "5555444433332222",
  },
  {
    id: 3,
    nombre: "Carlos Ruiz",
    docTipo: "RUC",
    docNumero: "20123456789",
    fechaNacimiento: "1990-08-20",
    edadDeclarada: 34,
    correo: "carlos.ruiz@empresa.com",
    nacionalidad: "Extranjera",
    polizaTipo: "Salud",
    estadoPoliza: "Vigente",
    prima: 5000,
    supervisorAprob: false,
    cci: "00212345678901234567",
    tarjeta: "",
  },
  {
    id: 4,
    nombre: "Lucía Torres",
    docTipo: "DNI",
    docNumero: "12345678",
    fechaNacimiento: "2010-03-15",
    edadDeclarada: 35,
    correo: "lucia.torres@example.com",
    nacionalidad: "Peruana",
    polizaTipo: "Salud",
    estadoPoliza: "Vigente",
    prima: 4000,
    supervisorAprob: false,
    cci: "00212345678901234567",
    tarjeta: "4111111111111111",
  },
  {
    id: 5,
    nombre: "María López",
    docTipo: "DNI",
    docNumero: "87654321",
    fechaNacimiento: "1990-01-01",
    edadDeclarada: 15,
    correo: "maria.lopez@example.com",
    nacionalidad: "Peruana",
    polizaTipo: "Salud",
    estadoPoliza: "Vigente",
    prima: 8000,
    supervisorAprob: false,
    cci: "00212345678901234567",
    tarjeta: "",
  },
  {
    id: 6,
    nombre: "Empresa SAC",
    docTipo: "RUC",
    docNumero: "20111111111",
    fechaNacimiento: "1970-01-01",
    edadDeclarada: 55,
    correo: "contacto@empresa.com",
    nacionalidad: "Peruana",
    polizaTipo: "Riesgos",
    estadoPoliza: "Vigente",
    prima: 15000,
    supervisorAprob: true,
    cci: "00212345678901234567",
    tarjeta: "",
  },
  {
    id: 7,
    nombre: "Pedro Gómez",
    docTipo: "DNI",
    docNumero: "9999ABCD",
    fechaNacimiento: "1993-07-07",
    edadDeclarada: 31,
    correo: "pedro.gomez@example.com",
    nacionalidad: "Peruana",
    polizaTipo: "Salud",
    estadoPoliza: "Vigente",
    prima: 3000,
    supervisorAprob: false,
    cci: "",
    tarjeta: "4000123412341234",
  },
];

// ---------- Validaciones (MVP) ----------
function runValidations(rows) {
  const issues = new Map(); // id -> array de mensajes

  const add = (id, key, msg) => {
    if (!issues.has(id)) issues.set(id, []);
    issues.get(id).push({ key, msg });
  };

  const byDoc = new Map();
  rows.forEach((r) => {
    const k = `${r.docTipo}|${r.docNumero}`;
    if (!byDoc.has(k)) byDoc.set(k, []);
    byDoc.get(k).push(r.id);
  });

  const saludByPerson = new Map();
  rows.forEach((r) => {
    const k = `${r.docNumero}|${r.nombre}`;
    if (!saludByPerson.has(k)) saludByPerson.set(k, []);
    if (r.polizaTipo === "Salud" && r.estadoPoliza === "Vigente") {
      saludByPerson.get(k).push(r.id);
    }
  });

  for (const r of rows) {
    // Nulidad & Totalidad (campos críticos)
    const required = ["nombre", "docTipo", "docNumero", "fechaNacimiento", "correo"]; // ejemplo
    for (const f of required) {
      if (!r[f] || String(r[f]).trim() === "") add(r.id, f, `El campo ${f} es obligatorio.`);
    }

    // Unicidad por tipo+documento (excepto vacío)
    if (r.docNumero && byDoc.get(`${r.docTipo}|${r.docNumero}`)?.length > 1) {
      add(r.id, "unicidad", "Documento duplicado (tipo+número).");
    }

    // Formatos de documento
    if (r.docTipo === "DNI" && !/^\d{8}$/.test(r.docNumero || "")) {
      add(r.id, "docNumero", "El DNI debe tener 8 dígitos.");
    }
    if (r.docTipo === "RUC" && !/^\d{11}$/.test(r.docNumero || "")) {
      add(r.id, "docNumero", "El RUC debe tener 11 dígitos.");
    }
    if (r.docTipo === "CE" && !/^[A-Za-z0-9]{8,12}$/.test(r.docNumero || "")) {
      add(r.id, "docNumero", "El CE/Pasaporte debe ser alfanumérico (8-12). ");
    }

    // Formato de correo
    if (r.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(r.correo)) {
      add(r.id, "correo", "Correo con formato inválido.");
    }

    // Consistencia edad vs nacimiento (si se declara edad)
    if (r.edadDeclarada != null) {
      const calc = ageFrom(r.fechaNacimiento);
      if (calc != null && Math.abs(calc - Number(r.edadDeclarada)) > 1) {
        add(r.id, "edad", `Edad declarada (${r.edadDeclarada}) inconsistente con fecha de nacimiento (${calc}).`);
      }
    }

    // Reglas de negocio
    if (r.docTipo === "RUC" && r.nacionalidad !== "Peruana") {
      add(r.id, "reglaRUC", "Si el tipo de documento es RUC, la nacionalidad debe ser 'Peruana'.");
    }
    if (Number(r.prima) > 10000 && !r.supervisorAprob) {
      add(r.id, "prima", "Prima supera el umbral: requiere aprobación de supervisor.");
    }

    // Un solo tipo de póliza Salud vigente por cliente
    const k = `${r.docNumero}|${r.nombre}`;
    if (saludByPerson.get(k)?.length > 1 && r.polizaTipo === "Salud" && r.estadoPoliza === "Vigente") {
      add(r.id, "saludUnica", "Solo una póliza de Salud vigente por cliente.");
    }

    // CCI y tarjeta (ejemplos de datos financieros)
    if (r.cci && !/^\d{20}$/.test(r.cci)) {
      add(r.id, "cci", "CCI con longitud inválida (esperado 20 dígitos).");
    }
  }

  return issues;
}

// ---------- Componentes UI ----------
function Section({ id, icon: Icon, title, children, subtitle }) {
  return (
    <section id={id} className="scroll-mt-24">
      <Card className="border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/70 backdrop-blur">
        <CardHeader className="flex flex-row items-center gap-3">
          <div className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800">
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <CardTitle className="text-2xl">{title}</CardTitle>
            {subtitle && <CardDescription className="mt-1 text-neutral-600 dark:text-neutral-400">{subtitle}</CardDescription>}
          </div>
        </CardHeader>
        <CardContent className="space-y-4">{children}</CardContent>
      </Card>
    </section>
  );
}

function Pillar({ title, desc, icon: Icon }) {
  return (
    <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-gradient-to-b from-white to-neutral-50 dark:from-neutral-900 dark:to-neutral-950">
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-5 h-5" />
        <h4 className="font-semibold">{title}</h4>
      </div>
      <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">{desc}</p>
    </div>
  );
}

function FlowDiagram() {
  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox="0 0 1100 220" className="w-full min-w-[700px]">
        {/* Origen */}
        <g>
          <rect x="30" y="60" width="200" height="100" rx="16" className="fill-[url(#grad1)] stroke-[--tw-border-opacity]" style={{ fill: "#eef2ff" }} />
          <text x="130" y="110" textAnchor="middle" className="fill-current" style={{ fontSize: 14, fontWeight: 600 }}>Captura</text>
          <text x="130" y="130" textAnchor="middle" className="fill-current" style={{ fontSize: 12 }}>Formularios / APIs</text>
        </g>
        {/* Arrow */}
        <g>
          <line x1="230" y1="110" x2="320" y2="110" stroke="currentColor" strokeWidth="2" />
          <polygon points="320,110 305,103 305,117" className="fill-current" />
        </g>
        {/* ETL */}
        <g>
          <rect x="320" y="45" width="220" height="130" rx="16" className="fill-[url(#grad2)]" style={{ fill: "#ecfeff" }} />
          <text x="430" y="95" textAnchor="middle" style={{ fontSize: 14, fontWeight: 600 }}>Integración / ETL</text>
          <text x="430" y="115" textAnchor="middle" style={{ fontSize: 12 }}>Reglas de calidad + catálogo</text>
        </g>
        {/* Arrow */}
        <g>
          <line x1="540" y1="110" x2="640" y2="110" stroke="currentColor" strokeWidth="2" />
          <polygon points="640,110 625,103 625,117" className="fill-current" />
        </g>
        {/* DWH */}
        <g>
          <rect x="640" y="30" width="190" height="160" rx="16" style={{ fill: "#f0fdf4" }} />
          <text x="735" y="95" textAnchor="middle" style={{ fontSize: 14, fontWeight: 600 }}>Data Warehouse</text>
          <text x="735" y="115" textAnchor="middle" style={{ fontSize: 12 }}>Histórico + Metadatos</text>
        </g>
        {/* Arrow */}
        <g>
          <line x1="830" y1="110" x2="960" y2="110" stroke="currentColor" strokeWidth="2" />
          <polygon points="960,110 945,103 945,117" className="fill-current" />
        </g>
        {/* Reportes */}
        <g>
          <rect x="960" y="60" width="110" height="100" rx="16" style={{ fill: "#fff7ed" }} />
          <text x="1015" y="100" textAnchor="middle" style={{ fontSize: 14, fontWeight: 600 }}>Reportes</text>
          <text x="1015" y="120" textAnchor="middle" style={{ fontSize: 12 }}>Dashboards / BI</text>
        </g>
      </svg>
    </div>
  );
}

function LifecycleDiagram() {
  const steps = [
    { t: "Creación" },
    { t: "Almacenamiento" },
    { t: "Uso" },
    { t: "Archivo" },
    { t: "Eliminación segura" },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
      {steps.map((s, i) => (
        <div key={i} className="flex items-center gap-2 p-3 rounded-xl border bg-neutral-50 dark:bg-neutral-900/60 border-neutral-200 dark:border-neutral-800">
          <Badge variant="secondary" className="shrink-0">{i + 1}</Badge>
          <span className="font-medium">{s.t}</span>
          {i < steps.length - 1 && <ArrowRight className="ml-auto w-4 h-4 opacity-60" />}
        </div>
      ))}
    </div>
  );
}

// ---------- Tabla validable ----------
function ValidableTable() {
  const [rows, setRows] = useState(initialRows);
  const [filtrarInvalidos, setFiltrarInvalidos] = useState(false);
  const [enmascarar, setEnmascarar] = useState(true);
  const issues = useMemo(() => runValidations(rows), [rows]);

  const isInvalid = (id) => (issues.get(id)?.length || 0) > 0;

  const visibles = useMemo(() => {
    return rows.filter((r) => (filtrarInvalidos ? isInvalid(r.id) : true));
  }, [rows, filtrarInvalidos, issues]);

  const escapeCSV = (value) => {
    const str = String(value ?? "");
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const downloadCSV = () => {
    const headers = [
      "id",
      "nombre",
      "docTipo",
      "docNumero",
      "fechaNacimiento",
      "edadDeclarada",
      "correo",
      "nacionalidad",
      "polizaTipo",
      "estadoPoliza",
      "prima",
      "supervisorAprob",
      "cci",
      "tarjeta",
    ];
    const csvRows = rows.map((r) =>
      headers.map((h) => escapeCSV(r[h])).join(",")
    );
    const csv = [headers.join(",")].concat(csvRows).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "muestra_clientes.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <Switch id="filtro-inv" checked={filtrarInvalidos} onCheckedChange={setFiltrarInvalidos} />
          <Label htmlFor="filtro-inv" className="cursor-pointer">Mostrar solo inválidos</Label>
          <Filter className="w-4 h-4 opacity-70" />
        </div>
        <div className="flex items-center gap-2">
          <Switch id="mask" checked={enmascarar} onCheckedChange={setEnmascarar} />
          <Label htmlFor="mask" className="cursor-pointer">Enmascarar CCI/Tarjeta (vista de reporte)</Label>
        </div>
        <Button variant="secondary" className="ml-auto" onClick={() => window.print()}>
          <Printer className="w-4 h-4 mr-2" /> Exportar a PDF
        </Button>
        <Button onClick={downloadCSV}>
          <Download className="w-4 h-4 mr-2" /> Descargar CSV de muestra
        </Button>
      </div>

      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Estado</TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Tipo Doc.</TableHead>
              <TableHead>N° Doc.</TableHead>
              <TableHead>Nacimiento</TableHead>
              <TableHead>Edad</TableHead>
              <TableHead>Correo</TableHead>
              <TableHead>Nacionalidad</TableHead>
              <TableHead>Póliza</TableHead>
              <TableHead>Prima</TableHead>
              <TableHead>CCI</TableHead>
              <TableHead>Tarjeta</TableHead>
              <TableHead>Aprob. Sup.</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {visibles.map((r) => {
              const errs = issues.get(r.id) || [];
              return (
                <TableRow key={r.id} className={isInvalid(r.id) ? "bg-red-50/40 dark:bg-red-950/20" : ""}>
                  <TableCell>
                    {isInvalid(r.id) ? (
                      <Badge variant="destructive">Inválido</Badge>
                    ) : (
                      <Badge variant="default">Válido</Badge>
                    )}
                  </TableCell>
                  <TableCell className={errs.find((e) => e.key === "nombre") ? "text-red-700 dark:text-red-300" : ""}>{r.nombre}</TableCell>
                  <TableCell className={errs.find((e) => e.key === "docTipo") ? "text-red-700 dark:text-red-300" : ""}>{r.docTipo}</TableCell>
                  <TableCell className={errs.find((e) => e.key.includes("docNumero")) ? "text-red-700 dark:text-red-300 underline decoration-red-400" : ""}>{r.docNumero || "—"}</TableCell>
                  <TableCell>{r.fechaNacimiento}</TableCell>
                  <TableCell className={errs.find((e) => e.key === "edad") ? "text-red-700 dark:text-red-300" : ""}>{r.edadDeclarada ?? "—"}</TableCell>
                  <TableCell className={errs.find((e) => e.key === "correo") ? "text-red-700 dark:text-red-300 underline decoration-red-400" : ""}>{r.correo}</TableCell>
                  <TableCell className={errs.find((e) => e.key === "reglaRUC") ? "text-red-700 dark:text-red-300" : ""}>{r.nacionalidad}</TableCell>
                  <TableCell className={errs.find((e) => e.key === "saludUnica") ? "text-red-700 dark:text-red-300" : ""}>{r.polizaTipo}</TableCell>
                  <TableCell className={errs.find((e) => e.key === "prima") ? "text-red-700 dark:text-red-300" : ""}>{r.prima.toLocaleString("es-PE", { style: "currency", currency: "PEN" }).replace("S/", "S/ ")}</TableCell>
                  <TableCell className={errs.find((e) => e.key === "cci") ? "text-red-700 dark:text-red-300" : ""}>{enmascarar ? mask(r.cci) : r.cci || "—"}</TableCell>
                  <TableCell>{enmascarar ? mask(r.tarjeta) : r.tarjeta || "—"}</TableCell>
                  <TableCell>{r.supervisorAprob ? <Badge variant="secondary">Sí</Badge> : "No"}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <details className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800">
        <summary className="font-medium">Errores detectados por fila (explicación)</summary>
        <div className="mt-2 space-y-2">
          {rows.map((r) => (
            <div key={r.id}>
              <div className="font-semibold">#{r.id} — {r.nombre}</div>
              <ul className="list-disc pl-6 text-sm">
                {(issues.get(r.id) || []).map((e, idx) => (
                  <li key={idx}>{e.msg}</li>
                ))}
                {!(issues.get(r.id) || []).length && <li>Sin hallazgos.</li>}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}

// ---------- App principal ----------
export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  const sections = [
    { id: "portada", title: "Portada", icon: Database },
    { id: "introduccion", title: "Introducción al rol del Data Steward", icon: BookOpen },
    { id: "principios", title: "Principios de Gobierno de Datos", icon: Shield },
    { id: "reglas-carga", title: "Reglas de Carga de Datos con ejemplos", icon: ListChecks },
    { id: "datos-criticos", title: "Identificación de Datos Críticos o Sensibles", icon: Lock },
    { id: "trazabilidad", title: "Trazabilidad de los Datos (Data Lineage)", icon: Workflow },
    { id: "reglas-negocio", title: "Reglas de Negocio con ejemplos aplicados", icon: ClipboardCheck },
    { id: "lineamientos", title: "Lineamientos de Gobierno de Datos", icon: ShieldCheck },
    { id: "ejemplos", title: "Ejemplos prácticos y ejercicios", icon: Table2 },
    { id: "conclusiones", title: "Conclusiones y Recomendaciones", icon: FileSearch },
    { id: "referencias", title: "Referencias Bibliográficas", icon: BookOpen },
  ];

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white dark:from-black dark:to-neutral-950 text-neutral-900 dark:text-neutral-100">
        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-neutral-200 dark:border-neutral-800 backdrop-blur bg-white/60 dark:bg-neutral-950/60">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
            <Database className="w-5 h-5" />
            <div className="mr-auto">
              <div className="font-semibold leading-tight">Formación de Data Steward</div>
              <div className="text-xs text-neutral-600 dark:text-neutral-400">Guía completa — {fmt.format(new Date())}</div>
            </div>
            <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="secondary" onClick={() => window.print()}>
                    <Printer className="w-4 h-4 mr-2" /> PDF
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Imprimir/guardar en PDF</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" onClick={() => setDark((d) => !d)}>
                    {dark ? <SunMedium className="w-4 h-4 mr-2" /> : <Moon className="w-4 h-4 mr-2" />} Tema
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Cambiar tema claro/oscuro</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </header>

        {/* Layout */}
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
          {/* Sidebar índice */}
          <aside className="hidden lg:block sticky top-20 self-start">
            <Card className="border-neutral-200 dark:border-neutral-800">
              <CardHeader>
                <CardTitle className="text-base">Contenido</CardTitle>
                <CardDescription>Navega por secciones</CardDescription>
              </CardHeader>
              <CardContent className="space-y-1">
                {sections.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="block px-3 py-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900 text-sm">
                    {s.title}
                  </a>
                ))}
              </CardContent>
            </Card>
          </aside>

          {/* Main */}
          <main className="space-y-8">
            {/* Portada */}
            <Section id="portada" icon={Database} title="Formación de Data Steward: Guía Completa para la Gestión, Validación y Gobernanza de Datos" subtitle="Una guía práctica con reglas de carga, validaciones, trazabilidad y lineamientos de Gobierno de Datos.">
              <div className="grid md:grid-cols-3 gap-4 items-center">
                <div className="md:col-span-2 space-y-3">
                  <p className="leading-relaxed">Autor: <span className="font-semibold">Miguel Jonathan Mogrovejo Cárdenas</span>.</p>
                  <p className="leading-relaxed">Presentación profesional y estructurada para organizaciones modernas, con foco en contextos empresariales y aseguradores. Diseño moderno, visualmente atractivo, con íconos, flujos y ejemplos prácticos.</p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="secondary">Calidad de Datos</Badge>
                    <Badge variant="secondary">Trazabilidad</Badge>
                    <Badge variant="secondary">Gobernanza</Badge>
                    <Badge variant="secondary">Seguridad</Badge>
                  </div>
                </div>
                <div className="md:col-span-1">
                  <Card className="h-full border-dashed">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2"><ShieldCheck className="w-4 h-4"/> Beneficio Clave</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm leading-relaxed">
                      Reduce errores operativos y riesgos regulatorios aplicando reglas desde el origen, con trazabilidad extremo a extremo y cultura de datos.
                    </CardContent>
                  </Card>
                </div>
              </div>
            </Section>

            {/* Introducción */}
            <Section id="introduccion" icon={BookOpen} title="Introducción al rol del Data Steward">
              <p className="leading-relaxed">El <strong>Data Steward</strong> es el guardián operativo del dato: define y aplica reglas, monitorea calidad, coordina con dueños y custodios, y asegura que el dato esté disponible, íntegro y seguro para su uso.</p>
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">¿Por qué es clave?</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed">
                    Sustenta decisiones confiables, acelera analítica y evita reprocesos. En contextos regulados, es esencial para cumplimiento y auditoría.
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Ejemplo en aseguradora</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm leading-relaxed">
                    Asegura que datos de <em>pólizas</em> y <em>clientes</em> estén libres de errores para evitar problemas en la atención de <em>siniestros</em>.
                  </CardContent>
                </Card>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                <Pillar icon={ShieldCheck} title="Calidad" desc="Define reglas, valida nulidad/totalidad/unicidad/consistencia y monitorea alertas." />
                <Pillar icon={Lock} title="Seguridad" desc="Clasifica criticidad y restringe accesos (PII, financieros, médicos)." />
                <Pillar icon={FileSearch} title="Trazabilidad" desc="Documenta el linaje: origen → transformación → consumo." />
              </div>
            </Section>

            {/* Principios */}
            <Section id="principios" icon={Shield} title="Principios de Gobierno de Datos">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                <Pillar icon={ShieldCheck} title="Integridad" desc="Un cliente no puede tener dos DNIs distintos; el dato debe ser exacto y completo." />
                <Pillar icon={Database} title="Disponibilidad" desc="Datos listos para análisis cuando se necesiten, con SLA definidos." />
                <Pillar icon={ListChecks} title="Calidad" desc="Datos correctos, consistentes y útiles para el propósito." />
                <Pillar icon={Lock} title="Seguridad" desc="Protección según sensibilidad; cifrado, enmascaramiento y control de accesos." />
                <Pillar icon={FileSearch} title="Cumplimiento" desc="Alineado a regulaciones (SBS, ISO) y políticas internas." />
              </div>
              <Separator />
              <h4 className="font-semibold">Relación con otros roles</h4>
              <ul className="list-disc pl-6 text-sm leading-relaxed">
                <li><strong>Data Owner</strong> (dueño): responsable final del valor y las políticas del dato.</li>
                <li><strong>Data Custodian</strong> (custodio): encargado técnico de la plataforma y la seguridad.</li>
                <li><strong>Data Enabler</strong> (facilitador): habilita el uso (catálogo, democratización, educación de datos).</li>
              </ul>
            </Section>

            {/* Reglas de Carga */}
            <Section id="reglas-carga" icon={ListChecks} title="Reglas de Carga de Datos con ejemplos">
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <Card>
                  <CardHeader><CardTitle className="text-base">Nulidad</CardTitle></CardHeader>
                  <CardContent>Campos críticos no pueden quedar vacíos. <em>Ejemplo:</em> DNI no puede ser nulo.</CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Totalidad</CardTitle></CardHeader>
                  <CardContent>Completar todos los obligatorios. <em>Ejemplo:</em> nombre completo, fecha de nacimiento, tipo de documento.</CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Unicidad</CardTitle></CardHeader>
                  <CardContent>Evitar duplicados. <em>Ejemplo:</em> mismo DNI no se registra dos veces.</CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Consistencia</CardTitle></CardHeader>
                  <CardContent>Coherencia entre campos. <em>Ejemplo:</em> si nació en 1990, no puede tener 15 años.</CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Formato & tipos</CardTitle></CardHeader>
                  <CardContent>Respetar definiciones técnicas. <em>Ejemplo:</em> correo con formato válido.</CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Codificación estándar</CardTitle></CardHeader>
                  <CardContent>Guardar en UTF-8 sin caracteres inválidos.</CardContent>
                </Card>
              </div>
            </Section>

            {/* Datos críticos */}
            <Section id="datos-criticos" icon={Lock} title="Identificación de Datos Críticos o Sensibles">
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <Card>
                  <CardHeader><CardTitle className="text-base">Datos personales</CardTitle></CardHeader>
                  <CardContent>Nombres, DNI, correo, teléfono. <em>Ejemplo:</em> no guardar correos en campo "dirección".</CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Datos financieros</CardTitle></CardHeader>
                  <CardContent>CCI, cuentas, tarjeta. <em>Ejemplo:</em> enmascarar en reportes.</CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Datos médicos</CardTitle></CardHeader>
                  <CardContent>Diagnósticos, historia clínica. <em>Ejemplo:</em> acceso restringido.</CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-base">Datos regulatorios</CardTitle></CardHeader>
                  <CardContent>Requeridos por la SBS u organismos de control. <em>Ejemplo:</em> clasificación de riesgo.</CardContent>
                </Card>
              </div>
              <p className="text-sm leading-relaxed">Un <strong>catálogo de criticidad</strong> permite priorizar controles y accesos sobre los datos más sensibles.</p>
            </Section>

            {/* Trazabilidad */}
            <Section id="trazabilidad" icon={Workflow} title="Trazabilidad de los Datos (Data Lineage)">
              <p className="leading-relaxed text-sm">Sigue el rastro del dato desde su origen hasta su consumo. <em>Ejemplo:</em> un número de póliza se captura en un formulario, pasa por ETL y llega a un dashboard de gestión.</p>
              <FlowDiagram />
              <div className="text-sm leading-relaxed">
                <strong>Beneficios:</strong> auditoría, transparencia y cumplimiento normativo.
              </div>
            </Section>

            {/* Reglas de negocio */}
            <Section id="reglas-negocio" icon={ClipboardCheck} title="Reglas de Negocio con ejemplos aplicados">
              <ul className="list-disc pl-6 text-sm leading-relaxed space-y-1">
                <li>El documento de identidad debe existir en <strong>RENIEC</strong>. <em>Ejemplo:</em> rechazar carga de DNI no válido.</li>
                <li>Validación de relación entre campos. <em>Ejemplo:</em> si el tipo de documento es <strong>RUC</strong>, la nacionalidad debe ser “Peruana”.</li>
                <li>Restricciones de negocio. <em>Ejemplo:</em> un cliente solo puede tener una póliza de cierto tipo vigente al mismo tiempo.</li>
                <li>Umbrales. <em>Ejemplo:</em> si la <strong>prima</strong> supera un umbral, requiere aprobación de supervisor.</li>
              </ul>
            </Section>

            {/* Lineamientos */}
            <Section id="lineamientos" icon={ShieldCheck} title="Lineamientos de Gobierno de Datos">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2 text-sm">
                  <h4 className="font-semibold">Políticas internas</h4>
                  <p>Definir políticas de calidad, seguridad y uso; roles y responsabilidades; procedimientos de alta/baja de datos críticos.</p>
                  <h4 className="font-semibold mt-4">Ciclo de vida</h4>
                  <LifecycleDiagram />
                  <p className="mt-2">Ejemplo: datos de clientes se eliminan después de <strong>10 años</strong> de finalizada la relación contractual, según políticas.</p>
                </div>
                <div className="space-y-2 text-sm">
                  <h4 className="font-semibold">Herramientas de apoyo</h4>
                  <ul className="list-disc pl-6">
                    <li><strong>Data Catalog</strong></li>
                    <li><strong>Metadata Management</strong></li>
                    <li><strong>Data Quality Tools</strong></li>
                  </ul>
                  <Card className="mt-4">
                    <CardHeader>
                      <CardTitle className="text-base">Buenas prácticas</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm leading-relaxed">
                      Versionar reglas, documentar linaje, automatizar controles y reportes de calidad, y educar a las áreas usuarias.
                    </CardContent>
                  </Card>
                </div>
              </div>
            </Section>

            {/* Ejemplos y ejercicios */}
            <Section id="ejemplos" icon={Table2} title="Ejemplos prácticos y ejercicios">
              <p className="text-sm">Analiza la tabla y detecta errores de calidad: correos mal formateados, fechas inconsistentes, DNIs duplicados, reglas de negocio incumplidas.</p>
              <ValidableTable />
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Ejercicio propuesto</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-relaxed">
                  <ol className="list-decimal pl-6 space-y-1">
                    <li>Identifica filas inválidas usando el filtro y explica el motivo.</li>
                    <li>Plantea las correcciones (normaliza documento, valida con RENIEC, solicita aprobación del supervisor, etc.).</li>
                    <li>Propón reglas automáticas para el proceso de carga y un monitoreo periódico.</li>
                  </ol>
                  <p className="mt-2">Caso aseguradora: detección de siniestros con documentos incompletos; el Data Steward asegura corrección de cargas antes del procesamiento.</p>
                </CardContent>
              </Card>
            </Section>

            {/* Conclusiones */}
            <Section id="conclusiones" icon={FileSearch} title="Conclusiones y Recomendaciones">
              <ul className="list-disc pl-6 text-sm leading-relaxed space-y-1">
                <li>El Data Steward es el guardián de la <strong>calidad</strong> y la <strong>trazabilidad</strong>.</li>
                <li>Su trabajo evita errores operativos, riesgos regulatorios y pérdidas económicas.</li>
                <li>Recomendación: aplicar validaciones desde la entrada de datos, definir lineamientos claros y fomentar cultura de datos.</li>
              </ul>
            </Section>

            {/* Referencias */}
            <Section id="referencias" icon={BookOpen} title="Referencias Bibliográficas">
              <ul className="list-disc pl-6 text-sm leading-relaxed">
                <li><strong>DAMA International</strong> — DAMA-DMBOK: Data Management Body of Knowledge.</li>
                <li><strong>ISO 8000</strong> — Data Quality.</li>
                <li><strong>ISO/IEC 38505</strong> — Gobernanza de Datos.</li>
                <li><strong>Data Governance Institute (DGI)</strong>.</li>
                <li><strong>Experiencia profesional</strong> de Miguel Jonathan Mogrovejo Cárdenas en proyectos de Gobierno de Datos y Calidad de la Información.</li>
              </ul>
            </Section>

            <footer className="py-8 text-center text-xs text-neutral-500">
              © {new Date().getFullYear()} Miguel Jonathan Mogrovejo Cárdenas — Formación de Data Steward
            </footer>
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
