// src/content/profile.ts
import fr from "../i18n/fr";
import type { Localized } from "../lib/locale.ts";

/** ===== Typen ===== */

export type Client = {
  name: string;
  url: string;
  logo?: string | any;          // URL oder require(".../bild.png")
  blurb?: Localized<string>;    // kurzer Beschreibungstext (mehrsprachig)
};

export type FunFactAction =
  | { type: "url"; href: string }                       // beliebige URL öffnen
  | { type: "spotify"; href: string }                   // Spotify-Link
  | { type: "donate"; href: string }                    // Spende/BuyMeACoffee/PayPal
  | { type: "image"; src: string | number }             // Bild im Vollbild (URL oder require(...))
  | { type: "whatsapp"; message?: string }              // WhatsApp an profile.phone
  | { type: "share"; title?: string; message: string }; // System-Share-Sheet

export type FunFact = {
  label: Localized<string>;
  value: Localized<string>;
  icon?: string;              // Ionicons-Name, z. B. "trophy-outline"
  action?: FunFactAction;     // optionale Aktion beim Tippen
};

export type Experience = {
  company: string;
  role: Localized<string>;
  start: string;
  end?: string;
  current?: boolean;       // <- NEU
  description?: Localized<string>;
  logo?: string | any;        // Firmenlogo (URL oder require)
};

export type Education = {
  title: Localized<string>;
  year?: string;
  org: Localized<string>;
  logo?: string | any;              // Schul-/Uni-Logo
  diplomaPdf?: string | number;     // URL ODER require(".../diplom.pdf")
  details?: Localized<string>;      // zusätzlicher Beschreibungstext
};

export type Service = {
  title: Localized<string>;
  description: Localized<string>;
};

export type Price = {
  title: Localized<string>;
  price: Localized<string>;
  bullets: Localized<string[]>;
};

// Skill: String ODER Objekt mit Icon
export type SkillItem = string | { name: string; icon?: string | any };

// Sprache: String ODER Objekt mit Flagge/Level
export type LangItem = string | { name: string; flag?: string | any; level?: string };

// POIs für Weltkarte
export type Poi = { name: string; lat: number; lng: number; color?: string; label?: string };

/** ===== Inhalte ===== */

export const profile = {
  name: "Kevin Wahl",

  roles: {
    de: ["Elektrotechniker", "Systems Engineer", "Data Scientist", "Klärwärter"],
    en: ["Electrical Technician", "Systems Engineer", "Data Scientist", "Wastewater Operator"],
    fr: ["Technicien en électrotechnique", "Ingénieur systèmes", "Data Scientist", "Opérateur en assainissement"],
  } as Localized<string[]>,

  location: {
    de: "Luxemburg",
    en: "Luxembourg",
    fr: "Luxembourg",
  } as Localized<string>,

  email: "info@wahke.lu",
  phone: "+352 691 309 514",
  website: "https://wahke.lu",

  // avatar: require("../../assets/339.png"),
  avatar: require("../../assets/images/avatar.png"),

  // Galerie – URLs oder require(...)
  photos: [
    //"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",

    require("../../assets/gallery/001.jpg"),
    require("../../assets/gallery/002.jpg"),
    require("../../assets/gallery/003.jpg"),
    require("../../assets/gallery/004.jpg"),
    require("../../assets/gallery/005.jpg"),
    require("../../assets/gallery/006.jpg"),
    require("../../assets/gallery/001.jpg"),
    require("../../assets/gallery/002.jpg"),
    require("../../assets/gallery/003.jpg"),
    require("../../assets/gallery/004.jpg"),
    require("../../assets/gallery/005.jpg"),
    require("../../assets/gallery/006.jpg"),
  ],

  socials: [
    { label: "LinkedIn",   url: "https://www.linkedin.com/in/wahke" },
    { label: "GitHub",     url: "https://github.com/wahke" },
    { label: "Twitter",    url: "https://x.com/wahke" },
    { label: "Facebook",   url: "https://facebook.com/wahke" },
    { label: "Instagram",  url: "https://instagram.com/wahke" },
    { label: "Tiktok",     url: "https://www.tiktok.com/@wahke" },
    { label: "Snapchat",   url: "https://snapchat.com/t/LVZMXY6V" },
    { label: "Twitch",     url: "https://www.twitch.tv/wahke" },
    { label: "Youtube",    url: "https://www.youtube.com/wahke" },
    { label: "Pinterest",  url: "https://pin.it/7BhOwmu8H" },
    { label: "Spotify",    url: "https://open.spotify.com/artist/36RX1iUPgtB2VGfHfchrD5?si=X31fYD1tTQaMbRzpT3zsNg" },
    { label: "Gitlab",     url: "https://gitlab.wahke.lu" },
    { label: "Xbox",       url: "https://www.xbox.com/de-LU/play/user/wahke" },
    { label: "Steam",      url: "https://s.team/p/fcb-qgpq" },
    { label: "Dev.to",     url: "https://dev.to/wahke" },
    { label: "SoundCloud", url: "https://soundcloud.com/wahke" },
    { label: "WhatsApp",   url: "https://wa.me/352691309514" },
  ],

  services: [
    {
      title: { de: "Serverkonfiguration", en: "Server Configuration", fr: "Configuration de serveurs" },
      description: {
        de: "Installation und Konfiguration von Servern und Netzwerkgeräten.",
        en: "Installation and configuration of servers and network devices.",
        fr: "Installation et configuration de serveurs et d'équipements réseau.",
      },
    },
    {
      title: { de: "PC Building", en: "PC Building", fr: "Montage de PC" },
      description: {
        de: "Vom Office-PC bis High-End Gaming.",
        en: "From office PCs to high-end gaming rigs.",
        fr: "Des PC de bureau aux configurations de jeu haut de gamme.",
      },
    },
    {
      title: { de: "Software-Entwicklung", en: "Software Development", fr: "Développement de logiciels" },
      description: {
        de: "Apps für iOS/Android, Websites und mehr.",
        en: "Apps for iOS/Android, websites, and more.",
        fr: "Applications pour iOS/Android, sites web, et plus encore.",
      },
    },
    {
      title: { de: "User Management", en: "User Management", fr: "Gestion des utilisateurs" },
      description: {
        de: "Benutzer und Zugriffe effizient verwalten.",
        en: "Manage users and access efficiently.",
        fr: "Gérer les utilisateurs et les accès efficacement.",
      },
    },
  ] as Service[],

  pricing: [
    {
      title: { de: "Smartphone App", en: "Smartphone App", fr: "Application Smartphone" },
      price: { de: "ab 1500€", en: "from €1500", fr: "à partir de 1500€" },
      bullets: {
        de: ["Security Scanning", "Installation & Konfiguration", "Patch Management", "User Management"],
        en: ["Security scanning", "Installation & configuration", "Patch management", "User management"],
        fr: ["Analyse de sécurité", "Installation et configuration", "Gestion des correctifs", "Gestion des utilisateurs"],
      },
    },
    {
      title: { de: "Website", en: "Website" },
      price: { de: "ab 1000€", en: "from €1000", fr: "à partir de 1000€" },
      bullets: {
        de: ["Security Scanning", "Installation & Konfiguration", "Patch Management", "Multi-User Management", "Maintenance inkl."],
        en: ["Security scanning", "Installation & configuration", "Patch management", "Multi-user management", "Maintenance included"],
        fr: ["Analyse de sécurité", "Installation et configuration", "Gestion des correctifs", "Gestion multi-utilisateurs", "Maintenance incluse"],
      },
    },
    {
      title: { de: "Fernwartung", en: "Remote Support" },
      price: { de: "60,00€/h", en: "€60.00/h", fr: "60,00€/h" },
      bullets: {
        de: ["Remote Support über ein Fernwartungs-Tool (z. B. AnyDesk, TeamViewer)"],
        en: ["Remote support via AnyDesk/TeamViewer"],
        fr: ["Support à distance via AnyDesk/TeamViewer"],
      },
    },
    {
      title: { de: "IT-Support vor Ort", en: "On-site IT Support" },
      price: { de: "75,00€/h", en: "€75.00/h", fr: "75,00€/h" },
      bullets: {
        de: ["zzgl. 0,40€/km Fahrtkosten"],
        en: ["plus €0.40/km travel costs"],
        fr: ["plus 0,40€/km frais de déplacement"],
      },
    },
  ] as Price[],

  // Kunden mit Logo + Kurztext
  clients: [
    {
      name: "Host Island",
      url: "https://hostisland.eu",
      logo: require("../../assets/logos/hostisland_v2.svg"),
      blurb: { de: "Webhosting & Infrastruktur", en: "Web hosting & infrastructure", fr: "Hébergement web & infrastructure" },
    },
    {
      name: "Rebels of Gaming",
      url: "https://rebelsofgaming.de",
      logo: require("../../assets/logos/rebelsofgaming.png"),
      blurb: { de: "Gaming-Community, Tools, Server-Verwaltung", en: "Gaming community, tools, server management", fr: "Communauté de joueurs, outils, gestion de serveurs" },
    },
  ] as Client[],

  // Funfacts (mit optionalen Aktionen)
  funfacts: [
    {
      label: { de: "Alben gehört", en: "Albums listened", fr: "Albums écoutés" },
      value: { de: "100+", en: "100+" },
      icon: "musical-notes-outline",
      action: {
        type: "spotify",
        href: "https://open.spotify.com/playlist/70es1e5CxECg7E63dfgwRk?si=bokjn9pfQJG6PLcz0ZSfcQ",
      },
    },
    {
      label: { de: "Auszeichnungen", en: "Awards won", fr: "Prix remportés" },
      value: { de: "15", en: "15" },
      icon: "trophy-outline",
      // action: { type: "image", src: require("../../assets/funfacts/awards.jpg") },
    },
    {
      label: { de: "Tassen Kaffee", en: "Cups of coffee", fr: "Tasses de café" },
      value: { de: "1000+", en: "1000+" },
      icon: "cafe-outline",
      action: { type: "donate", href: "https://www.buymeacoffee.com/wahke" },
    },
    {
      label: { de: "Länder bereist", en: "Countries visited", fr: "Pays visités" },
      value: { de: "10+", en: "10+" },
      icon: "airplane-outline",
      action: { type: "image", src: "AUTO_STATIC_MAP" }, // in index.tsx als interaktive Karte abgefangen
    },
  ] as FunFact[],

  // Berufserfahrung
  experience: [
    {
      company: "SIDEN",
      role: { de: "Energieelektroniker & Klärwärter", en: "Electrical Electronics Technician & Wastewater Operator", fr: "Technicien en électrotechnique & Opérateur en assainissement" },
      start: "2021",
      current: true, // <- statt end:"Gegenwärtig"
      description: {
        de: "Betrieb & Wartung von Anlagen; Spezialisierung als Klärwärter",
        en: "Operation & maintenance of facilities; specialization as wastewater operator",
        fr: "Exploitation & maintenance des installations; spécialisation en tant qu'opérateur en assainissement",
      },
      logo: require("../../assets/logos/siden.jpg"),
    },
    {
      company: "SecuriTec s.àr.l.",
      role: { de: "Sicherheitstechniker", en: "Security Systems Technician", fr: "Technicien en systèmes de sécurité" },
      start: "2019",
      end: "2021",
      description: {
        de: "Installation, Wartung und Reparatur von Alarmanlagen, Videoüberwachung und Zutrittskontrolle",
        en: "Installation, maintenance and repair of intruder alarms, CCTV and access control systems",
        fr: "Installation, maintenance et réparation de systèmes d'alarme, de vidéosurveillance et de contrôle d'accès",
      },
      logo: require("../../assets/logos/securitec.png"),
    },
    {
      company: "ELCO",
      role: { de: "Energieelektroniker", en: "Electrical Electronics Technician", fr: "Technicien en électrotechnique" },
      start: "2017",
      end: "2019",
      description: {
        de: "Austausch und Installation digitaler Stromzähler",
        en: "Replacement and installation of digital electricity meters",
        fr: "Remplacement et installation de compteurs d'électricité numériques",
      },
      logo: require("../../assets/logos/elco.jpeg"),
    },
    {
      company: "CN-Service",
      role: { de: "Auslandspraktikum", en: "Internship Abroad", fr: "Stage à l'étranger" },
      start: "2016",
      description: {
        de: "Sechs­wöchiges Praktikum in Brühl (DE) bei Creative Network Service",
        en: "Six-week internship in Brühl (DE) at Creative Network Service",
        fr: "Stage de six semaines à Brühl (DE) chez Creative Network Service",
      },
      logo: require("../../assets/logos/cn-service.png"),
    },
    {
      company: "Fautsch & Duprez",
      role: { de: "Ferienjob", en: "Holiday job", fr: "Travail de vacances" },
      start: "2015",
      description: {
        de: "Dreiwöchiger Ferienjob in Hosingen bei Fautsch & Duprez",
        en: "Three-week holiday job in Hosingen at Fautsch & Duprez",
        fr: "Travail de vacances de trois semaines à Hosingen chez Fautsch & Duprez",
      },
      logo: require("../../assets/logos/fdfautsch.png"),
    },
    {
      company: "Fautsch & Duprez",
      role: { de: "Ferienjob", en: "Holiday job", fr: "Travail de vacances" },
      start: "2014",
      description: {
        de: "Vierwöchiger Ferienjob in Hosingen bei Fautsch & Duprez",
        en: "Four-week holiday job in Hosingen at Fautsch & Duprez",
        fr: "Travail de vacances de quatre semaines à Hosingen chez Fautsch & Duprez",
      },
      logo: require("../../assets/logos/fdfautsch.png"),
    },
    {
      company: "Fautsch & Duprez",
      role: { de: "Ferienjob", en: "Holiday job", fr: "Travail de vacances" },
      start: "2013",
      description: {
        de: "Fünfwöchiger Ferienjob in Hosingen bei Fautsch & Duprez",
        en: "Five-week holiday job in Hosingen at Fautsch & Duprez",
        fr: "Travail de vacances de cinq semaines à Hosingen chez Fautsch & Duprez",
      },
      logo: require("../../assets/logos/fdfautsch.png"),
    },
    {
      company: "Gemeng Parc Hosingen",
      role: { de: "Ferienjob", en: "Holiday job", fr: "Travail de vacances" },
      start: "2012",
      description: {
        de: "Dreiwöchige Ferienarbeit in Hosingen bei der Gemeindeverwaltung Parc Hosingen",
        en: "Three-week holiday job in Hosingen at the Parc Hosingen municipality",
        fr: "Travail de vacances de trois semaines à Hosingen à l'administration communale de Parc Hosingen",
      },
      logo: require("../../assets/logos/parchosingen.png"),
    },
    {
      company: "Opti-Vue",
      role: { de: "Praktikum", en: "Internship", fr: "Stage" },
      start: "2010",
      description: { de: "Einwöchiges Praktikum", en: "One-week internship", fr: "Stage d'une semaine" },
      logo: require("../../assets/logos/optivue.png"),
    },
    {
      company: "Coffres-Forts Seil",
      role: { de: "Praktikum", en: "Internship", fr: "Stage" },
      start: "2010",
      description: { de: "Einwöchiges Praktikum", en: "One-week internship", fr: "Stage d'une semaine" },
      logo: require("../../assets/logos/seil.png"),
    },
    {
      company: "Skyline Network Services AG",
      role: { de: "Praktikum", en: "Internship", fr: "Stage" },
      start: "2009",
      description: { de: "Einwöchiges Praktikum", en: "One-week internship", fr: "Stage d'une semaine" },
      logo: require("../../assets/logos/sns-logo.png"),
    },
  ] as Experience[],

  // Ausbildung
  education: [
    {
      title: { de: "Klärwärter", en: "Wastewater Treatment Operator", fr: "Opérateur en assainissement" },
      year: "2023",
      org: { de: "CNFPC", en: "CNFPC" },
      logo: require("../../assets/logos/cnfpc.png"),
      diplomaPdf: require("../../assets/pdfs/certificat_klaerwerter.pdf"),
      details: {
        de: "Weiterbildungskurs für das Personal von Kläranlagen.",
        en: "Advanced training course for wastewater treatment plant personnel.",
        fr: "Cours de formation avancée pour le personnel des stations d'épuration",
      },
    },
    {
      title: { de: "13ème Régime technique – Section Technicien en électrotechnique", en: "13th Technical Stream – Electrotechnics Technician", fr: "13e régime technique – Section Technicien en électrotechnique" },
      year: "2016-2019",
      org: { de: "Lycée Technique d'Ettelbruck", en: "Lycée Technique d'Ettelbruck", fr: "Lycée Technique d'Ettelbruck" },
      logo: require("../../assets/logos/ltett.png"),
    },
    {
      title: { de: "12ème Régime technique – Section Technicien en électrotechnique", en: "12th Technical Stream – Electrotechnics Technician" },
      year: "2013-2016",
      org: { de: "Lycée Technique d'Ettelbruck", en: "Lycée Technique d'Ettelbruck", fr: "Lycée Technique d'Ettelbruck" },
      logo: require("../../assets/logos/ltett.png"),
    },
    {
      title: { de: "Diplôme CATP en électronicien en énergie", en: "CATP Diploma in Energy Electronics", fr: "Diplôme CATP en électronique de l'énergie" },
      year: "2013",
      org: { de: "Lycée du Nord Wiltz", en: "Lycée du Nord Wiltz", fr: "Lycée du Nord Wiltz" },
      logo: require("../../assets/logos/lnw.jpg"),
      details: {
        de: "Schwerpunkt Energieelektronik, Praxisprojekte in SPS/Antriebstechnik",
        en: "Focus on energy electronics; hands-on projects in PLC/drive technology",
        fr: "Spécialisation en électronique de l'énergie; projets pratiques en automatisme/technologie des entraînements",
      },
      diplomaPdf: require("../../assets/pdfs/catp.pdf"),
    },
    {
      title: { de: "12ème Régime Professionnel – section des électroniciens en énergie", en: "12th Professional Stream – Energy Electronics" , fr: "12e régime professionnel – section des électroniciens en énergie" },
      year: "2012-2013",
      org: { de: "Lycée du Nord Wiltz", en: "Lycée du Nord Wiltz", fr: "Lycée du Nord Wiltz" },
      logo: require("../../assets/logos/lnw.jpg"),
    },
    {
      title: { de: "11ème Régime Professionnel – section des électroniciens en énergie", en: "11th Professional Stream – Energy Electronics", fr: "11e régime professionnel – section des électroniciens en énergie" },
      year: "2011-2012",
      org: { de: "Lycée du Nord Wiltz", en: "Lycée du Nord Wiltz", fr: "Lycée du Nord Wiltz" },
      logo: require("../../assets/logos/lnw.jpg"),
    },
    {
      title: { de: "10ème Régime Professionnel – section des électroniciens en énergie", en: "10th Professional Stream – Energy Electronics", fr: "10e régime professionnel – section des électroniciens en énergie" },
      year: "2010-2011",
      org: { de: "Lycée du Nord Wiltz", en: "Lycée du Nord Wiltz", fr: "Lycée du Nord Wiltz" },
      logo: require("../../assets/logos/lnw.jpg"),
    },
  ] as Education[],

  // Skills – Hinweis: SVGs benötigen react-native-svg + passende Loader/Komponenten.
  // Falls du nur expo-image nutzt, konvertiere die Assets besser in PNG.
  skills: [
    { name: "Python",       icon: require("../../assets/skills/python.svg") },
    { name: "Bash",         icon: require("../../assets/skills/gnubash.svg") },
    { name: "PHP",          icon: require("../../assets/skills/php.svg") },
    { name: "MySQL",        icon: require("../../assets/skills/mysql.svg") },
    { name: "C#",           icon: require("../../assets/skills/sharp.svg") },
    { name: "HTML5",        icon: require("../../assets/skills/html5.svg") },
    { name: "JavaScript",   icon: require("../../assets/skills/javascript.svg") },
    { name: "CSS",          icon: require("../../assets/skills/css.svg") },
    { name: "C++",          icon: require("../../assets/skills/cplusplus.svg") },
    { name: "Wordpress",    icon: require("../../assets/skills/wordpress.svg") },
    { name: "Expo",         icon: require("../../assets/skills/expo.svg") },
    { name: "TypeScript",   icon: require("../../assets/skills/typescript.svg") },
    { name: "Docker",       icon: require("../../assets/skills/docker.svg") },
    { name: "Git",          icon: require("../../assets/skills/git.svg") },
    { name: "Linux",        icon: require("../../assets/skills/linux.svg") },
    { name: "Windows",      icon: require("../../assets/skills/windows.svg") },
    { name: "Kali Linux",   icon: require("../../assets/skills/kalilinux.svg") },
    { name: "Arduino",      icon: require("../../assets/skills/arduino.svg") },
    { name: "Raspberry Pi", icon: require("../../assets/skills/raspberrypi.svg") },
    { name: "Node.js",      icon: require("../../assets/skills/nodedotjs.svg") },
    { name: "React",        icon: require("../../assets/skills/react.svg") },
    { name: "Next.js",      icon: require("../../assets/skills/nextdotjs.svg") },
    { name: "Tailwind CSS", icon: require("../../assets/skills/tailwindcss.svg") },
    { name: "MongoDB",      icon: require("../../assets/skills/mongodb.svg") },
    { name: "PostgreSQL",   icon: require("../../assets/skills/postgresql.svg") },
    { name: "SQLite",       icon: require("../../assets/skills/sqlite.svg") },
    { name: "Firebase",     icon: require("../../assets/skills/firebase.svg") },
    { name: "Ansible",      icon: require("../../assets/skills/ansible.svg") },
    { name: "Terraform",    icon: require("../../assets/skills/terraform.svg") },
    { name: "Jenkins",      icon: require("../../assets/skills/jenkins.svg") },
    { name: "Prometheus",   icon: require("../../assets/skills/prometheus.svg") },
    { name: "Grafana",      icon: require("../../assets/skills/grafana.svg") },
  ] as SkillItem[],

  // Sprachen (DE/FR/EN)
  languages: [
    {
      name: { de: "Luxemburgisch", fr: "Luxembourgeois", en: "Luxembourgish" },
      flag: require("../../assets/flags/lu.svg"),
      level: { de: "C2 (Muttersprache)", fr: "C2 (langue maternelle)", en: "C2 (native)" },
    },
    {
      name: { de: "Deutsch", fr: "Allemand", en: "German" },
      flag: require("../../assets/flags/de.svg"),
      level: { de: "B2", fr: "B2", en: "B2" },
    },
    {
      name: { de: "Französisch", fr: "Français", en: "French" },
      flag: require("../../assets/flags/fr.svg"),
      level: { de: "B1", fr: "B1", en: "B1" },
    },
    {
      name: { de: "Englisch", fr: "Anglais", en: "English" },
      flag: require("../../assets/flags/gb.svg"),
      level: { de: "B2", fr: "B2", en: "B2" },
    },
  ] as LangItem[],



  // Orte für Weltkarte (POIs)
  visitedPlaces: [
    { name: "Luxembourg",        lat: 49.6116,    lng: 6.1319,    color: "FBC02D" }, // LU
    { name: "Palma de Mallorca", lat: 39.571625,  lng: 2.650540,  color: "FBC02D" }, // ES
    { name: "Miami Beach",       lat: 25.793449,  lng: -80.13919, color: "FBC02D" }, // USA
    { name: "Scheveningen",      lat: 52.1041,    lng: 4.2682,    color: "FBC02D" }, // NL
    { name: "Westkapelle",       lat: 51.5270824, lng: 3.4454125, color: "FBC02D" }, // NL
    { name: "Bastnach",          lat: 50.000507,  lng: 5.715280,  color: "FBC02D" }, // BE
    { name: "Hinterzarten",      lat: 47.90276,   lng: 8.10701,   color: "FBC02D" }, // DE
    { name: "München",           lat: 48.1351,    lng: 11.5820,   color: "FBC02D" }, // DE
    { name: "Mainz",             lat: 49.992861,  lng: 8.247253,  color: "FBC02D" }, // DE
    { name: "Köln",              lat: 50.937531,  lng: 6.960279,  color: "FBC02D" }, // DE
    { name: "Freiburg",          lat: 47.999008,  lng: 7.842104,  color: "FBC02D" }, // DE
    { name: "Saarbrücken",       lat: 49.233334,  lng: 7.000000,  color: "FBC02D" }, // DE
    { name: "Stuttgart",         lat: 48.783333,  lng: 9.183333,  color: "FBC02D" }, // DE
    { name: "Ancona",            lat: 43.616943,  lng: 13.516667, color: "FBC02D" }, // IT
    { name: "Padua",             lat: 45.416668,  lng: 11.866667, color: "FBC02D" }, // IT
    { name: "Innsbruck",         lat: 47.259659,  lng: 11.400375, color: "FBC02D" }, // AT
    { name: "Paros",             lat: 37.085644,  lng: 25.148832, color: "FBC02D" }, // GR
    { name: "Kreta",             lat: 35.2401,    lng: 24.8093,   color: "FBC02D" }, // GR
    { name: "Tinos",             lat: 37.596825,  lng: 25.121613, color: "FBC02D" }, // GR
    { name: "Santorin",          lat: 36.393154,  lng: 25.461510, color: "FBC02D" }, // GR
    { name: "Kairo",             lat: 30.033333,  lng: 31.233334, color: "FBC02D" }, // EG
  ] as Poi[],
};
