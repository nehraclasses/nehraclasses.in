\# Nehra Classes® — Official Website \& NehraXterm Releases



Official website repository for \*\*Nehra Classes®\*\* (\*Igniting The Minds\*), founded by \*\*Vikas Nehra\*\* (M.Tech, B.Tech) in Modinagar, Uttar Pradesh, India. This repository hosts the web portal source files along with compiled \*\*NehraXterm v0.1.0\*\* desktop installers for Windows, Linux, and macOS.



\- \*\*Website:\*\* \[https://nehraclasses.in](https://nehraclasses.in)

\- \*\*Learning Portal:\*\* \[https://www.nehraclasses.com](https://www.nehraclasses.com)

\- \*\*YouTube:\*\* \[@NehraClasses](https://www.youtube.com/@NehraClasses)

\- \*\*Contact:\*\* nehraclasses@gmail.com | +91 94102 19232



\---



\## Website Features



\- \*\*Bilingual Support:\*\* Instant English / Hindi (`EN` / `हिन्दी`) toggle across all sections.

\- \*\*Dark \& Light Themes:\*\* Persistent theme switcher stored in `localStorage`.

\- \*\*Interactive Practice Terminal:\*\* Simulated Linux/DevOps lab shell with guided challenges (`challenge`, `lab2`), flag submission, and an optional browser-based Alpine POSIX Virtual File System (55+ commands + v86 WebAssembly boot).

\- \*\*Interactive Lab Tools Hub:\*\*

&#x20; - Linux `chmod`, `chown` \& `umask` Calculator

&#x20; - IPv4 Subnetting \& CIDR Calculator

&#x20; - Crontab Schedule Generator \& Explainer

&#x20; - YAML, Dockerfile \& Kubernetes Manifest Linter

&#x20; - Interactive Git Branching Visualizer (`merge`, `rebase`, `cherry-pick`, `reset`)

&#x20; - Course Recommendation Wizard \& Searchable Command Cheat-Sheet

&#x20; - YouTube Video \& Command Notes Search Index

\- \*\*Courses \& Roadmaps:\*\* 9 structured courses across Computer Networking, Enterprise Linux (RHCSA v10), Ansible, Linux Servers, AWS SAA, Podman, Docker, Kubernetes (CKA), and Git/GitHub with syllabus modals and career roadmaps.

\- \*\*Downloads Center:\*\* Dynamically reads `downloads.json` to display OS-aware installer cards, file sizes, SHA-256 checksums, and direct download links.

\- \*\*AI Study Assistant:\*\* Built-in knowledge base with optional live Gemini backend / personal API key support.

\- \*\*Community \& Policy:\*\* Live class countdown (Mon/Wed/Fri, 9:30 PM IST), testimonials, Podcast/Mock Interview forms, Quiz modal, and Refund Policy modal.



\---



\## NehraXterm v0.1.0 Downloads



All installers are stored in `releases/download/v0.1.0/` and indexed by `downloads.json`:



| Platform | File | Size |

| :--- | :--- | :--- |

| Windows (NSIS Setup) | `nehraxterm\_0.1.0\_x64-setup.exe` | 4.0 MB |

| Windows (MSI Installer) | `nehraxterm\_0.1.0\_x64\_en-US.msi` | 5.0 MB |

| Linux (Debian / Ubuntu) | `nehraxterm\_0.1.0\_amd64.deb` | 6.3 MB |

| Linux (Fedora / RHEL) | `nehraxterm-0.1.0-1.x86\_64.rpm` | 6.3 MB |

| macOS (Apple Silicon) | `nehraxterm\_0.1.0\_aarch64.dmg` | 5.3 MB |

| macOS (App Archive) | `NehraXterm-0.1.0.app.zip` | 5.0 MB |



\---



\## Repository Structure



```text

nehraclasses.in/

├── index.html          # Main bilingual website

├── downloads.json      # Installer metadata \& download URLs

├── logo.png            # Nehra Classes® brand logo

├── vikas-nehra.png     # Founder portrait

├── releases/

│   └── download/

│       └── v0.1.0/     # Compiled NehraXterm installers (Win / Linux / macOS)

├── LICENSE             # Proprietary All Rights Reserved license

├── README.md           # Project documentation

└── .gitignore          # Ignored local/editor/temp files

