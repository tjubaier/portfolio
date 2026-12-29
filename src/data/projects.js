export const projects = [
  {
    slug: 'commchat-calls',
    name: 'Commchat Calls',
    category: 'Real-time communications',
    group: 'selected',
    tone: 'blue',
    stack: ['.NET', 'C#', 'APIs', 'Avalonia UI', 'Janus WebRTC', 'MQTT'],
    summary: 'Backend components for a cross-platform desktop communication app with calling and messaging.',
    context: 'A cross-platform desktop application needed audio and video calling alongside messaging.',
    contribution: 'Developed backend components and integrated WebRTC services and messaging for the desktop application.',
    focus: 'Real-time communication',
    flow: ['Desktop app', 'Backend integration', 'Calling & messaging'],
    employer: 'TigerIT Bangladesh Ltd.'
  },
  {
    slug: 'smart-city-monitoring',
    name: 'Smart City Monitoring',
    category: 'Computer vision',
    group: 'selected',
    tone: 'coral',
    stack: ['.NET', 'C#', 'WPF', 'SQL', 'RTSP', 'HTTP APIs'],
    summary: 'Camera-feed processing and AI model integration for vehicle, individual, and active-worker counts.',
    context: 'A monitoring workflow needed to process camera feeds and extract counts from them.',
    contribution: 'Processed RTSP feeds and integrated AI model APIs to extract vehicle, individual, and active-worker counts in a desktop workflow.',
    focus: 'Video and AI integration',
    flow: ['Camera feeds', 'AI model APIs', 'Count results'],
    employer: 'TigerIT Bangladesh Ltd.'
  },
  {
    slug: 'game-server',
    name: 'Game Server',
    category: 'Backend systems',
    group: 'selected',
    tone: 'yellow',
    stack: ['Lua', 'Nakama', 'RPC', 'REST APIs'],
    summary: 'Server-side match handlers, in-game communication, and authentication integration.',
    context: 'A game backend needed to handle matches, communication, and connections to external services.',
    contribution: 'Implemented match handlers, in-game communication, RPC handling, and third-party authentication integration using Nakama and Lua.',
    focus: 'Multiplayer backend',
    flow: ['Game client', 'Nakama handlers', 'RPC & authentication'],
    employer: null
  },
  {
    slug: 'ecommerce-recommendation',
    name: 'Intelligent E-commerce Recommendation',
    category: 'Applied machine learning',
    group: 'selected',
    tone: 'lime',
    stack: ['Python', 'NumPy', 'Pandas'],
    summary: 'A recommender system that provides personalized product suggestions from user preferences.',
    context: 'An e-commerce recommendation system needed to turn user preferences into personalized product suggestions.',
    contribution: 'Built the recommender using Python, NumPy, and Pandas to produce recommendations based on user preferences.',
    focus: 'Recommendation systems',
    flow: ['User preferences', 'Recommendation logic', 'Product suggestions'],
    employer: null
  },
  {
    slug: 'duos24-os-kernel',
    name: 'DUOS24 — Bare-Metal OS Kernel & Bootloader',
    category: 'Operating systems',
    group: 'university',
    tone: 'yellow',
    course: 'Operating Systems Lab (CSEDU)',
    year: '2026',
    role: 'Kernel, bootloader & host flashing tool implementation',
    scope: 'Operating Systems Lab project · STM32F446RE (ARM Cortex-M4)',
    stack: ['C', 'ARM Cortex-M4', 'STM32F446RE', 'UART', 'OpenOCD / GDB', 'Python'],
    summary: 'A DUOS24 bare-metal OS lab build for ARM Cortex-M4, with a UART firmware bootloader, a Python host update client, task switching, and a kernel syscall interface.',
    context: 'The v1.2 source tree targets an STM32F446RE and contains the kernel, userland libraries, bootloader, and host-side updater. The README documents building with the ARM GCC toolchain and flashing through OpenOCD/ST-Link.',
    contribution: 'Implemented the UART bootloader and Python host updater, SVC syscall dispatch, task creation and PendSV context switching, plus kernel services for process, memory, and device operations.',
    highlights: [
      'Bootloader and Python host client transfer firmware in 1024-byte frames with CRC32 checks, retry handling, and stored firmware version values.',
      'Cortex-M4 SVC and PendSV handlers dispatch system calls and save/restore task contexts; task stacks and a ready queue are defined in the process code.',
      'Kernel source includes a syscall dispatcher, process and scheduling code, a first-fit heap with a memory table, and a device table for standard input/output and device operations.',
      'Userland C libraries expose process, I/O, string, and time functions through the syscall interface.',
      'README documents `make all`, OpenOCD/ST-Link flashing, GDB debugging, and UART serial access. The inspected v1.2 tree contains no standalone automated test suite.'
    ],
    focus: 'Kernel development & firmware updates',
    flow: ['UART firmware updater', 'SVC / PendSV task switching', 'Syscalls & kernel services'],
    note: 'Based on the DUOS24 lab codebase (run_1/lab/code/final_run/duos24_v1.2). The v1.2 git history attributes a June 2026 milestone for syscall and context-switch work to Tasnim Jubaier.'
  },
  {
    slug: 'bdmo-database',
    name: 'BDMO Relational Database',
    category: 'Database systems',
    group: 'university',
    tone: 'blue',
    course: 'CSE2211 · Database Management Systems-I',
    year: '2018',
    role: 'Solo designer & SQL/PL-SQL developer',
    scope: 'Individual course project · University of Dhaka',
    stack: ['SQL', 'PL/SQL', 'Oracle 11g', 'ERD', 'Relational Schema'],
    summary: 'A 16-table relational database modeling Bangladesh Mathematical Olympiad events, camps, problems, participants, and IMO results.',
    context: 'For Database Management Systems-I, I modeled the operations of the Bangladesh Mathematical Olympiad (BDMO)—from regional and national contests to training camps, problem authoring, and International Mathematical Olympiad (IMO) participation—in Oracle 11g.',
    contribution: 'Designed the full ERD and relational schema (8 entity tables and 8 relationship tables), wrote DDL constraints and 13 analytical queries, and implemented PL/SQL functions, stored procedures, and archival triggers.',
    highlights: [
      '16 normalized tables covering participants, regional/national olympiads, IMO history, training camps, problems, prizes, committee members, academic team members, and volunteers.',
      '10 PL/SQL functions for aggregate statistics (IMO average score, participant counts, camp history, top problem setters, and regional peaks).',
      '8 stored procedures using cursors and bulk collection to report committee/academic attendance, IMO teams, campers, and prize winners.',
      '6 triggers handling automatic archival tables on deletion (participants, trainers, campers) and change notifications.',
      '13 multi-table SQL queries joining camps, trainers, regional winners, IMO medalists, and problem-setting activity.'
    ],
    focus: 'Relational modeling & PL/SQL',
    flow: ['ERD & 16-table schema', 'Oracle DDL & triggers', 'PL/SQL & analytical queries'],
    diagrams: [
      {
        src: '/images/csedu/bdmo-erd.webp',
        alt: 'Entity-relationship diagram for the Bangladesh Mathematical Olympiad database',
        caption: 'Entity-relationship diagram showing 8 entity tables and 8 relationship tables.'
      },
      {
        src: '/images/csedu/bdmo-schema.webp',
        alt: 'Relational schema diagram for the Bangladesh Mathematical Olympiad database',
        caption: 'Relational schema diagram mapping primary keys and foreign-key constraints.'
      }
    ],
    note: 'University of Dhaka coursework (2nd Year, 2nd Semester, 2018). Sample data was used for demonstration since complete historical BDMO records are not publicly compiled.'
  },
  {
    slug: 'algorithm-visualization-tool',
    name: 'Algorithm Visualization Tool',
    category: 'Software engineering',
    group: 'university',
    tone: 'lime',
    course: 'Software Engineering Project',
    year: 'DU BSc',
    role: 'Co-author — SRS, SDD & JavaFX design',
    scope: 'Team of 2 (with Ayman Rasheed) · University of Dhaka',
    stack: ['JavaFX', 'SRS & SDD', 'UML Diagrams', 'Algorithms', 'Data Structures'],
    summary: 'An offline educational desktop app designed to simulate sorting algorithms and core data structures step by step.',
    context: 'Students learning foundational algorithms often struggle to picture how array elements, pointers, and nodes change at runtime. As a two-person Software Engineering project, we specified and designed an offline visual simulator with editable custom inputs.',
    contribution: 'Co-authored the Software Requirements Specification (SRS)—covering functional and non-functional requirements—and the Software Design Document (SDD) detailing architecture, modular decomposition, activity/class diagrams, UI screens in JavaFX, and a requirements traceability matrix.',
    highlights: [
      'Sorting simulations planned and specified for Bubble Sort, Selection Sort, Insertion Sort, and Merge Sort with custom whitespace-separated array inputs.',
      'Data structure simulations for Stack (Push/Pop/Top), Queue (Enqueue/Dequeue/Front), Deque, and Linked List (Insert/Delete/Search).',
      'Clean 3-module desktop architecture separating algorithm selection, input editing, and runtime simulation without login or database overhead.',
      'Full traceability matrix mapping every functional (3.1.1–3.1.7) and non-functional (3.2.1–3.2.12) requirement to system components.'
    ],
    focus: 'Requirements, architecture & visualization',
    flow: ['Select algorithm', 'Edit custom input', 'Run JavaFX simulation'],
    note: 'University of Dhaka Software Engineering project (Roll FH-02 & FH-08). Case study is based on the archived SRS, SDD, functional requirements, and non-functional requirements documents.'
  },
  {
    slug: 'keep-healthy-android',
    name: 'Keep Healthy (Personal Health Assistant)',
    category: 'Mobile app prototype',
    group: 'university',
    tone: 'coral',
    course: 'CSE2216 · Android Application Lab',
    year: 'DU BSc',
    role: 'App concept, screen flow & Android UI setup',
    scope: 'Course project · University of Dhaka',
    stack: ['Android', 'Kotlin', 'XML Layouts', 'UI Prototyping'],
    summary: 'A personal health assistant concept and Android profile UI prototype for tracking meals, water intake, workouts, and sleep.',
    context: 'Designed for the CSE2216 Android lab to help users track daily health targets—calories, water, exercise, and sleep—tailored to age, gender, weight, and height.',
    contribution: 'Defined the product scope, daily reminder/notification workflow, and planned feature architecture, and set up the starter Android Studio project in Kotlin with a profile screen XML layout.',
    highlights: [
      'Personalized daily targets for calories, water consumption, sleep, and workout plans based on user profile data.',
      'Planned reminders/notifications for meal times, hydration, and missed daily goals, plus weekly weight-based plan updates.',
      'Designed integration points for local food-calorie storage, GPS step/distance tracking, workout guidance, and live weather-based tips.',
      'Starter Android Studio build configured in Kotlin (`MainActivity.kt`) rendering the `keep_healthy_profile` XML layout.'
    ],
    focus: 'Mobile UX & feature scoping',
    flow: ['User profile input', 'Daily health targets', 'Reminders & tracking'],
    note: 'University of Dhaka CSE2216 course project. The archived files cover the feature specification, screen flow plan, and initial Kotlin/XML profile UI prototype.'
  },
  {
    slug: 'microcontroller-cube-solver',
    name: 'Microcontroller Rubik’s Cube Solver',
    category: 'Embedded & algorithms',
    group: 'university',
    tone: 'yellow',
    course: 'Microcontroller Lab Project',
    year: '2019',
    role: 'Cube state model & embedded logic',
    scope: 'Hardware & software lab project · University of Dhaka',
    stack: ['C / C++', 'Microcontroller', 'State Modeling', 'Algorithms'],
    summary: 'A hardware Rubik’s Cube solver backed by a compact edge-and-corner state representation for tracking piece positions and orientations.',
    context: 'Combining competitive-programming state modeling with physical hardware, this project built a microcontroller-driven Rubik’s Cube solver—using compact arrays to track every moving piece and sticker orientation accurately.',
    contribution: 'Designed the 3×3 cube state encoding across 12 edge pieces and 8 corner pieces using C/C++ integer arrays (`edgePos`, `cornerPos`, `edgeState`, `cornerState`, `nowEdge`, `nowCorner`) and captured the April 2019 hardware demo.',
    highlights: [
      'Separate arrays tracking piece identity by slot (`nowEdge`, `nowCorner`) and slot by piece (`edgePos`, `cornerPos`) for fast O(1) lookups.',
      'Explicit sticker-orientation encoding (3 states for corners and middle/white-yellow edges relative to reference faces).',
      'Documented hardware prototype run recorded in April 2019.'
    ],
    focus: 'Embedded state modeling',
    flow: ['Cube state encoding', 'Orientation tracking', 'Hardware actuation'],
    note: 'University of Dhaka microcontroller project (April 2019). The archived folder includes the C/C++ state-representation notes and a local hardware demo video (omitted from the web bundle due to size).'
  }
];

export const selectedProjects = projects.filter(project => project.group === 'selected');
export const universityProjects = projects.filter(project => project.group === 'university');
