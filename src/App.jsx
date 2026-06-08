import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Terminal, 
  Cpu, 
  Globe, 
  Mail, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  ArrowUpRight, 
  ChevronRight, 
  Layers, 
  Sparkles,
  TrendingUp,
  Award
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Custom hook for magnetic element interactions
function useMagnetic(strength = 0.35) {
  const ref = useRef(null);
  
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    
    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, {
        x: x * strength,
        y: y * strength,
        scale: 1.03,
        duration: 0.3,
        ease: "power2.out"
      });
    };
    
    const handleMouseLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)"
      });
    };
    
    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);
  
  return ref;
}

// Custom SVG icons to replace brand icons dropped in newer Lucide versions
const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const dict = {
  fr: {
    nav: {
      about: "Manifeste",
      experience: "Timeline",
      skills: "Compétences",
      education: "Formation",
      contact: "Contact",
      download: "Imprimer CV",
    },
    hero: {
      subtitle: "Développeur Logiciel & Étudiant",
      indicators: "Développeur Logiciel | Projets UI/UX & Arduino | Berlin/Brandenburg",
      status: "Disponible",
      tagline: "Façonner des architectures logicielles rigoureuses et des interfaces magnétiques.",
      explore: "Défiler pour explorer"
    },
    about: {
      title: "Le Manifeste",
      quote: "Coder n'est pas seulement écrire de la logique, c'est matérialiser des passerelles intuitives entre le silicium et le design.",
      text: "Étudiant en informatique à la Technische Hochschule Brandenburg et en préparation pour un cursus dual à l'IU International University. Je suis passionné par le développement logiciel, la création d'interfaces intuitives et l'intégration matérielle. Bilingue français-allemand, je combine une approche technique rigoureuse avec un fort intérêt pour l'automatisation, l'e-commerce et la conception de systèmes interactifs.",
      tags: [
        "Français (Langue maternelle), Allemand (Courant), Anglais (Niveau B2)",
        "Développement Logiciel (Java & Python)",
        "Design UI/UX & Figma",
        "Électronique & Systèmes Arduino"
      ]
    },
    experience: {
      title: "La Timeline Vivante",
      subtitle: "Parcours et contributions techniques à l'intersection du code et du hardware.",
      items: [
        {
          role: "Développeur Projet \"Interactive Systems\"",
          company: "TH Brandenburg",
          period: "2026",
          tags: ["Arduino Uno", "UML", "C/C++", "Sensors"],
          description: "Conception et développement d'un système interactif \"Companion\" documenté via UML. Intégration matérielle sur Arduino Uno (capteurs ultrasoniques, LEDs, buzzers) et logique d'états émotionnels."
        },
        {
          role: "Projets E-commerce & Automatisation",
          company: "Projet Personnel",
          period: "2026",
          tags: ["Figma", "Java", "Automation", "UI/UX"],
          description: "Conception d'interfaces UI/UX sur Figma pour une plateforme de vente en ligne. Développement de scripts d'automatisation de tâches en Java."
        },
        {
          role: "Werkstudent",
          company: "Hellweg",
          period: "Fév. 2026 - Présent",
          tags: ["Organisation", "Communication", "Management"],
          description: "Poste étudiant exigeant une organisation rigoureuse, un sens des responsabilités et une communication fluide en allemand avec la direction."
        }
      ]
    },
    skills: {
      title: "Tableau de Bord",
      subtitle: "Gauges de compétences pondérées et domaines de maîtrise.",
      languages: "Langages de Programmation",
      design: "Design & Prototypage",
      hardware: "Électronique & Hardware",
      finance: "Web3 & Outils Financiers",
      humanLanguages: "Langues & Communication",
      native: "Maternelle",
      fluent: "Courant (Langue apprise)",
      intermediate: "Niveau B2",
      figmaDesc: "Maquettage UI/UX & Design interactif",
      arduinoDesc: "Firmware & Capteurs",
      binanceDesc: "Marché & Web3",
      mt5Desc: "Algorithmes & Backtests"
    },
    education: {
      title: "Les Fondations",
      subtitle: "Parcours académique d'ingénierie et de spécialisation.",
      items: [
        {
          degree: "Informatique (Semestre 2)",
          school: "Technische Hochschule Brandenburg",
          period: "Mars 2026 - Présent",
          details: "Algorithmique, structures de données complexes, UML et architecture matérielle avancée."
        },
        {
          degree: "Informatique (Semestre 1 - Niveau 1)",
          school: "Technische Hochschule Brandenburg",
          period: "Septembre 2025 - Mars 2026",
          details: "Fondations en programmation, systèmes informatiques et modélisation logicielle."
        },
        {
          degree: "Conception de Prototype & Intégration",
          school: "TH Brandenburg (Projet)",
          period: "Mars 2025 - Septembre 2025",
          details: "Développement d'un prototype fonctionnel basé sur microcontrôleurs et intégration de capteurs."
        },
        {
          degree: "Programme Dual Study (Accepté)",
          school: "IU International University of Applied Sciences",
          period: "2026",
          details: "Cursus dual intégrant recherche théorique avancée et immersion produit."
        }
      ]
    },
    contact: {
      title: "Contact",
      cta: "Déclencher une collaboration",
      button: "Envoyer un Message",
      email: "E-mail direct",
      github: "Code Source",
      linkedin: "Réseau Pro",
      footer: "Elie Jordan Ngongang Nzeunga",
      statusText: "En ligne"
    },
    form: {
      title: "Formulaire de Contact",
      salutation: "Civilité",
      mr: "Monsieur",
      ms: "Madame",
      fullName: "Nom complet",
      email: "Adresse e-mail",
      occupation: "Votre profession / Ce que vous faites",
      location: "Où vivez-vous ? (Ville, Pays)",
      status: "Votre statut actuel",
      student: "Étudiant",
      worker: "Professionnel / Travailleur",
      studySubject: "Qu'étudiez-vous ?",
      workSubject: "Quel est votre poste / entreprise ?",
      message: "Votre message",
      send: "Envoyer l'E-mail",
      cancel: "Annuler",
      placeholderName: "Ex. Jean Dupont",
      placeholderEmail: "Ex. jean.dupont@email.com",
      placeholderOcc: "Ex. Recruteur, Ingénieur, Manager...",
      placeholderLoc: "Ex. Paris, France",
      placeholderStudy: "Ex. Informatique, Design...",
      placeholderWork: "Ex. RH @ Company, Développeur...",
      placeholderMsg: "Décrivez votre projet ou opportunité...",
      ctaHero: "Remplir le Formulaire",
    }
  },
  de: {
    nav: {
      about: "Manifest",
      experience: "Timeline",
      skills: "Fähigkeiten",
      education: "Ausbildung",
      contact: "Kontakt",
      download: "CV Drucken",
    },
    hero: {
      subtitle: "Softwareentwickler & Student",
      indicators: "Softwareentwickler | UI/UX & Arduino Prototyping | Berlin/Brandenburg",
      status: "Verfügbar",
      tagline: "Präzise Softwarearchitektur vereint mit magnetischen Benutzeroberflächen.",
      explore: "Scrollen zum Erkunden"
    },
    about: {
      title: "Das Manifest",
      quote: "Programmieren ist nicht nur Logik, sondern das Erschaffen intuitiver Verbindungen zwischen Silizium und Design.",
      text: "Informatikstudent an der Technische Hochschule Brandenburg und in Vorbereitung auf ein duales Studium an der IU International University. Ich begeistere mich für Softwareentwicklung, die Erstellung intuitiver Benutzeroberflächen und Hardware-Integration. Zweisprachig Französisch-Deutsch kombiniere ich einen präzisen technischen Ansatz mit einem starken Interesse an Automatisierung, E-Commerce und dem Entwurf interaktiver Systeme.",
      tags: [
        "Französisch (Muttersprache), Deutsch (Fließend), Englisch (B2-Niveau)",
        "Softwareentwicklung (Java & Python)",
        "UI/UX-Design & Figma",
        "Elektronik & Arduino-Systeme"
      ]
    },
    experience: {
      title: "Lebendige Timeline",
      subtitle: "Beruflicher Werdegang und technische Beiträge an der Schnittstelle von Code und Hardware.",
      items: [
        {
          role: "Projektentwickler \"Interactive Systems\"",
          company: "TH Brandenburg",
          period: "2026",
          tags: ["Arduino Uno", "UML", "C/C++", "Sensoren"],
          description: "Konzeption und Entwicklung eines interaktiven Systems \"Companion\", dokumentiert mit UML. Hardware-Integration auf Arduino Uno (Ultraschallsensoren, LEDs, Summer) und Logik für emotionale Zustände."
        },
        {
          role: "E-Commerce & Automatisierung",
          company: "Persönliches Projekt",
          period: "2026",
          tags: ["Figma", "Java", "Automatisierung", "UI/UX"],
          description: "Design von UI/UX-Schnittstellen auf Figma für eine E-Commerce-Plattform. Entwicklung von Skripten zur Aufgabenautomatisierung in Java."
        },
        {
          role: "Werkstudent",
          company: "Hellweg",
          period: "Feb. 2026 - Heute",
          tags: ["Organisation", "Kommunikation", "Management"],
          description: "Werkstudententätigkeit, die eine präzise Organisation, Verantwortungsbewusstsein und eine fließende Kommunikation auf Deutsch mit der Geschäftsleitung erfordert."
        }
      ]
    },
    skills: {
      title: "Dashboard",
      subtitle: "Gewichtete Kompetenzen und Spezialisierungsbereiche.",
      languages: "Programmiersprachen",
      design: "Design & Prototyping",
      hardware: "Elektronik & Hardware",
      finance: "Web3 & Finanztools",
      humanLanguages: "Sprachen & Kommunikation",
      native: "Muttersprache",
      fluent: "Fließend (Erlernte Sprache)",
      intermediate: "B2-Niveau",
      figmaDesc: "UI/UX Mockups & Interaktives Design",
      arduinoDesc: "Firmware & Sensoren",
      binanceDesc: "Krypto & Web3",
      mt5Desc: "Algorithmen & Tests"
    },
    education: {
      title: "Das Fundament",
      subtitle: "Akademischer Weg der Ingenieurwissenschaften.",
      items: [
        {
          degree: "Informatik (2. Semester)",
          school: "Technische Hochschule Brandenburg",
          period: "März 2026 - Heute",
          details: "Algorithmen, komplexe Datenstrukturen, UML-Modellierung und fortgeschrittene Hardware-Architektur."
        },
        {
          degree: "Informatik (1. Semester - Stufe 1)",
          school: "Technische Hochschule Brandenburg",
          period: "September 2025 - März 2026",
          details: "Grundlagen der Programmierung, Computersysteme und Softwaremodellierung."
        },
        {
          degree: "Prototypen-Konzeption & Integration",
          school: "TH Brandenburg (Projekt)",
          period: "März 2025 - September 2025",
          details: "Entwicklung eines funktionsfähigen Prototyps basierend auf Mikrocontrollern und Sensorintegration."
        },
        {
          degree: "Duales Studium (Zugelassen)",
          school: "IU International University of Applied Sciences",
          period: "2026",
          details: "Verbindung von anspruchsvoller akademischer Theorie mit beruflicher Praxis."
        }
      ]
    },
    contact: {
      title: "Kontakt",
      cta: "Kooperation starten",
      button: "Nachricht senden",
      email: "E-Mail schreiben",
      github: "Code ansehen",
      linkedin: "Profil ansehen",
      footer: "Elie Jordan Ngongang Nzeunga",
      statusText: "Online"
    },
    form: {
      title: "Kontaktformular",
      salutation: "Anrede",
      mr: "Herr",
      ms: "Frau",
      fullName: "Vollständiger Name",
      email: "E-Mail-Adresse",
      occupation: "Ihr Beruf / Was Sie tun",
      location: "Wo leben Sie? (Stadt, Land)",
      status: "Aktueller Status",
      student: "Student",
      worker: "Berufstätig",
      studySubject: "Was studieren Sie?",
      workSubject: "Was ist Ihre Position / Firma?",
      message: "Ihre Nachricht",
      send: "E-Mail senden",
      cancel: "Abbrechen",
      placeholderName: "z.B. Max Mustermann",
      placeholderEmail: "z.B. max.mustermann@email.com",
      placeholderOcc: "z.B. Recruiter, Ingenieur, Manager...",
      placeholderLoc: "z.B. Berlin, Deutschland",
      placeholderStudy: "z.B. Informatik, Design...",
      placeholderWork: "z.B. HR @ Firma, Entwickler...",
      placeholderMsg: "Beschreiben Sie Ihr Projekt oder Ihre Gelegenheit...",
      ctaHero: "Formular ausfüllen",
    }
  },
  en: {
    nav: {
      about: "Manifesto",
      experience: "Timeline",
      skills: "Skills",
      education: "Education",
      contact: "Contact",
      download: "Print CV",
    },
    hero: {
      subtitle: "Software Developer & Computer Science Student",
      indicators: "Software Developer | UI/UX & Arduino Prototyping | Berlin/Brandenburg",
      status: "Available",
      tagline: "Crafting rigorous software architectures and magnetic user interfaces.",
      explore: "Scroll to explore"
    },
    about: {
      title: "The Manifesto",
      quote: "Coding isn't just writing logic; it's translating the boundary between silicon architecture and interactive design.",
      text: "Computer science student at Technische Hochschule Brandenburg and preparing for a dual study program at IU International University. I am passionate about software development, creating intuitive user interfaces, and hardware integration. Bilingual in French and German, I combine a rigorous technical approach with a strong interest in automation, e-commerce, and interactive systems design.",
      tags: [
        "French (Native), German (Fluent), English (B2 Level)",
        "Software Development (Java & Python)",
        "UI/UX Design & Figma",
        "Electronics & Arduino Systems"
      ]
    },
    experience: {
      title: "Interactive Timeline",
      subtitle: "Pathway and engineering milestones at the intersection of software and hardware.",
      items: [
        {
          role: "Interactive Systems Developer",
          company: "TH Brandenburg",
          period: "2026",
          tags: ["Arduino Uno", "UML", "C/C++", "Sensors"],
          description: "Design and development of a 'Companion' interactive system documented via UML. Hardware integration on Arduino Uno (ultrasonic sensors, LEDs, buzzers) and emotional states logic."
        },
        {
          role: "E-Commerce & Automation Projects",
          company: "Personal Project",
          period: "2026",
          tags: ["Figma", "Java", "Automation", "UI/UX"],
          description: "UI/UX interface design on Figma for an online sales platform. Development of task automation scripts in Java."
        },
        {
          role: "Werkstudent",
          company: "Hellweg",
          period: "Feb. 2026 - Present",
          tags: ["Organization", "Communication", "Management"],
          description: "Student job requiring rigorous organization, a sense of responsibility, and fluid communication in German with management."
        }
      ]
    },
    skills: {
      title: "Dashboard",
      subtitle: "Weighted skill metrics and primary proficiencies.",
      languages: "Programming Languages",
      design: "Design & Prototyping",
      hardware: "Electronics & Hardware",
      finance: "Web3 & Financial Tools",
      humanLanguages: "Languages & Communication",
      native: "Native",
      fluent: "Fluent (Learned Language)",
      intermediate: "B2 Level",
      figmaDesc: "UI/UX & Interactive Mockup Design",
      arduinoDesc: "Microcontrollers & C/C++",
      binanceDesc: "Markets & Cryptocurrencies",
      mt5Desc: "Backtests & Algorithmic Trading"
    },
    education: {
      title: "Foundations",
      subtitle: "Academic timeline and degree paths.",
      items: [
        {
          degree: "Computer Science (2nd Semester)",
          school: "Technische Hochschule Brandenburg",
          period: "March 2026 - Present",
          details: "Core algorithms, complex data structures, UML modelling, and advanced hardware design."
        },
        {
          degree: "Computer Science (1st Semester - Level 1)",
          school: "Technische Hochschule Brandenburg",
          period: "September 2025 - March 2026",
          details: "Foundations of programming, computer systems, and software modelling."
        },
        {
          degree: "Prototype Conception & Integration",
          school: "TH Brandenburg (Project)",
          period: "March 2025 - September 2025",
          details: "Development of a functional prototype based on microcontrollers and sensor integration."
        },
        {
          degree: "Dual Study Program (Accepted)",
          school: "IU International University of Applied Sciences",
          period: "2026",
          details: "Combining rigorous academic research with hands-on company projects."
        }
      ]
    },
    contact: {
      title: "Contact",
      cta: "Initiate collaboration",
      button: "Send message",
      email: "Direct Mail",
      github: "Source code",
      linkedin: "LinkedIn",
      footer: "Elie Jordan Ngongang Nzeunga",
      statusText: "Online"
    },
    form: {
      title: "Contact Form",
      salutation: "Salutation",
      mr: "Mr.",
      ms: "Ms.",
      fullName: "Full Name",
      email: "Email Address",
      occupation: "Your occupation / What you do",
      location: "Where do you live? (City, Country)",
      status: "Current Status",
      student: "Student",
      worker: "Professional / Worker",
      studySubject: "What are you studying?",
      workSubject: "What is your job position / company?",
      message: "Your message",
      send: "Send Email",
      cancel: "Cancel",
      placeholderName: "e.g. John Doe",
      placeholderEmail: "e.g. john.doe@email.com",
      placeholderOcc: "e.g. Recruiter, Engineer, Manager...",
      placeholderLoc: "e.g. London, UK",
      placeholderStudy: "e.g. Computer Science, Design...",
      placeholderWork: "e.g. HR @ Company, Developer...",
      placeholderMsg: "Describe your project or opportunity...",
      ctaHero: "Fill the Form",
    }
  }
};

function App() {
  const [lang, setLang] = useState('fr');
  const [scrolled, setScrolled] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    salutation: 'Mr',
    fullName: '',
    email: '',
    occupation: '',
    location: '',
    status: 'student',
    subject: '',
    message: ''
  });
  const activeDict = dict[lang];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const statusText = formData.status === 'student' 
      ? (lang === 'fr' ? 'Étudiant' : lang === 'de' ? 'Student' : 'Student')
      : (lang === 'fr' ? 'Travailleur' : lang === 'de' ? 'Berufstätig' : 'Worker');

    const subjectLabel = formData.status === 'student'
      ? (lang === 'fr' ? "Sujet d'études" : lang === 'de' ? "Studienfach" : "Field of study")
      : (lang === 'fr' ? "Poste / Entreprise" : lang === 'de' ? "Position / Firma" : "Position / Company");

    const emailBody = 
`Bonjour Elie Jordan,

Vous avez reçu un nouveau message de contact depuis votre CV en ligne :

- Civilité : ${formData.salutation}
- Nom complet : ${formData.fullName}
- E-mail : ${formData.email}
- Profession : ${formData.occupation}
- Localisation : ${formData.location}
- Statut : ${statusText}
- ${subjectLabel} : ${formData.subject}

Message :
--------------------------------------------------
${formData.message}
--------------------------------------------------`;

    const mailtoSubject = encodeURIComponent(`Contact CV - ${formData.fullName}`);
    const mailtoBody = encodeURIComponent(emailBody);
    window.location.href = `mailto:eliejordanngongangnzeunga@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    setIsFormOpen(false);
  };

  // Ref assignments for magnetic hover actions
  const btnDownloadRef = useMagnetic(0.25);
  const btnContactRef = useMagnetic(0.2);
  const btnMailRef = useMagnetic(0.3);
  const btnGithubRef = useMagnetic(0.3);
  const btnLinkedinRef = useMagnetic(0.3);

  // Monitor scroll for nav styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero element entries
      gsap.from(".hero-entry", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1.2,
        ease: "power3.out"
      });

      // Ambient glows pulse
      gsap.to(".glow-pulse", {
        scale: 1.1,
        opacity: 0.8,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Register ScrollTrigger elements
      const sections = ["#about", "#experience", "#skills", "#education", "#contact"];
      sections.forEach(sel => {
        gsap.from(`${sel} .section-heading`, {
          scrollTrigger: {
            trigger: sel,
            start: "top 85%",
            toggleActions: "play none none none"
          },
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          immediateRender: false
        });
      });

      // About Content Anim
      gsap.from("#about-content > div", {
        scrollTrigger: {
          trigger: "#about",
          start: "top 80%"
        },
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
        immediateRender: false
      });

      // Experience timeline cards
      gsap.utils.toArray(".timeline-card-wrapper").forEach((card, i) => {
        const isLeft = i % 2 === 0;
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%"
          },
          x: isLeft ? -50 : 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          immediateRender: false
        });
      });

      // Skills cards and gauges
      gsap.from(".skill-card", {
        scrollTrigger: {
          trigger: "#skills",
          start: "top 75%"
        },
        scale: 0.95,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false
      });

      // Progress bars animate width
      gsap.utils.toArray(".gauge-fill").forEach(fill => {
        const targetWidth = fill.getAttribute("data-width");
        gsap.fromTo(fill, 
          { width: "0%" },
          {
            scrollTrigger: {
              trigger: "#skills",
              start: "top 75%"
            },
            width: targetWidth,
            duration: 1.5,
            ease: "power3.out"
          }
        );
      });

      // Education stacked deck cards
      gsap.from(".education-card", {
        scrollTrigger: {
          trigger: "#education",
          start: "top 80%"
        },
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        immediateRender: false
      });
    });

    return () => ctx.revert();
  }, [lang]);

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A14] text-[#F0EFF4] font-sora select-none overflow-x-hidden pb-12">
      {/* Background Graphic Spot Glows */}
      <div className="glow-spot glow-pulse top-[-100px] left-[-150px]"></div>
      <div className="glow-spot glow-pulse bottom-[20%] right-[-150px] bg-purple-600/10"></div>
      
      {/* Cinematic CSS Noise / Grain overlay */}
      <div className="bg-grain"></div>

      {/* A. NAVBAR */}
      <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 no-print">
        <nav className={`flex items-center justify-between w-full max-w-5xl h-16 px-6 md:px-8 rounded-full border border-white/5 transition-all duration-300 ${
          scrolled ? 'bg-[#0A0A14]/70 backdrop-blur-xl box-glow border-white/10' : 'bg-transparent'
        }`}>
          <div className="flex items-center gap-8">
            {/* Logo Initial signature */}
            <a href="#hero" className="font-sora text-sm font-bold tracking-widest text-[#7B61FF] hover:scale-105 transition-transform uppercase">
              ELIE JORDAN
            </a>
            
            {/* Navigation links (Desktop) */}
            <div className="hidden md:flex items-center gap-6">
              {['about', 'experience', 'skills', 'education', 'contact'].map(section => (
                <a key={section} href={`#${section}`} className="text-xs font-medium text-[#8E8E9F] hover:text-[#F0EFF4] transition-colors relative group py-2">
                  {activeDict.nav[section]}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#7B61FF] transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          </div>

          {/* Controls: Language and Print Actions */}
          <div className="flex items-center gap-4">
            {/* Lang Switcher */}
            <div className="flex bg-[#18181B] rounded-full p-1 border border-white/5">
              {['fr', 'de', 'en'].map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-[10px] font-fira font-bold uppercase w-7 h-7 flex items-center justify-center rounded-full transition-all duration-200 ${
                    lang === l ? 'bg-[#7B61FF] text-white shadow-sm' : 'text-[#8E8E9F] hover:text-white'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Print Button */}
            <button
              ref={btnDownloadRef}
              onClick={triggerPrint}
              className="btn-magnetic px-4 py-2 rounded-full bg-white text-[#0A0A14] text-xs font-bold transition-all box-glow border border-transparent hover:bg-[#7B61FF] hover:text-white"
            >
              {activeDict.nav.download}
            </button>
          </div>
        </nav>
      </header>

      {/* B. HERO SECTION */}
      <section id="hero" className="relative flex items-center justify-center min-h-screen px-6 pt-24 md:pt-0 max-w-6xl mx-auto z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center w-full">
          {/* Main Title & Brand Copy */}
          <div className="md:col-span-7 flex flex-col justify-center text-left order-2 md:order-1">
            {/* Status bar */}
            <div className="hero-entry inline-flex items-center gap-2 mb-6 bg-[#18181B] border border-white/5 w-fit px-3 py-1.5 rounded-full">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
              <span className="font-fira text-[10px] tracking-wide uppercase text-green-400">{activeDict.contact.statusText}</span>
            </div>

            <h1 className="hero-entry font-sora font-extrabold text-5xl md:text-7xl tracking-tighter leading-none mb-4">
              Elie Jordan <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7B61FF] via-[#A855F7] to-[#EC4899] text-glow">
                Ngongang
              </span>
            </h1>

            <h2 className="hero-entry font-instrument italic text-3xl md:text-4xl text-[#8E8E9F] mb-6">
              {activeDict.hero.subtitle}
            </h2>

            <p className="hero-entry font-sora text-sm md:text-base text-[#8E8E9F] leading-relaxed max-w-lg mb-8">
              {activeDict.hero.tagline}
            </p>

            <div className="hero-entry flex flex-wrap items-center gap-4 no-print">
              <a 
                href="#contact" 
                className="px-6 py-3 rounded-full bg-[#7B61FF] hover:bg-[#6b50e6] font-bold text-xs tracking-wider uppercase transition-all box-glow inline-flex items-center gap-2 group"
              >
                {activeDict.contact.cta}
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
              <button 
                onClick={() => setIsFormOpen(true)}
                className="px-6 py-3 rounded-full bg-white text-[#0A0A14] hover:bg-[#7B61FF] hover:text-white font-bold text-xs tracking-wider uppercase transition-all box-glow inline-flex items-center gap-2 group"
              >
                {activeDict.form.ctaHero}
                <Mail className="w-4 h-4 text-[#7B61FF] group-hover:text-white transition-colors" />
              </button>
              <a 
                href="#about" 
                className="px-6 py-3 rounded-full border border-white/10 hover:border-white/30 text-xs font-bold tracking-wider uppercase transition-colors inline-flex items-center gap-1.5"
              >
                {activeDict.hero.explore}
                <ChevronRight className="w-4 h-4 animate-bounce-horizontal" />
              </a>
            </div>
          </div>

          {/* Portrait Photo Centerpiece */}
          <div className="md:col-span-5 flex justify-center items-center order-1 md:order-2">
            <div className="hero-entry relative group">
              <div className="glow-spot absolute inset-0 bg-[#7B61FF]/20 rounded-full blur-2xl group-hover:bg-[#7B61FF]/40 transition-colors duration-500"></div>
              
              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full border-2 border-[#7B61FF] flex items-center justify-center bg-[#18181B]/40 backdrop-blur-md overflow-hidden box-glow group-hover:border-[#7B61FF] transition-all duration-700">
                <img 
                  src="/profile.jpg" 
                  alt="Elie Jordan Ngongang Nzeunga" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. À PROPOS (LE MANIFESTE) */}
      <section id="about" className="py-24 px-6 max-w-6xl mx-auto z-10 relative">
        <div className="section-heading mb-16 text-left">
          <h2 className="font-instrument italic text-4xl md:text-5xl text-[#7B61FF] tracking-tight">
            01. {activeDict.about.title}
          </h2>
          <div className="font-sora text-sm uppercase tracking-widest text-[#8E8E9F] mt-2 font-bold">
            Personal Vision
          </div>
        </div>

        <div id="about-content" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Quote Column */}
          <div className="md:col-span-5 text-left border-l-2 border-[#7B61FF] pl-6 md:pl-8">
            <p className="font-instrument italic text-3xl md:text-4xl text-[#F0EFF4] leading-tight">
              "{activeDict.about.quote}"
            </p>
          </div>

          {/* Paragraph Column */}
          <div className="md:col-span-7 text-left flex flex-col gap-6">
            <p className="font-sora text-[#8E8E9F] leading-relaxed text-base md:text-lg">
              {activeDict.about.text}
            </p>
            
            {/* Custom tags grid with black checkmark icon inside small purple containers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {activeDict.about.tags.map((tag, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-[#18181B]/40 border border-white/5 rounded-2xl p-4 box-glow">
                  <span className="p-1.5 bg-[#7B61FF] text-[#0A0A14] rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </span>
                  <span className="font-sora text-xs md:text-sm text-[#F0EFF4] font-medium leading-tight">
                    {tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D. EXPÉRIENCE (LA TIMELINE VIVANTE) */}
      <section id="experience" className="py-24 px-6 max-w-5xl mx-auto z-10 relative">
        <div className="section-heading mb-16 text-center">
          <h2 className="font-instrument italic text-4xl md:text-5xl text-[#7B61FF] tracking-tight">
            02. {activeDict.experience.title}
          </h2>
          <div className="font-sora text-sm uppercase tracking-widest text-[#8E8E9F] mt-2 font-bold">
            Career Timeline
          </div>
          <p className="font-sora text-xs text-[#8E8E9F] mt-2 max-w-md mx-auto">{activeDict.experience.subtitle}</p>
        </div>

        {/* Timeline Layout */}
        <div className="relative mt-12 pl-6 md:pl-0">
          {/* Vertical central line */}
          <div className="absolute left-[6px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#7B61FF] to-transparent pointer-events-none"></div>

          {activeDict.experience.items.map((item, index) => {
            const isLeft = index % 2 === 0;
            return (
              <div 
                key={index} 
                className={`relative flex flex-col md:flex-row items-start md:items-center mb-12 w-full timeline-card-wrapper ${
                  isLeft ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Timeline center bullet */}
                <div className="absolute left-[-24px] md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-[#0A0A14] border-2 border-[#7B61FF] box-glow z-10"></div>

                {/* Card container */}
                <div className={`w-full md:w-[45%] rounded-[2rem] bg-[#18181B]/70 border border-white/5 p-6 md:p-8 box-glow-hover text-left ${
                  isLeft ? 'timeline-card-left' : 'timeline-card-right'
                }`}>
                  {/* Period tag */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-fira text-xs font-bold text-[#7B61FF] bg-[#7B61FF]/10 px-3 py-1 rounded-full">
                      {item.period}
                    </span>
                    <span className="font-fira text-[10px] text-[#8E8E9F] uppercase tracking-wider">
                      {item.company}
                    </span>
                  </div>

                  <h3 className="font-sora text-lg font-bold text-[#F0EFF4] mb-2">{item.role}</h3>
                  <p className="font-sora text-xs md:text-sm text-[#8E8E9F] leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Clean pill tags without hashtags */}
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="font-fira text-[9px] text-[#7B61FF] bg-[#7B61FF]/10 border border-[#7B61FF]/10 px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* E. COMPÈTENCES (LE TABLEAU DE BORD) */}
      <section id="skills" className="py-24 px-6 max-w-6xl mx-auto z-10 relative">
        <div className="section-heading mb-16 text-left">
          <h2 className="font-instrument italic text-4xl md:text-5xl text-[#7B61FF] tracking-tight">
            03. {activeDict.skills.title}
          </h2>
          <div className="font-sora text-sm uppercase tracking-widest text-[#8E8E9F] mt-2 font-bold">
            Developer Dashboard
          </div>
          <p className="font-sora text-xs text-[#8E8E9F] mt-2 max-w-md">{activeDict.skills.subtitle}</p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Programming Languages Gauge (Large 8-col card) */}
          <div className="skill-card md:col-span-8 rounded-[2rem] bg-[#18181B]/70 border border-white/5 p-6 md:p-8 box-glow-hover flex flex-col justify-between">
            <div className="text-left">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="p-1.5 bg-[#7B61FF] text-[#0A0A14] rounded-lg flex items-center justify-center shrink-0">
                  <Terminal className="w-4 h-4" />
                </span>
                <span className="font-fira text-xs uppercase tracking-wider text-[#8E8E9F] font-bold">{activeDict.skills.languages}</span>
              </div>
              <h3 className="font-sora text-xl font-bold mb-6">Code Stack</h3>
            </div>

            {/* Gauges list */}
            <div className="flex flex-col gap-5 text-left">
              {[
                { name: "Java (Algorithmes & Automations)", val: "90%", width: "90%" },
                { name: "Python (Scripts & Algorithmes)", val: "80%", width: "80%" },
                { name: "HTML / CSS / JavaScript", val: "95%", width: "95%" },
                { name: "Langage C (Hardware & Firmware)", val: "70%", width: "70%" }
              ].map((prog, idx) => (
                <div key={idx}>
                  <div className="flex justify-between font-fira text-xs mb-2">
                    <span className="text-[#8E8E9F]">{prog.name}</span>
                    <span className="text-white font-bold">{prog.val}</span>
                  </div>
                  <div className="w-full h-2 bg-[#0A0A14] rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="gauge-fill h-full bg-gradient-to-r from-[#7B61FF] to-[#EC4899] rounded-full" 
                      data-width={prog.width}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Design UI/UX Card (4-col) */}
          <div className="skill-card md:col-span-4 rounded-[2rem] bg-[#18181B]/70 border border-white/5 p-6 md:p-8 box-glow-hover flex flex-col justify-between">
            <div className="text-left">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="p-1.5 bg-[#7B61FF] text-[#0A0A14] rounded-lg flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </span>
                <span className="font-fira text-xs uppercase tracking-wider text-[#8E8E9F] font-bold">UI/UX</span>
              </div>
              <h3 className="font-sora text-xl font-bold mb-4">{activeDict.skills.design}</h3>
              <p className="font-sora text-xs text-[#8E8E9F] leading-relaxed mb-6">
                {activeDict.skills.figmaDesc}
              </p>
            </div>

            {/* Figma badge */}
            <div className="w-full bg-[#0A0A14] border border-[#7B61FF]/20 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-bold font-fira text-sm text-white">Figma</span>
                <span className="font-fira text-[10px] text-[#7B61FF] bg-[#7B61FF]/10 px-2 py-0.5 rounded">85%</span>
              </div>
              <Sparkles className="w-5 h-5 text-[#7B61FF] animate-pulse" />
            </div>
          </div>

          {/* Hardware & Microcontrollers (4-col) */}
          <div className="skill-card md:col-span-4 rounded-[2rem] bg-[#18181B]/70 border border-white/5 p-6 md:p-8 box-glow-hover flex flex-col justify-between">
            <div className="text-left">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="p-1.5 bg-[#7B61FF] text-[#0A0A14] rounded-lg flex items-center justify-center shrink-0">
                  <Cpu className="w-4 h-4" />
                </span>
                <span className="font-fira text-xs uppercase tracking-wider text-[#8E8E9F] font-bold">Hardware</span>
              </div>
              <h3 className="font-sora text-xl font-bold mb-4">{activeDict.skills.hardware}</h3>
              <p className="font-sora text-xs text-[#8E8E9F] leading-relaxed mb-6">
                {activeDict.skills.arduinoDesc}
              </p>
            </div>

            {/* Arduino badge */}
            <div className="w-full bg-[#0A0A14] border border-[#7B61FF]/20 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-bold font-fira text-sm text-white">Arduino Uno</span>
                <span className="font-fira text-[10px] text-[#7B61FF] bg-[#7B61FF]/10 px-2 py-0.5 rounded">75%</span>
              </div>
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></div>
            </div>
          </div>

          {/* Web3 & Finance (8-col) */}
          <div className="skill-card md:col-span-8 rounded-[2rem] bg-[#18181B]/70 border border-white/5 p-6 md:p-8 box-glow-hover flex flex-col justify-between">
            <div className="text-left">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="p-1.5 bg-[#7B61FF] text-[#0A0A14] rounded-lg flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </span>
                <span className="font-fira text-xs uppercase tracking-wider text-[#8E8E9F] font-bold">Web3 & Finance</span>
              </div>
              <h3 className="font-sora text-xl font-bold mb-6">{activeDict.skills.finance}</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#0A0A14] border border-white/5 p-4 rounded-2xl text-left">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-sm">MetaTrader 5</span>
                  <span className="font-fira text-[9px] text-[#7B61FF] uppercase">Algorithms</span>
                </div>
                <p className="font-sora text-[11px] text-[#8E8E9F] leading-snug">
                  {activeDict.skills.mt5Desc}
                </p>
              </div>

              <div className="bg-[#0A0A14] border border-white/5 p-4 rounded-2xl text-left">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-sm">Binance API</span>
                  <span className="font-fira text-[9px] text-[#7B61FF] uppercase">Web3 Exchange</span>
                </div>
                <p className="font-sora text-[11px] text-[#8E8E9F] leading-snug">
                  {activeDict.skills.binanceDesc}
                </p>
              </div>
            </div>
          </div>

          {/* Languages Stack (12-col / Full width) */}
          <div className="skill-card md:col-span-12 rounded-[2rem] bg-[#18181B]/70 border border-white/5 p-6 md:p-8 box-glow-hover">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 text-left">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="p-1.5 bg-[#7B61FF] text-[#0A0A14] rounded-lg flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4" />
                  </span>
                  <span className="font-fira text-xs uppercase tracking-wider text-[#8E8E9F] font-bold">{activeDict.skills.humanLanguages}</span>
                </div>
                <h3 className="font-sora text-xl font-bold">Polyglot Spectrum</h3>
              </div>

              <div className="flex flex-wrap gap-4">
                {[
                  { name: "Français", role: activeDict.skills.native, desc: "Langue maternelle" },
                  { name: "Allemand", role: activeDict.skills.fluent, desc: "Langue apprise, couramment bien" },
                  { name: "Anglais", role: activeDict.skills.intermediate, desc: "Jusqu'au niveau B2" }
                ].map((langObj, idx) => (
                  <div key={idx} className="bg-[#0A0A14] border border-white/5 px-5 py-4 rounded-2xl min-w-[150px]">
                    <div className="font-bold text-sm">{langObj.name}</div>
                    <div className="font-fira text-[10px] text-[#7B61FF] uppercase my-1 font-bold">{langObj.role}</div>
                    <div className="text-[11px] text-[#8E8E9F]">{langObj.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* F. FORMATION (LES FONDATIONS) */}
      <section id="education" className="py-24 px-6 max-w-4xl mx-auto z-10 relative">
        <div className="section-heading mb-16 text-center">
          <h2 className="font-instrument italic text-4xl md:text-5xl text-[#7B61FF] tracking-tight">
            04. {activeDict.education.title}
          </h2>
          <div className="font-sora text-sm uppercase tracking-widest text-[#8E8E9F] mt-2 font-bold">
            Academic Foundations
          </div>
          <p className="font-sora text-xs text-[#8E8E9F] mt-2 max-w-md mx-auto">{activeDict.education.subtitle}</p>
        </div>

        {/* Stacked Cards Deck */}
        <div className="flex flex-col gap-6">
          {activeDict.education.items.map((item, idx) => (
            <div 
              key={idx} 
              className="education-card rounded-[2.5rem] bg-[#18181B]/70 border border-white/5 p-8 md:p-10 box-glow-hover text-left flex flex-col md:flex-row justify-between gap-6"
            >
              <div className="flex-1">
                {/* Badge School */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="p-2 bg-[#7B61FF] text-[#0A0A14] rounded-xl flex items-center justify-center shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="font-fira text-xs text-[#8E8E9F] uppercase tracking-wide">{item.school}</h4>
                    <span className="font-fira text-[10px] text-[#7B61FF] font-bold">{item.period}</span>
                  </div>
                </div>

                <h3 className="font-sora text-lg md:text-xl font-bold text-[#F0EFF4] mb-2">{item.degree}</h3>
                <p className="font-sora text-xs md:text-sm text-[#8E8E9F] leading-relaxed">
                  {item.details}
                </p>
              </div>

              <div className="flex items-center no-print">
                <span className="p-3 bg-[#7B61FF] text-[#0A0A14] rounded-full shadow-sm">
                  <Award className="w-5 h-5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* G. CONTACT & FOOTER */}
      <section id="contact" className="py-24 px-6 max-w-4xl mx-auto z-10 relative">
        <div className="section-heading mb-16 text-center">
          <h2 className="font-instrument italic text-4xl md:text-5xl text-[#7B61FF] tracking-tight">
            05. {activeDict.contact.title}
          </h2>
          <div className="font-sora text-sm uppercase tracking-widest text-[#8E8E9F] mt-2 font-bold">
            Get in Touch
          </div>
        </div>

        {/* Large Magnetic Email Action Button */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16 no-print">
          <button
            ref={btnContactRef}
            onClick={() => setIsFormOpen(true)}
            className="btn-magnetic px-10 py-6 rounded-full bg-[#7B61FF] hover:bg-[#6b50e6] text-white font-sora font-bold text-sm tracking-widest uppercase transition-all box-glow inline-flex items-center gap-3"
          >
            {activeDict.form.ctaHero}
            <span className="p-1 bg-[#0A0A14] text-white rounded-full flex items-center justify-center shrink-0">
              <Mail className="w-3.5 h-3.5" />
            </span>
          </button>
          <a
            href="mailto:eliejordanngongangnzeunga@gmail.com"
            className="px-10 py-6 rounded-full border border-white/10 hover:border-white/30 text-[#F0EFF4] font-sora font-bold text-sm tracking-widest uppercase transition-all box-glow inline-flex items-center gap-3"
          >
            {activeDict.contact.button}
            <span className="p-1 bg-[#7B61FF] text-[#0A0A14] rounded-full flex items-center justify-center shrink-0">
              <Mail className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>

        {/* Dynamic Social list */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 no-print">
          <a
            ref={btnMailRef}
            href="mailto:eliejordanngongangnzeunga@gmail.com"
            className="px-6 py-3 rounded-full bg-[#18181B] hover:bg-[#1f1f24] border border-white/5 font-fira text-xs flex items-center gap-2 link-hover group"
          >
            <span className="p-1 bg-[#7B61FF] text-[#0A0A14] group-hover:bg-white rounded-full transition-colors flex items-center justify-center shrink-0">
              <Mail className="w-3.5 h-3.5" />
            </span>
            {activeDict.contact.email}
          </a>
          <a
            ref={btnLinkedinRef}
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-full bg-[#18181B] hover:bg-[#1f1f24] border border-white/5 font-fira text-xs flex items-center gap-2 link-hover group"
          >
            <span className="p-1 bg-[#7B61FF] text-[#0A0A14] group-hover:bg-white rounded-full transition-colors flex items-center justify-center shrink-0">
              <LinkedinIcon className="w-3.5 h-3.5" />
            </span>
            {activeDict.contact.linkedin}
          </a>
          <a
            ref={btnGithubRef}
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-full bg-[#18181B] hover:bg-[#1f1f24] border border-white/5 font-fira text-xs flex items-center gap-2 link-hover group"
          >
            <span className="p-1 bg-[#7B61FF] text-[#0A0A14] group-hover:bg-white rounded-full transition-colors flex items-center justify-center shrink-0">
              <GithubIcon className="w-3.5 h-3.5" />
            </span>
            {activeDict.contact.github}
          </a>
        </div>

        {/* Footer info line with location icon updated and custom font */}
        <footer className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-xs text-[#8E8E9F] font-sora">
            {activeDict.contact.footer}
          </span>
          <div className="flex items-center gap-3 bg-[#18181B] px-4 py-2 rounded-full border border-white/5">
            <span className="p-1.5 bg-[#7B61FF] text-[#0A0A14] rounded-full flex items-center justify-center shrink-0">
              <MapPin className="w-3.5 h-3.5" />
            </span>
            <span className="font-instrument italic text-base text-white">Berlin, Brandenburg</span>
          </div>
        </footer>
      </section>

      {/* Contact Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-[#0A0A14]/90 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto no-print">
          <div className="relative w-full max-w-lg bg-[#18181B] border border-[#7B61FF]/30 rounded-[2.5rem] p-6 md:p-10 box-glow overflow-y-auto max-h-[92dvh] animate-[zoomIn_0.3s_ease-out] text-left">
            <h3 className="font-instrument italic text-3xl text-[#7B61FF] mb-2">{activeDict.form.title}</h3>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
              {/* Salutation & Full Name */}
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="block text-[10px] font-fira uppercase tracking-wider text-[#8E8E9F] mb-1.5">{activeDict.form.salutation}</label>
                  <select
                    name="salutation"
                    value={formData.salutation}
                    onChange={handleInputChange}
                    className="w-full bg-[#0A0A14] border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#7B61FF] transition-colors"
                  >
                    <option value="Mr">{activeDict.form.mr}</option>
                    <option value="Ms">{activeDict.form.ms}</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-[10px] font-fira uppercase tracking-wider text-[#8E8E9F] mb-1.5">{activeDict.form.fullName}</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder={activeDict.form.placeholderName}
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full bg-[#0A0A14] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#7B61FF] transition-colors"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-[10px] font-fira uppercase tracking-wider text-[#8E8E9F] mb-1.5">{activeDict.form.email}</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder={activeDict.form.placeholderEmail}
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-[#0A0A14] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#7B61FF] transition-colors"
                />
              </div>

              {/* Occupation & Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-fira uppercase tracking-wider text-[#8E8E9F] mb-1.5">{activeDict.form.occupation}</label>
                  <input
                    type="text"
                    name="occupation"
                    required
                    placeholder={activeDict.form.placeholderOcc}
                    value={formData.occupation}
                    onChange={handleInputChange}
                    className="w-full bg-[#0A0A14] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#7B61FF] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-fira uppercase tracking-wider text-[#8E8E9F] mb-1.5">{activeDict.form.location}</label>
                  <input
                    type="text"
                    name="location"
                    required
                    placeholder={activeDict.form.placeholderLoc}
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full bg-[#0A0A14] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#7B61FF] transition-colors"
                  />
                </div>
              </div>

              {/* Status Radio Choice */}
              <div>
                <label className="block text-[10px] font-fira uppercase tracking-wider text-[#8E8E9F] mb-2">{activeDict.form.status}</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-xs text-[#8E8E9F] cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="student"
                      checked={formData.status === 'student'}
                      onChange={handleInputChange}
                      className="accent-[#7B61FF]"
                    />
                    {activeDict.form.student}
                  </label>
                  <label className="flex items-center gap-2 text-xs text-[#8E8E9F] cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="worker"
                      checked={formData.status === 'worker'}
                      onChange={handleInputChange}
                      className="accent-[#7B61FF]"
                    />
                    {activeDict.form.worker}
                  </label>
                </div>
              </div>

              {/* Subject details depending on status selection */}
              <div>
                <label className="block text-[10px] font-fira uppercase tracking-wider text-[#8E8E9F] mb-1.5">
                  {formData.status === 'student' ? activeDict.form.studySubject : activeDict.form.workSubject}
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder={formData.status === 'student' ? activeDict.form.placeholderStudy : activeDict.form.placeholderWork}
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full bg-[#0A0A14] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#7B61FF] transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-[10px] font-fira uppercase tracking-wider text-[#8E8E9F] mb-1.5">{activeDict.form.message}</label>
                <textarea
                  name="message"
                  required
                  rows="3"
                  placeholder={activeDict.form.placeholderMsg}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full bg-[#0A0A14] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#7B61FF] transition-colors resize-none"
                ></textarea>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/5 text-xs font-bold transition-all text-[#8E8E9F] hover:text-white"
                >
                  {activeDict.form.cancel}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-white text-[#0A0A14] hover:bg-[#7B61FF] hover:text-white text-xs font-bold transition-all box-glow"
                >
                  {activeDict.form.send}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
