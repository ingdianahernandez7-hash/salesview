# CURSOR — Monorepo SalesView + organizar.py

## SalesView

Dashboard interno de métricas de ventas (React + Vite). Datos mockeados en JSON, sin backend.

### Requisitos
- Node.js 18+
- npm

### Ejecutar

```bash
cd salesview
npm install
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

### Build de producción

```bash
cd salesview
npm run build
npm run preview
```

### Estructura

- `salesview/data/` — `sales.json`, `team.json`, `config.json`
- `salesview/src/components/` — Header, PeriodFilter, KPICards, SalesTable, CategoryBreakdown
- `salesview/src/utils/` — Cálculos y formateo

---

## organizar.py

Script CLI en Python (solo librería estándar) que organiza archivos de una carpeta en subcarpetas por tipo de extensión.

### Uso

```bash
python organizar.py /ruta/a/carpeta
```

Ejemplo:

```bash
python organizar.py ~/Downloads
```

### Comportamiento
- Solo procesa archivos en el nivel superior de la carpeta indicada
- Ignora archivos ocultos (`.`) y subcarpetas existentes
- No borra ni sobrescribe archivos; en caso de conflicto renombra (`foto(1).jpg`)
- Muestra un resumen al finalizar

### Categorías
Imagenes, Documentos, Videos, Audio, Codigo, Comprimidos, Otros
