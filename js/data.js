/* ============================================================
   data.js — Centralised portfolio data for Rishit Madireddy
   ============================================================ */

window.DATA = {

  /* ── Profile ─────────────────────────────────────────────── */
  profile: {
    name: "Rishit Madireddy",
    aboutLead: "I'm a third-year Mechanical Engineering student at UCL who likes designing, building and testing things that fly. Last summer I was an Aerodynamics Engineering Intern at Boeing, working on CFD, wind-tunnel testing and Python tools.",
    aboutBody: "I'm now Lead Drone Engineer and Team Manager at UCL Rover Team, where I manage an interdisciplinary team of 30 students, and I'm studying slat-bracket flow separation for my university project. I'm also a 2022 Arkwright Engineering Scholar.",
    email: "rmadireddy05@gmail.com",
    location: "London, UK",
    clearance: "UK BPSS Cleared",
    github: "https://github.com/rishitm05",
    linkedin: "https://www.linkedin.com/in/rishit-madireddy-6a87a0255"
  },

  /* ── Education ───────────────────────────────────────────── */
  education: {
    course: "3rd Year – MEng Mechanical Engineering, Minor in Robotics",
    institution: "University College London (UCL)",
    period: "2024 – 2028 (Expected)",
    grade: "First Class with Honours (On Track)",
    scholarship: "2022 Arkwright Engineering Scholar",
    modules: [
      "Dynamics and Control",
      "Mathematical Modelling and Analysis",
      "Thermodynamics and Fluid Mechanics",
      "Mechanics of Solids",
      "Manufacturing and Design",
      "Engineering Materials",
      "Instrumentation",
      "Design and Professional Skills",
      "Robotics and Machine Learning"
    ]
  },

  /* ── Professional Experience ─────────────────────────────── */
  experience: [
    {
      id: "boeing",
      title: "Aerodynamics Engineering Intern",
      organization: "Boeing Commercial Airplanes",
      location: "Farnborough, UK",
      period: "June 2026 – September 2026",
      bullets: [
        "Contributed to a Python package for SPOD/DMD modal analysis, used to post-process URANS simulations of the NASA Common Research Model (CRM).",
        "Investigated transonic buffet and shock-wave/boundary-layer interaction, presenting findings to Chief Engineers in technical design reviews.",
        "Conducted a ground-plane CFD study to investigate how ground-plane size influences the ground effect measured in wind-tunnel testing.",
        "Modelled watertight geometries in CATIA V5, refined meshes in HeldenMesh and ran cases through an automated in-house CFD solver.",
        "Supported low-speed wind-tunnel testing up to M0.32 at 3 bar, validating results against historical data to assess repeatability and identify anomalies."
      ],
      skills: ["CATIA V5", "HeldenMesh", "CFD", "Tecplot", "Git", "Linux", "Python", "SPOD / DMD", "Wind-Tunnel Testing"]
    },
    {
      id: "ucl-rover",
      title: "Lead Drone Engineer and Team Manager",
      organization: "UCL Rover Team",
      location: "London, UK",
      period: "February 2025 – Present",
      bullets: [
        "Managing an interdisciplinary team of 30 students building a Mars rover and drone for the European Rover Challenge, using weekly meetings to track progress.",
        "Designing an autonomous drone to fly in a Martian environment, modelling the frame in Fusion 360 and using CFD in Ansys Fluent to justify propeller choices.",
        "Modelling control systems in Simulink, integrating ArUco marker detection to achieve landings on a 1 x 1 m pad with Raspberry Pi.",
        "Designed two PCBs in KiCad, for the battery-management and robotic-arm systems.",
        "Tested six brushless steering motors and reflashed their speed controllers to fix malfunctions on the rover.",
        "Increased accuracy of the robotic arm by 25% by programming its calibration sequence on ESP32 and Arduino Mega microcontrollers."
      ],
      skills: ["Team Management", "Fusion 360", "Ansys Fluent", "CFD", "Simulink", "KiCad", "Raspberry Pi", "ArUco Vision", "ESP32", "Arduino Mega"]
    },
    {
      id: "ge-aerospace",
      title: "Virtual Internship – Explore Engineering Programme",
      organization: "GE Aerospace, Inc.",
      location: "Virtual",
      period: "July 2025 – September 2025",
      bullets: [
        "Compared energy sources for propulsion systems (SAF, LH2, LNG, etc.) by calculating cost, energy density and emissions per MJ.",
        "Calculated and plotted fan tip velocities up to M1.5 for engines with compression ratios of 50:1 using MATLAB.",
        "Prepared presentation on limitations of bypass / compression ratios in turbofan engines (e.g. fan diameter, noise, material stress)."
      ],
      skills: ["MATLAB", "Energy Systems", "Thermodynamics", "Propulsion Cycles", "Compressible Flow"]
    }
  ],

  /* ── Projects (No Dates, Direct GitHub Links) ─────────────── */
  projects: [
    {
      "id": "cricket-scoreboard",
      "dates": "Nov 2023 – May 2024",
      "title": "Electronic Cricket Scoreboard",
      "subtitle": null,
      "category": "Electronics & PCB Design",
      "shortDesc": "An electronic scoreboard that tracks runs and wickets, taken from breadboard to PCB design.",
      "bullets": [
        "Used astable and monostable circuits to increment values on 7-segment displays with cascading 4026 counters.",
        "Converted the CircuitWizard schematic to Fusion 360 and designed a PCB.",
        "Tested the circuit on breadboards and documented the full design process."
      ],
      "skills": [
        "Fusion 360",
        "PCB Design",
        "CircuitWizard",
        "Prototyping",
        "4026 ICs"
      ],
      "image": "images/projects/cricket-scoreboard.jpg",
      "githubUrl": "https://github.com/rishitm05/Electronic-Scoreboard",
      "reports": [
        {
          "url": "reports/cricket-scoreboard-report.pdf",
          "title": "Full project report",
          "pages": "48 pages"
        }
      ],
      "media": [
        {
          "src": "images/projects/cricket-scoreboard-pcb.jpg",
          "caption": "PCB layout"
        },
        {
          "src": "images/projects/cricket-scoreboard-render.jpg",
          "caption": "PCB render"
        }
      ]
    },
    {
      "id": "lap-counter",
      "dates": "Jul 2023 – Nov 2023",
      "title": "Lap Counter for Scalextric Racetrack",
      "subtitle": null,
      "category": "Embedded Systems & Assembly",
      "shortDesc": "A lap counter for a Scalextric track, programmed in Assembly on a PIC16F84A microcontroller.",
      "bullets": [
        "Programmed a countdown sequence with LEDs and monitored the input signals to track lap progress.",
        "Set the lap count to increase and update in memory each time the sensor detects motion.",
        "Displayed the lap count on a 7-segment display, with a flashing LED at the end of the race.",
        "Handled signal delays so that laps are counted accurately."
      ],
      "skills": [
        "Assembly (ASM)",
        "PIC16F84A",
        "Microcontrollers",
        "Sensors"
      ],
      "image": "images/projects/lap-counter.jpg",
      "githubUrl": "https://github.com/rishitm05/RC-Car-Lap-Counter",
      "reports": [
        {
          "url": "reports/lap-counter-report.pdf",
          "title": "Full project report",
          "pages": "18 pages"
        }
      ],
      "media": [
        {
          "src": "images/projects/lap-counter-circuit.jpg",
          "caption": "Circuit diagram"
        },
        {
          "src": "images/projects/lap-counter-flow.jpg",
          "caption": "Program flowchart"
        }
      ]
    },
    {
      "id": "plant-watering",
      "dates": "Sep 2021 – Apr 2022",
      "title": "Automated Plant Watering System",
      "subtitle": "Arkwright Engineering Scholarship 2022",
      "category": "Mechatronics & Embedded Systems",
      "shortDesc": "A system that waters a plant automatically, based on soil-moisture and temperature readings.",
      "bullets": [
        "Designed op-amp comparator circuits that adjust the water supply using negative feedback.",
        "Prototyped on breadboards, then designed a housing and PCB using Fusion 360, SketchUp and Altium CircuitMaker 2.",
        "Tested each subsystem against calibrated values."
      ],
      "skills": [
        "Fusion 360",
        "PCB Design",
        "Op-Amps",
        "Sensors",
        "Altium CircuitMaker",
        "CircuitWizard"
      ],
      "image": "images/projects/plant-watering.jpg",
      "githubUrl": "https://github.com/rishitm05/Automatic-Plant-Watering-System",
      "reports": [
        {
          "url": "reports/plant-watering-report.pdf",
          "title": "Full project report",
          "pages": "21 pages"
        }
      ],
      "media": [
        {
          "src": "images/projects/plant-watering-annotated.jpg",
          "caption": "Annotated prototype"
        },
        {
          "src": "images/projects/plant-watering-pcb.jpg",
          "caption": "PCB layout"
        },
        {
          "src": "images/projects/plant-watering-housing.jpg",
          "caption": "Housing design"
        }
      ]
    }
  ],

  /* ── Technical Skills ──────────────────── */
  skillsCategories: [
    {
      "category": "Engineering & Analysis",
      "skills": [
        "Aerodynamics",
        "CFD",
        "Meshing",
        "Wind-Tunnel Testing",
        "CAD",
        "FEA",
        "Thermodynamics",
        "Fluid Mechanics",
        "Control Systems",
        "Mechanical Design"
      ]
    },
    {
      "category": "Manufacturing & Prototyping",
      "skills": [
        "CNC Machining",
        "3D Printing",
        "Laser Cutting",
        "RoboDK",
        "Prototyping",
        "Manufacturing Processes"
      ]
    },
    {
      "category": "Software & Tools",
      "skills": [
        "CATIA V5",
        "Fusion 360",
        "Ansys Fluent",
        "PyFluent",
        "HeldenMesh",
        "Tecplot",
        "Python",
        "MATLAB",
        "Simulink",
        "Betaflight",
        "KiCad",
        "Git",
        "Linux",
        "HPC"
      ]
    }
  ]
};
