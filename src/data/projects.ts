import aureliaDental from "../assets/projects/aurelia-dental.png";
import northHouse from "../assets/projects/north-house.png";
import beautyFlowCrm from "../assets/projects/beautyflow-crm.png";
import leadPilotDesktop from "../assets/projects/leadpilot-desktop.png";

export interface Project {
  id: string;
  title: string;
  description: { ru: string; en: string };
  image: string;
  tags: string[];
  action: { ru: string; en: string };
  secondary?: { url: string; ru: string; en: string };
  liveUrl: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    id: "leadpilot-desktop",
    title: "LeadPilot AI",
    description: {
      ru: "Панель поиска заказов в Telegram. В веб-демо можно изучить агентов и найденные заявки на тестовом профиле. Подключение Telegram доступно в десктоп-приложении.",
      en: "A dashboard for finding freelance work on Telegram. Explore agents and sample leads in the browser. Telegram integration runs in the desktop app.",
    },
    image: leadPilotDesktop,
    tags: ["React", "TypeScript", "Electron"],
    action: { ru: "Открыть демо-профиль", en: "Explore the demo account" },
    liveUrl: "https://dimarger.github.io/leadpilot-desktop/",
    githubUrl: "https://github.com/dimarger/leadpilot-desktop",
  },
  {
    id: "beautyflow-crm",
    title: "BeautyFlow CRM",
    description: {
      ru: "Демо CRM для салона. Клиент выбирает услугу, мастера и время. Администратор видит расписание команды.",
      en: "A salon CRM demo. Clients choose a service, stylist and time. Staff can review their schedules in the calendar.",
    },
    image: beautyFlowCrm,
    tags: ["Next.js", "NestJS", "TypeScript"],
    action: { ru: "Попробовать запись", en: "Try booking" },
    secondary: { url: "https://dimarger.github.io/beautyflow-crm/#calendar", ru: "Календарь мастеров", en: "Staff calendar" },
    liveUrl: "https://dimarger.github.io/beautyflow-crm/#booking",
    githubUrl: "https://github.com/dimarger/beautyflow-crm",
  },
  {
    id: "aurelia-dental",
    title: "Aurelia Dental",
    description: {
      ru: "Демонстрационный сайт стоматологии с каталогом услуг, профилями врачей и формой записи.",
      en: "A demo dental website with treatment pages, doctor profiles and an appointment form.",
    },
    image: aureliaDental,
    tags: ["React", "Vite"],
    action: { ru: "Посмотреть сайт клиники", en: "Explore the clinic site" },
    liveUrl: "https://dimarger.github.io/aurelia-dental/",
    githubUrl: "https://github.com/dimarger/aurelia-dental",
  },
  {
    id: "north-house",
    title: "North & House",
    description: {
      ru: "Каталог недвижимости с фильтрами, избранным и сравнением объектов.",
      en: "A property catalog with filters, saved listings and side-by-side comparisons.",
    },
    image: northHouse,
    tags: ["React", "Vite"],
    action: { ru: "Попробовать фильтры", en: "Filter properties" },
    liveUrl: "https://dimarger.github.io/north-house/#/properties",
    githubUrl: "https://github.com/dimarger/north-house",
  },
];
