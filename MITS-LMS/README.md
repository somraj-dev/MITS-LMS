# MITS-LMS — IoT Laboratory Management System

**Madhav Institute of Technology & Science, Gwalior**  
**Department of Internet of Things**

MITS-LMS is an institutional Laboratory Management System built with React, Vite, Tailwind CSS v4, Lucide React, and Three.js (React Three Fiber) for managing hardware inventory, borrowing workflows, faculty/student records, and interactive 3D IoT equipment inspection.

> **Note:** This application runs in demo mode using client-side mock data persisted in `localStorage`.

---

## Setup & Scripts

```bash
npm install
npm run dev      # Start local development server
npm run lint     # Run oxlint across the codebase
npm run build    # Build production bundle
npm run preview  # Preview the built production bundle
```

---

## Design System

All pages share one centralized light institutional theme defined in `src/index.css`:

| Token | Value | Usage |
| --- | --- | --- |
| `--color-primary` | `#172B4D` | Sidebar, primary buttons, headings |
| `--color-secondary` | `#244B73` | Active navigation, secondary accents |
| `--color-background` | `#F5F6F8` | Page background across all portals |
| `--color-surface` | `#FFFFFF` | Cards, tables, modals, top bar |
| `--color-text` | `#202A36` | Primary body text |
| `--color-muted` | `#667085` | Secondary text, metadata, labels |
| `--color-border` | `#E3E7ED` | Structural dividers and card borders |
| `--color-success` | `#23845B` | Available / active states |
| `--color-warning` | `#B7791F` | Low stock / pending states |
| `--color-danger` | `#C44747` | Out of stock / rejected / overdue |

Typography uses `Inter` loaded in `index.html` with system UI fallbacks.

---

## Interactive 3D Equipment Visualization

The Component Details page (`/admin/components/:id`, `/faculty/components/:id`, `/student/components/:id`) includes a lazy-loaded `Equipment3DViewer` built with Three.js, `@react-three/fiber`, and `@react-three/drei`:

- 360-degree drag rotation & scroll/pinch zoom
- Pause / auto-rotate toggle
- Reset camera button
- Fullscreen toggle
- Neutral studio lighting and laboratory backdrop (`#F2F4F7`)
- Code-split dynamic import (`Equipment3DCanvas`) so the 3D engine only loads when viewing equipment details
- Graceful `ErrorBoundary` and reference-image fallback if WebGL is unavailable

### Adding a New 3D Equipment Model

1. Open `src/data/equipment3dRegistry.js`.
2. Add an entry keyed by the component's `sku` (e.g. `'SEN-BMP280'`).
3. If you have a licensed `.glb` or `.gltf` asset:
   - Place the file in `public/models/` (e.g. `public/models/bmp280.glb`).
   - Set `glbUrl: '/models/bmp280.glb'`.
   - Record its origin and license in `assetSource` and `license`.
4. If no GLB/GLTF asset is available yet, leave `glbUrl: null` and add a matching procedural Three.js hardware assembly in `src/components/equipment3d/ProceduralHardwareModels.jsx`, then register its `modelKey` in `MODEL_MAP`.

---

## Supported Procedural 3D Models (18 Inventory SKUs)

- **Sensors:** `SEN-HCSR04`, `SEN-IR-MOD`, `SEN-PIR-501`, `SEN-DHT11`, `SEN-MQ2`, `SEN-LDR-MOD`
- **Actuators:** `ACT-SG90`, `ACT-DC-BO`, `ACT-RLY-5V`, `ACT-BZR-5V`, `ACT-L298N`
- **Microcontrollers:** `MCU-ESP32`, `MCU-ARD-UNO`, `MCU-RPI-4B`
- **Other Components:** `OTH-BRD-830`, `OTH-RES-KIT`, `OTH-JMP-SET`, `OTH-LED-5MM`

All remaining or newly added custom equipment items automatically fall back to a clearly labeled generic procedural module until a dedicated model is registered.
