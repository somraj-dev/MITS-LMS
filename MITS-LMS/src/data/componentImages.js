/**
 * Clean, lightweight inline SVG hardware illustrations (as persistent Data URIs)
 * for default IoT Department components.
 */

function toSvgDataUri(svgMarkup) {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup)}`
}

function buildCardSvg({ badge, bodyMarkup }) {
  return toSvgDataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" width="400" height="260">
      <rect width="400" height="260" fill="#f3f5f8"/>
      <g opacity="0.55" stroke="#dde3eb" stroke-width="1" fill="none">
        <line x1="0" y1="65" x2="400" y2="65"/>
        <line x1="0" y1="130" x2="400" y2="130"/>
        <line x1="0" y1="195" x2="400" y2="195"/>
        <line x1="100" y1="0" x2="100" y2="260"/>
        <line x1="200" y1="0" x2="200" y2="260"/>
        <line x1="300" y1="0" x2="300" y2="260"/>
      </g>
      <g transform="translate(0,6)">
        ${bodyMarkup}
      </g>
      <rect x="14" y="14" rx="4" ry="4" width="114" height="22" fill="#172b4d"/>
      <text x="71" y="29" text-anchor="middle" font-family="Inter,system-ui,Segoe UI,sans-serif" font-size="10" font-weight="600" letter-spacing="0.4" fill="#ffffff">${badge}</text>
    </svg>`,
  )
}

export const DEFAULT_COMPONENT_IMAGES = {
  'SEN-HCSR04': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'HC-SR04 SENSOR',
    accent: '#0284c7',
    bodyMarkup: `
      <rect x="95" y="72" width="210" height="106" rx="10" fill="#1d4ed8" stroke="#60a5fa" stroke-width="3"/>
      <circle cx="152" cy="125" r="34" fill="#cbd5e1" stroke="#475569" stroke-width="4"/>
      <circle cx="152" cy="125" r="22" fill="#1e293b"/>
      <circle cx="248" cy="125" r="34" fill="#cbd5e1" stroke="#475569" stroke-width="4"/>
      <circle cx="248" cy="125" r="22" fill="#1e293b"/>
      <rect x="184" y="84" width="32" height="12" rx="4" fill="#94a3b8"/>
      <g fill="#fbbf24">
        <rect x="175" y="178" width="5" height="30" rx="2"/>
        <rect x="191" y="178" width="5" height="30" rx="2"/>
        <rect x="207" y="178" width="5" height="30" rx="2"/>
        <rect x="223" y="178" width="5" height="30" rx="2"/>
      </g>`,
  }),
  'SEN-IR-MOD': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'IR SENSOR',
    accent: '#0284c7',
    bodyMarkup: `
      <rect x="115" y="82" width="170" height="92" rx="8" fill="#1d4ed8" stroke="#60a5fa" stroke-width="2.5"/>
      <circle cx="145" cy="108" r="12" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>
      <circle cx="145" cy="144" r="12" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
      <rect x="195" y="102" width="44" height="44" rx="4" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2"/>
      <circle cx="217" cy="124" r="9" fill="#f8fafc"/>
      <g fill="#fbbf24">
        <rect x="285" y="106" width="24" height="5" rx="2"/>
        <rect x="285" y="124" width="24" height="5" rx="2"/>
        <rect x="285" y="142" width="24" height="5" rx="2"/>
      </g>`,
  }),
  'SEN-PIR-501': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'PIR HC-SR501',
    accent: '#0284c7',
    bodyMarkup: `
      <rect x="118" y="82" width="164" height="104" rx="10" fill="#15803d" stroke="#86efac" stroke-width="2.5"/>
      <circle cx="200" cy="134" r="46" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
      <circle cx="200" cy="134" r="32" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>`,
  }),
  'SEN-DHT11': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'DHT11 MODULE',
    accent: '#0284c7',
    bodyMarkup: `
      <rect x="136" y="70" width="128" height="114" rx="8" fill="#0284c7" stroke="#7dd3fc" stroke-width="3"/>
      <g stroke="#e0f2fe" stroke-width="2" opacity="0.65">
        <line x1="154" y1="92" x2="246" y2="92"/>
        <line x1="154" y1="110" x2="246" y2="110"/>
        <line x1="154" y1="128" x2="246" y2="128"/>
        <line x1="154" y1="146" x2="246" y2="146"/>
      </g>
      <g fill="#fbbf24">
        <rect x="172" y="184" width="6" height="28" rx="2"/>
        <rect x="197" y="184" width="6" height="28" rx="2"/>
        <rect x="222" y="184" width="6" height="28" rx="2"/>
      </g>`,
  }),
  'SEN-MQ2': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'MQ-2 GAS',
    accent: '#0284c7',
    bodyMarkup: `
      <rect x="112" y="88" width="176" height="86" rx="8" fill="#b91c1c" stroke="#fca5a5" stroke-width="2.5"/>
      <circle cx="176" cy="131" r="32" fill="#94a3b8" stroke="#e2e8f0" stroke-width="3"/>
      <circle cx="176" cy="131" r="22" fill="#475569"/>
      <rect x="234" y="108" width="32" height="44" rx="4" fill="#0284c7"/>`,
  }),
  'SEN-LDR-MOD': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'LDR SENSOR',
    accent: '#0284c7',
    bodyMarkup: `
      <rect x="122" y="86" width="156" height="88" rx="8" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2.5"/>
      <circle cx="164" cy="130" r="24" fill="#fed7aa" stroke="#fb923c" stroke-width="3"/>
      <path d="M148 130 Q156 118 164 130 T180 130" fill="none" stroke="#c2410c" stroke-width="3"/>
      <rect x="212" y="108" width="36" height="44" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="2"/>`,
  }),
  'ACT-SG90': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'SG90 SERVO',
    accent: '#4f46e5',
    bodyMarkup: `
      <rect x="135" y="92" width="130" height="96" rx="8" fill="#2563eb" stroke="#93c5fd" stroke-width="3"/>
      <rect x="115" y="114" width="170" height="16" rx="4" fill="#1d4ed8"/>
      <circle cx="174" cy="84" r="22" fill="#1e40af" stroke="#93c5fd" stroke-width="2.5"/>
      <rect x="136" y="64" width="76" height="14" rx="7" fill="#f8fafc"/>
      <circle cx="174" cy="71" r="6" fill="#64748b"/>`,
  }),
  'ACT-DC-BO': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'DC BO MOTOR',
    accent: '#4f46e5',
    bodyMarkup: `
      <rect x="108" y="98" width="128" height="66" rx="8" fill="#eab308" stroke="#fef08a" stroke-width="3"/>
      <rect x="236" y="106" width="54" height="50" rx="10" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/>
      <rect x="128" y="72" width="16" height="118" rx="4" fill="#f8fafc"/>`,
  }),
  'ACT-RLY-5V': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: '5V RELAY',
    accent: '#4f46e5',
    bodyMarkup: `
      <rect x="104" y="76" width="192" height="108" rx="8" fill="#1e293b" stroke="#60a5fa" stroke-width="2.5"/>
      <rect x="124" y="94" width="68" height="72" rx="5" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>
      <rect x="208" y="94" width="68" height="72" rx="5" fill="#0284c7" stroke="#bae6fd" stroke-width="2"/>`,
  }),
  'ACT-BZR-5V': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'BUZZER 5V',
    accent: '#4f46e5',
    bodyMarkup: `
      <rect x="124" y="88" width="152" height="86" rx="8" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2.5"/>
      <circle cx="200" cy="131" r="32" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
      <circle cx="200" cy="131" r="8" fill="#cbd5e1"/>`,
  }),
  'ACT-L298N': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'L298N DRIVER',
    accent: '#4f46e5',
    bodyMarkup: `
      <rect x="115" y="72" width="170" height="118" rx="8" fill="#b91c1c" stroke="#fca5a5" stroke-width="2.5"/>
      <rect x="165" y="84" width="70" height="44" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
      <rect x="130" y="142" width="38" height="24" rx="3" fill="#2563eb"/>
      <rect x="232" y="142" width="38" height="24" rx="3" fill="#2563eb"/>`,
  }),
  'MCU-ESP32': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'ESP32 DEVKIT',
    accent: '#0f766e',
    bodyMarkup: `
      <rect x="108" y="72" width="184" height="116" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
      <rect x="136" y="92" width="90" height="76" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
      <text x="181" y="135" text-anchor="middle" font-family="monospace" font-size="15" font-weight="700" fill="#0f172a">ESP32</text>
      <rect x="252" y="114" width="34" height="32" rx="3" fill="#94a3b8"/>`,
  }),
  'MCU-ARD-UNO': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'ARDUINO UNO',
    accent: '#0f766e',
    bodyMarkup: `
      <rect x="96" y="70" width="208" height="122" rx="8" fill="#0f766e" stroke="#5eead4" stroke-width="3"/>
      <rect x="104" y="88" width="28" height="34" rx="3" fill="#cbd5e1"/>
      <rect x="158" y="114" width="110" height="26" rx="3" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="104" y="144" width="26" height="26" rx="3" fill="#0f172a"/>`,
  }),
  'MCU-RPI-4B': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'RASPBERRY PI 4',
    accent: '#0f766e',
    bodyMarkup: `
      <rect x="98" y="72" width="204" height="118" rx="8" fill="#15803d" stroke="#86efac" stroke-width="3"/>
      <rect x="112" y="80" width="128" height="16" rx="2" fill="#0f172a"/>
      <rect x="158" y="116" width="44" height="44" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>
      <rect x="256" y="86" width="42" height="36" rx="3" fill="#cbd5e1"/>
      <rect x="256" y="134" width="42" height="36" rx="3" fill="#cbd5e1"/>`,
  }),
  'OTH-BRD-830': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'BREADBOARD',
    accent: '#475569',
    bodyMarkup: `
      <rect x="86" y="82" width="228" height="96" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
      <line x1="98" y1="96" x2="302" y2="96" stroke="#ef4444" stroke-width="2"/>
      <line x1="98" y1="164" x2="302" y2="164" stroke="#3b82f6" stroke-width="2"/>
      <rect x="98" y="126" width="204" height="8" rx="2" fill="#cbd5e1"/>`,
  }),
  'OTH-RES-KIT': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'RESISTOR KIT',
    accent: '#475569',
    bodyMarkup: `
      <line x1="88" y1="112" x2="312" y2="112" stroke="#cbd5e1" stroke-width="4"/>
      <rect x="148" y="96" width="104" height="32" rx="12" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
      <rect x="166" y="96" width="10" height="32" fill="#7c2d12"/>
      <rect x="188" y="96" width="10" height="32" fill="#dc2626"/>
      <rect x="210" y="96" width="10" height="32" fill="#d97706"/>
      <line x1="88" y1="158" x2="312" y2="158" stroke="#cbd5e1" stroke-width="4"/>
      <rect x="148" y="142" width="104" height="32" rx="12" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>`,
  }),
  'OTH-JMP-SET': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: 'JUMPER WIRES',
    accent: '#475569',
    bodyMarkup: `
      <path d="M98 166 C135 80, 265 80, 302 166" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
      <path d="M116 166 C148 96, 252 96, 284 166" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round"/>
      <path d="M134 166 C160 112, 240 112, 266 166" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/>
      <path d="M152 166 C172 128, 228 128, 248 166" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>`,
  }),
  'OTH-LED-5MM': buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: '5MM LED PACK',
    accent: '#475569',
    bodyMarkup: `
      <g>
        <path d="M126 146 V112 A18 18 0 0 1 162 112 V146 Z" fill="#ef4444"/>
        <path d="M182 146 V112 A18 18 0 0 1 218 112 V146 Z" fill="#22c55e"/>
        <path d="M238 146 V112 A18 18 0 0 1 274 112 V146 Z" fill="#3b82f6"/>
        <rect x="136" y="146" width="4" height="36" fill="#cbd5e1"/>
        <rect x="148" y="146" width="4" height="28" fill="#cbd5e1"/>
        <rect x="192" y="146" width="4" height="36" fill="#cbd5e1"/>
        <rect x="204" y="146" width="4" height="28" fill="#cbd5e1"/>
        <rect x="248" y="146" width="4" height="36" fill="#cbd5e1"/>
        <rect x="260" y="146" width="4" height="28" fill="#cbd5e1"/>
      </g>`,
  }),
}

export function getDefaultCategoryImage(category) {
  const badgeMap = {
    Sensors: 'IOT SENSOR',
    Actuators: 'IOT ACTUATOR',
    Microcontrollers: 'IOT MCU',
    'Other Components': 'IOT HARDWARE',
  }
  const accentMap = {
    Sensors: '#0284c7',
    Actuators: '#4f46e5',
    Microcontrollers: '#0f766e',
    'Other Components': '#475569',
  }
  return buildCardSvg({
    bgTop: '#1e293b',
    bgBottom: '#0f172a',
    badge: badgeMap[category] ?? 'IOT COMPONENT',
    accent: accentMap[category] ?? '#0284c7',
    bodyMarkup: `
      <rect x="135" y="76" width="130" height="108" rx="10" fill="#2563eb" opacity="0.28" stroke="#60a5fa" stroke-width="2.5"/>
      <rect x="165" y="102" width="70" height="56" rx="6" fill="#38bdf8" opacity="0.35" stroke="#bae6fd" stroke-width="2"/>`,
  })
}

export function resolveComponentImage(component) {
  if (component?.image) return component.image
  if (component?.sku && DEFAULT_COMPONENT_IMAGES[component.sku]) {
    return DEFAULT_COMPONENT_IMAGES[component.sku]
  }
  return getDefaultCategoryImage(component?.category)
}
