/* Full syllabus and content data for Emertxe ECEP Modules 1-9
   This file intentionally contains the complete syllabus and structured fields
   used by app.js to render the UI. Do NOT remove or heavily summarize topics. */
const SYLLABUS = [
  {
    id: "M1",
    title: "MODULE 1 — LINUX SYSTEMS",
    objectives:["Familiarize with Linux OS commands, tools, editors","Use Linux as a development platform for Embedded Systems"],
    overview: "Linux basics and embedded environment; Command-line productivity and automation",
    duration: "1 Week",
    platform: "Linux (Ubuntu) / WSL (Ubuntu)",
    topics:[
      "Overview of Linux OS",
      "Getting started with Linux",
      "Command Line Interface (CLI)",
      "Shell commands and filtering commands",
      "Redirection and pipes",
      "Directory and file system structure",
      "Visual editor (VIM)"
    ],
    beginner: "Learn essential Linux commands, navigating file systems, basic shell usage and simple scripting to become productive in a Linux dev environment.",
    advanced: "Shell automation, advanced vim workflows, writing robust shell scripts, and using Linux for build automation and CI — skills that increase reliability and interview value.",
    miniProject: {
      title: "CLI Tools Bundle",
      description: "Create a set of shell scripts that automate file backups, logs rotation and a small report generator using pipes and redirection.",
    },
    majorProject: {
      title: "Automated Build & Test Toolchain",
      description: "Design a reproducible build-and-test shell toolchain for a small C project that runs in WSL/Ubuntu, includes logging, and can be used by others.",
    },
    tools:["Bash","Vim","GNU Coreutils","grep/sed/awk","WSL/Ubuntu"],
    resources:{free:[{"name":"The Linux Command Line (W. Shotts)","link":"https://linuxcommand.org/"},{"name":"Vim Tutor","link":"vimtutor: (run in terminal)"}],paid:[{"name":"Linux Fundamentals — Paid Course","link":"https://example.com"}]}
  },
  {
    id: "M2",
    title: "MODULE 2 — ADVANCED C",
    objectives:["Strong C fundamentals","Logic-to-code translation","Embedded-oriented programming confidence"],
    duration: "2 Months",
    platform: "Linux / Windows / macOS",
    topics:[
      "Problem solving and algorithms",
      "Operators, conditionals, loops",
      "Arrays and pointers",
      "Structures and unions",
      "Functions and recursion",
      "Files and preprocessor directives",
      "Standard I/O",
      "Storage classes",
      "Project creation and build process",
      "Logic translation and dry-run techniques"
    ],
    beginner: "Master C syntax, memory model, pointers, structs—build confidence translating logic into reliable C programs.",
    advanced: "Low-level memory handling, optimization, defensive programming, and writing portable embedded-oriented C code suitable for firmware and drivers.",
    miniProject:{title:"Data Logger in C",description:"Implement a file-based data logger reading simulated sensors, using structs, I/O and modular code."},
    majorProject:{title:"Modular Embedded Library",description:"Create a reusable C library with clear API, build scripts, unit tests and example application."},
    tools:["GCC","Make","GDB","Valgrind","Build tools"],
    resources:{free:[{"name":"C Programming - TutorialsPoint","link":"https://www.tutorialspoint.com/cprogramming/"}],paid:[{"name":"Advanced C Programming Course","link":"https://example.com"}]}
  },
  {
    id: "M3",
    title: "MODULE 3 — DATA STRUCTURES & LOGIC ANALYSIS",
    preReq: "Proficiency in C",
    duration: "1 Month",
    topics:[
      "Introduction to data structures",
      "Algorithm analysis",
      "Makefiles",
      "Coding guidelines",
      "Project and library creation",
      "Abstract Data Types (ADT)",
      "Stacks",
      "Queues",
      "Linked lists",
      "Trees",
      "Recursion",
      "Sorting algorithms",
      "Hashing"
    ],
    beginner: "Understand common data structures, their implementations in C, and how to analyze algorithmic complexity.",
    advanced: "Design efficient ADTs, memory-aware data structures, and build reusable libraries with Makefiles and tests for performance-sensitive code.",
    miniProject:{title:"ADT Library",description:"Implement a small ADT library (stack, queue, linked list) and consume it in a demo application."},
    majorProject:{title:"Performance-Critical Module",description:"Build and benchmark different sorting & hashing strategies for large datasets; present analysis."},
    tools:["GCC","Make","Valgrind","Profilers"],
    resources:{free:[{"name":"GeeksforGeeks Data Structures","link":"https://www.geeksforgeeks.org/data-structures/"}],paid:[]}
  },
  {
    id: "M4",
    title: "MODULE 4 — C++ PROGRAMMING",
    duration: "10 Days",
    topics:[
      "Introduction to C++ and OOP",
      "Objects and classes",
      "Constructors and destructors",
      "this pointer",
      "Inheritance",
      "Function overriding",
      "Virtual functions",
      "Polymorphism",
      "Pure virtual functions",
      "Virtual base classes",
      "Function templates",
      "Class templates"
    ],
    beginner: "Learn object-oriented design patterns, classes and templates to structure larger applications cleanly.",
    advanced: "Use C++ for embedded-friendly patterns, RAII, zero-overhead abstractions and template-based utilities to write safe, efficient code.",
    miniProject:{title:"OOP Device Model",description:"Model a set of devices and sensors using classes, inheritance and polymorphism with simple simulations."},
    majorProject:{title:"Modular C++ Toolkit",description:"Create a small C++ toolkit (templates, classes) that can be used in embedded simulations or host tools."},
    tools:["G++","CMake (optional)","GDB"],
    resources:{free:[{"name":"C++ Reference","link":"https://en.cppreference.com/"}],paid:[]}
  },
  {
    id: "M5",
    title: "MODULE 5 — BASIC ELECTRONICS",
    duration: "2 Weeks",
    topics:[
      "Passive elements (resistor, capacitor, inductor)",
      "Kirchhoff’s Voltage Law (KVL)",
      "Kirchhoff’s Current Law (KCL)",
      "Series and parallel circuits",
      "Semiconductor fundamentals",
      "PN junction diode",
      "BJT",
      "FET",
      "Thyristors",
      "Integrated circuits",
      "Transistor applications",
      "Operational amplifiers",
      "Oscillators (Op-Amp based)"
    ],
    beginner: "Build a foundation in circuit theory, passive and active components to interface electronics with microcontrollers.",
    advanced: "Circuit design for signal conditioning, op-amp configurations, noise analysis and practical PCB-level considerations for embedded systems.",
    miniProject:{title:"Sensor Conditioning Circuit",description:"Design and simulate a simple signal conditioning circuit for a sensor using op-amps and passive components."},
    majorProject:{title:"Low-noise Analog Frontend",description:"Design and document an analog frontend for a real sensor, including biasing, filtering and PCB notes."},
    tools:["Multisim/Proteus/MakerSim","Breadboard & components"],
    resources:{free:[],paid:[]}
  },
  {
    id: "M6",
    title: "MODULE 6 — MICROCONTROLLERS",
    duration: "1+ Month",
    platforms:["PIC (Rhydolabz board)","PICSimLab (Simulator)"],
    topics:[
      "Introduction to embedded systems",
      "Microprocessors vs microcontrollers",
      "GPIO programming",
      "Analog I/O",
      "Memory usage",
      "Timers",
      "Counters",
      "Interrupts and sources",
      "Communication protocols: UART, SPI, I2C, CAN"
    ],
    beginner: "Get hands-on with microcontroller basics: GPIO, ADC, timers and simple serial protocols.",
    advanced: "Interrupt-driven designs, power-aware coding, peripheral integration and building robust communication stacks for real-time embedded systems.",
    miniProject:{title:"Peripheral Demo Board",description:"Implement GPIO, ADC and UART demos using the PIC platform or simulator."},
    majorProject:{title:"Capstone: Embedded Device with Sensors",description:"A capstone project integrating sensors, timers, interrupts and a communication link (UART/SPI/I2C), suitable for a resume."},
    tools:["PIC toolchain","PICSimLab","MPLAB","Logic Analyzers"],
    resources:{free:[],paid:[]}
  },
  {
    id: "M7",
    title: "MODULE 7 — LINUX INTERNALS & NETWORKING",
    preReq: "C programming, OS fundamentals",
    duration: "1+ Month",
    topics:[
      "Linux OS architecture",
      "System calls",
      "Processes",
      "POSIX threads",
      "Multithreading",
      "Synchronization",
      "Race conditions",
      "Mutex",
      "Semaphores",
      "IPC: Signals, Pipes, FIFO, Shared memory, System V semaphores",
      "Sockets: TCP, UDP, Client-server programming"
    ],
    beginner: "Learn how user programs interact with the kernel, basic IPC and process/thread lifecycle for systems programming.",
    advanced: "Implement concurrent programs, design safe synchronization, and build client-server applications with sockets and shared memory for performance.",
    miniProject:{title:"Client-Server Chat",description:"Build a simple TCP/UDP client-server example demonstrating sockets and basic IPC."},
    majorProject:{title:"Concurrent Data Server",description:"Implement a multithreaded server using threads, synchronization and IPC for shared resources."},
    tools:["GCC","gdb","strace","netcat"],
    resources:{free:[],paid:[]}
  },
  {
    id: "M8",
    title: "MODULE 8 — EMBEDDED LINUX ON ARM",
    duration: "",
    platform:["BeagleBone Black (ARM Cortex-A8)","QEMU Emulator"],
    topics:[
      "Embedded Linux development environment",
      "Cross-compilation toolchain",
      "Target hardware overview",
      "Bootloading",
      "Flash memory",
      "EEPROM",
      "U-Boot: Configuration, Compilation, Booting",
      "Linux kernel: Configuration, Compilation, Booting",
      "Root file systems"
    ],
    beginner: "Set up cross-compilation and understand bootloaders and kernels; boot a simple Linux image in QEMU or on BeagleBone.",
    advanced: "Build custom U-Boot and Linux kernels, craft minimal rootfs, manage boot args, and deploy to target storage for production-like embedded Linux builds.",
    miniProject:{title:"Boot a Custom Kernel",description:"Cross-compile a kernel and boot with QEMU or BeagleBone using a minimal rootfs."},
    majorProject:{title:"Advanced Embedded Linux Project",description:"Full workflow: cross-toolchain, U-Boot customization, kernel device tree, and a target-ready rootfs for a product demo."},
    tools:["GCC cross-toolchain","QEMU","U-Boot","Buildroot/Yocto"],
    resources:{free:[],paid:[]}
  },
  {
    id: "M9",
    title: "MODULE 9 — QT PROGRAMMING",
    platform: "Linux (Ubuntu)",
    topics:[
      "Qt framework overview",
      "Qt development environment",
      "Qt Core classes",
      "Utility and container classes",
      "UI development using Widgets",
      "Qt Designer",
      "Painting",
      "Multimedia",
      "Animations",
      "Design patterns",
      "Multithreading in Qt",
      "Qt Quick",
      "QML",
      "Integrating QML with C++"
    ],
    beginner: "Learn basics of Qt and build simple UIs with Widgets and Qt Designer to create desktop tools for embedded projects.",
    advanced: "Design responsive UIs with QML, multi-threaded backends, multimedia integration and connect C++ cores to QML frontends for professional embedded GUIs.",
    miniProject:{title:"Qt Device Monitor",description:"Build a small Qt application that monitors simulated device data and plots it in real-time."},
    majorProject:{title:"GUI + Embedded Integration",description:"Create a resume-ready project connecting a Qt GUI to an embedded device or simulator, including deployment notes."},
    tools:["Qt Creator","Qt5/6","QML","C++"],
    resources:{free:[],paid:[]}
  }
];

/* Projects details required by project page (capstone after Module 6, advanced after Module 8, GUI+Embedded Module 9) */
const PROJECTS = [
  {
    id: "P6-capstone",
    module: "M6",
    title: "Capstone: Embedded Sensor Device",
    problem: "Build a data acquisition and communication device that reads sensors, processes data, and sends it over UART/SPI to a host.",
    skills:["GPIO/ADC","Timers & Interrupts","UART/SPI/I2C","Low-level C","System integration"],
    hw:["PIC or similar MCU board","Sensors (temp, light)","Breadboard & wiring","Power supply"],
    sw:["PIC toolchain","Simulator (PICSimLab)","GCC/Make tools"],
    resume:["Implemented an embedded data-acquisition system with sensor fusion and UART communication","Designed interrupt-driven firmware and timing-critical handlers"]
  },
  {
    id: "P8-advanced",
    module: "M8",
    title: "Advanced Embedded Linux Project",
    problem: "Design an embedded Linux system: custom U-Boot, kernel config, and rootfs for a target device that boots and runs a service.",
    skills:["Cross-compilation","U-Boot","Kernel build","Rootfs creation","Deployment to target"],
    hw:["BeagleBone Black or compatible","SD card"],
    sw:["Cross-toolchain","Buildroot/Yocto","QEMU"],
    resume:["Built and deployed a custom Linux image with U-Boot and kernel optimizations","Configured hardware-specific device tree and root filesystem"]
  },
  {
    id: "P9-gui",
    module: "M9",
    title: "GUI + Embedded Integration",
    problem: "Create a Qt GUI that communicates with an embedded device (serial/socket) to monitor and control device behavior.",
    skills:["Qt Widgets/QML","Multithreading","Serial/Socket comms","C++ integration","GUI design"],
    hw:["Embedded device or emulator","Host machine for GUI"],
    sw:["Qt Creator","C++ toolchain","Communication libraries"],
    resume:["Built an integrated GUI and device backend, enabling real-time control and telemetry","Implemented thread-safe communication between UI and device stack"]
  }
];

/* Static resources and careers for pages */
const RESOURCES = {
  free: [
    {name:"Linux Fundamentals - TLCL", link:"https://linuxcommand.org/"},
    {name:"C Programming Tutorials", link:"https://www.tutorialspoint.com/cprogramming/"},
    {name:"Qt Documentation", link:"https://doc.qt.io/"}
  ],
  paid: [
    {name:"Embedded Systems Courses (example)", link:"https://example.com"}
  ]
};

const CAREERS = [
  {
    role: "Embedded Engineer",
    skills:["C/C++","Microcontrollers","GPIO/Peripherals","RTOS basics"],
    modules:["M2","M3","M5","M6"],
    salary: "3.5 - 9 LPA (India)",
    cert:["Certified Embedded Systems Engineer"]
  },
  {
    role: "Firmware Engineer",
    skills:["Low-level C","Memory/performance","Debugging","Boot sequences"],
    modules:["M2","M3","M6","M7"],
    salary: "4 - 12 LPA (India)",
    cert:["Embedded Firmware Certification"]
  },
  {
    role: "Embedded Linux Engineer",
    skills:["Kernel & bootloader","Cross-compilation","Device Trees","U-Boot"],
    modules:["M7","M8","M6"],
    salary: "6 - 18 LPA (India)",
    cert:["Linux Foundation Certified Engineer"]
  },
  {
    role: "Device Driver Engineer",
    skills:["Kernel programming","C","Concurrency","Hardware interfaces"],
    modules:["M2","M7","M8"],
    salary: "7 - 20 LPA (India)",
    cert:["Linux Kernel/Driver Training"]
  }
];
