// =========================================================
// SINGLE SOURCE OF TRUTH for Lesson 02 episode data.
// Both this lesson's own script.js AND the site-wide Home.html
// search read from this ONE file. Edit episodes ONLY here —
// never re-type them anywhere else.
//
// NOTE — YOUTUBE LINKS LIVE IN FIREBASE, NOT HERE:
// See lessonVideos/<lessonId>/<ep> in the Firebase Realtime
// Database (managed from admin.html). A student only receives
// the real link once an admin unlocks it for them.
// =========================================================
window.CURRENT_LESSON = {
  lessonId: "lesson02",
  lesson: "Lesson 02",
  unit: "UNIT 02 — EVOLUTION OF COMPUTING",
  episodes: [
    { ep:"01", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.05.19", title:"P1 | Evolution Of Computing ", tags:"| History Of the Computer | 01.Per Mechanical Era | 02.Machanical Era | 03.Electo Machanical Era | 04.Electonic Era |", duration:"01:52:56", thumb:"thumbnails/1.jpg" },
    { ep:"02", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.06.02", title:"P2 | Evolution Of Computing ", tags:"| Genaration of Computers | ENIAC | EDVAC | EDSAC | UNIVAC I | Second Genaration of Computers | Third Genaration of Computers | IC | Fourth Genaration of Computers | Fifth Genaration of Computers | Clasification Of the Computers |", duration:"01:58:50", thumb:"thumbnails/2.jpg" },
    { ep:"03", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.06.16", title:"P3 | Evolution Of Computing ", tags:"| Clasification Of the Computers | Input Devices [ Keyboard , Pointing Devices ] | ", duration:"02:29:50", thumb:"thumbnails/3.jpg" },
    { ep:"04", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.06.23", title:"P4 | Evolution Of Computing ", tags:"| Input Devices [ Scanners , Sensors , Cameras , Microphone ] |", duration:"01:45:39", thumb:"thumbnails/4.jpg" },
    { ep:"05", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.06.30", title:"P5 | Evolution Of Computing ", tags:"| Output Devices [ Screen, Printers , Speakers ] | ", duration:"01:45:39", thumb:"thumbnails/5.jpg" },
    { ep:"06", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.07.07", title:"P6 | Evolution Of Computing ", tags:"| Data Storage Devices | Data Measuring Unites | Data Retreving Mecanisms | ", duration:"01:39:47", thumb:"thumbnails/6.jpg" },
    { ep:"07", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.07.14", title:"P7 | Evolution Of Computing ", tags:"| Magnetic Hard Disk | Data access time of a hard disk | ", duration:"02:06:07", thumb:"thumbnails/7.jpg" },
    { ep:"08", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.07.21", title:"P8 | Evolution Of Computing ", tags:"| MotherBoard [ CPU Sockert , PCI , BIOS Chip , Ports ] |", duration:"01:39:56", thumb:"thumbnails/8.jpg" },
    { ep:"09", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.07.28", title:"P9 | Evolution Of Computing ", tags:"| CPU [ ALU , CU , Registers ] | Types of CPU | ", duration:"02:00:18", thumb:"thumbnails/9.jpg" },
    { ep:"10", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.08.04", title:"P10 | Evolution Of Computing ", tags:"| CPU & Motherboard Compatibility | System Bus | Data Transmmison Types | ", duration:"02:15:51", thumb:"thumbnails/10.jpg" },
    { ep:"11", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.08.11", title:"P11 | Evolution Of Computing ", tags:"| Computer Memory | Memory Hierarchy | Criteria Of Memory Hierarchy | ", duration:"01:41:26", thumb:"thumbnails/11.jpg" },
    { ep:"12", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.08.18", title:"P12 | Evolution Of Computing ", tags:"| Stored Prrogram Concept | Von-Neuman Aechitecture | Fetch - Execute Cycle | Von-Neuman Bottleneck | ", duration:"02:06:56", thumb:"thumbnails/12.jpg" },
    { ep:"13", unit:"UNIT 02 — EVOLUTION OF COMPUTING |26.08.25", title:"P13 | Evolution Of Computing ", tags:"| ROM | RAM | Cach Memory | ", duration:"01:06:16", thumb:"thumbnails/13.jpg" },
    
  ]
};
