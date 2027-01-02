/* ==========================================================================
   Jonathan Decelles — Portfolio Data (Single Source of Truth)
   Strict EN / FR-CA parity | Edit here to add apps, screenshots, or links
   ========================================================================== */

window.PORTFOLIO_DATA = {
    i18n: {
        en: {
            pageTitle: "Jonathan Decelles — IT Support, M365 & Automation",
            langToggleAria: "Switch language to French",
            theme: {
                toLightAria: "Switch to light mode",
                toDarkAria: "Switch to dark mode"
            },
            nav: {
                experience: "Experience",
                apps: "Apps",
                homelab: "Homelab",
                resume: "Resume",
                contact: "Contact",
                skills: "Skills & KB",
                github: "GitHub"
            },
            hero: {
                badge: "📍 Greater Montreal, QC, Canada • Bilingual EN / FR",
                subtitle: "Bilingual IT Support, Microsoft 365 & Windows Automation",
                lead: "Hands-on MSP technician building offline-first Python/PySide6 desktop tools, SQLite knowledge workflows, and PowerShell automation for real-world IT support.",
                targetRoles: "Target Roles: L1–L2 IT Support • MSP Technician • Junior SysAdmin"
            },
            sections: {
                whyTitle: "Why Hire Me",
                whySubtitle: "Field-tested MSP support combined with automation tooling and clear bilingual communication.",
                experienceTitle: "Experience & Certifications",
                experienceSubtitle: "Real-world MSP, enterprise remote support, and high-trust peer training across Quebec and Canada.",
                certsTitle: "Certifications & Study Track",
                educationTitle: "Education & Technical Training",
                appsTitle: "Windows & IT Automation Apps",
                appsSubtitle: "Click any screenshot to zoom. Every tool links directly to its GitHub repository.",
                homelabTitle: "IT Homelab & Core Infrastructure",
                homelabSubtitle: "Hands-on Windows Server, Active Directory, networking, and Linux lab environments.",
                homelabChecklistTitle: "Hands-On Lab Checklist & Operations",
                skillsTitle: "Core Skills & Knowledge Base",
                skillsSubtitle: "Production MSP tooling, Microsoft cloud administration, and technical documentation hubs.",
                contactTitle: "Contact & Direct Links",
                contactSubtitle: "Direct email and verified public profiles — phone number and street address intentionally omitted."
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
                openGallery: "Open screenshot gallery",
                architecture: "Architecture",
                closeDrawer: "Close architecture details",
                printPdf: "Print / PDF",
                viewResume: "Resume & Cover Letter",
                downloadPdf: "Download PDF",
                copyEmail: "Copy Email",
                emailCopied: "Email address copied to clipboard.",
                copyLetter: "Copy Cover Letter",
                letterCopied: "Cover letter copied to clipboard.",
                backToPortfolio: "← Back to Portfolio",
                fullResumeCta: "Open Full Resume & Cover Letter →"
            },
            topology: {
                title: "Interactive Lab Topology",
                hint: "Click or press Enter/Space on any node to inspect stack details & CLI tools.",
                svgLabel: "Interactive homelab architecture topology with 5 infrastructure nodes",
                inspectorHeading: "Node Telemetry Inspector",
                commandsHeading: "CLI & Admin Tools"
            },
            palette: {
                triggerLabel: "Open command palette (Ctrl+K)",
                triggerHint: "Ctrl+K",
                title: "Command Palette",
                placeholder: "Search apps, homelab nodes, focus modes, or actions...",
                closeAria: "Close command palette",
                empty: "No matching commands found.",
                footerHint: "↑↓ Navigate • Enter Run • Esc Close",
                groups: {
                    apps: "Apps",
                    homelab: "Homelab Topology",
                    focus: "Role Focus Lenses",
                    actions: "Quick Actions & Links"
                },
                itemBadges: {
                    jumpApp: "App",
                    openRepo: "GitHub",
                    architecture: "Architecture",
                    topologyNode: "Node",
                    focusLens: "Focus",
                    action: "Action",
                    external: "Link"
                },
                commands: {
                    openArchPrefix: "Architecture:",
                    openRepoPrefix: "Open repo:",
                    switchLang: "Switch Language (EN / FR)",
                    toggleTheme: "Switch Theme (Dark / Light)",
                    toggleFx: "Toggle Neon FX",
                    copyLink: "Copy Tailored Portfolio URL",
                    printPdf: "Print / Save PDF",
                    openResume: "Open Full Resume & Cover Letter",
                    copyEmail: "Copy Email Address",
                    jumpExperience: "Jump to Experience & Certs",
                    jumpContact: "Jump to Contact Card",
                    toggleMochi: "Show / Hide Mochi Companion",
                    githubProfile: "GitHub Profile",
                    linkedinProfile: "LinkedIn Profile",
                    msLearn: "Microsoft Learn",
                    googleSitesKb: "Google Sites IT KB"
                }
            },
            meta: {
                updatedPrefix: "Updated",
                syncedPrefix: "Repo metadata synced:",
                starsAria: "GitHub stars"
            },
            focus: {
                label: "Recruiter Lens",
                ariaGroup: "Filter portfolio focus by role",
                copyLink: "Copy Link",
                copiedShort: "Copied",
                copySuccess: "Tailored portfolio link copied to clipboard.",
                copyFailed: "Unable to copy link. Copy it from the address bar.",
                topMatch: "Top Match"
            },
            drawer: {
                problemHeading: "Operational Bottleneck",
                architectureHeading: "Technical Architecture",
                safetyHeading: "Operational Safety & Guardrails"
            },
            kbStrip: {
                title: "Looking for Deep-Dive Guides & Playbooks?",
                subtitle: "Browse my GitHub profile README or my full Google Sites IT Knowledge Base (AZ-900 study notes, Active Directory, Networking, PowerShell).",
                readmeEn: "GitHub Profile (EN) ↗",
                readmeFr: "Profil GitHub (FR) ↗",
                googleSites: "Google Sites IT KB ↗"
            },
            resumePage: {
                pageTitle: "Jonathan Decelles — Resume & Cover Letter (EN / FR)",
                heading: "Resume & Cover Letter",
                subtitle: "Sanitized recruiter-ready web edition synchronized with downloadable PDFs (phone and street address omitted).",
                tablistAria: "Document view",
                tabResume: "Full Resume (CV)",
                tabCoverLetter: "Cover Letter",
                summaryHeading: "Professional Summary",
                experienceHeading: "Employment History",
                skillsHeading: "Core Technical Skills",
                certsHeading: "Certifications & Study Track",
                educationHeading: "Education & Training",
                projectsHeading: "Selected GitHub Projects",
                homelabHeading: "IT Homelab Highlights",
                coverSubjectLabel: "Subject:"
            },
            mochi: {
                ariaLabel: "Mochi interactive companion — click to wave and show a tip",
                dismissAria: "Hide Mochi companion",
                welcomeTip: "Hi! Press Ctrl+K for quick jump, or click me for a tip."
            },
            footer: {
                note: "Built with static HTML, CSS & Vanilla JS • Hosted on GitHub Pages"
            }
        },

        fr: {
            pageTitle: "Jonathan Decelles — Support TI, M365 et automatisation",
            langToggleAria: "Passer la langue en anglais",
            theme: {
                toLightAria: "Passer en mode clair",
                toDarkAria: "Passer en mode sombre"
            },
            nav: {
                experience: "Expérience",
                apps: "Applications",
                homelab: "Homelab",
                resume: "CV",
                contact: "Contact",
                skills: "Compétences & KB",
                github: "GitHub"
            },
            hero: {
                badge: "📍 Grand Montréal, QC, Canada • Bilingue FR / EN",
                subtitle: "Support TI bilingue, Microsoft 365 et automatisation Windows",
                lead: "Technicien TI MSP pragmatique qui conçoit des outils de bureau Windows hors ligne en Python/PySide6, des bases de connaissances SQLite et de l’automatisation PowerShell.",
                targetRoles: "Postes ciblés : Support TI N1–N2 • Technicien MSP • Admin. systèmes junior"
            },
            sections: {
                whyTitle: "Pourquoi m’embaucher",
                whySubtitle: "Expérience terrain MSP jumelée à l’automatisation locale et à une communication bilingue claire.",
                experienceTitle: "Expérience et certifications",
                experienceSubtitle: "Soutien MSP, support technique à distance pancanadien et formation d’équipe en milieu exigeant.",
                certsTitle: "Certifications et parcours d’études",
                educationTitle: "Scolarité et formation technique",
                appsTitle: "Applications Windows et automatisation TI",
                appsSubtitle: "Cliquez sur une capture d’écran pour l’agrandir. Chaque outil mène directement à son dépôt GitHub.",
                homelabTitle: "Homelab TI et infrastructure réseau",
                homelabSubtitle: "Environnements pratiques Windows Server, Active Directory, réseautique et Linux.",
                homelabChecklistTitle: "Liste pratique du laboratoire et opérations",
                skillsTitle: "Compétences clés et bases de connaissances",
                skillsSubtitle: "Outils MSP en production, administration infonuagique Microsoft et documentation technique.",
                contactTitle: "Contact et liens directs",
                contactSubtitle: "Courriel direct et profils publics vérifiés — numéro de téléphone et adresse civique omis volontairement."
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
                openGallery: "Ouvrir la galerie de captures",
                architecture: "Architecture & Sécurité",
                closeDrawer: "Fermer les détails d’architecture",
                printPdf: "Imprimer / PDF",
                viewResume: "CV et lettre",
                downloadPdf: "Télécharger PDF",
                copyEmail: "Copier le courriel",
                emailCopied: "Adresse courriel copiée dans le presse-papiers.",
                copyLetter: "Copier la lettre",
                letterCopied: "Lettre de présentation copiée dans le presse-papiers.",
                backToPortfolio: "← Retour au portfolio",
                fullResumeCta: "Voir le CV complet et la lettre →"
            },
            topology: {
                title: "Topologie interactive du laboratoire",
                hint: "Cliquez ou appuyez sur Entrée/Espace sur un nœud pour inspecter l’architecture et les outils CLI.",
                svgLabel: "Topologie interactive de l’architecture homelab à 5 nœuds d’infrastructure",
                inspectorHeading: "Inspecteur de télémétrie du nœud",
                commandsHeading: "Outils CLI et administration"
            },
            palette: {
                triggerLabel: "Ouvrir la palette de commandes (Ctrl+K)",
                triggerHint: "Ctrl+K",
                title: "Palette de commandes",
                placeholder: "Rechercher une application, un nœud homelab, un filtre ou une action...",
                closeAria: "Fermer la palette de commandes",
                empty: "Aucune commande correspondante.",
                footerHint: "↑↓ Naviguer • Entrée Exécuter • Échap Fermer",
                groups: {
                    apps: "Applications",
                    homelab: "Topologie Homelab",
                    focus: "Vues recruteur",
                    actions: "Actions rapides et liens"
                },
                itemBadges: {
                    jumpApp: "App",
                    openRepo: "GitHub",
                    architecture: "Architecture",
                    topologyNode: "Nœud",
                    focusLens: "Vue",
                    action: "Action",
                    external: "Lien"
                },
                commands: {
                    openArchPrefix: "Architecture :",
                    openRepoPrefix: "Ouvrir le dépôt :",
                    switchLang: "Changer la langue (FR / EN)",
                    toggleTheme: "Changer le thème (Sombre / Clair)",
                    toggleFx: "Activer / désactiver les effets néon",
                    copyLink: "Copier le lien personnalisé du portfolio",
                    printPdf: "Imprimer / Enregistrer en PDF",
                    openResume: "Ouvrir le CV complet et la lettre",
                    copyEmail: "Copier l’adresse courriel",
                    jumpExperience: "Aller à Expérience et certifications",
                    jumpContact: "Aller à la carte Contact",
                    toggleMochi: "Afficher / masquer le compagnon Mochi",
                    githubProfile: "Profil GitHub",
                    linkedinProfile: "Profil LinkedIn",
                    msLearn: "Microsoft Learn",
                    googleSitesKb: "Base de connaissances Google Sites"
                }
            },
            meta: {
                updatedPrefix: "Màj",
                syncedPrefix: "Métadonnées des dépôts synchronisées :",
                starsAria: "Étoiles GitHub"
            },
            focus: {
                label: "Vue recruteur",
                ariaGroup: "Adapter l’affichage du portfolio selon le rôle",
                copyLink: "Copier le lien",
                copiedShort: "Copié",
                copySuccess: "Lien personnalisé du portfolio copié dans le presse-papiers.",
                copyFailed: "Impossible de copier le lien. Copiez-le depuis la barre d’adresse.",
                topMatch: "Pertinent"
            },
            drawer: {
                problemHeading: "Enjeu opérationnel",
                architectureHeading: "Architecture technique",
                safetyHeading: "Sécurité opérationnelle et garde-fous"
            },
            kbStrip: {
                title: "Vous cherchez des guides et playbooks détaillés ?",
                subtitle: "Consultez mon profil GitHub ou ma base de connaissances TI complète sur Google Sites (notes d’étude AZ-900, Active Directory, Réseautique, PowerShell).",
                readmeEn: "Profil GitHub (EN) ↗",
                readmeFr: "Profil GitHub (FR) ↗",
                googleSites: "Base de connaissances Google Sites ↗"
            },
            resumePage: {
                pageTitle: "Jonathan Decelles — CV et lettre de présentation (FR / EN)",
                heading: "CV et lettre de présentation",
                subtitle: "Édition web épurée et prête pour les recruteurs, synchronisée avec les PDF téléchargeables (téléphone et adresse omis).",
                tablistAria: "Affichage du document",
                tabResume: "CV complet",
                tabCoverLetter: "Lettre de présentation",
                summaryHeading: "Profil professionnel",
                experienceHeading: "Expérience professionnelle",
                skillsHeading: "Compétences techniques clés",
                certsHeading: "Certifications et parcours d’études",
                educationHeading: "Scolarité et formation",
                projectsHeading: "Projets GitHub sélectionnés",
                homelabHeading: "Points forts du laboratoire TI",
                coverSubjectLabel: "Objet :"
            },
            mochi: {
                ariaLabel: "Compagnon interactif Mochi — cliquez pour saluer et afficher une astuce",
                dismissAria: "Masquer le compagnon Mochi",
                welcomeTip: "Salut ! Appuyez sur Ctrl+K pour naviguer, ou cliquez-moi."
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
            url: "https://www.linkedin.com/in/JonathanDecelles",
            variant: "secondary",
            label: { en: "LinkedIn ↗", fr: "LinkedIn ↗" }
        }
    ],

    profile: {
        fullName: "Jonathan Decelles",
        email: "Jonathan_Decelles1990@hotmail.com",
        linkedin: "https://www.linkedin.com/in/JonathanDecelles",
        github: "https://github.com/JDecelles1990",
        msLearn: "https://learn.microsoft.com/en-us/users/JonathanDecelles1990",
        googleSites: "https://sites.google.com/view/jonathandecelles/home",
        portfolio: "https://JDecelles1990.github.io",
        location: {
            en: "Greater Montreal (South Shore), QC, Canada",
            fr: "Grand Montréal (Rive-Sud), QC, Canada"
        },
        roleHeadline: {
            en: "Bilingual IT Support Technician • MSP • M365 • Entra ID • PowerShell",
            fr: "Technicien analyste en support informatique TI bilingue • MSP • M365 • Entra ID • PowerShell"
        },
        resumeSummary: {
            en: "IT Support Technician with hands-on experience in MSP and enterprise environments, targeting L1–L2 IT Support, Managed Services, and Junior Systems Administration roles. Skilled in endpoint support, Entra ID, networking, Windows Server, and automation, with a strong focus on troubleshooting, documentation, and delivering reliable solutions that improve user experience and operational efficiency.",
            fr: "Technicien en support informatique possédant une expérience pratique en environnements MSP et corporatifs, visant des rôles de support TI N1–N2, services gérés ou administration de systèmes junior. Compétent en soutien des postes de travail, Entra ID, réseautique, Windows Server et automatisation, avec un fort accent sur le dépannage, la documentation et la livraison de solutions fiables favorisant l’efficacité opérationnelle."
        },
        resumePdf: {
            en: "./assets/docs/Jonathan-Decelles-Resume-EN.pdf",
            fr: "./assets/docs/Jonathan-Decelles-CV-FR.pdf"
        },
        specialtyStrip: [
            "Microsoft 365",
            "Azure",
            "Entra ID",
            "Active Directory",
            "Intune",
            "Exchange Online",
            "PowerShell",
            "Windows 11",
            "NinjaRMM",
            "HaloPSA"
        ]
    },

    whyHireMe: [
        {
            icon: "🏢",
            title: {
                en: "4 Years IT & MSP Support",
                fr: "4 ans de support TI et MSP"
            },
            text: {
                en: "Supported 170+ Quebec MSP businesses (Hilo Tech) and bilingual residential clients across all Canadian provinces (Shaw / Rogers).",
                fr: "Soutien auprès de plus de 170 entreprises MSP au Québec (Hilo Tech) et de la clientèle bilingue partout au Canada (Shaw / Rogers)."
            }
        },
        {
            icon: "⚙️",
            title: {
                en: "Offline Automation & Homelab",
                fr: "Automatisation et Homelab depuis 2020"
            },
            text: {
                en: "Continuous Windows Server, AD, Exchange, and VLAN lab since 2020 paired with production-minded PowerShell, Python/PySide6, and SQLite tools.",
                fr: "Laboratoire continu Windows Server, AD, Exchange et VLAN depuis 2020 jumelé à des outils PowerShell, Python/PySide6 et SQLite fiables."
            }
        },
        {
            icon: "🤝",
            title: {
                en: "Bilingual Communicator & Trainer",
                fr: "Communication bilingue et formation"
            },
            text: {
                en: "Trained 80+ new ER orderlies and service aides (2021–2022) and writes structured EN/FR knowledge-base procedures for fast ticket resolution.",
                fr: "Formation de plus de 80 nouveaux employés à l’urgence (2021–2022) et rédaction de procédures KB structurées en français et en anglais."
            }
        }
    ],

    experience: [
        {
            id: "hilo-tech",
            role: {
                en: "IT Support Technician, L1",
                fr: "Technicien en informatique, N1"
            },
            company: "Hilo Tech",
            location: "Longueuil, QC",
            period: {
                en: "Jan 2026 – Nov 2026",
                fr: "Janvier 2026 – Novembre 2026"
            },
            context: {
                en: "Managed Service Provider (MSP) serving 170+ affiliated businesses in Quebec",
                fr: "Fournisseur de services gérés (MSP) desservant plus de 170 entreprises affiliées au Québec"
            },
            bullets: {
                en: [
                    "Managed multi-tenant tickets, endpoints, and credentials using NinjaRMM, HaloPSA, Keeper, and CRM workflows (Opportunity, Quote).",
                    "Administered Microsoft 365 Entra ID, Intune MDM, Azure VMs, Teams, Outlook (OST/PST/profiles), Exchange (mail trace, blacklists), SharePoint Intranet sites, Defender, Purview, and Windows 11 Enterprise licensing.",
                    "Maintained Active Directory (ADUC), Group Policy (GPMC/GPO), Windows Servers, and RDS access across diverse client environments.",
                    "Performed Fortinet firewall security log analysis, VirusTotal checks, ping/tracert diagnostics, and MxToolbox DNS lookups (SPF, DKIM, DMARC).",
                    "Built PowerShell Graph API and LLM automation workflows, and created T-Notes (read-only M365 PowerShell 7 diagnostics) plus GuideIT / PowerShellStore (PowerShell 5.1 RMM-ready scripts).",
                    "Authored structured knowledge-base (KB) procedures and maintained strong ticket resolution recognized by colleagues."
                ],
                fr: [
                    "Gestion de billets, postes et accès multi-clients via NinjaRMM, HaloPSA, Keeper et flux CRM (Opportunity, Quote).",
                    "Administration Microsoft 365 : Entra ID, Intune MDM, VM Azure, Teams, Outlook (OST/PST/profils), Exchange (traçage des courriels et listes de blocage), sites SharePoint Intranet, Defender, Purview et licences Windows 11 Enterprise.",
                    "Gestion d’Active Directory (ADUC), stratégies de groupe (GPMC/GPO), serveurs Windows et accès RDS.",
                    "Analyse des journaux de sécurité pare-feu Fortinet, vérifications VirusTotal, diagnostics ping/tracert et requêtes DNS MxToolbox (SPF, DKIM, DMARC).",
                    "Création de scripts d’automatisation PowerShell Graph API et LLM, et conception de T-Notes (diagnostics M365 PowerShell 7 en lecture seule) et GuideIT / PowerShellStore (PowerShell 5.1 prêt pour RMM).",
                    "Rédaction de procédures de base de connaissances (KB) et bon taux de résolution des billets souligné par l’entourage professionnel."
                ]
            }
        },
        {
            id: "shaw-rogers",
            role: {
                en: "Remote Technical Support Representative",
                fr: "Représentant du soutien technique à distance"
            },
            company: "Shaw with Rogers (Gatestone & Co.)",
            location: "Montréal, QC",
            period: {
                en: "Jan 2023 – Dec 2025",
                fr: "Janvier 2023 – Décembre 2025"
            },
            context: {
                en: "Bilingual (FR/EN) remote technical support across all Canadian provinces",
                fr: "Soutien technique bilingue (FR/EN) à distance à travers toutes les provinces du Canada"
            },
            bullets: {
                en: [
                    "Delivered structured bilingual technical troubleshooting for residential connectivity, router configuration, and network diagnostics.",
                    "Managed satellite television and Internet customer accounts accurately under SLA targets.",
                    "Operated daily inside ServiceNow ITSM, Cisco Finesse VoIP, Cisco AnyConnect VPN, and DUO MFA.",
                    "Documented tickets and KB articles while sustaining high client satisfaction through clear, calm communication."
                ],
                fr: [
                    "Dépannage technique bilingue structuré en connectivité, configuration de routeurs et diagnostic réseau.",
                    "Gestion rigoureuse des comptes clients de télévision satellite et Internet.",
                    "Utilisation quotidienne de ServiceNow ITSM, Cisco Finesse VoIP, AnyConnect VPN et DUO MFA.",
                    "Création de billets et documentation KB tout en maintenant un haut niveau de satisfaction client grâce à une communication claire."
                ]
            }
        },
        {
            id: "charles-lemoyne",
            role: {
                en: "Healthcare Orderly & ER Peer Trainer",
                fr: "Préposé aux bénéficiaires et formateur à l’urgence"
            },
            company: "Hôpital Charles-LeMoyne, CIUSSS de la Montérégie-Centre",
            location: "Greenfield Park, QC",
            period: {
                en: "May 2009 – Jul 2022",
                fr: "Mai 2009 – Juillet 2022"
            },
            context: {
                en: "Emergency department frontline operations, teamwork, and onboarding",
                fr: "Opérations de première ligne à l’urgence, travail d’équipe et intégration"
            },
            bullets: {
                en: [
                    "Trained more than 80 new orderlies and service aides in the emergency department during 2021–2022.",
                    "Developed strong composure, prioritization, bilingual communication, and reliability in high-urgency environments."
                ],
                fr: [
                    "Formation de plus de 80 nouveaux préposés et aides de service à l’urgence en 2021–2022.",
                    "Développement d’un fort sens des responsabilités, de la priorisation, du calme et de la communication bilingue sous pression."
                ]
            }
        }
    ],

    certifications: [
        {
            code: "AZ-900",
            provider: "Pearson OnVUE",
            period: "2024 – 2026",
            name: {
                en: "Microsoft Azure Fundamentals",
                fr: "Notions de base Microsoft Azure"
            },
            status: {
                en: "In Progress",
                fr: "En cours"
            }
        },
        {
            code: "CompTIA Network+",
            provider: "Pearson OnVUE",
            period: "2024 – 2026",
            name: {
                en: "Enterprise Networking & Infrastructure",
                fr: "Réseautique et infrastructure d’entreprise"
            },
            status: {
                en: "In Progress",
                fr: "En cours"
            }
        },
        {
            code: "MS-100",
            provider: "Pearson OnVUE",
            period: "2024 – 2026",
            name: {
                en: "Microsoft 365 Identity & Services",
                fr: "Identité et services Microsoft 365"
            },
            status: {
                en: "In Progress",
                fr: "En cours"
            }
        },
        {
            code: "MS-102",
            provider: "Pearson OnVUE",
            period: "2024 – 2026",
            name: {
                en: "Microsoft 365 Administrator",
                fr: "Administrateur Microsoft 365"
            },
            status: {
                en: "In Progress",
                fr: "En cours"
            }
        }
    ],

    education: [
        {
            period: "2020 – 2022",
            program: {
                en: "Computer Science & Software Programming",
                fr: "Informatique et programmation logicielle"
            },
            school: {
                en: "Udemy Online Courses",
                fr: "Cours en ligne Udemy"
            }
        },
        {
            period: "2013 – 2020",
            program: {
                en: "Social Sciences — Mathematics Profile",
                fr: "Sciences humaines, profil avec mathématiques"
            },
            school: {
                en: "Collège de Rosemont",
                fr: "Collège de Rosemont"
            }
        },
        {
            period: "2011 – 2012",
            program: {
                en: "Premedia Graphic Communications",
                fr: "Technique d’infographie en prémédia"
            },
            school: {
                en: "Collège Ahuntsic",
                fr: "Collège Ahuntsic"
            }
        },
        {
            period: "2008 – 2011",
            program: {
                en: "Nursing",
                fr: "Technique en soins infirmiers"
            },
            school: {
                en: "Cégep Édouard-Montpetit",
                fr: "Cégep Édouard-Montpetit"
            }
        },
        {
            period: "2007 – 2008",
            program: {
                en: "Natural Sciences — Health Sciences Profile",
                fr: "Sciences de la nature, profil sciences de la santé"
            },
            school: {
                en: "Cégep Édouard-Montpetit",
                fr: "Cégep Édouard-Montpetit"
            }
        }
    ],

    coverLetter: {
        subject: {
            en: "Application — IT Support Technician",
            fr: "Candidature pour un poste de technicien en soutien informatique"
        },
        salutation: {
            en: "Hello Hiring Team,",
            fr: "Bonjour Madame, Monsieur,"
        },
        paragraphs: {
            en: [
                "I have worked in Managed Service Provider (MSP) and remote technical support environments as an IT support technician and analyst, bringing four years of hands-on experience in IT and networking. I am excited to submit my application to grow with your team and contribute consistently to reliable, user-focused service.",
                "Studious and passionate about computing and programming since childhood, I am looking for a role where I can apply and continue sharpening my skills in computer science, systems administration, and software automation. Your organization represents a stimulating environment where I can make a concrete impact on service quality while keeping my training aligned with business priorities.",
                "Knowing how vast the IT field is, I invest continuously in learning—especially through my personal IT homelab maintained since 2020. That discipline built a rigorous research method, strong analytical thinking, and a structured approach to troubleshooting complex issues. I am comfortable with PowerShell, integrate modern AI tools effectively into daily workflows, and show initiative, resourcefulness, and autonomy when unexpected problems arise.",
                "Across my career, I have strengthened adaptability, organization, and bilingual communication in both on-site and remote roles. My customer-service background taught me how to listen carefully, explain clearly, and collaborate effectively. Since 2021, I have also trained more than 80 new staff members in my department, demonstrating accountability and the ability to transfer technical knowledge clearly.",
                "I am confident I can bring practical troubleshooting skill, motivation, and a strong service mindset to your team. I would welcome the opportunity to discuss my background and projects in an interview and am available immediately."
            ],
            fr: [
                "J’ai travaillé dans le domaine des services informatiques gérés (MSP – Managed Service Provider) à titre de technicien analyste en administration et soutien informatique TI et de réseautique, et je compte quatre ans d’expérience comme technicien. Je souhaite vous proposer ma candidature afin d’évoluer et de m’investir avec détermination au sein de votre entreprise.",
                "Studieux et passionné d’informatique et de programmation depuis l’enfance, je recherche un poste qui me permettrait de mettre en pratique et d’améliorer mes compétences en sciences de l’informatique et en programmation logicielle. Votre entreprise représente pour moi un milieu stimulant où je pourrais contribuer concrètement à la qualité du service offert, tout en poursuivant mon développement professionnel.",
                "Conscient que le domaine informatique est vaste, je m’engage à me perfectionner continuellement, notamment grâce à mon environnement de laboratoire personnel depuis 2020. Cette démarche m’a permis de développer une méthode de recherche rigoureuse, une bonne capacité d’analyse et une approche structurée pour résoudre des problématiques techniques. Je suis également à l’aise avec PowerShell, j’intègre efficacement les nouveaux outils d’IA dans mon travail et je fais preuve d’initiative, de débrouillardise et d’autonomie face aux imprévus.",
                "Durant mon parcours professionnel, j’ai développé de solides habiletés d’adaptation, d’organisation et de communication dans un environnement bilingue, en présentiel et à distance. Mon expérience en service à la clientèle m’a appris à écouter, conseiller et travailler efficacement en équipe. Depuis 2021, j’ai aussi formé plus de 80 nouveaux employés au sein de mon département, ce qui démontre mon sens des responsabilités et ma capacité à transmettre mes connaissances avec clarté.",
                "Je suis confiant de pouvoir mettre mon savoir-faire, ma motivation et mon sens du service à contribution au sein de votre équipe. J’espère avoir l’occasion de vous présenter plus en détail mon parcours et mes compétences lors d’un entretien, et je suis disponible dès maintenant."
            ]
        },
        closing: {
            en: "Sincerely,",
            fr: "Cordialement,"
        }
    },

    mochiTips: {
        en: [
            "Hi! Press Ctrl+K to jump anywhere in a flash.",
            "Try the Recruiter Lens pills in the Hero to filter by role!",
            "Check out T-Notes & GuideIT — click Architecture for safety details.",
            "Need a PDF copy? Open Resume or click Download PDF."
        ],
        fr: [
            "Salut ! Appuyez sur Ctrl+K pour naviguer en un éclair.",
            "Essayez la Vue recruteur dans l’en-tête pour cibler un rôle !",
            "Cliquez sur Architecture sur T-Notes ou GuideIT pour voir la sécurité.",
            "Besoin d’un PDF ? Ouvrez le CV ou cliquez sur Télécharger PDF."
        ]
    },

    kbLinks: {
        readmeEn: "https://github.com/JDecelles1990/JDecelles1990/blob/main/README.md",
        readmeFr: "https://github.com/JDecelles1990/JDecelles1990/blob/main/README.fr.md",
        googleSites: "https://sites.google.com/view/jonathandecelles/home"
    },

    focusModes: {
        all: {
            label: { en: "All", fr: "Vue d’ensemble" },
            banner: {
                en: "Full portfolio overview across IT support tools, Microsoft 365, automation, and homelab infrastructure.",
                fr: "Vue d’ensemble complète du portfolio : outils de support TI, Microsoft 365, automatisation et infrastructure homelab."
            },
            priorityApps: [],
            homelabIndices: [],
            skillGroupIndices: []
        },
        m365: {
            label: { en: "M365 & IT Support", fr: "M365 & Support TI" },
            banner: {
                en: "Highlighting Microsoft 365 read-only diagnostics, multi-tenant MSP ticket triage, Active Directory, and Exchange workflows.",
                fr: "Mise en avant des diagnostics Microsoft 365 en lecture seule, du triage de billets MSP multi-clients, d’Active Directory et d’Exchange."
            },
            priorityApps: ["t-notes", "guideit", "f7hub", "f9sidebar"],
            homelabIndices: [1, 3],
            skillGroupIndices: [0, 1]
        },
        automation: {
            label: { en: "Scripting & Automation", fr: "Scripts & Automatisation" },
            banner: {
                en: "Highlighting linted PowerShell catalogs, Python/PySide6 desktop utilities, SQLite FTS5 workflows, and safe dry-run file automation.",
                fr: "Mise en avant des catalogues PowerShell validés, des outils de bureau Python/PySide6, des flux SQLite FTS5 et de l’automatisation sécurisée à blanc."
            },
            priorityApps: ["guideit", "f7hub", "fileflow", "t-notes", "temple", "tts-stt"],
            homelabIndices: [],
            skillGroupIndices: [2]
        },
        sysadmin: {
            label: { en: "SysAdmin & Homelab", fr: "SysAdmin & Infrastructure" },
            banner: {
                en: "Highlighting offline-ready infrastructure playbooks, Windows Server, Active Directory PKI, VLAN networking, and Exchange administration.",
                fr: "Mise en avant des playbooks d’infrastructure hors ligne, de Windows Server, d’Active Directory PKI, de la réseautique VLAN et d’Exchange."
            },
            priorityApps: ["guideit", "t-notes", "f7hub", "timespace"],
            homelabIndices: [0, 1, 2, 3],
            skillGroupIndices: [1, 0]
        }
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
                    src: "https://raw.githubusercontent.com/JDecelles1990/T-Notes/main/docs/screenshots/hero.png",
                    caption: {
                        en: "T-Notes — Split-view IT ticket workspace with triage pills, checklists, CLI blocks, and document map",
                        fr: "T-Notes — Espace de travail en vue partagée pour billets TI avec triage, listes de contrôle, blocs CLI et carte du document"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/T-Notes/main/docs/screenshots/m365_launcher.png",
                    caption: {
                        en: "T-Notes — Read-only Microsoft 365 PowerShell 7 diagnostic launcher",
                        fr: "T-Notes — Lanceur de diagnostics Microsoft 365 PowerShell 7 en lecture seule"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/T-Notes/main/docs/screenshots/cyber_neon_studio.png",
                    caption: {
                        en: "T-Notes — Cyber Neon Studio screenshot editor with vector annotations and layers",
                        fr: "T-Notes — Éditeur de captures Cyber Neon Studio avec annotations vectorielles et calques"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/T-Notes/main/docs/screenshots/company_directory.png",
                    caption: {
                        en: "T-Notes — Company Directory with multi-role client contacts and quick actions",
                        fr: "T-Notes — Répertoire d’entreprises avec contacts clients multi-rôles et actions rapides"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/T-Notes/main/docs/screenshots/history_fts5.png",
                    caption: {
                        en: "T-Notes — Full-page SQLite FTS5 ticket history search with highlighted snippets",
                        fr: "T-Notes — Recherche plein texte SQLite FTS5 dans l’historique des billets avec extraits surlignés"
                    }
                }
            ],
            caseStudy: {
                roleTag: {
                    en: "MSP L1–L3 Ticket Triage & M365 Diagnostics",
                    fr: "Triage de billets MSP N1–N3 et diagnostics M365"
                },
                problem: {
                    en: "Multi-tenant MSP technicians juggle concurrent AD and Microsoft 365 incidents across scattered plain-text notes, external paint tools, and standalone PowerShell consoles. Context-switching slows documentation and increases the risk of running commands against the wrong tenant.",
                    fr: "Les techniciens MSP multi-clients jonglent avec des incidents AD et Microsoft 365 simultanés entre des notes dispersées, des logiciels de dessin externes et des consoles PowerShell isolées. Ces allers-retours ralentissent la documentation et augmentent le risque d’erreur de contexte client."
                },
                architecture: {
                    en: [
                        "Local-first Python/PySide6 workspace backed by SQLite WAL + FTS5 full-text search for instant ticket history recall.",
                        "Built-in Cyber Neon Studio JPEG screenshot annotation studio with non-destructive vector callouts, highlights, and layers.",
                        "Integrated company directory, multi-role contact cards, and two-tier ticket taxonomy metadata across split views and detached windows."
                    ],
                    fr: [
                        "Espace local en Python/PySide6 propulsé par SQLite WAL + FTS5 pour une recherche plein texte instantanée dans l’historique des billets.",
                        "Studio intégré Cyber Neon Studio d’annotation de captures JPEG avec repères vectoriels, surlignage et calques non destructifs.",
                        "Répertoire d’entreprises intégré, fiches de contacts multi-rôles et taxonomie de billets à deux niveaux en vue partagée ou détachée."
                    ]
                },
                safety: {
                    en: [
                        "Strictly read-only PowerShell 7 Microsoft 365 diagnostic launcher preventing accidental tenant mutations.",
                        "Local-only SQLite and media storage with zero cloud sync or external telemetry.",
                        "Crash forensics logging, offline synthetic test mode, and multi-company stress verification."
                    ],
                    fr: [
                        "Lanceur de diagnostics Microsoft 365 PowerShell 7 strictement en lecture seule pour éviter toute modification accidentelle des locataires.",
                        "Stockage SQLite et médias exclusivement local, sans synchronisation infonuagique ni télémétrie externe.",
                        "Journalisation forensique des plantages, mode de test synthétique hors ligne et validation de charge multi-entreprises."
                    ]
                }
            }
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
                    src: "https://raw.githubusercontent.com/JDecelles1990/GuideIT/main/docs/screenshots/hero.png",
                    caption: {
                        en: "GuideIT — Master split view pairing bilingual troubleshooting playbooks with PowerShell runners",
                        fr: "GuideIT — Vue partagée combinant les playbooks de dépannage bilingues et les scripts PowerShell liés"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/GuideIT/main/docs/screenshots/playbooks.png",
                    caption: {
                        en: "GuideIT — 3-pane Playbooks library with domain/tier filters, favorites, and linked scripts",
                        fr: "GuideIT — Bibliothèque de playbooks à 3 volets avec filtres par domaine et niveau, favoris et scripts liés"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/GuideIT/main/docs/screenshots/scripts_workstation.png",
                    caption: {
                        en: "GuideIT — PowerShellStore script workstation with typed parameters and structured output",
                        fr: "GuideIT — Poste de scripts PowerShellStore avec paramètres typés et résultats structurés"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/GuideIT/main/docs/screenshots/unified_search.png",
                    caption: {
                        en: "GuideIT — Unified bilingual omnibox searching across playbooks and PowerShell scripts",
                        fr: "GuideIT — Barre de recherche unifiée bilingue couvrant les playbooks et les scripts PowerShell"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/GuideIT/main/docs/screenshots/resources_dialog.png",
                    caption: {
                        en: "GuideIT — Curated MSP and Data Center websites & external tools directory",
                        fr: "GuideIT — Répertoire de sites web et d’outils externes sélectionnés pour MSP et centres de données"
                    }
                }
            ],
            caseStudy: {
                roleTag: {
                    en: "Offline MSP Playbooks & PowerShellStore",
                    fr: "Playbooks MSP hors ligne et PowerShellStore"
                },
                problem: {
                    en: "Cloud-hosted wikis become unreachable right when VPN, DNS, or WAN outages hit hardest, leaving technicians scrambling for verified remediation steps. Ad-hoc scripts copied from chat histories also lead to inconsistent diagnostic output across L1–L3 teams.",
                    fr: "Les wikis infonuagiques deviennent inaccessibles précisément lors des pannes VPN, DNS ou WAN, privant les techniciens de procédures validées. Les scripts copiés à la pièce dans le clavardage produisent aussi des diagnostics inégaux entre les niveaux N1 à N3."
                },
                architecture: {
                    en: [
                        "Offline-first bilingual EN/FR L1–L3 troubleshooting playbook workstation with unified SQLite FTS5 omnibox search.",
                        "Paired PowerShellStore cataloging Windows PowerShell 5.1 scripts with typed parameter forms and RMM-ready clipboard copy.",
                        "Atomic user playbook/script overlays with schema validation so local extensions never mutate bundled assets."
                    ],
                    fr: [
                        "Poste hors ligne de playbooks de dépannage N1–N3 bilingues FR/EN doté d’une barre de recherche unifiée SQLite FTS5.",
                        "Catalogue PowerShellStore jumelé regroupant des scripts Windows PowerShell 5.1 à paramètres typés et copie prête pour RMM.",
                        "Surcouches utilisateur atomiques validées par schéma afin d’étendre la bibliothèque sans modifier les fichiers d’origine."
                    ]
                },
                safety: {
                    en: [
                        "Non-interactive, linted diagnostic scripts with read-only defaults for safe execution across managed Windows endpoints.",
                        "Deterministic exit codes and structured evidence output for predictable L1–L3 handoffs.",
                        "Read-only bridge contract with T-Notes and strict multi-tenant PII validation on imported playbook drafts."
                    ],
                    fr: [
                        "Scripts de diagnostic non interactifs et analysés, configurés en lecture seule par défaut pour une exécution sécuritaire sur les postes Windows gérés.",
                        "Codes de sortie déterministes et sorties structurées facilitant les transferts fiables entre les équipes N1 à N3.",
                        "Contrat de passerelle en lecture seule avec T-Notes et validation stricte anti-fuite de renseignements personnels (PII) multi-clients sur les brouillons importés."
                    ]
                }
            }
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
                    src: "https://raw.githubusercontent.com/JDecelles1990/JDecelles1990/main/assets/f7hub-overview.png",
                    caption: {
                        en: "F7Hub — Modular Windows IT support workspace and technician dashboard",
                        fr: "F7Hub — Interface modulaire de soutien TI Windows et tableau de bord technicien"
                    }
                }
            ],
            caseStudy: {
                roleTag: {
                    en: "Modular Offline Windows Technician Platform",
                    fr: "Plateforme Windows modulaire hors ligne pour techniciens"
                },
                problem: {
                    en: "Daily helpdesk work forces constant context-switching across disconnected ticket scratchpads, timers, troubleshooting guides, and local helper scripts. Fragmented tooling slows response times and scatters operational notes across incompatible utilities.",
                    fr: "Le travail quotidien au centre de services impose un changement de contexte constant entre blocs-notes de billets, minuteurs, guides de dépannage et scripts locaux. Cette fragmentation ralentit les interventions et disperse les notes techniques dans des outils isolés."
                },
                architecture: {
                    en: [
                        "Offline-first modular Windows monolith built in Python/PySide6 over local SQLite uniting ticketing, KB workflows, and diagnostics.",
                        "Pluggable module design integrating companion workflows such as TimeSpace timers alongside an embedded guide and script tools.",
                        "AutoHotkey v2 hotkey host (F7 / Alt+F7) enabling instant window summon, magnetic positioning, and keyboard-first navigation."
                    ],
                    fr: [
                        "Monolithe Windows modulaire hors ligne en Python/PySide6 sur SQLite local réunissant billets, base de connaissances et diagnostics.",
                        "Architecture à modules enfichables intégrant des outils complémentaires comme les minuteurs TimeSpace, le guide intégré et les utilitaires de script.",
                        "Hôte de raccourcis AutoHotkey v2 (F7 / Alt+F7) permettant l’affichage instantané, le placement magnétique et une navigation orientée clavier."
                    ]
                },
                safety: {
                    en: [
                        "Sandboxed local SQLite persistence keeping technician data isolated on the local workstation with predictable recovery.",
                        "Clean module boundaries allowing independent fallbacks (such as launching the guide even if another panel is unavailable).",
                        "Zero silent writes or background mutations against client environments, preserving explicit technician control."
                    ],
                    fr: [
                        "Persistance SQLite locale cloisonnée gardant les données du technicien isolées sur le poste avec une récupération prévisible.",
                        "Frontières modulaires claires permettant des replis indépendants (comme ouvrir le guide même si un autre panneau est indisponible).",
                        "Aucune écriture silencieuse ni modification en arrière-plan des environnements clients : le contrôle demeure entièrement explicite."
                    ]
                }
            }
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
                    src: "https://raw.githubusercontent.com/JDecelles1990/F9Sidebar/main/docs/screenshots/hero_hub.png",
                    caption: {
                        en: "F9Sidebar — Edge-docked launcher panel and 9-tab rich notes hub",
                        fr: "F9Sidebar — Panneau latéral ancré avec lanceur et bloc-notes enrichi à 9 onglets"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/F9Sidebar/main/docs/screenshots/panel_queue.png",
                    caption: {
                        en: "F9Sidebar — Clipboard capture queue panel for screenshots and snippets",
                        fr: "F9Sidebar — Panneau de file d’attente du presse-papiers pour captures et extraits"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/F9Sidebar/main/docs/screenshots/image_editor.png",
                    caption: {
                        en: "F9Sidebar — Built-in Studio image editor for fast screenshot markups",
                        fr: "F9Sidebar — Éditeur d’images Studio intégré pour annoter rapidement des captures"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/F9Sidebar/main/docs/screenshots/bottom_dock.png",
                    caption: {
                        en: "F9Sidebar — Horizontal bottom-dock layout mode for multi-monitor setups",
                        fr: "F9Sidebar — Mode d’ancrage horizontal inférieur pour configurations multi-écrans"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/F9Sidebar/main/docs/screenshots/omni_search.png",
                    caption: {
                        en: "F9Sidebar — Omni-Bar instant search and built-in math mode",
                        fr: "F9Sidebar — Recherche instantanée Omni-Bar et mode calculatrice intégré"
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
                    src: "https://raw.githubusercontent.com/JDecelles1990/TimeSpace/main/Docs/screenshots/hero.png",
                    caption: {
                        en: "TimeSpace — Hero deck with active task timers and appointments overview",
                        fr: "TimeSpace — Tableau principal avec minuteurs actifs et aperçu des rendez-vous"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/TimeSpace/main/Docs/screenshots/rdv_calendar.png",
                    caption: {
                        en: "TimeSpace — Appointments (RDV) calendar with recurrence and .ics controls",
                        fr: "TimeSpace — Calendrier des rendez-vous (RDV) avec récurrence et contrôles .ics"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/TimeSpace/main/Docs/screenshots/scratchpad.png",
                    caption: {
                        en: "TimeSpace — Dual rich-text scratchpads with timestamped notes",
                        fr: "TimeSpace — Doubles blocs-notes enrichis avec notes horodatées"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/TimeSpace/main/Docs/screenshots/history_audit.png",
                    caption: {
                        en: "TimeSpace — History audit log with one-click link opening",
                        fr: "TimeSpace — Journal d’historique et d’audit avec ouverture de liens en un clic"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/TimeSpace/main/Docs/screenshots/mini_hud_and_settings.png",
                    caption: {
                        en: "TimeSpace — Settings panel and floating Mini HUD overlay",
                        fr: "TimeSpace — Panneau des paramètres et superposition flottante Mini HUD"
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
                    src: "https://raw.githubusercontent.com/JDecelles1990/Bowser/main/docs/screenshots/hero.png",
                    caption: {
                        en: "Bowser — Focus canvas with top glass pill and paired right side panel",
                        fr: "Bowser — Canevas de navigation épuré avec pilule vitrée et panneau latéral droit jumelé"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/Bowser/main/docs/screenshots/overview.png",
                    caption: {
                        en: "Bowser — Workspaces and open tabs overview",
                        fr: "Bowser — Vue d’ensemble des espaces de travail et onglets ouverts"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/Bowser/main/docs/screenshots/spotlight_favorites.png",
                    caption: {
                        en: "Bowser — Spotlight URL bar and pinned favorites launcher",
                        fr: "Bowser — Barre d’adresse Spotlight et lanceur de favoris épinglés"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/Bowser/main/docs/screenshots/left_tab_rail.png",
                    caption: {
                        en: "Bowser — Left-edge hover tab rail with live preview card",
                        fr: "Bowser — Rail d’onglets latéral au survol avec carte d’aperçu en direct"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/Bowser/main/docs/screenshots/ai_selection_popover.png",
                    caption: {
                        en: "Bowser — Text selection quick-pill and local Ollama AI popover",
                        fr: "Bowser — Menu rapide de sélection de texte et fenêtre IA locale Ollama"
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
                    src: "https://raw.githubusercontent.com/JDecelles1990/SyncView/main/docs/screenshots/hero.png",
                    caption: {
                        en: "SyncView — 2×2 synchronized multi-stream video comparison grid",
                        fr: "SyncView — Grille 2×2 de comparaison vidéo multi-flux synchronisée"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/SyncView/main/docs/screenshots/grid_8_streams.png",
                    caption: {
                        en: "SyncView — Adaptive 4×2 grid playing 8 simultaneous GPU-accelerated streams",
                        fr: "SyncView — Grille adaptative 4×2 lisant 8 flux simultanés avec accélération GPU"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/SyncView/main/docs/screenshots/loop_and_zoom.png",
                    caption: {
                        en: "SyncView — A/B loop markers with synchronized zoom and pan",
                        fr: "SyncView — Marqueurs de boucle A/B avec zoom et panoramique synchronisés"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/SyncView/main/docs/screenshots/same_length_search.png",
                    caption: {
                        en: "SyncView — Same-length and speed-ratio video matching search dialog",
                        fr: "SyncView — Recherche de vidéos par durée équivalente et ratio de vitesse"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/SyncView/main/docs/screenshots/sessions_and_export.png",
                    caption: {
                        en: "SyncView — SQLite FTS5 saved sessions library and export confirmation",
                        fr: "SyncView — Bibliothèque de sessions enregistrées SQLite FTS5 et confirmation d’exportation"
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
                    src: "https://raw.githubusercontent.com/JDecelles1990/LayerCut/main/docs/screenshots/hero.png",
                    caption: {
                        en: "LayerCut — Main multi-layer OpenGL 3.3 desktop video editor workspace",
                        fr: "LayerCut — Espace principal d’édition vidéo multicouche OpenGL 3.3"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/LayerCut/main/docs/screenshots/keyframes_callouts.png",
                    caption: {
                        en: "LayerCut — Multi-font text overlays, callouts, and keyframed animation pins",
                        fr: "LayerCut — Superpositions de texte multi-polices, bulles d’annotation et images clés animées"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/LayerCut/main/docs/screenshots/color_and_fx.png",
                    caption: {
                        en: "LayerCut — 10-parameter color grading and video FX controls with live GLSL preview",
                        fr: "LayerCut — Étalonnage colorimétrique à 10 paramètres et effets vidéo avec aperçu GLSL en direct"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/LayerCut/main/docs/screenshots/chroma_and_cutout.png",
                    caption: {
                        en: "LayerCut — Local AI auto-cutout and live neon body outline glow",
                        fr: "LayerCut — Détourage automatique par IA locale et contour néon lumineux en direct"
                    }
                },
                {
                    src: "https://raw.githubusercontent.com/JDecelles1990/LayerCut/main/docs/screenshots/export_dialog.png",
                    caption: {
                        en: "LayerCut — Non-blocking FFmpeg export dialog supporting NVENC and x264",
                        fr: "LayerCut — Fenêtre d’exportation FFmpeg non bloquante prenant en charge NVENC et x264"
                    }
                }
            ]
        }
    ],

    homelabTopology: [
        {
            id: "dc01",
            x: 148,
            y: 74,
            icon: "🌳",
            homelabCardIndex: 1,
            commands: ["GPMC", "gpupdate /force", "ADUC", "PowerShell"],
            label: {
                en: "DC01 • Active Directory & GPO",
                fr: "DC01 • Active Directory et GPO"
            },
            layer: {
                en: "Identity & Policy Core",
                fr: "Identité et stratégies"
            },
            summary: {
                en: "Windows Server 2016/2019/2022 Domain Controller managing OUs, security groups, delegated permissions, and domain-joined Windows 10 Pro PCs/VMs.",
                fr: "Contrôleur de domaine Windows Server 2016/2019/2022 gérant les UO, groupes de sécurité, permissions déléguées et postes/VM Windows 10 Pro joints au domaine."
            },
            details: {
                en: [
                    "Windows Server 2016, 2019 & 2022 DC01 organizing OUs, security groups, and delegated admin rights",
                    "Group Policy Objects administered via GPMC and enforced with gpupdate /force on Windows 10 Pro PCs and VMs",
                    "Active Directory Users & Computers (ADUC) workflows paired with a PowerShell startup script"
                ],
                fr: [
                    "Contrôleur DC01 sous Windows Server 2016, 2019 et 2022 structurant les UO, groupes de sécurité et délégations",
                    "Stratégies de groupe (GPO) gérées avec GPMC et appliquées via gpupdate /force sur les PC et VM Windows 10 Pro",
                    "Administration dans Active Directory (ADUC) jumelée à un script de démarrage PowerShell"
                ]
            }
        },
        {
            id: "adcs",
            x: 772,
            y: 74,
            icon: "🔐",
            homelabCardIndex: 1,
            commands: ["CertUtil", "RSAT", "RDP :3389", "TeamViewer"],
            label: {
                en: "ADCS PKI & Remote Admin",
                fr: "PKI ADCS et accès distant"
            },
            layer: {
                en: "Certificates & Access Control",
                fr: "Certificats et contrôle d’accès"
            },
            summary: {
                en: "Certificate Authority for MFA/VPN/SSL, CRL management, Windows Defender firewall rules, and remote administration.",
                fr: "Autorité de certification pour MFA/VPN/SSL, gestion des listes CRL, règles pare-feu Windows Defender et administration à distance."
            },
            details: {
                en: [
                    "ADCS Certificate Authority issuing lab certificates for MFA, VPN, and SSL with CRL checks via CertUtil",
                    "Windows Defender firewall rules scoped for remote management including RDP port 3389",
                    "Remote administration workflows built around RSAT, RDP, and TeamViewer"
                ],
                fr: [
                    "Autorité de certification ADCS émettant des certificats MFA, VPN et SSL avec gestion CRL via CertUtil",
                    "Règles de pare-feu Windows Defender configurées pour la gestion distante, dont RDP port 3389",
                    "Administration à distance appuyée par RSAT, RDP et TeamViewer"
                ]
            }
        },
        {
            id: "network",
            x: 460,
            y: 155,
            icon: "🌐",
            homelabCardIndex: 2,
            commands: ["VLAN CLI", "ping", "tracert", "ipconfig", "netstat"],
            label: {
                en: "TP-Link JetStream L2 & Core Network",
                fr: "TP-Link JetStream L2 et réseau"
            },
            layer: {
                en: "Switching, DNS, DHCP & VPN",
                fr: "Commutation, DNS, DHCP et VPN"
            },
            summary: {
                en: "Managed L2 switch CLI VLAN segmentation, dynamic DHCP scopes & reservations, DNS forward/reverse lookup zones, VPN & FTP.",
                fr: "Segmentation VLAN en CLI sur commutateur géré L2, étendues et réservations DHCP, zones DNS directes/inversées, VPN et FTP."
            },
            details: {
                en: [
                    "TP-Link JetStream L2 managed switch VLAN segmentation configured directly via CLI",
                    "Dynamic DHCP scopes and reservations paired with DNS forward and reverse lookup zones and static IPv4",
                    "VPN and FTP connectivity validated with ping, tracert, ipconfig, and netstat diagnostics"
                ],
                fr: [
                    "Segmentation VLAN configurée directement en CLI sur commutateur géré L2 TP-Link JetStream",
                    "Étendues et réservations DHCP dynamiques jumelées aux zones DNS directes/inversées et IPv4 statique",
                    "Connectivité VPN et FTP vérifiée au moyen des diagnostics ping, tracert, ipconfig et netstat"
                ]
            }
        },
        {
            id: "messaging",
            x: 772,
            y: 236,
            icon: "📧",
            homelabCardIndex: 3,
            commands: ["Exchange 2019", "Entra ID", "SPF", "DKIM", "DMARC"],
            label: {
                en: "Exchange 2019 & M365 Cloud",
                fr: "Exchange 2019 et M365"
            },
            layer: {
                en: "Messaging & Cloud Identity",
                fr: "Messagerie et identité cloud"
            },
            summary: {
                en: "Exchange Server 2019 mailboxes, mail flow connectors & distribution groups paired with Microsoft 365, Entra ID, Intune, Defender, and shared aliases.",
                fr: "Boîtes aux lettres Exchange Server 2019, connecteurs et groupes de distribution jumelés à Microsoft 365, Entra ID, Intune, Defender et alias partagés."
            },
            details: {
                en: [
                    "Exchange Server 2019 mailboxes, mail flow connectors, and distribution groups administration",
                    "Microsoft 365 workloads covering Entra ID, Intune, Defender, Exchange Online, and shared aliases",
                    "Email authentication and hygiene controls using SPF, DKIM, and DMARC records"
                ],
                fr: [
                    "Gestion des boîtes aux lettres, connecteurs de flux de courrier et groupes de distribution Exchange Server 2019",
                    "Administration Microsoft 365 couvrant Entra ID, Intune, Defender, Exchange Online et les alias partagés",
                    "Hygiène et authentification courriel configurées avec SPF, DKIM et DMARC"
                ]
            }
        },
        {
            id: "compute",
            x: 148,
            y: 236,
            icon: "🖥️",
            homelabCardIndex: 0,
            commands: ["PowerShell", "Bash", "DISM / SFC / chkdsk"],
            label: {
                en: "Hypervisors & Linux Lab",
                fr: "Hyperviseurs et lab Linux"
            },
            layer: {
                en: "Virtualization & Endpoints",
                fr: "Virtualisation et postes"
            },
            summary: {
                en: "VMware, Hyper-V & VirtualBox VMs for clean-VM release testing, Raspberry Pi 4 (Debian/Ubuntu/XFCE), and a 4-monitor KVM workstation.",
                fr: "VM VMware, Hyper-V et VirtualBox pour tests en environnement isolé, Raspberry Pi 4 (Debian/Ubuntu/XFCE) et poste KVM à 4 écrans."
            },
            details: {
                en: [
                    "VMware, Hyper-V, and VirtualBox virtual machines for server backup/restore and clean-VM release testing",
                    "Raspberry Pi 4 running Debian/Ubuntu with XFCE alongside a 4-monitor KVM workstation",
                    "Endpoint maintenance and scripting via PowerShell, Bash, DISM, SFC, and chkdsk"
                ],
                fr: [
                    "Machines virtuelles VMware, Hyper-V et VirtualBox pour sauvegardes/restaurations et tests de versions sur VM propres",
                    "Raspberry Pi 4 sous Debian/Ubuntu avec XFCE jumelé à un poste de travail KVM à 4 écrans",
                    "Maintenance de postes et scripts avec PowerShell, Bash, DISM, SFC et chkdsk"
                ]
            }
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

    homelabChecklist: {
        en: [
            "Shared folders, mapped network drives (read/write/modify permissions), FTP transfers, department shared printers & Print Spooler restarts (CMD / PowerShell)",
            "ADUC-linked PowerShell startup script that automatically lists locked Active Directory user accounts",
            "Windows diagnostics & recovery: Task Manager, Resource/Performance Monitor, Event Viewer, mdsched, DISM, SFC, chkdsk, dxdiag, systeminfo, MMC (compmgmt.msc) & diskpart",
            "ITSM ticketing & SaaS ops: ServiceNow, Spiceworks, Jira familiarity, TractionDK CRM & structured LLM prompt engineering (ChatGPT, Copilot, Claude, Gemini, Llama 3, Mistral, DeepSeek)"
        ],
        fr: [
            "Dossiers partagés, lecteurs réseau mappés (lecture/écriture/modification), transferts FTP, imprimante partagée par département et redémarrage du service Spooler (CMD / PowerShell)",
            "Script de démarrage PowerShell lié à ADUC permettant de lister automatiquement les comptes Active Directory verrouillés",
            "Diagnostics et récupération Windows : Gestionnaire des tâches, Moniteur de ressources/performances, Observateur d’événements, mdsched, DISM, SFC, chkdsk, dxdiag, systeminfo, MMC (compmgmt.msc) et diskpart",
            "Billetterie ITSM et opérations SaaS : ServiceNow, Spiceworks, notions de Jira, CRM TractionDK et ingénierie de requêtes LLM (ChatGPT, Copilot, Claude, Gemini, Llama 3, Mistral, DeepSeek)"
        ]
    },

    skillGroups: [
        {
            title: {
                en: "Microsoft 365 & Cloud",
                fr: "Microsoft 365 et infonuagique"
            },
            skills: [
                "Microsoft 365",
                "Entra ID",
                "Intune MDM",
                "Exchange Online",
                "Microsoft Defender",
                "Microsoft Purview",
                "Active Directory & GPO",
                "RDS & SharePoint Intranet",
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
                "Keeper",
                "Fortinet Firewall Logs",
                "Cisco Finesse VoIP & DUO MFA",
                "DNS / DHCP / VLAN / NAT / DMZ",
                "VirusTotal & MxToolbox",
                "Spiceworks & Jira"
            ]
        },
        {
            title: {
                en: "Scripting, Automation & Local AI",
                fr: "Scripts, automatisation et IA locale"
            },
            skills: [
                "PowerShell 5.1 & 7",
                "PowerShell Graph API & DSC",
                "Python 3.11+ / PySide6",
                "SQLite (WAL + FTS5)",
                "AutoHotkey v2",
                "Git & GitHub",
                "Local Ollama (Qwen)",
                "HTML / CSS / JS / VBA",
                "Bash & Linux (RPi4)"
            ]
        }
    ]
};