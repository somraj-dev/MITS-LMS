/**
 * Data-driven registry mapping MITS-LMS inventory SKUs to 3D models.
 *
 * When a real GLB/GLTF model is added under `public/models/`, set `glbUrl`
 * (for example: '/models/esp32-devkit.glb') and document its license in
 * `assetSource`. When `glbUrl` is null, Equipment3DViewer renders the
 * corresponding high-fidelity procedural Three.js hardware assembly.
 */

export const EQUIPMENT_3D_REGISTRY = {
  'SEN-HCSR04': {
    modelKey: 'hcsr04',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.2, 2.2, 4.2],
    cameraTarget: [0, 0.1, 0],
    hasDedicatedModel: true,
    note: 'Dual 40 kHz aluminum ultrasonic transducers with crystal oscillator and 4-pin header.',
  },
  'SEN-IR-MOD': {
    modelKey: 'ir_sensor',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.4, 2.2, 3.6],
    cameraTarget: [0, 0, 0],
    hasDedicatedModel: true,
    note: 'IR emitter/photodiode pair, LM393 comparator IC, trimmer potentiometer, and 3-pin header.',
  },
  'SEN-PIR-501': {
    modelKey: 'pir_hcsr501',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.1, 2.6, 3.6],
    cameraTarget: [0, 0.15, 0],
    hasDedicatedModel: true,
    note: 'Green PCB assembly with translucent Fresnel dome lens.',
  },
  'SEN-DHT11': {
    modelKey: 'dht11',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [2.8, 2.1, 3.8],
    cameraTarget: [0, 0.1, 0],
    hasDedicatedModel: true,
    note: 'Ventilated cyan humidity/temperature sensing housing on carrier PCB.',
  },
  'SEN-MQ2': {
    modelKey: 'mq2',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.4, 2.4, 3.6],
    cameraTarget: [0, 0.15, 0],
    hasDedicatedModel: true,
    note: 'Cylindrical stainless-steel mesh gas chamber mounted on comparator PCB.',
  },
  'SEN-LDR-MOD': {
    modelKey: 'ldr_module',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.3, 2.1, 3.4],
    cameraTarget: [0, 0, 0],
    hasDedicatedModel: true,
    note: 'CdS photoresistor head with LM393 comparator and calibration potentiometer.',
  },
  'ACT-SG90': {
    modelKey: 'sg90_servo',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.2, 2.5, 3.8],
    cameraTarget: [0, 0.15, 0],
    hasDedicatedModel: true,
    note: 'Blue micro servo casing with mounting ears, output horn, and 3-wire PWM lead.',
  },
  'ACT-DC-BO': {
    modelKey: 'dc_bo_motor',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.8, 2.1, 3.8],
    cameraTarget: [0, 0, 0],
    hasDedicatedModel: true,
    note: 'Dual-shaft yellow gearbox with brushed DC motor housing.',
  },
  'ACT-RLY-5V': {
    modelKey: 'relay_2ch',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.6, 2.6, 4.0],
    cameraTarget: [0, 0.15, 0],
    hasDedicatedModel: true,
    note: 'Dual 5V blue electromagnetic relays with screw terminals and control pins.',
  },
  'ACT-BZR-5V': {
    modelKey: 'buzzer_5v',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [2.8, 2.4, 3.2],
    cameraTarget: [0, 0.15, 0],
    hasDedicatedModel: true,
    note: 'Active piezo buzzer cylinder mounted on 3-pin logic driver PCB.',
  },
  'ACT-L298N': {
    modelKey: 'l298n',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.8, 2.8, 4.1],
    cameraTarget: [0, 0.25, 0],
    hasDedicatedModel: true,
    note: 'Dual H-bridge driver with extruded aluminum heatsink, screw blocks, and capacitors.',
  },
  'MCU-ESP32': {
    modelKey: 'esp32',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.6, 2.6, 3.8],
    cameraTarget: [0, 0.05, 0],
    hasDedicatedModel: true,
    note: 'ESP-WROOM-32 RF shield, PCB antenna trace, Micro-USB port, and dual pin headers.',
  },
  'MCU-ARD-UNO': {
    modelKey: 'arduino_uno',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [4.2, 2.8, 4.4],
    cameraTarget: [0, 0.05, 0],
    hasDedicatedModel: true,
    note: 'ATmega328P DIP IC, USB-B port, DC barrel jack, and female header banks.',
  },
  'MCU-RPI-4B': {
    modelKey: 'raspberry_pi_4',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [4.4, 3.0, 4.6],
    cameraTarget: [0, 0.15, 0],
    hasDedicatedModel: true,
    note: 'Quad-core SBC layout with 40-pin GPIO header, Ethernet, USB 3.0/2.0 stacks, and SoC.',
  },
  'OTH-BRD-830': {
    modelKey: 'breadboard',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [4.6, 3.0, 4.8],
    cameraTarget: [0, 0, 0],
    hasDedicatedModel: true,
    note: '830-point solderless prototyping board with dual power rails and center trench.',
  },
  'OTH-RES-KIT': {
    modelKey: 'resistor_kit',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.2, 2.6, 3.6],
    cameraTarget: [0, 0, 0],
    hasDedicatedModel: true,
    note: 'Color-banded 1/4W axial carbon and metal film resistor samples.',
  },
  'OTH-JMP-SET': {
    modelKey: 'jumper_wires',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.8, 2.4, 4.0],
    cameraTarget: [0, 0.1, 0],
    hasDedicatedModel: true,
    note: 'Multi-color DuPont 2.54mm ribbon jumper wires with crimp housings.',
  },
  'OTH-LED-5MM': {
    modelKey: 'led_pack',
    glbUrl: null,
    assetSource: 'Procedural 3D Hardware Model (MITS-LMS Internal)',
    license: 'Internal Project Asset',
    cameraPosition: [3.2, 2.2, 3.8],
    cameraTarget: [0, 0.25, 0],
    hasDedicatedModel: true,
    note: '5mm diffused indicator LEDs showing anode (long) and cathode (short) leads.',
  },
}

/**
 * Returns the 3D registry entry for a component, or a generic fallback entry.
 */
export function getEquipment3DConfig(component) {
  if (component?.sku && EQUIPMENT_3D_REGISTRY[component.sku]) {
    return EQUIPMENT_3D_REGISTRY[component.sku]
  }
  return {
    modelKey: 'generic_pcb',
    glbUrl: null,
    assetSource: 'Generic Procedural Fallback Model',
    license: 'Internal Project Asset',
    cameraPosition: [3.2, 2.2, 3.8],
    cameraTarget: [0, 0, 0],
    hasDedicatedModel: false,
    note: 'Standard electronic module placeholder until a dedicated GLB/GLTF asset is uploaded.',
  }
}

export const SUPPORTED_3D_MODEL_COUNT = Object.keys(EQUIPMENT_3D_REGISTRY).length
