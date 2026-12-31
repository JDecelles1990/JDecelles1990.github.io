/* ==========================================================================
   Jonathan Decelles — Portfolio Data (Single Source of Truth)
   Strict EN / FR-CA parity | Edit here to add apps, screenshots, or links
   ========================================================================== */

window.PORTFOLIO_DATA = {
    i18n: {
        en: {
            pageTitle: "Jonathan Decelles — IT Support, M365 & Automation",
            langToggleAria: "Switch language to French",
            nav: {
                apps: "Apps",
                homelab: "Homelab",
                skills: "Skills & KB",
                github: "GitHub"
            },
            hero: {
                badge: "📍 Greater Montreal, QC, Canada • Bilingual EN / FR",
                subtitle: "Bilingual IT Support, Microsoft 365 & Windows Automation",
                lead: "Hands-on MSP technician building offline-first Python/PySide6 desktop tools, SQLite knowledge workflows, and PowerShell automation for real-world IT support."
            },
            sections: {
                appsTitle: "Windows & IT Automation Apps",
                appsSubtitle: "Click any screenshot to zoom. Every tool links directly to its GitHub repository.",
                homelabTitle: "IT Homelab & Core Infrastructure",
                homelabSubtitle: "Hands-on Windows Server, Active Directory, networking, and Linux lab environments.",
                skillsTitle: "Core Skills & Knowledge Base",
                skillsSubtitle: "Production MSP tooling, Microsoft cloud administration, and technical documentation hubs."
            },
            filters: {
                all: "All",
                flagships: "IT & MSP Flagships",
                productivity: "Productivity & Automation",
                media: "Media & Utilities"
            },
            categories: {
                flagships: "IT & MSP Flagship",
                productivity: "Productivity",
                media: "Media & Utility"
            },
            actions: {
                viewGitHub: "View on GitHub ↗",
                zoomHint: "Click to zoom",
                fallbackLabel: "Screenshot coming soon",
                openGallery: "Open screenshot gallery"
            },
            kbStrip: {
                title: "Looking for Deep-Dive Guides & Playbooks?",
                subtitle: "Browse my GitHub profile README or my full Google Sites IT Knowledge Base (AZ-900, MD-100, Active Directory, Networking, PowerShell).",
                readmeEn: "GitHub Profile (EN) ↗",
                readmeFr: "Profil GitHub (FR) ↗",
                googleSites: "Google Sites IT KB ↗"
            },
            footer: {
                note: "Built with static HTML, CSS & Vanilla JS • Hosted on GitHub Pages"
            }
        },

        fr: {
            pageTitle: "Jonathan Decelles — Support TI, M365 et automatisation",
            langToggleAria: "Passer la langue en anglais",
            nav: {
                apps: "Applications",
                homelab: "Homelab",
                skills: "Compétences & KB",
                github: "GitHub"
            },
            hero: {
                badge: "📍 Grand Montréal, QC, Canada • Bilingue FR / EN",
                subtitle: "Support TI bilingue, Microsoft 365 et automatisation Windows",
                lead: "Technicien TI MSP pragmatique qui conçoit des outils de bureau Windows hors ligne en Python/PySide6, des bases de connaissances SQLite et de l’automatisation PowerShell."
            },
            sections: {
                appsTitle: "Applications Windows et automatisation TI",
                appsSubtitle: "Cliquez sur une capture d’écran pour l’agrandir. Chaque outil mène directement à son dépôt GitHub.",
                homelabTitle: "Homelab TI et infrastructure réseau",
                homelabSubtitle: "Environnements pratiques Windows Server, Active Directory, réseautique et Linux.",
                skillsTitle: "Compétences clés et bases de connaissances",
                skillsSubtitle: "Outils MSP en production, administration infonuagique Microsoft et documentation technique."
            },
            filters: {
                all: "Toutes",
                flagships: "Phares TI & MSP",
                productivity: "Productivité & Automatisation",
                media: "Médias & Utilitaires"
            },
            categories: {
                flagships: "Phare TI & MSP",
                productivity: "Productivité",
                media: "Média & Utilitaire"
            },
            actions: {
                viewGitHub: "Voir sur GitHub ↗",
                zoomHint: "Cliquer pour agrandir",
                fallbackLabel: "Capture à venir",
                openGallery: "Ouvrir la galerie de captures"
            },
            kbStrip: {
                title: "Vous cherchez des guides et playbooks détaillés ?",
                subtitle: "Consultez mon profil GitHub ou ma base de connaissances TI complète sur Google Sites (AZ-900, MD-100, Active Directory, Réseautique, PowerShell).",
                readmeEn: "Profil GitHub (EN) ↗",
                readmeFr: "Profil GitHub (FR) ↗",
                googleSites: "Base de connaissances Google Sites ↗"
            },
            footer: {
                note: "Conçu en HTML, CSS et Vanilla JS statiques • Hébergé sur GitHub Pages"
            }
        }
    },

    heroLinks: [
        {
            url: "https://github.com/JDecelles1990",
            variant: "primary",
            label: { en: "GitHub Profile ↗", fr: "Profil GitHub ↗" }
        },
        {
            url: "https://sites.google.com/view/jonathandecelles/home",
            variant: "secondary",
            label: { en: "Google Sites IT KB ↗", fr: "Base de connaissances Google Sites ↗" }
        },
        {
            url: "https://learn.microsoft.com/en-us/users/JonathanDecelles1990",
            variant: "secondary",
            label: { en: "Microsoft Learn ↗", fr: "Microsoft Learn ↗" }
        },
        {
            // Paste your LinkedIn URL below when ready; empty URLs are automatically hidden
            url: "",
            variant: "secondary",
            label: { en: "LinkedIn ↗", fr: "LinkedIn ↗" }
        }
    ],

    kbLinks: {
        readmeEn: "https://github.com/JDecelles1990/JDecelles1990/blob/main/README.md",
        readmeFr: "https://github.com/JDecelles1990/JDecelles1990/blob/main/README.fr.md",
        googleSites: "https://sites.google.com/view/jonathandecelles/home"
    },

    apps: [
        {
            id: "t-notes",
            name: "T-Notes",
            category: "flagships",
            repo: "https://github.com/JDecelles1990/T-Notes",
            stack: ["Python", "PySide6", "SQLite FTS5", "PowerShell 7"],
            summary: {
                en: "Tabbed IT ticket scratchpad with SQLite WAL+FTS5 history, Cyber Neon screenshot annotation studio, and a read-only M365 PowerShell launcher.",
                fr: "Bloc-notes multi-onglets pour billets TI avec historique SQLite WAL+FTS5, studio d’annotation de captures et lanceur PowerShell M365 en lecture seule."
            },
            images: [
                {
                    src: "./assets/apps/t-notes.png",
                    caption: {
                        en: "T-Notes — Multi-tab IT ticket scratchpad & Cyber Neon Studio",
                        fr: "T-Notes — Bloc-notes multi-onglets pour billets TI et Cyber Neon Studio"
                    }
                }
            ]
        },
        {
            id: "guideit",
            name: "GuideIT",
            category: "flagships",
            repo: "https://github.com/JDecelles1990/GuideIT",
            stack: ["Python", "PySide6", "SQLite FTS5", "PowerShell 5.1"],
            summary: {
                en: "Offline bilingual EN/FR L1–L3 MSP troubleshooting playbook hub paired with a linted Windows PowerShell 5.1 script catalog (PowerShellStore).",
                fr: "Poste hors ligne de playbooks de dépannage MSP N1–N3 bilingues FR/EN jumelé à un catalogue de scripts Windows PowerShell 5.1 validés (PowerShellStore)."
            },
            images: [
                {
                    src: "./assets/apps/guideit.png",
                    caption: {
                        en: "GuideIT — Offline MSP troubleshooting playbooks & PowerShellStore",
                        fr: "GuideIT — Playbooks de dépannage MSP hors ligne et PowerShellStore"
                    }
                }
            ]
        },
        {
            id: "f7hub",
            name: "F7Hub",
            category: "flagships",
            repo: "https://github.com/JDecelles1990/F7Hub",
            stack: ["Python", "PySide6", "SQLite", "AutoHotkey v2"],
            summary: {
                en: "Modular offline-first Windows IT technician platform unifying tickets, knowledge base workflows, diagnostics, and automation scripts.",
                fr: "Plateforme Windows modulaire hors ligne pour techniciens TI réunissant billets, base de connaissances, diagnostics et automatisation."
            },
            images: [
                {
                    src: "./assets/apps/f7hub.png",
                    caption: {
                        en: "F7Hub — Modular IT technician productivity platform",
                        fr: "F7Hub — Plateforme modulaire de productivité pour techniciens TI"
                    }
                }
            ]
        },
        {
            id: "f9sidebar",
            name: "F9Sidebar",
            category: "productivity",
            repo: "https://github.com/JDecelles1990/F9Sidebar",
            stack: ["Python", "PySide6", "SQLite", "Win32"],
            summary: {
                en: "Frameless multi-monitor Windows 11 edge-docked F9 overlay with app/URL shortcut dock, 9-tab rich notes hub, and clipboard capture queue.",
                fr: "Panneau latéral F9 sans bordure multi-écrans pour Windows 11 avec lanceur de raccourcis, bloc-notes 9 onglets et file de captures du presse-papiers."
            },
            images: [
                {
                    src: "./assets/apps/f9sidebar.png",
                    caption: {
                        en: "F9Sidebar — Multi-monitor Windows 11 edge-docked overlay",
                        fr: "F9Sidebar — Panneau latéral ancré multi-écrans pour Windows 11"
                    }
                }
            ]
        },
        {
            id: "timespace",
            name: "TimeSpace",
            category: "productivity",
            repo: "https://github.com/JDecelles1990/TimeSpace",
            stack: ["Python", "PySide6", "SQLite", "Go CLI"],
            summary: {
                en: "Dark-mode task timers, calendar appointments (RDV) with multi-alarm reminders, timestamped notes, and a bundled Go diagnostics CLI.",
                fr: "Minuteurs de tâches, rendez-vous (RDV) avec rappels multiples, notes horodatées et outil CLI de diagnostic en Go."
            },
            images: [
                {
                    src: "./assets/apps/timespace.png",
                    caption: {
                        en: "TimeSpace — Task timers, appointments & timestamped scratchpad",
                        fr: "TimeSpace — Minuteurs de tâches, rendez-vous et notes horodatées"
                    }
                }
            ]
        },
        {
            id: "fileflow",
            name: "FileFlow",
            category: "productivity",
            repo: "https://github.com/JDecelles1990/FileFlow",
            stack: ["Python", "PySide6", "SQLite FTS5", "Windows"],
            summary: {
                en: "Rule-based Windows file organizer, drive storage analyzer, and cleanup center built around dry-run preview and safe undo guardrails.",
                fr: "Organisateur de fichiers Windows par règles, analyseur d’espace disque et centre de nettoyage sécurisés par aperçu à blanc (dry-run) et annulation."
            },
            images: [
                {
                    src: "./assets/apps/fileflow.png",
                    caption: {
                        en: "FileFlow — Rule-based file organizer with dry-run previews",
                        fr: "FileFlow — Organisateur de fichiers par règles avec aperçu à blanc"
                    }
                }
            ]
        },
        {
            id: "tts-stt",
            name: "TTS-STT",
            category: "productivity",
            repo: "https://github.com/JDecelles1990/TTS-STT",
            stack: ["Python", "PySide6", "faster-whisper", "edge-tts"],
            summary: {
                en: "Bilingual EN-CA / FR-CA neon-glass voice overlay combining neural/offline text-to-speech, Whisper dictation, and instant translation.",
                fr: "Superposition vocale bilingue FR-CA / EN-CA combinant synthèse vocale neurale ou hors ligne, dictée Whisper et traduction instantanée."
            },
            images: [
                {
                    src: "./assets/apps/tts-stt.png",
                    caption: {
                        en: "TTS-STT — Bilingual EN-CA / FR-CA desktop voice & translation overlay",
                        fr: "TTS-STT — Superposition vocale et de traduction bilingue FR-CA / EN-CA"
                    }
                }
            ]
        },
        {
            id: "temple",
            name: "Temple",
            category: "productivity",
            repo: "https://github.com/JDecelles1990/Temple",
            stack: ["Python", "SQLite WAL", "Named Pipes", "IPC"],
            summary: {
                en: "Read-only SQLite metadata harvester and central cross-app IPC router unifying timelines across local desktop utilities.",
                fr: "Collecteur SQLite en lecture seule et routeur IPC central unifiant les journaux et chronologies entre applications locales."
            },
            images: [
                {
                    src: "./assets/apps/temple.png",
                    caption: {
                        en: "Temple — Cross-app SQLite metadata harvester & IPC router",
                        fr: "Temple — Collecteur SQLite et routeur IPC inter-applications"
                    }
                }
            ]
        },
        {
            id: "bowser",
            name: "Bowser",
            category: "media",
            repo: "https://github.com/JDecelles1990/Bowser",
            stack: ["Python", "PySide6", "QtWebEngine", "SQLite FTS5"],
            summary: {
                en: "Local-first chromeless Windows 11 browser featuring hover tab/app rails, ShieldPolicy ad-blocking, FTS5 web memory, and local Ollama actions.",
                fr: "Navigateur Windows 11 sans bordure avec rails latéraux au survol, blocage de publicités ShieldPolicy, mémoire web FTS5 et actions locales Ollama."
            },
            images: [
                {
                    src: "./assets/apps/bowser.png",
                    caption: {
                        en: "Bowser — Chromeless dark neon-glass desktop browser",
                        fr: "Bowser — Navigateur de bureau sans bordure au style verre néon"
                    }
                }
            ]
        },
        {
            id: "syncview",
            name: "SyncView",
            category: "media",
            repo: "https://github.com/JDecelles1990/SyncView",
            stack: ["Python", "PySide6", "libmpv", "QLocalServer IPC"],
            summary: {
                en: "Multi-stream libmpv comparison video player supporting up to 16 synchronized tiles across dual windows with speed-sync and audio-peak alignment.",
                fr: "Lecteur vidéo multi-flux libmpv prenant en charge jusqu’à 16 vidéos synchronisées sur deux fenêtres avec synchronisation de vitesse et pics audio."
            },
            images: [
                {
                    src: "./assets/apps/syncview.png",
                    caption: {
                        en: "SyncView — Synchronized multi-stream video comparison grid",
                        fr: "SyncView — Grille de comparaison vidéo multi-flux synchronisée"
                    }
                }
            ]
        },
        {
            id: "layercut",
            name: "LayerCut",
            category: "media",
            repo: "https://github.com/JDecelles1990/LayerCut",
            stack: ["Python", "PySide6", "OpenGL 3.3", "FFmpeg"],
            summary: {
                en: "Local-first desktop video editor built with OpenGL 3.3 Core and FFmpeg featuring multi-layer timelines, keyframe animation, and chroma key.",
                fr: "Éditeur vidéo local propulsé par OpenGL 3.3 Core et FFmpeg avec piste multicouche, images clés animées et incrustation chromatique."
            },
            images: [
                {
                    src: "./assets/apps/layercut.png",
                    caption: {
                        en: "LayerCut — OpenGL 3.3 multi-layer desktop video editor",
                        fr: "LayerCut — Éditeur vidéo multicouche OpenGL 3.3"
                    }
                }
            ]
        }
    ],

    homelab: [
        {
            icon: "🖥️",
            title: {
                en: "Windows Server & Virtualization",
                fr: "Windows Server et virtualisation"
            },
            items: {
                en: [
                    "Windows Server 2016, 2019 & 2022 deployed on VMware, Hyper-V & VirtualBox",
                    "Static IPv4 addressing, server backup/restore & clean-VM release testing",
                    "4-monitor KVM workstation paired with a Raspberry Pi 4 (Debian / Ubuntu)"
                ],
                fr: [
                    "Windows Server 2016, 2019 et 2022 sur VMware, Hyper-V et VirtualBox",
                    "Adressage IPv4 statique, sauvegarde/restauration et tests sur VM isolées",
                    "Poste KVM 4 écrans jumelé à un Raspberry Pi 4 (Debian / Ubuntu)"
                ]
            }
        },
        {
            icon: "🌳",
            title: {
                en: "Active Directory, GPO & PKI",
                fr: "Active Directory, GPO et PKI"
            },
            items: {
                en: [
                    "Domain Controller (DC01), OUs, security groups & delegated permissions",
                    "Group Policy Objects (GPMC, gpupdate /force) & domain-joined Windows PCs",
                    "ADCS Certificate Authority administration, CRL & CertUtil for MFA/VPN/SSL"
                ],
                fr: [
                    "Contrôleur de domaine (DC01), UO, groupes de sécurité et délégation",
                    "Stratégies de groupe (GPMC, gpupdate /force) et jonction au domaine",
                    "Autorité de certification ADCS, CRL et CertUtil pour MFA/VPN/SSL"
                ]
            }
        },
        {
            icon: "🌐",
            title: {
                en: "Networking, VLANs & Remote Access",
                fr: "Réseautique, VLAN et accès distant"
            },
            items: {
                en: [
                    "TP-Link JetStream L2 managed switch VLAN configuration via CLI",
                    "DHCP scopes/reservations, DNS forward & reverse lookup zones",
                    "RSAT, RDP (port 3389 firewall rules), VPN, FTP & CLI diagnostics"
                ],
                fr: [
                    "Configuration VLAN en CLI sur commutateur géré L2 TP-Link JetStream",
                    "Étendues et réservations DHCP, zones DNS directes et inversées",
                    "RSAT, RDP (règles pare-feu port 3389), VPN, FTP et diagnostics CLI"
                ]
            }
        },
        {
            icon: "📧",
            title: {
                en: "Exchange 2019 & Microsoft 365",
                fr: "Exchange 2019 et Microsoft 365"
            },
            items: {
                en: [
                    "Exchange Server 2019 mailboxes, mail flow connectors & distribution groups",
                    "Microsoft 365, Entra ID, Intune, Defender & Exchange Online administration",
                    "Email authentication & hygiene: SPF, DKIM, DMARC & shared aliases"
                ],
                fr: [
                    "Boîtes aux lettres Exchange Server 2019, connecteurs et groupes de distribution",
                    "Administration Microsoft 365, Entra ID, Intune, Defender et Exchange Online",
                    "Sécurité et authentification courriel : SPF, DKIM, DMARC et alias partagés"
                ]
            }
        }
    ],

    skillGroups: [
        {
            title: {
                en: "Microsoft 365 & Cloud",
                fr: "Microsoft 365 et infonuagique"
            },
            skills: [
                "Microsoft 365",
                "Entra ID",
                "Intune",
                "Exchange Online",
                "Microsoft Defender",
                "Active Directory & GPO",
                "AZ-900",
                "SPF / DKIM / DMARC"
            ]
        },
        {
            title: {
                en: "MSP Operations, ITSM & Networking",
                fr: "Opérations MSP, ITSM et réseautique"
            },
            skills: [
                "HaloPSA",
                "NinjaRMM",
                "ServiceNow",
                "DNS / DHCP / VLAN",
                "Cisco AnyConnect VPN",
                "RDP / RSAT / TeamViewer",
                "Windows 10 & 11 Enterprise",
                "ITIL / SLA Workflows"
            ]
        },
        {
            title: {
                en: "Scripting, Automation & Local AI",
                fr: "Scripts, automatisation et IA locale"
            },
            skills: [
                "PowerShell 5.1 & 7",
                "Python 3.11+ / PySide6",
                "SQLite (WAL + FTS5)",
                "AutoHotkey v2",
                "Git & GitHub",
                "Local Ollama (Qwen)",
                "HTML / CSS / JS",
                "Bash & Linux Basics"
            ]
        }
    ]
};