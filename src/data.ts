// ALL of your content lives in this file. To add something, copy an existing
// object in the right list below, paste it after the last one, and edit the text.

export interface Metric {
  value: string; // big number, e.g. "45x"
  label: string; // what it means
}

export interface Role {
  title: string;
  org: string;
  dates: string;
  points: string[];
}

export interface Entry {
  title: string;
  subtitle?: string;
  metric?: Metric; // optional, delete the line if you have no number
  points: string[];
  tags: string[];
  wide?: boolean; // true = spans the full width of the grid
  link?: { label: string; href: string }; // optional repo / demo link
}

export const profile = {
  name: "Aden Wang", 
  school: "McMaster University",
  program: "Computer Engineering",
  tagline:
    "Computer engineering student who builds embedded systems, FPGA designs and data tooling, from sensor boards on a race car to a hardware JPEG decoder.",
  pills: ["Co-op: 4, 8, 12 or 16 months", "GPA 11.3 / 12", "Grad. April 2029"],
};

export const contact = {
  //email: "your.email@example.com", 
  github: { label: "github.com/Aaa5404", href: "https://github.com/Aaa5404" }, 
  linkedin: { label: "linkedin.com/in/aden-wang-508200350/", href: "https://www.linkedin.com/in/aden-wang-508200350/" }, 
};

export const experience: Role[] = [
  {
    title: "Data Acquisition Analyst",
    org: "McMaster Baja Racing Team",
    dates: "Sept. 2024 – Present",
    points: [
      "Tested and verified the C/C++ embedded software on sensor boards that measure force and strain on the race vehicle.",
      "Soldered small electronic components and assembled data collection hardware to match design specifications.",
    ],
  },
  {
    title: "Technical IT Assistant",
    org: "Ontario Public Service",
    dates: "April 2025 – August 2025",
    points: [
      "Tested and validated 80+ business reports using Python, Excel macros and Power Query, catching data inconsistencies across live systems before they reached users.",
      "Built custom audit reports with SQL and automated combining data from multiple systems using Python, helping the team make data-driven decisions.",
    ],
  },
];

export const projects: Entry[] = [
  {
    title: "Hardware Implementation of Image Decoder",
    subtitle: "Digital Systems Design · FPGA",
    wide: true,
    metric: { value: "97.5%", label: "multiplier utilization under strict hardware resource limits" },
    points: [
      "Designed a hardware-accelerated JPEG-style image decoder in SystemVerilog, implementing a 2D inverse discrete cosine transform (IDCT) using matrix multiplication, pipelined MAC units, BRAM-based data buffering and hierarchical address generation.",
    ],
    tags: ["SystemVerilog", "FPGA", "Quartus", "ModelSim"],
  },
  {
    title: "Wireless Racing Telemetry Display",
    subtitle: "ESP32 · Baja racing data",
    metric: { value: "45x", label: "faster display updates: 26.6 ms to 0.58 ms" },
    points: [
      "Built a wireless dashboard on an ESP32 that shows live racing data streamed from a PC over a custom network protocol.",
      "Structured the software so data reception and screen updates run in parallel without conflicts.",
      "Wrote the screen driver from scratch and optimized it.",
    ],
    tags: ["C", "C++", "Python", "ESP32"],
  },
  {
    title: "3D Room Scanner",
    subtitle: "Microcontroller · distance sensor · stepper motor",
    metric: { value: "5 mm", label: "accuracy, scans up to 4 m, 32 measurements per 360° scan" },
    points: [
      "Built a device that scans its surroundings and maps them in 3D, using a distance sensor mounted on a stepper motor and controlled by a microcontroller.",
      "Sent the data to a PC in real time to generate a 3D model and visualization.",
    ],
    tags: ["C", "MATLAB", "Embedded"],
  },
  {
    title: "Automated Dispensing Cabinet & Hospital Monitoring System",
    subtitle: "Team of five",
    points: [
      "Developed a Python-based automated dispensing cabinet and hospital monitoring system, applying software engineering principles.",
      "Built database-integrated status monitoring and event logging to track system activity and operational state.",
      "Coordinated team contributions with GitHub Organizations, using version control and repository management.",
    ],
    tags: ["Python", "SQL", "Git"],
  },
  {
    title: "LaTeX Resume Customization Tool",
    subtitle: "Desktop GUI",
    points: [
      "Built a Python Tkinter GUI that toggles resume sections, projects and individual bullet points in existing LaTeX resumes.",
      "Added automatic skills synchronization based on enabled content, with manual skill management and project associations.",
      "Saved settings in JSON and automated PDF generation, keeping original source files intact.",
    ],
    tags: ["Python", "Tkinter", "LaTeX", "JSON"],
  },
];

export const labs: Entry[] = [
  {
    title: "Programmable Chip (FPGA) Labs",
    subtitle: "Digital Systems Design",
    points: [
      "Programmed a chip in SystemVerilog to read keyboard input, show it on an LCD screen, and detect and count matching character pairs in real time.",
      "Built a digital stopwatch-style counter with start/stop, count up/down and load controls, including button debouncing for reliable input.",
      "Designed and tested the chip's memory systems, verifying everything in ModelSim simulation before running on hardware.",
    ],
    tags: ["SystemVerilog", "ModelSim", "Quartus"],
  },
  {
    title: "Electronic Circuit Design Labs",
    subtitle: "Electronic Devices and Circuits",
    points: [
      "Designed, simulated (PSpice) and tested circuits, using an oscilloscope and logic analyzer to confirm they performed as intended.",
      "Built a working digital-to-analog converter from individual components, turning 3-bit digital inputs into a precise 5 V output signal.",
      "Designed a logic gate at the transistor level and compared it against a more efficient alternative, measuring speed and signal quality in the lab.",
    ],
    tags: ["PSpice", "Oscilloscope", "Logic Analyzer"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["C", "C++", "Python", "MATLAB", "SystemVerilog", "SQL"] },
  {
    group: "Tools & software",
    items: ["Git/GitHub", "Linux", "CMake", "Quartus", "ModelSim", "PSpice", "SolidWorks", "AutoCAD", "Microsoft Office"],
  },
  { group: "Hardware", items: ["PCB soldering", "3D printing", "Oscilloscope", "Logic analyzer"] },
];

export const education = {
  school: "McMaster University",
  degree: "B.Eng. Computer Engineering, Level III (Co-op program)",
  detail: "Anticipated graduation: April 2029 · Available for 4, 8, 12 or 16 month terms",
  gpa: "GPA 11.3 / 12",
  courses: [
    "Digital Systems Design",
    "Microprocessor Systems Project",
    "Software Development",
    "Logic Design",
    "Electronic Devices and Circuits I, II",
    "Data Structures and Algorithms",
  ],
};
