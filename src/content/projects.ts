// src/content/projects.ts
import type { Localized } from "../lib/locale";

export type Project = {
  id?: string;
  title: Localized<string>;
  subtitle?: Localized<string>;
  description?: Localized<string>;
  link?: string;
  logo?: string | any; // URL oder require("../../assets/...png")
};

export const projects: Project[] = [
  {
    id: "p95",
    title: "LizenzManager",
    description: "LizenzManager – Windows-Applikation zur Lizenzverwaltung",
    logo: require("../../assets/projects/wahke.png"),
    link: "https://wahke.lu/portfolio-archive/lizenzmanager/",
  },
  {
    id: "p96",
    title: "AppManager",
    description: "AppManager – Softwareverwaltung",
    logo: require("../../assets/projects/wahke.png"),
    link: "https://wahke.lu/portfolio-archive/appmanager/",
  },
  {
    id: "p97",
    title: "Support Tool",
    description: "SUPPORT APP – Intelligentes Kundensupport-Tool für Windows",
    logo: require("../../assets/projects/wahke.png"),
    link: "https://wahke.lu/portfolio-archive/support-tool/",
  },
  {
    id: "p98",
    title: {
      de: "Moodle Backup Script",
      fr: "Script de sauvegarde Moodle",
      en: "Moodle Backup Script",
    },
    description: {
      de: "Eine kleine Windows-Desktop-App, die sich per Selenium in einen Moodle-Kurs einloggt, Ressourcen/Seiten erkennt, Dateien in einen gewählten Ordner herunterlädt, externe Links protokolliert und den Fortschritt im GUI anzeigt",
      fr: "Une petite application de bureau Windows qui se connecte à un cours Moodle via Selenium, reconnaît les ressources/pages, télécharge les fichiers dans un dossier choisi, enregistre les liens externes et affiche la progression dans l'interface graphique",
      en: "A small Windows desktop app that logs into a Moodle course via Selenium, recognizes resources/pages, downloads files to a chosen folder, logs external links, and displays progress in the GUI", 
    },    
    logo: require("../../assets/projects/moodle.png"),
    link: "https://wahke.lu/portfolio-archive/moodle-backup/",
  },
  {
    id: "p99",
    title: {
      de: "Website-Erstellung für Windmobile",
      fr: "Création du site pour Windmobile",
      en: "Website build for Windmobile",
    },
    description: {
      de: "Mehrsprachige WordPress-Website (DE/FR/EN) für „Windmobile“ entwickelt und gelauncht – ein schulisches Projekt des Lycée Technique d'Ettelbruck.",
      fr: "Site WordPress multilingue (DE/FR/EN) développé et lancé pour « Windmobile », un projet scolaire du Lycée Technique d'Ettelbruck.",
      en: "Multilingual WordPress site (DE/FR/EN) designed and launched for “Windmobile”, a school project of the Lycée Technique d'Ettelbruck.",
    },
    logo: require("../../assets/projects/windmobile.png"),
    link: "http://windmobile.lu/",
  },
];
