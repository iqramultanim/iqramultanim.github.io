const SITE = {
  name: "Iqramul Haque Tanim",
  role: "Computer Science and Engineering Graduate",
  headline: "A CSE graduate teaching myself cybersecurity by building labs, investigating what goes wrong, and writing it up clearly.",
  location: "Dhaka, Bangladesh",
  openTo: "IT and cybersecurity roles, internships and graduate programs",
  focus: "Security operations, networking, troubleshooting",
  email: "iqramultanim@gmail.com",
  github: "https://github.com/IqramulHaqueTanim",
  linkedin: "https://linkedin.com/in/iqramulhaquetanim",
  
  headline: "Computer Science graduate focused on security operations, networking, and systems troubleshooting.",
  about: [
    "I hold a degree in Computer Science and Engineering from North South University, with a background in networking, operating systems, and web development.",
    "My recent work centers on security operations and troubleshooting across Windows and Linux. I build SIEM labs, tune noisy detection rules, trace malicious network traffic, and write Python scripts to speed up phishing analysis.",
    "I like digging into logs to figure out what happened during an incident or outage, then documenting the root cause and fix clearly."
  ]
};

// status: "completed" | "ongoing"     category: any word, filter buttons are created automatically
// show: false hides a project without deleting it      reports: number of written reports (used in the summary line)
const PROJECTS = [
  {
    title: "SIEM Log Analysis and Alert Tuning",
    category: "Security",
    status: "completed",
    reports: 2,
    summary: "A Splunk Enterprise home lab ingesting Windows, Sysmon, Linux and firewall logs, with detection rules tested against simulated attacks.",
    highlights: [
      "Wrote 5 scheduled detections mapped to MITRE ATT&CK, covering port scans, SSH brute force, encoded PowerShell, rogue local admins and scheduled-task persistence.",
      "Parsed raw Sysmon XML in SPL with rex, with no add-on.",
      "Tuned one noisy rule from 11 alerts to 2 (81.8% fewer) without losing the true positives.",
      "Correlated the alerts into 2 incident reports."
    ],
    tools: ["Splunk Enterprise", "Sysmon", "SPL", "Ubuntu", "Windows 11", "Kali Linux"],
    repo: "https://github.com/IqramulHaqueTanim/SIEM-Log-Analysis"
  },
  {
    title: "Network Traffic Analysis",
    category: "Security",
    status: "completed",
    reports: 3,
    summary: "Three malware packet-capture investigations from Malware-Traffic-Analysis.net exercises, worked from raw PCAP to final report.",
    highlights: [
      "Found the infected host and user, rebuilt the timeline, and separated malware downloads, C2 traffic and exfiltration from normal traffic.",
      "Covered a trojan backdoor, a FormBook / XLoader infostealer, and a ClickFix chain with Active Directory recon.",
      "Verified payload hashes on the command line and in VirusTotal.",
      "Each report lists defanged IOCs and prioritised containment steps."
    ],
    tools: ["Wireshark", "NetworkMiner", "VirusTotal", "Kali Linux"],
    repo: "https://github.com/IqramulHaqueTanim/Network-Traffic-Analysis"
  },
  {
    title: "Phishing Email Analysis",
    category: "Security",
    status: "completed",
    reports: 5,
    summary: "Five phishing and extortion emails analysed from raw .eml files, from header forensics to threat-intel pivoting.",
    highlights: [
      "Checked SPF, DKIM and DMARC, and traced the real sending path through Received headers.",
      "Cases include an ISO malware dropper, brand impersonation, phishing hosted in an AWS S3 bucket, and a sextortion email traced through its Bitcoin wallet.",
      "Wrote a Python script to parse headers and MIME parts, plus a CyberChef recipe for decoding payloads."
    ],
    tools: ["Python", "PhishTool", "Any.Run", "URLScan.io", "VirusTotal", "CyberChef"],
    repo: "https://github.com/IqramulHaqueTanim/Phishing-Email-Analysis"
  },
  {
    title: "Ransomware Detection and Response",
    category: "Security",
    status: "ongoing",
    summary: "An isolated lab to study how ransomware behaves on a host, then write detections and a response playbook for it.",
    highlights: [
      "Goals: analyse file-system, process and persistence telemetry.",
      "Goals: validate detection rules for early staging and encryption activity.",
      "Goals: document containment steps and an incident response playbook."
    ],
    tools: ["Home lab", "Detection engineering"],
    repo: "https://github.com/IqramulHaqueTanim/Ransomware-Detection-Response"
  },
  {
    title: "Ramble: Full-Stack Blogging Platform",
    category: "Development",
    status: "completed",
    show: true,
    summary: "A university team project. I co-developed it with a classmate (about half of the work); the public repository is on his account.",
    highlights: [
      "User authentication with password encryption and full CRUD on posts.",
      "Commenting and asynchronous updates with JavaScript and AJAX, so pages update without reloading."
    ],
    tools: ["PHP", "MySQL", "JavaScript", "AJAX", "HTML", "CSS"],
    repo: "https://github.com/kashFrom2077/ramble_482"
  }
];
