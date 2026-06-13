<div align="center">

# 🎬 YouTube — QA Automation Suite

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

**Automatización E2E del portal web de YouTube.**  
15 casos de prueba · Page Object Model · 100% pass rate

</div>

---

## 📋 Descripción

Proyecto de automatización de pruebas funcionales E2E para **YouTube**. Cubre los módulos de búsqueda, filtros, reproducción de video y navegación por secciones, implementando el patrón **Page Object Model (POM)** para mantener el código organizado y escalable.

---

## 🗂️ Estructura del proyecto

```
youtube-qa-automation/
│
├── tests/
│   └── youtube.spec.ts          # 15 casos de prueba E2E
│
├── pages/                       # Page Object Model
│   ├── HomePage.ts              # Página principal y búsqueda
│   ├── SearchResultsPage.ts     # Resultados y filtros
│   └── VideoPage.ts             # Reproductor de video
│
├── evidencias/                  # Screenshots por caso de prueba
│   ├── TC-001.png
│   └── ...
│
├── playwright.config.ts
├── package.json
└── .gitignore
```

---

## 🧪 Casos de prueba

### Módulo: Búsqueda

| ID | Caso de prueba | Tipo | Estado |
|----|----------------|------|--------|
| TC-001 | Búsqueda básica retorna resultados | Funcional | ✅ |
| TC-002 | Búsqueda vacía no navega a resultados | Negativo | ✅ |
| TC-003 | Filtro "Este año" filtra resultados | Funcional | ✅ |
| TC-005 | Ordenar resultados por fecha de subida | Funcional | ✅ |

### Módulo: Reproducción

| ID | Caso de prueba | Tipo | Estado |
|----|----------------|------|--------|
| TC-004 | Modo cine con tecla T | Funcional | ✅ |
| TC-006 | Clic en video abre reproducción | Funcional | ✅ |
| TC-007 | Título del video es visible | Funcional | ✅ |
| TC-008 | Mutear video con tecla M | Funcional | ✅ |
| TC-009 | Activar subtítulos | Funcional | ✅ |
| TC-010 | Cambiar velocidad de reproducción | Funcional | ✅ |
| TC-011 | Activar modo bucle | Funcional | ✅ |
| TC-012 | Activar pantalla completa | Funcional | ✅ |

### Módulo: Navegación

| ID | Caso de prueba | Tipo | Estado |
|----|----------------|------|--------|
| TC-013 | Navegación a sección Trending | Funcional | ✅ |
| TC-014 | Navegación a sección Música | Funcional | ✅ |
| TC-015 | Navegación a sección Gaming | Funcional | ✅ |

**Total: 15 casos · 15 pasando · 0 fallando · 100% pass rate**

---

## ⚙️ Cómo ejecutar las pruebas

### Pre-requisitos

```bash
node -v   # >= 18.0.0
npm -v    # >= 9.0.0
```

### Instalación

```bash
git clone https://github.com/Brayantorres29/youtube-qa-automation.git
cd youtube-qa-automation
npm install
npx playwright install chromium
```

### Ejecución

```bash
# Todos los tests
npm test

# Con browser visible
npx playwright test --headed

# Un caso específico
npx playwright test -g "TC-001"

# Ver reporte HTML
npx playwright show-report reporte
```

---

## 📊 Resultados

```
Running 15 tests using 1 worker

  ✓ TC-001 - Búsqueda básica retorna resultados        (7.7s)
  ✓ TC-002 - Búsqueda vacía no navega a resultados     (6.3s)
  ✓ TC-003 - Filtro 'Este año' filtra resultados       (11.6s)
  ✓ TC-004 - Modo cine con tecla T                     (11.4s)
  ✓ TC-005 - Ordenar resultados por fecha de subida    (11.7s)
  ✓ TC-006 - Clic en video abre reproducción           (10.5s)
  ✓ TC-007 - Título del video es visible               (10.5s)
  ✓ TC-008 - Mutear video con tecla M                  (11.3s)
  ✓ TC-009 - Activar subtítulos                        (13.2s)
  ✓ TC-010 - Cambiar velocidad de reproducción         (13.3s)
  ✓ TC-011 - Activar modo bucle                        (11.7s)
  ✓ TC-012 - Activar pantalla completa                 (12.9s)
  ✓ TC-013 - Navegación a sección Trending             (8.2s)
  ✓ TC-014 - Navegación a sección Música               (7.5s)
  ✓ TC-015 - Navegación a sección Gaming               (7.1s)

  15 passed (2.6m)
```

| Métrica | Valor |
|---------|-------|
| Total de casos | 15 |
| Pasando | 15 |
| Fallando | 0 |
| Pass rate | **100%** |
| Tiempo de ejecución | ~2.6 min |
| Evidencias | 15 screenshots |

---

## 👨‍💻 Autor

**Brayan Torres**  
QA Analyst · Playwright + TypeScript  
📍 Bogotá, Colombia

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Brayan_Torres-0077B5?style=flat&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/brayan-torres01/)
[![GitHub](https://img.shields.io/badge/GitHub-Brayantorres29-181717?style=flat&logo=github&logoColor=white)](https://github.com/Brayantorres29)
