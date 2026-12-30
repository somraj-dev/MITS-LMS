/* eslint-disable react/no-unknown-property */
import { useMemo } from 'react'

/**
 * Shared reusable gold pin header strip for PCB modules.
 */
function PinHeader({ count = 4, position = [0, 0, 0], rotation = [0, 0, 0], spacing = 0.18 }) {
  const offsets = useMemo(() => {
    const start = -((count - 1) * spacing) / 2
    return Array.from({ length: count }, (_, i) => start + i * spacing)
  }, [count, spacing])

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.08, 0]} castShadow>
        <boxGeometry args={[count * spacing + 0.06, 0.14, 0.16]} />
        <meshStandardMaterial color="#1f242b" roughness={0.65} metalness={0.05} />
      </mesh>
      {offsets.map((x) => (
        <mesh key={x} position={[x, 0.24, 0]} castShadow>
          <boxGeometry args={[0.04, 0.36, 0.04]} />
          <meshStandardMaterial color="#d4af37" roughness={0.25} metalness={0.85} />
        </mesh>
      ))}
    </group>
  )
}

/**
 * Mounting hole collar ring for realistic PCB corners.
 */
function MountingHole({ position }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[0.055, 0.1, 20]} />
      <meshStandardMaterial color="#d4af37" roughness={0.3} metalness={0.8} />
    </mesh>
  )
}

function HcSr04Model() {
  return (
    <group position={[0, 0.1, 0]}>
      {/* Blue PCB */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.12, 1.35]} />
        <meshStandardMaterial color="#1c4f91" roughness={0.45} metalness={0.12} />
      </mesh>
      <MountingHole position={[-1.24, 0.063, -0.52]} />
      <MountingHole position={[1.24, 0.063, -0.52]} />
      <MountingHole position={[-1.24, 0.063, 0.52]} />
      <MountingHole position={[1.24, 0.063, 0.52]} />

      {/* Dual Ultrasonic Transducer Cans */}
      {[-0.78, 0.78].map((x) => (
        <group key={x} position={[x, 0.38, -0.02]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.52, 0.52, 0.68, 36]} />
            <meshStandardMaterial color="#c8ced6" roughness={0.22} metalness={0.82} />
          </mesh>
          <mesh position={[0, 0.345, 0]} castShadow>
            <cylinderGeometry args={[0.45, 0.45, 0.04, 32]} />
            <meshStandardMaterial color="#3c434d" roughness={0.7} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.37, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.02, 24]} />
            <meshStandardMaterial color="#a6adb8" roughness={0.35} metalness={0.75} />
          </mesh>
        </group>
      ))}

      {/* Center Crystal Oscillator */}
      <mesh position={[0, 0.14, -0.36]} castShadow>
        <boxGeometry args={[0.54, 0.16, 0.24]} />
        <meshStandardMaterial color="#d2d7de" roughness={0.22} metalness={0.88} />
      </mesh>

      {/* SMD supporting chips */}
      <mesh position={[0, 0.09, 0.15]} castShadow>
        <boxGeometry args={[0.26, 0.06, 0.16]} />
        <meshStandardMaterial color="#1f2329" roughness={0.5} metalness={0.1} />
      </mesh>

      {/* 4-pin header (VCC, TRIG, ECHO, GND) */}
      <PinHeader count={4} position={[0, -0.06, 0.64]} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  )
}

function IrSensorModel() {
  return (
    <group>
      {/* Blue PCB */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.1, 1.05]} />
        <meshStandardMaterial color="#1c4f91" roughness={0.45} metalness={0.1} />
      </mesh>

      {/* IR Transmitter (clear) & Receiver (dark) */}
      <group position={[-1.08, 0.14, -0.22]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.42, 20]} />
          <meshStandardMaterial color="#dbe4ee" roughness={0.15} metalness={0.1} transparent opacity={0.82} />
        </mesh>
        <mesh position={[0, 0.21, 0]}>
          <sphereGeometry args={[0.14, 20, 16]} />
          <meshStandardMaterial color="#eef3f8" roughness={0.15} transparent opacity={0.82} />
        </mesh>
      </group>
      <group position={[-1.08, 0.14, 0.22]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.14, 0.14, 0.42, 20]} />
          <meshStandardMaterial color="#191d24" roughness={0.2} metalness={0.15} />
        </mesh>
        <mesh position={[0, 0.21, 0]}>
          <sphereGeometry args={[0.14, 20, 16]} />
          <meshStandardMaterial color="#191d24" roughness={0.2} metalness={0.15} />
        </mesh>
      </group>

      {/* Blue Trimmer Potentiometer */}
      <mesh position={[-0.25, 0.24, 0]} castShadow>
        <boxGeometry args={[0.52, 0.4, 0.52]} />
        <meshStandardMaterial color="#2563a8" roughness={0.45} />
      </mesh>
      <mesh position={[-0.25, 0.45, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 0.04, 20]} />
        <meshStandardMaterial color="#d4af37" roughness={0.3} metalness={0.75} />
      </mesh>

      {/* LM393 Comparator IC */}
      <mesh position={[0.42, 0.1, 0]} castShadow>
        <boxGeometry args={[0.38, 0.12, 0.34]} />
        <meshStandardMaterial color="#1e2228" roughness={0.5} />
      </mesh>

      {/* Status LEDs */}
      <mesh position={[0.68, 0.09, -0.26]}>
        <boxGeometry args={[0.12, 0.08, 0.08]} />
        <meshStandardMaterial color="#2d9d62" roughness={0.3} />
      </mesh>
      <mesh position={[0.68, 0.09, 0.26]}>
        <boxGeometry args={[0.12, 0.08, 0.08]} />
        <meshStandardMaterial color="#c44747" roughness={0.3} />
      </mesh>

      {/* 3-pin Header */}
      <PinHeader count={3} position={[1.05, 0.02, 0]} rotation={[0, 0, -Math.PI / 2]} />
    </group>
  )
}

function PirHcSr501Model() {
  return (
    <group>
      {/* Green PCB */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.12, 1.6]} />
        <meshStandardMaterial color="#1f6f43" roughness={0.45} metalness={0.08} />
      </mesh>
      <MountingHole position={[-0.88, 0.063, -0.62]} />
      <MountingHole position={[0.88, 0.063, 0.62]} />

      {/* Fresnel White Dome Base */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.1, 1.45]} />
        <meshStandardMaterial color="#e8edf2" roughness={0.4} />
      </mesh>
      {/* Fresnel Dome Hemisphere */}
      <mesh position={[0, 0.14, 0]} castShadow>
        <sphereGeometry args={[0.68, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#f5f7fa" roughness={0.28} metalness={0.02} />
      </mesh>
      {/* Subtle faceted rim ring */}
      <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.68, 0.03, 12, 32]} />
        <meshStandardMaterial color="#d2dae3" roughness={0.5} />
      </mesh>

      {/* Underside 3-pin header */}
      <PinHeader count={3} position={[0, -0.06, 0]} rotation={[Math.PI, 0, 0]} />
    </group>
  )
}

function Dht11Model() {
  return (
    <group position={[0, 0.2, 0]}>
      {/* PCB carrier */}
      <mesh position={[0, -0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.1, 2.05]} />
        <meshStandardMaterial color="#1e4b84" roughness={0.45} />
      </mesh>
      {/* Iconic Cyan Housing */}
      <mesh position={[0, 0.18, -0.2]} castShadow receiveShadow>
        <boxGeometry args={[1.18, 0.62, 1.32]} />
        <meshStandardMaterial color="#1b8bb4" roughness={0.38} metalness={0.05} />
      </mesh>
      {/* Ventilation grid ribs */}
      {[-0.4, -0.15, 0.1, 0.35].map((z) => (
        <mesh key={z} position={[0, 0.5, z - 0.2]} castShadow>
          <boxGeometry args={[0.98, 0.03, 0.08]} />
          <meshStandardMaterial color="#0f5f7d" roughness={0.6} />
        </mesh>
      ))}
      {/* Pull-up resistor */}
      <mesh position={[0, -0.1, 0.64]} castShadow>
        <boxGeometry args={[0.26, 0.08, 0.12]} />
        <meshStandardMaterial color="#232830" roughness={0.5} />
      </mesh>
      {/* 3-pin header */}
      <PinHeader count={3} position={[0, -0.18, 1.0]} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  )
}

function Mq2Model() {
  return (
    <group>
      {/* Carrier PCB */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.12, 1.45]} />
        <meshStandardMaterial color="#8f2424" roughness={0.48} metalness={0.08} />
      </mesh>
      {/* Gas Sensor Base */}
      <mesh position={[-0.45, 0.18, 0]} castShadow>
        <cylinderGeometry args={[0.58, 0.58, 0.26, 32]} />
        <meshStandardMaterial color="#20242a" roughness={0.6} />
      </mesh>
      {/* Retaining Steel Ring */}
      <mesh position={[-0.45, 0.31, 0]} castShadow>
        <cylinderGeometry args={[0.56, 0.56, 0.08, 32]} />
        <meshStandardMaterial color="#b4bcc7" roughness={0.25} metalness={0.85} />
      </mesh>
      {/* Stainless Mesh Chamber */}
      <mesh position={[-0.45, 0.62, 0]} castShadow>
        <cylinderGeometry args={[0.48, 0.52, 0.58, 32]} />
        <meshStandardMaterial color="#9aa4b2" roughness={0.42} metalness={0.82} />
      </mesh>
      {/* Top crimped cap */}
      <mesh position={[-0.45, 0.91, 0]}>
        <torusGeometry args={[0.46, 0.035, 12, 32]} />
        <meshStandardMaterial color="#c4ccd6" roughness={0.25} metalness={0.9} />
      </mesh>
      {/* Trimmer Potentiometer */}
      <mesh position={[0.62, 0.22, -0.22]} castShadow>
        <boxGeometry args={[0.48, 0.34, 0.48]} />
        <meshStandardMaterial color="#2563a8" roughness={0.45} />
      </mesh>
      {/* Comparator Chip */}
      <mesh position={[0.62, 0.11, 0.36]} castShadow>
        <boxGeometry args={[0.36, 0.1, 0.28]} />
        <meshStandardMaterial color="#1f2329" roughness={0.5} />
      </mesh>
      {/* 4-pin header */}
      <PinHeader count={4} position={[1.12, 0.0, 0]} rotation={[0, Math.PI / 2, -Math.PI / 2]} />
    </group>
  )
}

function LdrModuleModel() {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.1, 1.05]} />
        <meshStandardMaterial color="#1c4f91" roughness={0.45} />
      </mesh>
      {/* LDR Head */}
      <group position={[-0.95, 0.16, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.24, 0.24, 0.12, 24]} />
          <meshStandardMaterial color="#d8a878" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.065, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.02, 24]} />
          <meshStandardMaterial color="#b45309" roughness={0.55} />
        </mesh>
      </group>
      {/* Trimmer pot */}
      <mesh position={[-0.15, 0.24, 0]} castShadow>
        <boxGeometry args={[0.5, 0.38, 0.5]} />
        <meshStandardMaterial color="#2563a8" roughness={0.45} />
      </mesh>
      {/* LM393 */}
      <mesh position={[0.45, 0.1, 0]} castShadow>
        <boxGeometry args={[0.36, 0.1, 0.32]} />
        <meshStandardMaterial color="#1f2329" roughness={0.5} />
      </mesh>
      <PinHeader count={4} position={[1.0, 0.02, 0]} rotation={[0, Math.PI / 2, -Math.PI / 2]} />
    </group>
  )
}

function Sg90ServoModel() {
  return (
    <group position={[0, 0.1, 0]}>
      {/* Main Translucent Blue Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.6, 1.35, 0.85]} />
        <meshStandardMaterial color="#1e5cb3" roughness={0.28} metalness={0.08} transparent opacity={0.92} />
      </mesh>
      {/* Mounting Ears */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[2.25, 0.16, 0.84]} />
        <meshStandardMaterial color="#1c55a6" roughness={0.35} />
      </mesh>
      {/* Gear Turret */}
      <mesh position={[0.42, 0.78, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.38, 0.28, 28]} />
        <meshStandardMaterial color="#1c55a6" roughness={0.3} />
      </mesh>
      <mesh position={[0.42, 0.94, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.12, 20]} />
        <meshStandardMaterial color="#f5f7fa" roughness={0.35} />
      </mesh>
      {/* White Servo Horn */}
      <mesh position={[0.02, 1.0, 0]} castShadow>
        <boxGeometry args={[1.15, 0.09, 0.24]} />
        <meshStandardMaterial color="#f1f4f8" roughness={0.35} />
      </mesh>
      <mesh position={[0.42, 1.06, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.04, 16]} />
        <meshStandardMaterial color="#9aa3af" roughness={0.3} metalness={0.8} />
      </mesh>
      {/* 3-Wire PWM Ribbon (Brown / Red / Orange) */}
      {['#6b4226', '#c44747', '#d97706'].map((c, idx) => (
        <mesh key={c} position={[-1.08, -0.45, -0.08 + idx * 0.08]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.032, 0.032, 0.65, 10]} />
          <meshStandardMaterial color={c} roughness={0.65} />
        </mesh>
      ))}
    </group>
  )
}

function DcBoMotorModel() {
  return (
    <group>
      {/* Yellow Gearbox */}
      <mesh position={[-0.45, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.92, 0.72]} />
        <meshStandardMaterial color="#d4a017" roughness={0.38} metalness={0.05} />
      </mesh>
      {/* Brushed DC Motor Can */}
      <mesh position={[0.92, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.42, 0.42, 0.95, 28]} />
        <meshStandardMaterial color="#c4ccd6" roughness={0.28} metalness={0.82} />
      </mesh>
      {/* Plastic Rear Cap */}
      <mesh position={[1.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.4, 0.14, 28]} />
        <meshStandardMaterial color="#2a2f38" roughness={0.65} />
      </mesh>
      {/* Dual White D-Shafts */}
      <mesh position={[-0.95, 0, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.14, 1.55, 20]} />
        <meshStandardMaterial color="#f1f4f8" roughness={0.35} />
      </mesh>
      {/* Copper terminals */}
      {[-0.14, 0.14].map((z) => (
        <mesh key={z} position={[1.52, 0, z]}>
          <boxGeometry args={[0.16, 0.04, 0.08]} />
          <meshStandardMaterial color="#c87d4b" roughness={0.35} metalness={0.85} />
        </mesh>
      ))}
    </group>
  )
}

function Relay2ChModel() {
  return (
    <group>
      {/* Dark PCB */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.12, 1.95]} />
        <meshStandardMaterial color="#1f2937" roughness={0.5} />
      </mesh>
      {/* Twin Songle Blue Relays */}
      {[-0.65, 0.65].map((x) => (
        <mesh key={x} position={[x, 0.48, -0.18]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.86, 1.15]} />
          <meshStandardMaterial color="#1d6fb8" roughness={0.38} />
        </mesh>
      ))}
      {/* Green Screw Terminal Blocks */}
      {[-0.65, 0.65].map((x) => (
        <mesh key={x} position={[x, 0.28, -0.78]} castShadow>
          <boxGeometry args={[1.05, 0.46, 0.38]} />
          <meshStandardMaterial color="#23845b" roughness={0.5} />
        </mesh>
      ))}
      {/* Status LEDs */}
      {[-0.65, 0.65].map((x) => (
        <mesh key={x} position={[x, 0.1, 0.56]}>
          <boxGeometry args={[0.12, 0.08, 0.08]} />
          <meshStandardMaterial color="#c44747" roughness={0.35} />
        </mesh>
      ))}
      <PinHeader count={4} position={[0, 0.06, 0.78]} />
    </group>
  )
}

function Buzzer5VModel() {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.12, 1.25]} />
        <meshStandardMaterial color="#1c4f91" roughness={0.45} />
      </mesh>
      <mesh position={[-0.18, 0.38, 0]} castShadow>
        <cylinderGeometry args={[0.48, 0.48, 0.65, 32]} />
        <meshStandardMaterial color="#1a1e24" roughness={0.45} />
      </mesh>
      <mesh position={[-0.18, 0.71, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.02, 20]} />
        <meshStandardMaterial color="#c4ccd6" roughness={0.3} metalness={0.8} />
      </mesh>
      <PinHeader count={3} position={[0.76, 0.02, 0]} rotation={[0, Math.PI / 2, -Math.PI / 2]} />
    </group>
  )
}

function L298NModel() {
  return (
    <group>
      {/* Red PCB */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.55, 0.12, 2.55]} />
        <meshStandardMaterial color="#9e2424" roughness={0.46} />
      </mesh>
      {/* Extruded Black Aluminum Heatsink */}
      <group position={[0, 0.72, -0.45]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.25, 1.25, 0.22]} />
          <meshStandardMaterial color="#232830" roughness={0.4} metalness={0.65} />
        </mesh>
        {[-0.45, -0.22, 0, 0.22, 0.45].map((x) => (
          <mesh key={x} position={[x, 0, -0.22]} castShadow>
            <boxGeometry args={[0.09, 1.25, 0.32]} />
            <meshStandardMaterial color="#232830" roughness={0.4} metalness={0.65} />
          </mesh>
        ))}
      </group>
      {/* Blue Screw Terminals */}
      <mesh position={[-1.08, 0.28, 0.22]} castShadow>
        <boxGeometry args={[0.42, 0.46, 0.85]} />
        <meshStandardMaterial color="#1d5da8" roughness={0.45} />
      </mesh>
      <mesh position={[1.08, 0.28, 0.22]} castShadow>
        <boxGeometry args={[0.42, 0.46, 0.85]} />
        <meshStandardMaterial color="#1d5da8" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.28, 1.05]} castShadow>
        <boxGeometry args={[1.1, 0.46, 0.42]} />
        <meshStandardMaterial color="#1d5da8" roughness={0.45} />
      </mesh>
      {/* Twin Electrolytic Capacitors */}
      {[-0.45, 0.45].map((x) => (
        <mesh key={x} position={[x, 0.34, 0.35]} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.56, 20]} />
          <meshStandardMaterial color="#1f2937" roughness={0.35} />
        </mesh>
      ))}
    </group>
  )
}

function Esp32Model() {
  return (
    <group>
      {/* Matte Black PCB */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.65, 0.12, 3.0]} />
        <meshStandardMaterial color="#1c222b" roughness={0.5} metalness={0.12} />
      </mesh>
      {/* ESP-WROOM-32 RF Shield */}
      <mesh position={[0, 0.18, -0.35]} castShadow receiveShadow>
        <boxGeometry args={[1.15, 0.24, 1.25]} />
        <meshStandardMaterial color="#c4ccd6" roughness={0.25} metalness={0.85} />
      </mesh>
      {/* PCB Antenna area */}
      <mesh position={[0, 0.065, -1.25]}>
        <boxGeometry args={[1.05, 0.015, 0.42]} />
        <meshStandardMaterial color="#b89844" roughness={0.35} metalness={0.75} />
      </mesh>
      {/* Micro-USB Receptacle */}
      <mesh position={[0, 0.16, 1.38]} castShadow>
        <boxGeometry args={[0.48, 0.2, 0.34]} />
        <meshStandardMaterial color="#c8cfd8" roughness={0.25} metalness={0.88} />
      </mesh>
      {/* Tactile EN & BOOT buttons */}
      {[-0.45, 0.45].map((x) => (
        <mesh key={x} position={[x, 0.12, 1.2]} castShadow>
          <boxGeometry args={[0.2, 0.1, 0.16]} />
          <meshStandardMaterial color="#dfe4ea" roughness={0.4} metalness={0.5} />
        </mesh>
      ))}
      {/* Dual 15-pin Header Strips */}
      {[-0.68, 0.68].map((x) => (
        <PinHeader key={x} count={12} spacing={0.2} position={[x, -0.04, 0.1]} rotation={[Math.PI, Math.PI / 2, 0]} />
      ))}
    </group>
  )
}

function ArduinoUnoModel() {
  return (
    <group>
      {/* Iconic Teal PCB */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.15, 0.12, 2.45]} />
        <meshStandardMaterial color="#0e6e72" roughness={0.42} metalness={0.1} />
      </mesh>
      {/* USB-B Silver Connector */}
      <mesh position={[-1.38, 0.34, -0.58]} castShadow>
        <boxGeometry args={[0.72, 0.56, 0.64]} />
        <meshStandardMaterial color="#c8cfd8" roughness={0.22} metalness={0.88} />
      </mesh>
      {/* Black DC Barrel Jack */}
      <mesh position={[-1.35, 0.3, 0.72]} castShadow>
        <boxGeometry args={[0.76, 0.5, 0.48]} />
        <meshStandardMaterial color="#1a1e24" roughness={0.55} />
      </mesh>
      {/* ATmega328P DIP-28 Microcontroller */}
      <mesh position={[0.42, 0.14, 0.45]} castShadow>
        <boxGeometry args={[1.55, 0.18, 0.38]} />
        <meshStandardMaterial color="#1b2026" roughness={0.5} />
      </mesh>
      {/* Crystal */}
      <mesh position={[-0.25, 0.14, 0.05]} castShadow>
        <boxGeometry args={[0.36, 0.14, 0.16]} />
        <meshStandardMaterial color="#cbd2dc" roughness={0.25} metalness={0.85} />
      </mesh>
      {/* Female Header Strips */}
      <mesh position={[0.32, 0.22, -1.06]} castShadow>
        <boxGeometry args={[2.15, 0.32, 0.16]} />
        <meshStandardMaterial color="#1a1e24" roughness={0.6} />
      </mesh>
      <mesh position={[0.42, 0.22, 1.06]} castShadow>
        <boxGeometry args={[1.95, 0.32, 0.16]} />
        <meshStandardMaterial color="#1a1e24" roughness={0.6} />
      </mesh>
      {/* Reset Button */}
      <mesh position={[-1.25, 0.15, -1.02]}>
        <boxGeometry args={[0.24, 0.14, 0.24]} />
        <meshStandardMaterial color="#c44747" roughness={0.4} />
      </mesh>
    </group>
  )
}

function RaspberryPi4Model() {
  return (
    <group>
      {/* Green SBC PCB */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.12, 2.3]} />
        <meshStandardMaterial color="#1d6d3b" roughness={0.42} metalness={0.08} />
      </mesh>
      {/* 40-Pin GPIO Header */}
      <mesh position={[-0.25, 0.18, -0.92]} castShadow>
        <boxGeometry args={[2.45, 0.26, 0.26]} />
        <meshStandardMaterial color="#1d2229" roughness={0.55} />
      </mesh>
      <PinHeader count={18} spacing={0.13} position={[-0.25, 0.1, -0.96]} />
      <PinHeader count={18} spacing={0.13} position={[-0.25, 0.1, -0.84]} />
      {/* Broadcom SoC metallic cap */}
      <mesh position={[-0.28, 0.14, 0.05]} castShadow>
        <boxGeometry args={[0.65, 0.16, 0.65]} />
        <meshStandardMaterial color="#c8cfd8" roughness={0.22} metalness={0.85} />
      </mesh>
      {/* RAM IC */}
      <mesh position={[0.42, 0.12, 0.05]} castShadow>
        <boxGeometry args={[0.48, 0.12, 0.56]} />
        <meshStandardMaterial color="#1f2329" roughness={0.5} />
      </mesh>
      {/* Ethernet Port */}
      <mesh position={[1.45, 0.4, 0.72]} castShadow>
        <boxGeometry args={[0.76, 0.68, 0.68]} />
        <meshStandardMaterial color="#c2c9d2" roughness={0.26} metalness={0.82} />
      </mesh>
      {/* USB 3.0 Stack (Blue) */}
      <mesh position={[1.48, 0.4, -0.05]} castShadow>
        <boxGeometry args={[0.68, 0.68, 0.58]} />
        <meshStandardMaterial color="#2563a8" roughness={0.3} metalness={0.55} />
      </mesh>
      {/* USB 2.0 Stack */}
      <mesh position={[1.48, 0.4, -0.72]} castShadow>
        <boxGeometry args={[0.68, 0.68, 0.58]} />
        <meshStandardMaterial color="#c2c9d2" roughness={0.26} metalness={0.82} />
      </mesh>
      {/* USB-C Power + Dual Micro-HDMI */}
      <mesh position={[-1.12, 0.14, 1.02]}>
        <boxGeometry args={[0.38, 0.16, 0.28]} />
        <meshStandardMaterial color="#c8cfd8" roughness={0.25} metalness={0.85} />
      </mesh>
    </group>
  )
}

function BreadboardModel() {
  return (
    <group>
      {/* White ABS Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.9, 0.26, 1.85]} />
        <meshStandardMaterial color="#f2f4f7" roughness={0.42} metalness={0.02} />
      </mesh>
      {/* Center DIP Trench */}
      <mesh position={[0, 0.132, 0]}>
        <boxGeometry args={[3.72, 0.02, 0.2]} />
        <meshStandardMaterial color="#cfd6e0" roughness={0.6} />
      </mesh>
      {/* Red & Blue Power Rail Stripes */}
      <mesh position={[0, 0.134, -0.74]}>
        <boxGeometry args={[3.65, 0.01, 0.04]} />
        <meshStandardMaterial color="#c44747" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.134, -0.62]}>
        <boxGeometry args={[3.65, 0.01, 0.04]} />
        <meshStandardMaterial color="#244b73" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.134, 0.62]}>
        <boxGeometry args={[3.65, 0.01, 0.04]} />
        <meshStandardMaterial color="#244b73" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.134, 0.74]}>
        <boxGeometry args={[3.65, 0.01, 0.04]} />
        <meshStandardMaterial color="#c44747" roughness={0.5} />
      </mesh>
    </group>
  )
}

function ResistorKitModel() {
  const resistors = [
    { z: -0.55, body: '#e6cfa3', bands: ['#7c2d12', '#1f2329', '#c44747'] },
    { z: -0.18, body: '#e6cfa3', bands: ['#c44747', '#c44747', '#7c2d12'] },
    { z: 0.18, body: '#9bc2e6', bands: ['#7c2d12', '#1f2329', '#d97706'] },
    { z: 0.55, body: '#9bc2e6', bands: ['#23845b', '#244b73', '#c44747'] },
  ]
  return (
    <group>
      {/* Subtle tray card */}
      <mesh position={[0, -0.16, 0]} receiveShadow>
        <boxGeometry args={[2.8, 0.06, 1.8]} />
        <meshStandardMaterial color="#e8edf2" roughness={0.75} />
      </mesh>
      {resistors.map((r) => (
        <group key={r.z} position={[0, 0.02, r.z]}>
          {/* Axial Lead */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.032, 0.032, 2.35, 14]} />
            <meshStandardMaterial color="#cbd2dc" roughness={0.25} metalness={0.88} />
          </mesh>
          {/* Ceramic Body */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.14, 0.14, 0.85, 22]} />
            <meshStandardMaterial color={r.body} roughness={0.4} />
          </mesh>
          {r.bands.map((color, idx) => (
            <mesh key={idx} position={[-0.22 + idx * 0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.143, 0.143, 0.08, 22]} />
              <meshStandardMaterial color={color} roughness={0.45} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function JumperWiresModel() {
  const colors = ['#c44747', '#d97706', '#23845b', '#244b73', '#1f2329', '#7c5c99']
  return (
    <group>
      {colors.map((color, idx) => {
        const z = -0.62 + idx * 0.25
        return (
          <group key={color} position={[0, 0, z]}>
            <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
              <cylinderGeometry args={[0.055, 0.055, 2.6, 16]} />
              <meshStandardMaterial color={color} roughness={0.55} />
            </mesh>
            {[-1.38, 1.38].map((x) => (
              <mesh key={x} position={[x, 0, 0]} castShadow>
                <boxGeometry args={[0.3, 0.13, 0.13]} />
                <meshStandardMaterial color="#1f2329" roughness={0.65} />
              </mesh>
            ))}
            {[-1.62, 1.62].map((x) => (
              <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.022, 0.022, 0.24, 10]} />
                <meshStandardMaterial color="#d4af37" roughness={0.25} metalness={0.88} />
              </mesh>
            ))}
          </group>
        )
      })}
    </group>
  )
}

function LedPackModel() {
  const leds = [
    { x: -1.05, color: '#c44747' },
    { x: -0.35, color: '#23845b' },
    { x: 0.35, color: '#d9a424' },
    { x: 1.05, color: '#2a6bb8' },
  ]
  return (
    <group>
      {leds.map((led) => (
        <group key={led.x} position={[led.x, 0.35, 0]}>
          {/* Epoxy Dome */}
          <mesh position={[0, 0.24, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.2, 0.36, 24]} />
            <meshStandardMaterial color={led.color} roughness={0.18} transparent opacity={0.85} />
          </mesh>
          <mesh position={[0, 0.42, 0]} castShadow>
            <sphereGeometry args={[0.2, 24, 16]} />
            <meshStandardMaterial color={led.color} roughness={0.18} transparent opacity={0.85} />
          </mesh>
          {/* Flange Rim */}
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.23, 0.23, 0.06, 24]} />
            <meshStandardMaterial color={led.color} roughness={0.25} transparent opacity={0.9} />
          </mesh>
          {/* Anode (long) & Cathode (short) */}
          <mesh position={[-0.07, -0.32, 0]}>
            <boxGeometry args={[0.032, 0.72, 0.032]} />
            <meshStandardMaterial color="#cbd2dc" roughness={0.25} metalness={0.88} />
          </mesh>
          <mesh position={[0.07, -0.24, 0]}>
            <boxGeometry args={[0.032, 0.56, 0.032]} />
            <meshStandardMaterial color="#cbd2dc" roughness={0.25} metalness={0.88} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function GenericPcbModel() {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.12, 1.5]} />
        <meshStandardMaterial color="#244b73" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.14, 0]} castShadow>
        <boxGeometry args={[0.9, 0.18, 0.7]} />
        <meshStandardMaterial color="#1f2329" roughness={0.5} />
      </mesh>
      <PinHeader count={4} position={[0, 0.06, 0.68]} />
    </group>
  )
}

const MODEL_MAP = {
  hcsr04: HcSr04Model,
  ir_sensor: IrSensorModel,
  pir_hcsr501: PirHcSr501Model,
  dht11: Dht11Model,
  mq2: Mq2Model,
  ldr_module: LdrModuleModel,
  sg90_servo: Sg90ServoModel,
  dc_bo_motor: DcBoMotorModel,
  relay_2ch: Relay2ChModel,
  buzzer_5v: Buzzer5VModel,
  l298n: L298NModel,
  esp32: Esp32Model,
  arduino_uno: ArduinoUnoModel,
  raspberry_pi_4: RaspberryPi4Model,
  breadboard: BreadboardModel,
  resistor_kit: ResistorKitModel,
  jumper_wires: JumperWiresModel,
  led_pack: LedPackModel,
  generic_pcb: GenericPcbModel,
}

export default function ProceduralHardwareModel({ modelKey }) {
  const ModelComponent = MODEL_MAP[modelKey] ?? GenericPcbModel
  return <ModelComponent />
}
