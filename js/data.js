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
      "id": "slat-bracket",
      "dates": "Oct 2026 – Present",
      "title": "Slat-Bracket Flow Separation CFD Study",
      "subtitle": "University Project | In Progress",
      "category": "Aerodynamics & CFD",
      "shortDesc": "How the brackets that hold a wing's slats affect flow separation and stall, using the CRM-HLS high-lift wing from the 6th AIAA High Lift Prediction Workshop (HLPW-6).",
      "bullets": [
        "Ran a 25.4M-cell RANS baseline in Ansys Fluent (k-ω SST) on UCL's department cluster to prove the workflow, post-processing in Tecplot.",
        "Investigating how slat-bracket geometry drives upper-surface separation, stall behaviour and maximum lift.",
        "Next: running the baseline at a higher angle of attack to compare lift and drag with HLPW-6 workshop data.",
        "Planned: PyFluent parametric sweeps to compare bracket geometries using skin-friction and pressure data."
      ],
      "skills": [
        "Ansys Fluent",
        "CFD",
        "Tecplot",
        "HPC",
        "Linux",
        "PyFluent (planned)"
      ],
      "image": "images/projects/slat-bracket.svg",
      "githubUrl": null,
      "media": []
    },
    {
      "id": "quadcopter",
      "dates": "Jun 2025 – Present",
      "title": "PID-Tuned Quadcopter",
      "subtitle": null,
      "category": "Robotics & Controls",
      "shortDesc": "A 5-inch quadcopter I designed, built, tuned and flew, along with CFD and testing of different propellers.",
      "bullets": [
        "Designed and assembled a 5-inch quadcopter using CNC-machined CFRP plates and 1750KV motors to achieve a thrust-to-weight ratio of 8:1.",
        "Reduced oscillations by 40% by modelling PID control loops in Simulink and tuning in Betaflight.",
        "Tested the propulsion system across four motors through bench and flight trials, with a flight time of around 10 minutes.",
        "Set up failsafes including GPS auto-land, a kill switch and battery voltage monitoring.",
        "Compared tri-blade and toroidal propellers in Ansys Fluent at varying pitch angles to reduce form drag and tip vortices.",
        "3D-printed the toroidal propellers in PLA for flight testing. They fractured at the hub at higher speeds, so the next step is a tougher material such as PETG with higher infill."
      ],
      "skills": [
        "Simulink",
        "Betaflight",
        "Ansys Fluent",
        "Fusion 360",
        "CNC CFRP",
        "PID Tuning",
        "3D Printing"
      ],
      "image": "images/projects/quadcopter.jpg",
      "githubUrl": "https://github.com/rishitm05/PID-Tuned-Quadcopter",
      "reports": [{"url": "reports/quadcopter-propeller-aerodynamics.pdf", "title": "Propeller aerodynamics report", "pages": "3 pages"}],
      "media": [
        {
          "video": "media/quadcopter-flight.mp4",
          "poster": "images/projects/quadcopter-flight-poster.jpg",
          "caption": "Early flight test"
        },
        {
          "src": "images/projects/quadcopter-electronics.jpg",
          "caption": "55A speed controller fitted in the carbon-fibre frame"
        },
        {
          "src": "images/projects/quadcopter-cfd.jpg",
          "caption": "Tri-blade propeller velocity contours (Ansys Fluent)"
        },
        {
          "src": "images/projects/toroidal-cfd.jpg",
          "caption": "Toroidal propeller pressure (left) and velocity (right) contours"
        },
        {
          "src": "images/projects/toroidal-failure.jpg",
          "caption": "Printed toroidal propellers, showing the hub fractures"
        }
      ]
    },
    {
      "id": "imeche-ev",
      "dates": "Jan 2025 – Mar 2025",
      "title": "Automated EV Charging Device",
      "subtitle": "IMechE Design Challenge",
      "category": "Mechanical & CAD",
      "shortDesc": "A device that drives forward, detects a wall and returns to its start point, using only mechanisms and analogue electronics.",
      "bullets": [
        "Co-led a team of 5 through design, build, testing and a design review.",
        "Modelled the chassis and powertrain in Fusion 360, producing engineering drawings and evaluating the design using FEA (safety factor > 6).",
        "Developed a numerical model in Python to measure spring compression under load, giving an ideal spring constant of 560 N/m.",
        "Explained the choice of frame material and the design of the spring and lead-screw mechanism at the design review."
      ],
      "skills": [
        "Fusion 360",
        "FEA",
        "Python",
        "Prototyping",
        "Mechanism Design",
        "Analogue Circuitry"
      ],
      "image": "images/projects/imeche-ev.jpg",
      "githubUrl": "https://github.com/rishitm05/IMechE-Design-Challenge-Automated-EV-Charging-Device",
      "reports": [{"url": "reports/ev-charging-design-portfolio.pdf", "title": "Team design portfolio", "pages": "20 pages"}, {"url": "reports/ev-charging-poster.pdf", "title": "Team poster", "pages": "1 page"}, {"url": "reports/ev-charging-drawings.pdf", "title": "Engineering drawings", "pages": "5 pages"}],
      "media": [
        {
          "src": "images/projects/imeche-ev-build.jpg",
          "caption": "Prototype during assembly"
        },
        {
          "video": "media/imeche-ev-axle-test.mp4",
          "poster": "images/projects/imeche-ev-axle-test-poster.jpg",
          "caption": "Lead-screw and axle test"
        },
        {
          "src": "images/projects/imeche-ev-wheels.jpg",
          "caption": "Wheel and axle mounts"
        },
        {
          "src": "images/projects/imeche-ev-circuit.jpg",
          "caption": "Control circuit"
        }
      ]
    },
    {
      "id": "wind-turbine",
      "dates": "Jan 2025",
      "title": "Portable Wind Turbine",
      "subtitle": "UCL Autodesk Mechathon | 4th Place",
      "category": "Aerodynamics & CFD",
      "shortDesc": "A small wind turbine designed to be portable and produce as much power as possible, built by a team of 7.",
      "bullets": [
        "Modelled the blade profiles in Fusion 360 and used Ansys Fluent to simulate maximum RPM and estimate power output.",
        "3D-printed the blades using modified G-code to automate the process.",
        "Laser-cut an acrylic-plywood base."
      ],
      "skills": [
        "Fusion 360",
        "Ansys Fluent",
        "3D Printing",
        "G-Code",
        "Laser Cutting",
        "Aerodynamics"
      ],
      "image": "images/projects/wind-turbine.jpg",
      "githubUrl": "https://github.com/rishitm05/UCL-Autodesk-Mechathon-Portable-Wind-Turbine",
      "media": [
        {
          "video": "media/wind-turbine-test.mp4",
          "poster": "images/projects/wind-turbine-test-poster.jpg",
          "caption": "Blades spinning during a test"
        },
        {
          "src": "images/projects/wind-turbine-side.jpg",
          "caption": "Side view with the gearbox and generator"
        },
        {
          "src": "images/projects/wind-turbine-cad.jpg",
          "caption": "CAD model"
        }
      ]
    },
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
      "reports": [{"url": "reports/cricket-scoreboard-report.pdf", "title": "Full project report", "pages": "48 pages"}],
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
      "reports": [{"url": "reports/lap-counter-report.pdf", "title": "Full project report", "pages": "18 pages"}],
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
      "reports": [{"url": "reports/plant-watering-report.pdf", "title": "Full project report", "pages": "21 pages"}],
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
