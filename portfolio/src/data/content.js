// All site content lives here so it can be edited in one place.

export const links = {
    email: "brianoeaden@gmail.com",
    github: "https://github.com/BrianoAden",
    linkedin: "https://www.linkedin.com/in/aden-briano/",
    resume: "/assets/BrianoAden_Resume.pdf",
    notes: "https://notes.adenbriano.fyi",
}

export const affiliations = [
    { name: "Rice University", logo: "/logos/rice.png", height: "h-12" },
    { name: "Georgia Tech", logo: "/logos/georgia_tech.svg", height: "h-10" },
    { name: "AMD", logo: "/logos/amd.svg", height: "h-7" },
    { name: "General Dynamics Mission Systems", logo: "/logos/general_dynamics.svg", height: "h-3" },
]

export const education = [
    {
        dates: "Aug 2026 – May 2028 (expected)",
        school: "Georgia Institute of Technology – Atlanta, GA",
        logo: "/logos/georgia_tech.svg",
        logoAlt: "Georgia Tech logo",
        icon: "GraduationCap",
        degree: "M.S. in Electrical & Computer Engineering",
        details: [
            { heading: "GPA", items: ["3.5 / 4.0"] },
            { heading: "Coursework", items: ["Advanced VLSI Systems", "Digital Systems Testing"] },
        ],
    },
    {
        dates: "Aug 2022 – May 2026",
        school: "Rice University – Houston, TX",
        logo: "/logos/rice.png",
        logoAlt: "Rice University logo",
        icon: "GraduationCap",
        degree: "B.S. in Electrical & Computer Engineering",
        image: "/images/rice_graduation.jpg",
        imageAlt: "Graduating from Rice with friends at Rice Stadium",
        imagePosition: "50% 72%",
        details: [
            { heading: "GPA", items: ["3.55 / 4.0"] },
            { heading: "Coursework", items: ["VLSI Systems Design", "Advanced VLSI", "High Performance Computer Architecture", "Digital Logic Design"] },
            { heading: "Involvement", items: ["Rice Robotics Club – Rover Electrical Team", "HackRice"] },
        ],
    },
    {
        dates: "Aug 2018 – May 2022",
        school: "Karen Wagner High School – San Antonio, TX",
        logo: "/logos/wagner.png",
        logoSquare: true,
        image: "/images/questbridge_match.jpg",
        imageAlt: "Celebrating my QuestBridge match with Rice University",
        imagePosition: "50% 38%",
        logoAlt: "Karen Wagner High School Thunderbirds logo",
        icon: "School",
        degree: "High School Diploma",
        details: [],
    },
]

export const experience = [
    {
        dates: "Starting Jan 2027",
        org: "Advanced Micro Devices (AMD) – Austin, TX",
        logo: "/logos/amd.svg",
        logoAlt: "AMD logo",
        role: "Silicon Design Engineer (Full-Time)",
        icon: "Cpu",
        bullets: [],
    },
    {
        dates: "May 2026 – Dec 2026",
        org: "Advanced Micro Devices (AMD) – Austin, TX",
        logo: "/logos/amd.svg",
        logoAlt: "AMD logo",
        role: "Silicon Design Engineer Co-Op",
        image: "/images/amd_holiday_party.jpg",
        imageAlt: "Photo booth with my team at the AMD TE holiday party, 2026",
        icon: "Cpu",
        bullets: [],
    },
    {
        dates: "Jan 2026 – May 2026",
        org: "Rice University ECE Department – Houston, TX",
        logo: "/logos/rice.png",
        logoAlt: "Rice University logo",
        role: "VLSI Systems Design Teaching Assistant",
        icon: "Presentation",
        image: "/projects/integrated_core.png",
        imageAlt: "Chip layout from the VLSI Systems Design course project",
        bullets: [
            "Mentored 90+ students through the end-to-end VLSI flow: Verilog design, QuestaSim verification, 0.5 µm synthesis in Design Compiler, place and route in Innovus and Magic, and IRSIM simulation",
            "Hosted office hours twice a week on timing analysis, FSM + datapath design, logic families, and memory design",
        ],
    },
    {
        dates: "Aug 2025 – Dec 2025",
        org: "Rice University ECE Department – Houston, TX",
        logo: "/logos/rice.png",
        logoAlt: "Rice University logo",
        role: "Digital Logic Design Teaching Assistant",
        icon: "Presentation",
        image: "/projects/16b.jpeg",
        imageAlt: "Boolean Board FPGA running the course's 16-bit processor",
        bullets: [
            "Guided 90+ students through the implementation and verification of a single-cycle 16-bit processor in Verilog",
            "Troubleshot FPGA synthesis and implementation issues on Boolean Boards in AMD Vivado for student labs",
        ],
    },
    {
        dates: "May 2025 – Oct 2025",
        org: "General Dynamics Mission Systems – Scottsdale, AZ",
        logo: "/logos/general_dynamics.svg",
        logoAlt: "General Dynamics logo",
        role: "Systems Engineering Intern",
        icon: "Satellite",
        bullets: [
            "Tested 14 flight modules for function and performance, enabling early unit stackup and feature pass-off",
            "Traced a CAN failure on a $100K+ control module to a misrouted LVDS receiver IC, preventing a multi-week delay",
            "Authored and redlined test procedures for space-qualified, ESD-sensitive digital and RF flight hardware",
        ],
    },
    {
        dates: "May 2025 – May 2026",
        org: "Rice Robotics Club – Houston, TX",
        logo: "/logos/rice.png",
        logoAlt: "Rice University logo",
        role: "Electrical Hardware Systems Architect",
        video: { id: "-QuDbw-hVag", title: "University Rover Challenge 2026 SAR Submission" },
        icon: "Bot",
        image: "/images/rover_urc2026.jpg",
        imageAlt: "The Rice Robotics rover with its robotic arm and science payload",
        bullets: [
            "Oversaw the rover's electrical systems, including power distribution, controls, and RF",
            "Wrote Python/C++ scripts packaging commands and telemetry for the 900 MHz link between the host PC and rover",
            "Designed and validated PCBs for the drivetrain, science payload, and CAN-bus robotic arm",
        ],
    },
    {
        dates: "Aug 2024 – May 2025",
        org: "Rice Robotics Club – Houston, TX",
        logo: "/logos/rice.png",
        logoAlt: "Rice University logo",
        role: "Rover Electrical Sub-Team Lead",
        icon: "Bot",
        image: "/projects/rover.png",
        imageAlt: "An earlier version of the Rice Robotics rover",
        bullets: [],
    },
    {
        dates: "Aug 2024 – Jun 2025",
        org: "Rice University Math Department – Houston, TX",
        logo: "/logos/rice.png",
        logoAlt: "Rice University logo",
        role: "MidWeek Math Trainer",
        icon: "Calculator",
        bullets: [
            "Led exam review sessions for 200+ Calculus I and II students in a team of 4",
            "Wrote exam keys and mock exam problems for future review sessions",
        ],
    },
    {
        dates: "Jun 2024 – Aug 2024",
        org: "Rice University – Houston, TX",
        logo: "/logos/rice.png",
        logoAlt: "Rice University logo",
        role: "Rice Emerging Scholars Program Fellow",
        icon: "Users",
        image: "/images/resp_fellows.jpg",
        imageAlt: "The RESP fellows on Rice's campus",
        bullets: [
            "Supported 50 first-generation, limited-income STEM freshmen in a team of 9 over 8 weeks",
            "Mentored 3 engineering design teams and hosted 15+ office hours and 6 exam reviews for calculus and physics",
        ],
    },
    {
        dates: "May 2023 – Jul 2023",
        org: "Rice University – Houston, TX",
        logo: "/logos/rice.png",
        logoAlt: "Rice University logo",
        role: "Research Fellow",
        icon: "FlaskConical",
        image: "/images/research_poster.jpg",
        imageAlt: "Presenting my GAMERA model visualization poster",
        bullets: [
            "Built magnetohydrodynamic visualizations of the GAMERA model with Trame and ParaView, in partnership with the Johns Hopkins APL Center for Geospace Storms",
            "Produced quicklook plots of Earth's magnetic field on a high-performance supercomputer to help calibrate GAMERA's outputs",
        ],
    },
    {
        dates: "Jan 2023 – Dec 2023",
        org: "Rice University – Houston, TX",
        logo: "/logos/rice.png",
        logoAlt: "Rice University logo",
        role: "Calculus II Grader",
        icon: "PenLine",
        bullets: ["Graded and gave feedback on homework for 60+ Calculus II students"],
    },
]

// level: 0–100 on an Introduced → Proficient → Expert scale. Adjust these to your own judgment.
export const skills = [
    {
        group: "HDL & Programming",
        items: [["Verilog", 85], ["SystemVerilog", 60], ["C / C++", 70], ["Python", 75], ["MATLAB", 60], ["Assembly", 55]],
    },
    {
        group: "Digital Design & Verification",
        items: [["Siemens QuestaSim", 75], ["Synopsys Design Compiler", 65], ["Cadence Innovus", 60], ["Synopsys Verdi", 55], ["Synopsys ZeBu", 45]],
    },
    {
        group: "Custom & Analog Design",
        items: [["Cadence Virtuoso", 70], ["Magic VLSI / IRSIM", 70], ["HSPICE", 65], ["LTSpice", 60], ["XSchem / ngspice", 55]],
    },
    {
        group: "FPGA & HLS",
        items: [["AMD Vivado", 75], ["Vitis HLS", 65], ["Vitis Model Composer", 55]],
    },
    {
        group: "PCB & Embedded",
        items: [["KiCad", 70], ["Microcontroller Firmware (ESP32, Silicon Labs)", 65], ["EAGLE", 50], ["HyperLynx", 45]],
    },
]

export const awards = [
    { title: "QuestBridge National College Match Scholar", lines: ["Full-ride scholarship to Rice University, Dec 2021 – awarded to about 1,700 students nationwide"] },
    { title: "HackRice 2023", lines: ["First Timers Category Winner – D&D Discord Bot"] },
]

export const interests = ["Travel", "Chess", "Speedcubing", "Comic books & manga", "TV shows", "My dog Brady", "Family & friends"]

// image: path in /public, or null to show the metric panel instead.
export const projects = [
    {
        title: "Snake Game ASIC",
        subtitle: "VLSI Systems Design",
        image: "/projects/integrated_core.png",
        text: "Designed a two-phase-clocked FSM and datapath in Verilog for an 8×8 LED Snake game in a team of 3. Synthesized 3,435 cells and closed timing at 20 MHz in a 0.5 µm process with Design Compiler, then placed and routed in Innovus to fit a 64-pin padframe and verified the layout in IRSIM.",
        details: "/snakeasic",
        github: "https://github.com/BrianoAden/SnakeASIC",
    },
    {
        title: "Adder Design Competition",
        subtitle: "CMOS Circuit Design",
        image: "/projects/Kogge_Stone.png",
        text: "Designed and benchmarked CMOS full adders across logic families, cutting propagation delay 54%. Built 32-bit square-root carry-select adders in Cadence Virtuoso, reducing delay 3.3%, average current 58%, and energy-delay product 61%.",
        details: "/addercomp",
    },
    {
        title: "5T OTA Design & Verification",
        subtitle: "Analog Circuit Design",
        image: "/projects/ota_schematic.jpg",
        text: "Designed low-power and high-performance 5T OTAs in the SkyWater 130 PDK with XSchem and ngspice. Built testbenches for DC gain, GBW, phase margin, slew rate, PSRR, and CMRR, and ran an ablation study comparing ChatGPT- and Gemini-suggested transistor sizings.",
        details: "/otadesign",
    },
    {
        title: "5-Stage Scoreboard Processor",
        subtitle: "High Performance Computer Architecture",
        image: null,
        metric: { value: "50.93%", label: "MIPS increase" },
        text: "Built a 5-stage scoreboard simulator in C with dynamic register renaming to remove WAW and WAR hazards. Also simulated multicore cache coherence, analyzing how bus contention and false sharing limit speedup as cores are added.",
    },
    {
        title: "Systolic Array Matrix Multiplier",
        subtitle: "Advanced VLSI",
        image: null,
        metric: { value: "136 MHz", label: "operating clock" },
        text: "Designed a hierarchical systolic array for pipelined 4×4, 16-bit matrix multiplication in Model Composer and tested it in MATLAB. Explored Vitis HLS pragma optimizations and AXI4-Lite interfacing to the ARM core.",
    },
    {
        title: "Rice Robotics Rover",
        subtitle: "Hardware Systems Architect",
        image: "/projects/rover.png",
        text: "Led the rover's electrical systems, including power distribution, controls, and RF. Designed PCBs for the drivetrain, science payload, and CAN-bus robotic arm, and wrote Python/C++ telemetry over a 900 MHz link.",
    },
    {
        title: "32-bit RISC-V Processor",
        subtitle: "Personal Project",
        image: "/projects/riscv.jpeg",
        text: "Implementing a full 32-bit RISC-V soft processor in Verilog, using QuestaSim to verify functionality.",
        github: "https://github.com/BrianoAden/32bRISC-V",
    },
    {
        title: "Single Cycle 16-Bit Processor",
        subtitle: "Digital Logic Design",
        image: "/projects/16b.jpeg",
        text: "Developed a single-cycle 16-bit processor in Verilog supporting arithmetic and logic instructions, verified it in Vivado, and programmed it onto a Real Digital Boolean Board FPGA.",
        github: "https://github.com/BrianoAden/16-b-Processor",
    },
    {
        title: "Tennis Ball Analyzer",
        subtitle: "Engineering Design",
        image: "/projects/tennisball.jpeg",
        text: "Built a handheld analyzer in a team of 5 that sorts tennis balls by stiffness into competitive, practice, and recycle categories. Wrote ESP32 firmware for a load cell and rotary encoder and designed the custom PCB in KiCad.",
        details: "https://rice.digication.com/aden-briano-1/design-analysis-stage",
        github: "https://github.com/BrianoAden/TennisBallAnalyzer",
    },
    {
        title: "Dog Treat Launcher",
        subtitle: "Embedded Systems",
        image: "/projects/dogtreatlauncher.jpeg",
        text: "Designed and prototyped an embedded game for my dog Brady on a PocketBeagle in Python, with Wi-Fi control and a speech-trained ML model.",
        details: "https://www.hackster.io/aden-briano/edes301-dog-treat-launcher-bcfb15",
        github: "https://github.com/BrianoAden/Dog-Treat-Launcher",
    },
    {
        title: "Radar Gun",
        subtitle: "Embedded Systems",
        image: "/projects/radar.png",
        text: "Designed and iterated on a radar gun PCB in KiCad around a TI microcontroller to measure the speed of Rice Beer Bike competitors.",
        details: "https://nkh5.github.io/ELEC327-Final-Project/",
        github: "https://github.com/BrianoAden/RadarGun",
    },
    {
        title: "D&D Discord Bot",
        subtitle: "HackRice Winner",
        image: "/projects/dndbot.png",
        text: "Built a Discord bot in a team of 4 in under 48 hours to run D&D campaigns, winning the HackRice First Timers category.",
        details: "https://devpost.com/software/dungeons-and-dragons-discord-bot",
        github: "https://github.com/BrianoAden/dnd-discord-bot",
    },
]
