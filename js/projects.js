const earlierProjects = [
  {
    id: "cricket-scoreboard",
    title: "Electronic Cricket Scoreboard",
    meta: "Nov 2023 – May 2024",
    summary: "An electronic scoreboard that tracks runs and wickets, taken from breadboard to PCB design.",
    points: [
      "Used astable and monostable circuits to increment values on 7-segment displays with cascading 4026 counters.",
      "Converted the CircuitWizard schematic to Fusion 360 and designed a PCB.",
      "Tested the circuit on breadboards and documented the full design process."
    ],
    tools: "Fusion 360, PCB Design, CircuitWizard, Prototyping, 4026 ICs",
    report: "reports/cricket-scoreboard-report.pdf",
    pages: "48 pages",
    github: "https://github.com/rishitm05/Electronic-Scoreboard",
    images: [
      ["images/projects/cricket-scoreboard-pcb.jpg", "PCB layout"],
      ["images/projects/cricket-scoreboard-render.jpg", "PCB render"]
    ]
  },
  {
    id: "lap-counter",
    title: "Lap Counter for Scalextric Racetrack",
    meta: "Jul 2023 – Nov 2023",
    summary: "A lap counter for a Scalextric track, programmed in Assembly on a PIC16F84A microcontroller.",
    points: [
      "Programmed a countdown sequence with LEDs and monitored the input signals to track lap progress.",
      "Set the lap count to increase and update in memory each time the sensor detects motion.",
      "Displayed the lap count on a 7-segment display, with a flashing LED at the end of the race.",
      "Handled signal delays so that laps are counted accurately."
    ],
    tools: "Assembly (ASM), PIC16F84A, Microcontrollers, Sensors",
    report: "reports/lap-counter-report.pdf",
    pages: "18 pages",
    github: "https://github.com/rishitm05/RC-Car-Lap-Counter",
    images: [
      ["images/projects/lap-counter-circuit.jpg", "Circuit diagram"],
      ["images/projects/lap-counter-flow.jpg", "Program flowchart"]
    ]
  },
  {
    id: "plant-watering",
    title: "Automated Plant Watering System",
    meta: "Arkwright Engineering Scholarship 2022 | Sep 2021 – Apr 2022",
    summary: "A system that waters a plant automatically, based on soil-moisture and temperature readings.",
    points: [
      "Designed op-amp comparator circuits that adjust the water supply using negative feedback.",
      "Prototyped on breadboards, then designed a housing and PCB using Fusion 360, SketchUp and Altium CircuitMaker 2.",
      "Tested each subsystem against calibrated values."
    ],
    tools: "Fusion 360, PCB Design, Op-Amps, Sensors, Altium CircuitMaker, CircuitWizard",
    report: "reports/plant-watering-report.pdf",
    pages: "21 pages",
    github: "https://github.com/rishitm05/Automatic-Plant-Watering-System",
    images: [
      ["images/projects/plant-watering-annotated.jpg", "Annotated prototype"],
      ["images/projects/plant-watering-pcb.jpg", "PCB layout"],
      ["images/projects/plant-watering-housing.jpg", "Housing design"]
    ]
  }
];
