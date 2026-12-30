/**
 * Modular mock datasets scoped to the MITS-LMS IoT Department.
 * Inventory invariant: availableQty = totalQty - borrowedQty - damagedQty (>= 0).
 */

export const iotDepartmentInfo = {
  id: 'DEPT-IOT',
  code: 'IoT',
  name: 'Department of Internet of Things',
  hod: 'Dr. Manish Dixit',
  block: 'Innovation & IoT Wing',
}

export const initialComponents = [
  // 1. Sensors
  {
    id: 'CMP-1001',
    sku: 'SEN-HCSR04',
    name: 'Ultrasonic Sensor HC-SR04',
    category: 'Sensors',
    department: 'IoT',
    description:
      'Non-contact ultrasonic distance measurement module (2 cm - 400 cm) with dual 40 kHz transducers.',
    specifications:
      'Operating Voltage: 5V DC | Current: 15 mA | Frequency: 40 kHz | Range: 2 cm - 400 cm | Accuracy: +/- 3 mm | Pins: VCC, TRIG, ECHO, GND',
    workingPrinciple:
      'Emits an eight-cycle 40 kHz ultrasonic burst when triggered and measures the round-trip echo pulse width to compute distance using the speed of sound.',
    applications:
      'Obstacle avoidance robots, smart parking bays, water tank level monitoring, and contactless distance meters.',
    totalQty: 60,
    borrowedQty: 14,
    damagedQty: 2,
    availableQty: 44,
    minThreshold: 12,
    lastAudited: '2026-12-18',
    status: 'Available',
  },
  {
    id: 'CMP-1002',
    sku: 'SEN-IR-MOD',
    name: 'IR Obstacle Avoidance Sensor',
    category: 'Sensors',
    department: 'IoT',
    description:
      'Infrared transmitter-receiver proximity detector with onboard LM393 comparator and sensitivity potentiometer.',
    specifications:
      'Operating Voltage: 3.3V - 5V DC | Detection Range: 2 cm - 30 cm | Output: Digital active-low (OUT) | Comparator: LM393 | Pins: VCC, GND, OUT',
    workingPrinciple:
      'An IR LED emits modulated infrared light; a nearby surface reflects the beam back onto a photodiode, driving the comparator output low.',
    applications:
      'Line-following rovers, object counters on conveyor prototypes, touchless dispensers, and proximity alarms.',
    totalQty: 75,
    borrowedQty: 18,
    damagedQty: 3,
    availableQty: 54,
    minThreshold: 15,
    lastAudited: '2026-12-17',
    status: 'Available',
  },
  {
    id: 'CMP-1003',
    sku: 'SEN-PIR-501',
    name: 'PIR Motion Sensor (HC-SR501)',
    category: 'Sensors',
    department: 'IoT',
    description:
      'Passive infrared human motion detector with Fresnel lens dome and adjustable hold-time delay.',
    specifications:
      'Operating Voltage: 4.5V - 20V DC | Output Logic: 3.3V TTL | Detection Angle: ~110 deg | Range: up to 7 m | Pins: VCC, OUT, GND',
    workingPrinciple:
      'A pyroelectric dual-element sensor detects rapid changes in ambient infrared radiation when a warm body moves across Fresnel lens zones.',
    applications:
      'Smart classroom lighting automation, occupancy sensing, intruder detection systems, and energy-saving lab controllers.',
    totalQty: 45,
    borrowedQty: 10,
    damagedQty: 1,
    availableQty: 34,
    minThreshold: 10,
    lastAudited: '2026-12-16',
    status: 'Available',
  },
  {
    id: 'CMP-1004',
    sku: 'SEN-DHT11',
    name: 'DHT11 Temperature & Humidity Sensor',
    category: 'Sensors',
    department: 'IoT',
    description:
      'Factory-calibrated digital temperature and relative humidity module using a single-wire serial interface.',
    specifications:
      'Operating Voltage: 3.3V - 5.5V DC | Temp Range: 0 - 50 C (+/- 2 C) | Humidity: 20 - 80% RH (+/- 5%) | Interface: Single-Wire Digital',
    workingPrinciple:
      'Combines a resistive humidity element and an NTC thermistor read by an internal 8-bit ADC that streams 40-bit calibrated data frames.',
    applications:
      'Greenhouse climate telemetry, server-room environmental logging, smart HVAC nodes, and weather stations.',
    totalQty: 80,
    borrowedQty: 22,
    damagedQty: 4,
    availableQty: 54,
    minThreshold: 16,
    lastAudited: '2026-12-18',
    status: 'Available',
  },
  {
    id: 'CMP-1005',
    sku: 'SEN-MQ2',
    name: 'MQ-2 Gas & Smoke Sensor',
    category: 'Sensors',
    department: 'IoT',
    description:
      'SnO2 semiconductor gas detector sensitive to LPG, propane, methane, hydrogen, and smoke.',
    specifications:
      'Operating Voltage: 5V DC | Heater Consumption: ~800 mW | Concentration Range: 200 - 10,000 ppm | Outputs: Analog (AO) & Digital (DO)',
    workingPrinciple:
      'Heated tin dioxide (SnO2) changes electrical conductivity in the presence of combustible gases, producing a proportional analog voltage drop.',
    applications:
      'Laboratory gas-leakage alarms, smart kitchen safety monitors, industrial air-quality nodes, and fire early-warning systems.',
    totalQty: 35,
    borrowedQty: 24,
    damagedQty: 2,
    availableQty: 9,
    minThreshold: 10,
    lastAudited: '2026-12-15',
    status: 'Low Stock',
  },
  {
    id: 'CMP-1006',
    sku: 'SEN-LDR-MOD',
    name: 'LDR Photoresistor Light Sensor',
    category: 'Sensors',
    department: 'IoT',
    description:
      'Ambient light intensity module with cadmium-sulfide photoresistor and analog/digital comparator outputs.',
    specifications:
      'Operating Voltage: 3.3V - 5V DC | Spectral Peak: ~540 nm | Outputs: Analog (AO) & Digital (DO) | Comparator: LM393',
    workingPrinciple:
      'Incident photons excite electrons in the semiconductor photoresistor, lowering its resistance as illumination increases.',
    applications:
      'Automatic street-light controllers, solar tracker alignment, display brightness adjustment, and optical tripwires.',
    totalQty: 90,
    borrowedQty: 15,
    damagedQty: 2,
    availableQty: 73,
    minThreshold: 18,
    lastAudited: '2026-12-14',
    status: 'Available',
  },

  // 2. Actuators
  {
    id: 'CMP-2001',
    sku: 'ACT-SG90',
    name: 'Micro Servo Motor (SG90)',
    category: 'Actuators',
    department: 'IoT',
    description:
      'Compact 180-degree PWM controlled micro servo actuator for precision angular positioning.',
    specifications:
      'Operating Voltage: 4.8V - 6.0V DC | Stall Torque: 1.8 kg-cm | Rotation: 0 - 180 deg | Control: 50 Hz PWM (1 - 2 ms pulse)',
    workingPrinciple:
      'An internal control IC compares the incoming PWM pulse width against a feedback potentiometer attached to the gear-reduced DC motor shaft.',
    applications:
      'Robotic grippers, pan-tilt camera mounts, automated barrier gates, and solar tracking mechanisms.',
    totalQty: 65,
    borrowedQty: 20,
    damagedQty: 3,
    availableQty: 42,
    minThreshold: 14,
    lastAudited: '2026-12-17',
    status: 'Available',
  },
  {
    id: 'CMP-2002',
    sku: 'ACT-DC-BO',
    name: 'DC Gear Motor (BO Motor)',
    category: 'Actuators',
    department: 'IoT',
    description:
      'Dual-shaft 6V geared DC motor engineered for high-torque mobile IoT robotics platforms.',
    specifications:
      'Operating Voltage: 3V - 12V DC (6V nominal) | Speed: ~150 - 200 RPM | Gear Ratio: 48:1 | Shaft: Dual flat-D plastic shaft',
    workingPrinciple:
      'Direct current through armature windings interacts with permanent stator magnets to produce torque stepped up through a nylon gearbox.',
    applications:
      'Wheeled robot chassis, autonomous delivery bots, conveyor drives, and motorized prototype assemblies.',
    totalQty: 50,
    borrowedQty: 14,
    damagedQty: 2,
    availableQty: 34,
    minThreshold: 12,
    lastAudited: '2026-12-16',
    status: 'Available',
  },
  {
    id: 'CMP-2003',
    sku: 'ACT-RLY-5V',
    name: '5V 2-Channel Relay Module',
    category: 'Actuators',
    department: 'IoT',
    description:
      'Opto-isolated dual relay switching board allowing low-voltage microcontrollers to control high-power loads.',
    specifications:
      'Trigger Voltage: 5V DC | Load Rating: 10A @ 250V AC / 30V DC | Isolation: Optocoupler | Terminals: COM, NO, NC per channel',
    workingPrinciple:
      'A 5V logic signal energizes an electromagnetic coil through an optocoupler and transistor driver, mechanically closing or opening isolated contacts.',
    applications:
      'Smart home appliance switching, automated irrigation pumps, laboratory power interlocks, and HVAC control.',
    totalQty: 48,
    borrowedQty: 12,
    damagedQty: 1,
    availableQty: 35,
    minThreshold: 10,
    lastAudited: '2026-12-18',
    status: 'Available',
  },
  {
    id: 'CMP-2004',
    sku: 'ACT-BZR-5V',
    name: 'Active Piezo Buzzer Module',
    category: 'Actuators',
    department: 'IoT',
    description:
      '5V logic-driven acoustic alarm buzzer with built-in oscillator for immediate audible feedback.',
    specifications:
      'Operating Voltage: 3.3V - 5V DC | Sound Output: ~85 dB @ 10 cm | Resonant Frequency: ~2.5 kHz | Control: Digital HIGH/LOW',
    workingPrinciple:
      'An integrated multivibrator circuit drives a piezoelectric ceramic disc at its resonant frequency when DC power is applied.',
    applications:
      'Gas-leakage warning sirens, timer completion alerts, access-control keypads, and fault notification units.',
    totalQty: 85,
    borrowedQty: 16,
    damagedQty: 2,
    availableQty: 67,
    minThreshold: 15,
    lastAudited: '2026-12-14',
    status: 'Available',
  },
  {
    id: 'CMP-2005',
    sku: 'ACT-L298N',
    name: 'L298N Dual H-Bridge Motor Driver',
    category: 'Actuators',
    department: 'IoT',
    description:
      'High-current dual full-bridge motor driver module supporting bidirectional and PWM speed control.',
    specifications:
      'Motor Supply: 5V - 35V DC | Peak Current: 2A per channel | Logic Supply: 5V onboard regulator | Channels: 2 DC or 1 Stepper',
    workingPrinciple:
      'Pairs of complementary transistor switches arranged in an H-bridge reverse current polarity for direction control while PWM modulates average voltage.',
    applications:
      'Two-wheel and four-wheel differential drive robots, stepper positioning stages, and linear actuator controllers.',
    totalQty: 40,
    borrowedQty: 28,
    damagedQty: 3,
    availableQty: 9,
    minThreshold: 10,
    lastAudited: '2026-12-18',
    status: 'Low Stock',
  },

  // 3. Microcontrollers
  {
    id: 'CMP-3001',
    sku: 'MCU-ESP32',
    name: 'ESP32 Wi-Fi + BLE Development Kit',
    category: 'Microcontrollers',
    department: 'IoT',
    description:
      'Dual-core Tensilica Xtensa LX6 microcontroller with integrated 2.4 GHz Wi-Fi and Bluetooth Low Energy.',
    specifications:
      'CPU: Dual-core 240 MHz | Flash: 4 MB | SRAM: 520 KB | Logic: 3.3V | Interfaces: 34 GPIO, SPI, I2C, UART, 12-bit ADC, PWM',
    workingPrinciple:
      'Executes embedded FreeRTOS tasks across two processor cores while a dedicated RF subsystem manages IEEE 802.11 Wi-Fi and BLE telemetry.',
    applications:
      'Cloud-connected IoT sensor nodes, MQTT telemetry dashboards, BLE beacons, and wireless home automation.',
    totalQty: 90,
    borrowedQty: 29,
    damagedQty: 3,
    availableQty: 58,
    minThreshold: 18,
    lastAudited: '2026-12-19',
    status: 'Available',
  },
  {
    id: 'CMP-3002',
    sku: 'MCU-ARD-UNO',
    name: 'Arduino Uno R3 Microcontroller Board',
    category: 'Microcontrollers',
    department: 'IoT',
    description:
      'Standard 5V ATmega328P prototyping board with 14 digital I/O pins, 6 analog inputs, and USB-B programming.',
    specifications:
      'MCU: ATmega328P (16 MHz) | Flash: 32 KB | SRAM: 2 KB | Operating Voltage: 5V | Input: 7 - 12V DC | Digital I/O: 14 (6 PWM)',
    workingPrinciple:
      'Runs compiled AVR machine code from flash memory in a deterministic loop, sampling analog voltages via a 10-bit ADC and toggling 5V GPIO.',
    applications:
      'Introductory embedded labs, sensor calibration benches, servo/motor control, and rapid hardware prototyping.',
    totalQty: 110,
    borrowedQty: 32,
    damagedQty: 4,
    availableQty: 74,
    minThreshold: 20,
    lastAudited: '2026-12-18',
    status: 'Available',
  },
  {
    id: 'CMP-3003',
    sku: 'MCU-RPI-4B',
    name: 'Raspberry Pi 4 Model B (4GB RAM)',
    category: 'Microcontrollers',
    department: 'IoT',
    description:
      'Quad-core ARM Cortex-A72 edge computing single-board computer with 40-pin GPIO header and dual-band Wi-Fi.',
    specifications:
      'SoC: Broadcom BCM2711 (1.5 GHz) | RAM: 4 GB LPDDR4 | Power: 5V / 3A USB-C | Connectivity: Gigabit Ethernet, Wi-Fi 5, BT 5.0, 40-pin GPIO',
    workingPrinciple:
      'Boots a full Linux operating system from microSD storage to run local databases, MQTT brokers, computer vision, and GPIO automation scripts.',
    applications:
      'IoT edge gateways, real-time camera analytics, local web dashboards, and multi-sensor data aggregation.',
    totalQty: 48,
    borrowedQty: 34,
    damagedQty: 2,
    availableQty: 12,
    minThreshold: 15,
    lastAudited: '2026-12-19',
    status: 'Low Stock',
  },

  // 4. Other Components
  {
    id: 'CMP-4001',
    sku: 'OTH-BRD-830',
    name: '830-Point Solderless Breadboard',
    category: 'Other Components',
    department: 'IoT',
    description:
      'Standard dual-bus solderless prototyping board with phosphor-bronze spring clips for rapid circuit assembly.',
    specifications:
      'Tie Points: 830 (630 terminal + 200 power rails) | Pitch: 2.54 mm | Wire Gauge: 20 - 29 AWG | Backing: Self-adhesive pad',
    workingPrinciple:
      'Internal spring-loaded conductive metal strips interconnect vertical 5-pin columns and horizontal power rails without soldering.',
    applications:
      'Temporary sensor wiring, microcontroller breadboarding, classroom circuit verification, and analog testing.',
    totalQty: 120,
    borrowedQty: 30,
    damagedQty: 4,
    availableQty: 86,
    minThreshold: 25,
    lastAudited: '2026-12-17',
    status: 'Available',
  },
  {
    id: 'CMP-4002',
    sku: 'OTH-RES-KIT',
    name: 'Resistor Assortment Pack (1/4W)',
    category: 'Other Components',
    department: 'IoT',
    description:
      'Color-coded carbon/metal film resistor kit covering standard E12 values from 100 Ohm to 1 MOhm.',
    specifications:
      'Power Rating: 0.25 W | Tolerance: +/- 1% to +/- 5% | Range: 100 Ohm - 1 MOhm | Lead Type: Axial through-hole',
    workingPrinciple:
      'Opposes electric current flow according to Ohm’s law (V = I * R), dividing voltages and limiting current to protect sensitive semiconductors.',
    applications:
      'LED current limiting, LDR/thermistor voltage dividers, I2C pull-up networks, and analog signal conditioning.',
    totalQty: 150,
    borrowedQty: 25,
    damagedQty: 5,
    availableQty: 120,
    minThreshold: 30,
    lastAudited: '2026-12-15',
    status: 'Available',
  },
  {
    id: 'CMP-4003',
    sku: 'OTH-JMP-SET',
    name: 'Jumper Wires Set (M-M / M-F / F-F)',
    category: 'Other Components',
    department: 'IoT',
    description:
      'Flexible 20 cm 40-pin DuPont prototyping ribbon jumper cable bundles across Male-Male, Male-Female, and Female-Female headers.',
    specifications:
      'Length: 20 cm | Pitch: 2.54 mm DuPont | Conductor: 26 AWG stranded copper | Variants: M-M, M-F, F-F',
    workingPrinciple:
      'Provides insulated point-to-point electrical interconnects between breadboards, sensor header pins, and microcontroller sockets.',
    applications:
      'Interfacing breakout modules with ESP32/Arduino/Raspberry Pi headers and modular lab harnesses.',
    totalQty: 160,
    borrowedQty: 40,
    damagedQty: 8,
    availableQty: 112,
    minThreshold: 30,
    lastAudited: '2026-12-18',
    status: 'Available',
  },
  {
    id: 'CMP-4004',
    sku: 'OTH-LED-5MM',
    name: '5mm Multi-Color LED Indicator Pack',
    category: 'Other Components',
    department: 'IoT',
    description:
      'Assorted red, green, yellow, and blue 5mm standard diffused light-emitting diodes for status signaling.',
    specifications:
      'Diameter: 5 mm | Forward Voltage: 1.8V - 3.3V | Max Continuous Current: 20 mA | Polarity: Long leg Anode (+), Short leg Cathode (-)',
    workingPrinciple:
      'Electrons recombine with holes across a forward-biased p-n semiconductor junction, releasing photons at a wavelength determined by the bandgap.',
    applications:
      'GPIO status indicators, logic level debugging, traffic-light lab exercises, and visual alarm panels.',
    totalQty: 200,
    borrowedQty: 36,
    damagedQty: 10,
    availableQty: 154,
    minThreshold: 40,
    lastAudited: '2026-12-16',
    status: 'Available',
  },
]

export const initialBorrowingRecords = [
  {
    id: 'REQ-2048',
    borrowerName: 'Ananya Tiwari',
    borrowerId: '0901CS231001',
    borrowerRole: 'Student',
    department: 'IoT',
    componentId: 'CMP-3001',
    componentName: 'ESP32 Wi-Fi + BLE Development Kit',
    category: 'Microcontrollers',
    quantity: 2,
    requestDate: '2026-12-20',
    issueDate: null,
    expectedReturnDate: '2026-12-28',
    returnDate: null,
    purpose: 'Smart campus energy telemetry prototype',
    status: 'Pending',
  },
  {
    id: 'REQ-2047',
    borrowerName: 'Rohan Bhargava',
    borrowerId: '0901IO231044',
    borrowerRole: 'Student',
    department: 'IoT',
    componentId: 'CMP-1001',
    componentName: 'Ultrasonic Sensor HC-SR04',
    category: 'Sensors',
    quantity: 3,
    requestDate: '2026-12-20',
    issueDate: null,
    expectedReturnDate: '2026-12-27',
    returnDate: null,
    purpose: 'Autonomous obstacle detection rover',
    status: 'Pending',
  },
  {
    id: 'REQ-2046',
    borrowerName: 'Siddharth Joshi',
    borrowerId: '0901IO221018',
    borrowerRole: 'Student',
    department: 'IoT',
    componentId: 'CMP-3003',
    componentName: 'Raspberry Pi 4 Model B (4GB RAM)',
    category: 'Microcontrollers',
    quantity: 1,
    requestDate: '2026-12-19',
    issueDate: null,
    expectedReturnDate: '2026-12-29',
    returnDate: null,
    purpose: 'Edge MQTT broker & vision gateway',
    status: 'Pending',
  },
  {
    id: 'REQ-2045',
    borrowerName: 'Kavya Agarwal',
    borrowerId: '0901IO231036',
    borrowerRole: 'Student',
    department: 'IoT',
    componentId: 'CMP-2001',
    componentName: 'Micro Servo Motor (SG90)',
    category: 'Actuators',
    quantity: 2,
    requestDate: '2026-12-19',
    issueDate: null,
    expectedReturnDate: '2026-12-26',
    returnDate: null,
    purpose: 'Automated solar panel tracking rig',
    status: 'Pending',
  },
  {
    id: 'REQ-2044',
    borrowerName: 'Ananya Tiwari',
    borrowerId: '0901CS231001',
    borrowerRole: 'Student',
    department: 'IoT',
    componentId: 'CMP-3002',
    componentName: 'Arduino Uno R3 Microcontroller Board',
    category: 'Microcontrollers',
    quantity: 1,
    requestDate: '2026-12-15',
    issueDate: '2026-12-16',
    expectedReturnDate: '2026-12-26',
    returnDate: null,
    purpose: 'Sensor interfacing practical assignment',
    status: 'Issued',
  },
  {
    id: 'REQ-2043',
    borrowerName: 'Priya Kushwah',
    borrowerId: '0901IO221072',
    borrowerRole: 'Student',
    department: 'IoT',
    componentId: 'CMP-1004',
    componentName: 'DHT11 Temperature & Humidity Sensor',
    category: 'Sensors',
    quantity: 2,
    requestDate: '2026-12-14',
    issueDate: '2026-12-15',
    expectedReturnDate: '2026-12-25',
    returnDate: null,
    purpose: 'Greenhouse climate monitoring project',
    status: 'Issued',
  },
  {
    id: 'REQ-2042',
    borrowerName: 'Devansh Rathore',
    borrowerId: '0901IO231029',
    borrowerRole: 'Student',
    department: 'IoT',
    componentId: 'CMP-1005',
    componentName: 'MQ-2 Gas & Smoke Sensor',
    category: 'Sensors',
    quantity: 2,
    requestDate: '2026-12-08',
    issueDate: '2026-12-09',
    expectedReturnDate: '2026-12-17',
    returnDate: null,
    purpose: 'Industrial air-quality alert node',
    status: 'Overdue',
  },
  {
    id: 'REQ-2041',
    borrowerName: 'Aditya Shrivastava',
    borrowerId: '0901IO221012',
    borrowerRole: 'Student',
    department: 'IoT',
    componentId: 'CMP-4001',
    componentName: '830-Point Solderless Breadboard',
    category: 'Other Components',
    quantity: 2,
    requestDate: '2026-12-05',
    issueDate: '2026-12-06',
    expectedReturnDate: '2026-12-14',
    returnDate: '2026-12-13',
    purpose: 'Basic logic & LED indicator testing',
    status: 'Returned',
  },
]

export const initialLabFiles = [
  {
    id: 'FILE-301',
    title: 'IoT Sensor Interfacing & Telemetry Manual (IO-504)',
    department: 'IoT',
    fileType: 'Lab Manual (PDF)',
    size: '2.4 MB',
    uploadedBy: 'Prof. A. Verma',
    updatedAt: '2026-12-10',
  },
  {
    id: 'FILE-302',
    title: 'ESP32 Pinout, Wi-Fi & BLE Reference Datasheet',
    department: 'IoT',
    fileType: 'Datasheet (PDF)',
    size: '3.1 MB',
    uploadedBy: 'Prof. M. Saxena',
    updatedAt: '2026-12-12',
  },
  {
    id: 'FILE-303',
    title: 'HC-SR04 Ultrasonic Timing & Echo Wiring Guide',
    department: 'IoT',
    fileType: 'Experiment Guide (PDF)',
    size: '1.3 MB',
    uploadedBy: 'Prof. A. Verma',
    updatedAt: '2026-12-14',
  },
  {
    id: 'FILE-304',
    title: 'IoT Hardware Safety & ESD Handling SOP',
    department: 'IoT',
    fileType: 'Safety SOP (PDF)',
    size: '1.1 MB',
    uploadedBy: 'Dr. Manish Dixit',
    updatedAt: '2026-12-08',
  },
  {
    id: 'FILE-305',
    title: 'Raspberry Pi 4 GPIO & Edge MQTT Deployment Sheet',
    department: 'IoT',
    fileType: 'Experiment Guide (PDF)',
    size: '1.7 MB',
    uploadedBy: 'Prof. M. Saxena',
    updatedAt: '2026-12-15',
  },
]

export const initialFacultyList = [
  {
    id: 'FAC101',
    name: 'Prof. A. Verma',
    designation: 'Assistant Professor',
    department: 'IoT',
    specialization: 'Embedded Systems & Sensor Networks',
    email: 'a.verma@mitsgwalior.in',
    pendingApprovals: 2,
    status: 'Active',
  },
  {
    id: 'FAC114',
    name: 'Prof. M. Saxena',
    designation: 'Assistant Professor',
    department: 'IoT',
    specialization: 'Edge Computing & IoT Gateways',
    email: 'm.saxena@mitsgwalior.in',
    pendingApprovals: 2,
    status: 'Active',
  },
  {
    id: 'FAC108',
    name: 'Dr. R. Shrivastava',
    designation: 'Associate Professor',
    department: 'IoT',
    specialization: 'Wireless Protocols & Smart Automation',
    email: 'r.shrivastava@mitsgwalior.in',
    pendingApprovals: 0,
    status: 'Active',
  },
  {
    id: 'FAC122',
    name: 'Prof. N. Kulkarni',
    designation: 'Assistant Professor',
    department: 'IoT',
    specialization: 'IoT Security & Telemetry',
    email: 'n.kulkarni@mitsgwalior.in',
    pendingApprovals: 0,
    status: 'On Leave',
  },
]

export const initialStudentsList = [
  {
    id: '0901CS231001',
    name: 'Ananya Tiwari',
    department: 'IoT',
    semester: '5th Sem',
    activeLoans: 1,
    overdueCount: 0,
    eligibility: 'Eligible',
  },
  {
    id: '0901IO231044',
    name: 'Rohan Bhargava',
    department: 'IoT',
    semester: '5th Sem',
    activeLoans: 0,
    overdueCount: 0,
    eligibility: 'Eligible',
  },
  {
    id: '0901IO221018',
    name: 'Siddharth Joshi',
    department: 'IoT',
    semester: '7th Sem',
    activeLoans: 0,
    overdueCount: 0,
    eligibility: 'Eligible',
  },
  {
    id: '0901IO231029',
    name: 'Devansh Rathore',
    department: 'IoT',
    semester: '5th Sem',
    activeLoans: 1,
    overdueCount: 1,
    eligibility: 'Restricted',
  },
  {
    id: '0901IO221072',
    name: 'Priya Kushwah',
    department: 'IoT',
    semester: '7th Sem',
    activeLoans: 1,
    overdueCount: 0,
    eligibility: 'Eligible',
  },
  {
    id: '0901IO221012',
    name: 'Aditya Shrivastava',
    department: 'IoT',
    semester: '7th Sem',
    activeLoans: 0,
    overdueCount: 0,
    eligibility: 'Eligible',
  },
]

export const initialSystemActivities = [
  {
    id: 'ACT-901',
    action: 'New borrow request submitted for ESP32 Wi-Fi + BLE Kit (Qty: 2)',
    actor: 'Ananya Tiwari (0901CS231001)',
    category: 'Borrowing',
    timestamp: '12 mins ago',
  },
  {
    id: 'ACT-902',
    action: 'Low-stock threshold alert triggered for Raspberry Pi 4 (12 available)',
    actor: 'IoT Inventory Monitor',
    category: 'Inventory',
    timestamp: '45 mins ago',
  },
  {
    id: 'ACT-903',
    action: 'Uploaded HC-SR04 Ultrasonic Timing & Echo Wiring Guide PDF',
    actor: 'Prof. A. Verma (FAC101)',
    category: 'Resources',
    timestamp: '3 hours ago',
  },
  {
    id: 'ACT-904',
    action: 'Overdue reminder issued for MQ-2 Gas & Smoke Sensor (REQ-2042)',
    actor: 'IoT Dept ERP',
    category: 'Alert',
    timestamp: 'Yesterday, 4:30 PM',
  },
]
