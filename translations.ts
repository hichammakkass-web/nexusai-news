
import { Language, Category, TranslationDictionary } from './types';

export const translations: Record<Language, TranslationDictionary> = {
  [Language.FR]: {
    nav: {
      guide: "Guide de Déploiement",
      refresh: "Actualiser",
      systemStatus: "Système Actif",
      briefing: "Smart Briefing Audio",
      generating: "Génération...",
      playing: "Lecture...",
      searchPlaceholder: "Rechercher dans l'actualité..."
    },
    categories: {
      [Category.GENERAL]: "Général",
      [Category.POLITICS]: "Politique",
      [Category.GEOPOLITICS]: "Géopolitique",
      [Category.FINANCE]: "Finance",
      [Category.TECH]: "Digital & Tech",
      [Category.TRENDING]: "Trending Sérieux",
      [Category.INSOLITE]: "Insolite"
    },
    news: {
      breaking: "DERNIÈRE HEURE",
      latestUpdate: "Mise à jour IA",
      readSource: "Source",
      analyze: "Analyser",
      justNow: "À l'instant",
      hoursAgo: "h",
      listen: "Écouter",
      stop: "Arrêter",
      share: "Partager",
      readMode: "Mode Lecture"
    },
    market: {
      title: "Marchés & Indices",
      update: "En direct"
    },
    analysis: {
      title: "Analyse Profonde Nexus",
      loading: "L'IA analyse les biais, les implications et la véracité...",
      summary: "Résumé Exécutif",
      bias: "Orientation & Biais",
      reliability: "Indicateur de Fiabilité",
      implications: "Implications Futures",
      entities: "Entités Clés",
      sentiment: "Score de Sentiment Global",
      readingTime: "Temps de Lecture"
    },
    reader: {
      close: "Fermer le lecteur",
      original: "Voir l'article original"
    },
    subscribe: {
      title: "Ne manquez jamais l'information critique",
      subtitle: "Abonnez-vous pour recevoir les alertes d'urgence et le résumé quotidien de l'IA.",
      placeholder: "votre@email.com",
      button: "S'abonner",
      success: "Abonnement confirmé. Bienvenue dans l'élite."
    },
    footer: "Propulsé par Gemini 2.5 Flash. Architecture Autonome."
  },
  [Language.EN]: {
    nav: {
      guide: "Deployment Guide",
      refresh: "Refresh",
      systemStatus: "System Active",
      briefing: "Smart Audio Briefing",
      generating: "Generating...",
      playing: "Playing...",
      searchPlaceholder: "Search news..."
    },
    categories: {
      [Category.GENERAL]: "General",
      [Category.POLITICS]: "Politics",
      [Category.GEOPOLITICS]: "Geopolitics",
      [Category.FINANCE]: "Finance",
      [Category.TECH]: "Tech & Digital",
      [Category.TRENDING]: "Trending",
      [Category.INSOLITE]: "Offbeat"
    },
    news: {
      breaking: "BREAKING NEWS",
      latestUpdate: "AI Update",
      readSource: "Source",
      analyze: "Analyze",
      justNow: "Just now",
      hoursAgo: "h ago",
      listen: "Listen",
      stop: "Stop",
      share: "Share",
      readMode: "Reader View"
    },
    market: {
      title: "Markets & Indices",
      update: "Live"
    },
    analysis: {
      title: "Nexus Deep Analysis",
      loading: "AI is analyzing bias, implications, and factuality...",
      summary: "Executive Summary",
      bias: "Bias & Orientation",
      reliability: "Reliability Score",
      implications: "Future Implications",
      entities: "Key Entities",
      sentiment: "Global Sentiment Score",
      readingTime: "Reading Time"
    },
    reader: {
      close: "Close Reader",
      original: "View Original"
    },
    subscribe: {
      title: "Never miss critical intelligence",
      subtitle: "Subscribe to receive emergency alerts and daily AI summaries.",
      placeholder: "your@email.com",
      button: "Subscribe",
      success: "Subscription confirmed. Welcome to the elite."
    },
    footer: "Powered by Gemini 2.5 Flash. Autonomous Architecture."
  },
  [Language.ES]: {
    nav: {
      guide: "Guía de Despliegue",
      refresh: "Actualizar",
      systemStatus: "Sistema Activo",
      briefing: "Resumen de Audio",
      generating: "Generando...",
      playing: "Reproduciendo...",
      searchPlaceholder: "Buscar noticias..."
    },
    categories: {
      [Category.GENERAL]: "General",
      [Category.POLITICS]: "Política",
      [Category.GEOPOLITICS]: "Geopolítica",
      [Category.FINANCE]: "Finanzas",
      [Category.TECH]: "Tecnología",
      [Category.TRENDING]: "Tendencias",
      [Category.INSOLITE]: "Insolito"
    },
    news: {
      breaking: "ÚLTIMA HORA",
      latestUpdate: "Actualización IA",
      readSource: "Fuente",
      analyze: "Analizar",
      justNow: "Ahora mismo",
      hoursAgo: "h",
      listen: "Escuchar",
      stop: "Detener",
      share: "Compartir",
      readMode: "Modo Lectura"
    },
    market: {
      title: "Mercados e Índices",
      update: "En vivo"
    },
    analysis: {
      title: "Análisis Profundo Nexus",
      loading: "La IA está analizando sesgos, implicaciones y veracidad...",
      summary: "Resumen Ejecutivo",
      bias: "Sesgo y Orientación",
      reliability: "Indicador de Fiabilidad",
      implications: "Implicaciones Futuras",
      entities: "Entidades Clave",
      sentiment: "Puntuación de Sentimiento",
      readingTime: "Tiempo de Lectura"
    },
    reader: {
      close: "Cerrar lector",
      original: "Ver original"
    },
    subscribe: {
      title: "Nunca te pierdas información crítica",
      subtitle: "Suscríbete para recibir alertas de emergencia y resúmenes diarios de IA.",
      placeholder: "tu@email.com",
      button: "Suscribirse",
      success: "Suscripción confirmada. Bienvenido a la élite."
    },
    footer: "Impulsado por Gemini 2.5 Flash. Arquitectura Autónoma."
  },
  [Language.DE]: {
    nav: {
      guide: "Bereitstellungsleitfaden",
      refresh: "Aktualisieren",
      systemStatus: "System Aktiv",
      briefing: "Audio-Briefing",
      generating: "Generiert...",
      playing: "Wiedergabe...",
      searchPlaceholder: "Nachrichten suchen..."
    },
    categories: {
      [Category.GENERAL]: "Allgemein",
      [Category.POLITICS]: "Politik",
      [Category.GEOPOLITICS]: "Geopolitik",
      [Category.FINANCE]: "Finanzen",
      [Category.TECH]: "Technologie",
      [Category.TRENDING]: "Trending",
      [Category.INSOLITE]: "Ungewöhnlich"
    },
    news: {
      breaking: "EILMELDUNG",
      latestUpdate: "KI-Update",
      readSource: "Quelle",
      analyze: "Analysieren",
      justNow: "Gerade eben",
      hoursAgo: "Std",
      listen: "Anhören",
      stop: "Stoppen",
      share: "Teilen",
      readMode: "Lesemodus"
    },
    market: {
      title: "Märkte & Indizes",
      update: "Live"
    },
    analysis: {
      title: "Nexus Tiefenanalyse",
      loading: "KI analysiert Voreingenommenheit, Implikationen und Fakten...",
      summary: "Zusammenfassung",
      bias: "Ausrichtung & Bias",
      reliability: "Zuverlässigkeit",
      implications: "Zukünftige Auswirkungen",
      entities: "Schlüsselentitäten",
      sentiment: "Stimmungswert",
      readingTime: "Lesezeit"
    },
    reader: {
      close: "Leser schließen",
      original: "Original ansehen"
    },
    subscribe: {
      title: "Verpassen Sie keine wichtigen Infos",
      subtitle: "Abonnieren Sie Notfallwarnungen und tägliche KI-Zusammenfassungen.",
      placeholder: "ihre@email.com",
      button: "Abonnieren",
      success: "Abonnement bestätigt. Willkommen bei der Elite."
    },
    footer: "Angetrieben von Gemini 2.5 Flash. Autonome Architektur."
  },
  [Language.AR]: {
    nav: {
      guide: "دليل النشر",
      refresh: "تحديث",
      systemStatus: "النظام نشط",
      briefing: "الموجز الذكي",
      generating: "جاري التوليد...",
      playing: "جاري التشغيل...",
      searchPlaceholder: "ابحث في الأخبار..."
    },
    categories: {
      [Category.GENERAL]: "عام",
      [Category.POLITICS]: "سياسة",
      [Category.GEOPOLITICS]: "جيوسياسية",
      [Category.FINANCE]: "اقتصاد",
      [Category.TECH]: "تكنولوجيا",
      [Category.TRENDING]: "رائج",
      [Category.INSOLITE]: "غرائب"
    },
    news: {
      breaking: "عاجل",
      latestUpdate: "تحديث الذكاء الاصطناعي",
      readSource: "المصدر",
      analyze: "تحليل ذكي",
      justNow: "الآن",
      hoursAgo: "س",
      listen: "استماع",
      stop: "إيقاف",
      share: "مشاركة",
      readMode: "وضع القراءة"
    },
    market: {
      title: "الأسواق والمؤشرات",
      update: "مباشر"
    },
    analysis: {
      title: "تحليل Nexus العميق",
      loading: "يقوم الذكاء الاصطناعي بتحليل التحيزات والتداعيات والمصداقية...",
      summary: "الملخص التنفيذي",
      bias: "التوجه والتحيز",
      reliability: "مؤشر الموثوقية",
      implications: "التداعيات المستقبلية",
      entities: "الكيانات الرئيسية",
      sentiment: "مؤشر الشعور العام",
      readingTime: "وقت القراءة"
    },
    reader: {
      close: "إغلاق القارئ",
      original: "عرض المصدر الأصلي"
    },
    subscribe: {
      title: "لا تفوت المعلومات الهامة",
      subtitle: "اشترك لتلقي تنبيهات الطوارئ والملخص اليومي من الذكاء الاصطناعي.",
      placeholder: "your@email.com",
      button: "اشترك",
      success: "تم تأكيد الاشتراك. مرحباً بك في النخبة."
    },
    footer: "مدعوم بواسطة Gemini 2.5 Flash. هندسة مستقلة."
  }
};