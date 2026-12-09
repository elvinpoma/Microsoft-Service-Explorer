const microsoftIconBase =
  "https://static2.sharepointonline.com/files/fabric/assets/brand-icons/product/svg/";
const microsoftProductIcons =
  "https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/";
const productLogoUrls = {
  Planner: "https://planner.cloud.microsoft/favicon.ico",
  "Microsoft Loop": "https://loop.cloud.microsoft/favicon.ico",
  "Microsoft Clipchamp": "https://clipchamp.com/favicon.ico",
  "Microsoft Defender": "https://security.microsoft.com/favicon.ico",
  "Microsoft Purview": "https://purview.microsoft.com/favicon.ico",
  Bing: "https://www.bing.com/sa/simg/favicon-2x.ico",
  "Visual Studio": "https://visualstudio.microsoft.com/favicon.ico",
  "Visual Studio Code": "https://code.visualstudio.com/favicon.ico",
  GitHub: "https://github.com/favicon.ico",
  "Power BI": `${microsoftProductIcons}microsoft-power-bi`,
  "Power Apps": `${microsoftProductIcons}microsoft-power-apps-1`,
  "Power Automate": `${microsoftProductIcons}microsoft-power-automate`,
  "Power Pages": `${microsoftProductIcons}microsoft-power-pages`,
  "Microsoft Dataverse": `${microsoftProductIcons}1070372-dataverse`,
  "Copilot Studio": `${microsoftProductIcons}product-icon-Copilot-Studio-48x48`,
};

const apps = [
  {
    name: "Word",
    category: "Microsoft 365",
    description: "Crea y comparte documentos.",
    initials: "W",
    color: "word",
    logo: "word",
    url: "https://www.microsoft365.com/launch/word",
  },
  {
    name: "Excel",
    category: "Microsoft 365",
    description: "Trabaja con hojas de cálculo y datos.",
    initials: "X",
    color: "excel",
    logo: "excel",
    url: "https://www.microsoft365.com/launch/excel",
  },
  {
    name: "PowerPoint",
    category: "Microsoft 365",
    description: "Diseña presentaciones.",
    initials: "P",
    color: "powerpoint",
    logo: "powerpoint",
    url: "https://www.microsoft365.com/launch/powerpoint",
  },
  {
    name: "Outlook",
    category: "Microsoft 365",
    description: "Correo, calendario y contactos.",
    initials: "O",
    color: "outlook",
    logo: "outlook",
    url: "https://outlook.office.com/",
  },
  {
    name: "OneNote",
    category: "Microsoft 365",
    description: "Guarda notas e ideas.",
    initials: "N",
    color: "onenote",
    logo: "onenote",
    url: "https://www.onenote.com/",
  },
  {
    name: "OneDrive",
    category: "Microsoft 365",
    description: "Almacena y comparte archivos.",
    initials: "D",
    color: "onedrive",
    logo: "onedrive",
    url: "https://onedrive.live.com/",
  },
  {
    name: "Microsoft Teams",
    category: "Microsoft 365",
    description: "Chat, reuniones y colaboración.",
    initials: "T",
    color: "teams",
    logo: "teams",
    url: "https://teams.microsoft.com/",
  },
  {
    name: "SharePoint",
    category: "Microsoft 365",
    description: "Sitios y contenido para equipos.",
    initials: "S",
    color: "sharepoint",
    logo: "sharepoint",
    url: "https://www.microsoft365.com/launch/sharepoint",
  },
  {
    name: "Microsoft Forms",
    category: "Microsoft 365",
    description: "Crea encuestas y formularios.",
    initials: "F",
    color: "forms",
    logo: "forms",
    url: "https://forms.office.com/",
  },
  {
    name: "Microsoft Lists",
    category: "Microsoft 365",
    description: "Organiza información con listas.",
    initials: "L",
    color: "lists",
    url: "https://lists.microsoft.com/",
  },
  {
    name: "Planner",
    category: "Microsoft 365",
    description: "Planifica tareas y proyectos.",
    initials: "P",
    color: "planner",
    url: "https://planner.cloud.microsoft/",
  },
  {
    name: "Microsoft To Do",
    category: "Microsoft 365",
    description: "Organiza tus tareas diarias.",
    initials: "✓",
    color: "todo",
    url: "https://to-do.office.com/",
  },
  {
    name: "Microsoft Loop",
    category: "Microsoft 365",
    description: "Colabora en espacios de trabajo dinámicos.",
    initials: "L",
    color: "loop",
    url: "https://loop.cloud.microsoft/",
  },
  {
    name: "Microsoft Whiteboard",
    category: "Microsoft 365",
    description: "Comparte ideas en una pizarra digital.",
    initials: "W",
    color: "whiteboard",
    url: "https://whiteboard.office.com/",
  },
  {
    name: "Microsoft Sway",
    category: "Microsoft 365",
    description: "Crea presentaciones e historias web.",
    initials: "S",
    color: "sway",
    logo: "sway",
    url: "https://sway.cloud.microsoft/",
  },
  {
    name: "Microsoft Bookings",
    category: "Microsoft 365",
    description: "Gestiona citas y reservas.",
    initials: "B",
    color: "bookings",
    url: "https://outlook.office.com/bookings/",
  },
  {
    name: "Microsoft Clipchamp",
    category: "Creatividad",
    description: "Edita y comparte vídeos.",
    initials: "C",
    color: "clipchamp",
    url: "https://app.clipchamp.com/",
  },
  {
    name: "Microsoft Stream",
    category: "Microsoft 365",
    description: "Comparte vídeos para el trabajo.",
    initials: "S",
    color: "stream",
    logo: "stream",
    url: "https://www.microsoft365.com/launch/stream",
  },
  {
    name: "Viva Engage",
    category: "Microsoft 365",
    description: "Conecta comunidades de trabajo.",
    initials: "V",
    color: "viva",
    url: "https://engage.cloud.microsoft/",
  },
  {
    name: "Viva Learning",
    category: "Microsoft 365",
    description: "Descubre formación en el flujo de trabajo.",
    initials: "V",
    color: "viva-learning",
    url: "https://learning.cloud.microsoft/",
  },
  {
    name: "Viva Connections",
    category: "Microsoft 365",
    description: "Accede a noticias, recursos y comunidad de empresa.",
    initials: "V",
    color: "viva",
    url: "https://teams.microsoft.com/",
  },
  {
    name: "Viva Insights",
    category: "Microsoft 365",
    description: "Mejora hábitos, productividad y bienestar laboral.",
    initials: "V",
    color: "viva-learning",
    url: "https://insights.viva.office.com/",
  },
  {
    name: "Microsoft Access",
    category: "Microsoft 365",
    description: "Crea y administra bases de datos de escritorio.",
    initials: "A",
    color: "access",
    logo: "access",
    url: "https://www.microsoft365.com/launch/access",
  },
  {
    name: "Microsoft Exchange",
    category: "Microsoft 365",
    description: "Correo y calendario para organizaciones.",
    initials: "E",
    color: "exchange",
    url: "https://admin.exchange.microsoft.com/",
  },
  {
    name: "Microsoft Project",
    category: "Microsoft 365",
    description: "Planifica proyectos, recursos y entregas.",
    initials: "P",
    color: "project",
    logo: "project",
    url: "https://project.microsoft.com/",
  },
  {
    name: "Microsoft Visio",
    category: "Microsoft 365",
    description: "Crea diagramas, mapas y flujos visuales.",
    initials: "V",
    color: "visio",
    logo: "visio",
    url: "https://www.microsoft365.com/launch/visio",
  },
  {
    name: "Microsoft Places",
    category: "Microsoft 365",
    description: "Coordina espacios y días de trabajo híbrido.",
    initials: "P",
    color: "places",
    url: "https://places.cloud.microsoft/",
  },
  {
    name: "Microsoft Editor",
    category: "Microsoft 365",
    description: "Revisa ortografía, gramática y estilo.",
    initials: "E",
    color: "editor",
    url: "https://www.microsoft365.com/launch/word",
  },
  {
    name: "Microsoft 365 Archive",
    category: "Microsoft 365",
    description: "Conserva contenido inactivo de SharePoint.",
    initials: "A",
    color: "archive",
    url: "https://admin.microsoft.com/",
  },
  {
    name: "Microsoft 365 Backup",
    category: "Microsoft 365",
    description: "Protege datos de SharePoint, OneDrive y Exchange.",
    initials: "B",
    color: "backup",
    url: "https://admin.microsoft.com/",
  },
  {
    name: "Windows 365",
    category: "Windows",
    description: "Usa un PC en la nube desde distintos dispositivos.",
    initials: "W",
    color: "windows365",
    url: "https://windows365.microsoft.com/",
  },
  {
    name: "Centro de administración de Microsoft 365",
    category: "Microsoft 365",
    description: "Administra usuarios, servicios y suscripciones.",
    initials: "M",
    color: "admin",
    url: "https://admin.microsoft.com/",
  },

  {
    name: "Microsoft Copilot",
    category: "Copilot e IA",
    description: "Tu asistente de inteligencia artificial.",
    initials: "✦",
    color: "copilot",
    url: "https://copilot.microsoft.com/",
  },
  {
    name: "Microsoft 365 Copilot",
    category: "Copilot e IA",
    description: "IA integrada en las aplicaciones de Microsoft 365.",
    initials: "✦",
    color: "copilot-365",
    url: "https://m365.cloud.microsoft/",
  },
  {
    name: "Copilot Studio",
    category: "Copilot e IA",
    description: "Crea agentes y experiencias de Copilot.",
    initials: "✦",
    color: "copilot-studio",
    url: "https://copilotstudio.microsoft.com/",
  },
  {
    name: "Microsoft Designer",
    category: "Creatividad",
    description: "Crea diseños e imágenes con ayuda de IA.",
    initials: "D",
    color: "designer",
    url: "https://designer.microsoft.com/",
  },
  {
    name: "Microsoft Foundry",
    category: "Azure",
    area: "IA y aprendizaje automático",
    description:
      "Desarrolla, personaliza y administra aplicaciones y agentes de IA.",
    initials: "AI",
    color: "ai-foundry",
    url: "https://ai.azure.com/",
  },
  {
    name: "GitHub Copilot",
    category: "Desarrollo",
    description: "Asistencia de IA para programar.",
    initials: "G",
    color: "github",
    url: "https://github.com/features/copilot",
  },

  {
    name: "Microsoft Edge",
    category: "Windows",
    description: "Navega por la web.",
    initials: "e",
    color: "edge",
    url: "https://www.microsoft.com/edge",
  },
  {
    name: "Bing",
    category: "Windows",
    description: "Buscador y respuestas con IA.",
    initials: "b",
    color: "bing",
    url: "https://www.bing.com/",
  },
  {
    name: "Microsoft Start",
    category: "Windows",
    description: "Noticias y contenido personalizado.",
    initials: "M",
    color: "start",
    url: "https://www.msn.com/",
  },
  {
    name: "Microsoft Photos",
    category: "Windows",
    description: "Organiza y edita tus fotos.",
    initials: "P",
    color: "photos",
    url: "https://apps.microsoft.com/detail/9wzdncrfjbh4",
  },
  {
    name: "Paint",
    category: "Windows",
    description: "Dibuja y edita imágenes.",
    initials: "P",
    color: "paint",
    url: "https://apps.microsoft.com/detail/9pcfs5b6t72h",
  },
  {
    name: "Notepad",
    category: "Windows",
    description: "Un editor de texto sencillo.",
    initials: "N",
    color: "notepad",
    url: "https://apps.microsoft.com/detail/9msmlrh6lzf3",
  },
  {
    name: "PowerToys",
    category: "Windows",
    description: "Utilidades para personalizar Windows.",
    initials: "P",
    color: "powertoys",
    url: "https://learn.microsoft.com/windows/powertoys/",
  },
  {
    name: "Enlace Móvil",
    category: "Windows",
    description: "Conecta tu teléfono y tu PC.",
    initials: "↗",
    color: "phone",
    url: "https://www.microsoft.com/windows/sync-across-your-devices",
  },

  {
    name: "Power BI",
    category: "Power Platform",
    area: "Datos y análisis",
    description: "Analiza datos y crea informes interactivos.",
    initials: "BI",
    color: "powerbi",
    url: "https://app.powerbi.com/",
  },
  {
    name: "Power Apps",
    category: "Power Platform",
    description: "Crea aplicaciones empresariales.",
    initials: "A",
    color: "powerapps",
    url: "https://make.powerapps.com/",
  },
  {
    name: "Power Automate",
    category: "Power Platform",
    description: "Automatiza tareas y procesos.",
    initials: "↻",
    color: "powerautomate",
    url: "https://make.powerautomate.com/",
  },
  {
    name: "Power Pages",
    category: "Power Platform",
    description: "Crea sitios web empresariales.",
    initials: "P",
    color: "powerpages",
    url: "https://make.powerpages.microsoft.com/",
  },
  {
    name: "Microsoft Fabric",
    category: "Power Platform",
    area: "Datos y análisis",
    description: "Unifica análisis y datos empresariales.",
    initials: "F",
    color: "fabric",
    url: "https://app.fabric.microsoft.com/",
  },
  {
    name: "Microsoft Dataverse",
    category: "Power Platform",
    description: "Unifica y protege datos para aplicaciones y agentes.",
    initials: "D",
    color: "dataverse",
    url: "https://make.powerapps.com/",
  },

  {
    name: "Dynamics 365 Sales",
    category: "Dynamics 365",
    description: "Administra relaciones y ventas.",
    initials: "S",
    color: "dynamics-sales",
    url: "https://home.dynamics.com/",
  },
  {
    name: "Dynamics 365 Customer Service",
    category: "Dynamics 365",
    description: "Atiende solicitudes de clientes.",
    initials: "C",
    color: "dynamics-service",
    url: "https://home.dynamics.com/",
  },
  {
    name: "Dynamics 365 Customer Insights",
    category: "Dynamics 365",
    description: "Conecta datos y experiencias de clientes.",
    initials: "I",
    color: "dynamics-insights",
    url: "https://home.dynamics.com/",
  },
  {
    name: "Dynamics 365 Business Central",
    category: "Dynamics 365",
    description: "Gestiona las operaciones de tu empresa.",
    initials: "B",
    color: "business-central",
    url: "https://businesscentral.dynamics.com/",
  },
  {
    name: "Dynamics 365 Finance",
    category: "Dynamics 365",
    description: "Administra finanzas empresariales.",
    initials: "F",
    color: "dynamics-finance",
    url: "https://home.dynamics.com/",
  },
  {
    name: "Dynamics 365 Supply Chain",
    category: "Dynamics 365",
    description: "Gestiona la cadena de suministro.",
    initials: "S",
    color: "dynamics-supply",
    url: "https://home.dynamics.com/",
  },
  {
    name: "Dynamics 365 Field Service",
    category: "Dynamics 365",
    description: "Coordina órdenes de trabajo y servicio en campo.",
    initials: "F",
    color: "dynamics-field",
    url: "https://home.dynamics.com/",
  },
  {
    name: "Dynamics 365 Commerce",
    category: "Dynamics 365",
    description: "Conecta ventas digitales, tienda y atención.",
    initials: "C",
    color: "dynamics-commerce",
    url: "https://home.dynamics.com/",
  },
  {
    name: "Dynamics 365 Human Resources",
    category: "Dynamics 365",
    description: "Administra procesos y experiencias de recursos humanos.",
    initials: "H",
    color: "dynamics-hr",
    url: "https://home.dynamics.com/",
  },
  {
    name: "Dynamics 365 Project Operations",
    category: "Dynamics 365",
    description: "Conecta ventas, recursos y ejecución de proyectos.",
    initials: "P",
    color: "dynamics-project",
    url: "https://home.dynamics.com/",
  },
  {
    name: "Dynamics 365 Contact Center",
    category: "Dynamics 365",
    description: "Atiende clientes con un centro de contacto digital.",
    initials: "C",
    color: "dynamics-contact",
    url: "https://home.dynamics.com/",
  },

  {
    name: "Microsoft Defender",
    category: "Seguridad",
    description: "Protección para tus dispositivos e información.",
    initials: "D",
    color: "defender",
    url: "https://security.microsoft.com/",
  },
  {
    name: "Microsoft Entra",
    category: "Seguridad",
    description: "Administra identidades y acceso.",
    initials: "E",
    color: "entra",
    url: "https://entra.microsoft.com/",
  },
  {
    name: "Microsoft Intune",
    category: "Seguridad",
    description: "Administra dispositivos y aplicaciones.",
    initials: "I",
    color: "intune",
    url: "https://intune.microsoft.com/",
  },
  {
    name: "Microsoft Purview",
    category: "Seguridad",
    description: "Gobierna y protege los datos.",
    initials: "P",
    color: "purview",
    url: "https://purview.microsoft.com/",
  },
  {
    name: "Microsoft Sentinel",
    category: "Seguridad",
    description: "Analiza amenazas de ciberseguridad.",
    initials: "S",
    color: "sentinel",
    url: "https://portal.azure.com/#view/Microsoft_Azure_Security_Insights",
  },
  {
    name: "Microsoft Defender for Cloud",
    category: "Seguridad",
    area: "Identidad y seguridad",
    description: "Protege recursos y cargas de trabajo en la nube.",
    initials: "D",
    color: "defender-cloud",
    url: "https://portal.azure.com/",
  },
  {
    name: "Microsoft Defender for Endpoint",
    category: "Seguridad",
    description: "Protege dispositivos frente a amenazas avanzadas.",
    initials: "D",
    color: "defender-endpoint",
    url: "https://security.microsoft.com/",
  },
  {
    name: "Microsoft Security Copilot",
    category: "Seguridad",
    area: "IA y aprendizaje automático",
    description: "Asistente de IA para operaciones de seguridad.",
    initials: "✦",
    color: "security-copilot",
    url: "https://security.microsoft.com/",
  },

  {
    name: "Portal de Azure",
    category: "Azure",
    area: "Administración y gobernanza",
    description: "Administra recursos y servicios de Azure.",
    initials: "A",
    color: "azure",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure DevOps",
    category: "Desarrollo",
    description: "Planifica, desarrolla y entrega software.",
    initials: "D",
    color: "azure-devops",
    url: "https://dev.azure.com/",
  },
  {
    name: "Azure Storage Explorer",
    category: "Azure",
    area: "Almacenamiento",
    description: "Explora y administra datos en Azure.",
    initials: "S",
    color: "azure-storage",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Arc",
    category: "Azure",
    area: "Administración y gobernanza",
    description: "Administra recursos en entornos híbridos.",
    initials: "A",
    color: "azure-arc",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Machine Learning",
    category: "Azure",
    area: "IA y aprendizaje automático",
    description:
      "Entrena, implementa y administra modelos de aprendizaje automático.",
    initials: "ML",
    color: "azure-ml",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure OpenAI",
    category: "Azure",
    area: "IA y aprendizaje automático",
    description: "Integra modelos de OpenAI en aplicaciones empresariales.",
    initials: "AI",
    color: "azure-openai",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure AI Speech",
    category: "Azure",
    area: "IA y aprendizaje automático",
    description: "Añade voz, transcripción y síntesis a tus aplicaciones.",
    initials: "S",
    color: "azure-speech",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure AI Language",
    category: "Azure",
    area: "IA y aprendizaje automático",
    description: "Analiza y comprende texto con servicios de lenguaje.",
    initials: "L",
    color: "azure-language",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure AI Translator",
    category: "Azure",
    area: "IA y aprendizaje automático",
    description: "Traduce texto y documentos entre idiomas.",
    initials: "T",
    color: "azure-translator",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Document Intelligence",
    category: "Azure",
    area: "IA y aprendizaje automático",
    description: "Extrae campos y datos de documentos.",
    initials: "D",
    color: "azure-document",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure AI Video Indexer",
    category: "Azure",
    area: "IA y aprendizaje automático",
    description: "Analiza audio y vídeo para extraer información.",
    initials: "V",
    color: "azure-video",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure AI Content Safety",
    category: "Azure",
    area: "IA y aprendizaje automático",
    description: "Detecta contenido dañino en texto e imágenes.",
    initials: "C",
    color: "azure-safety",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure AI Bot Service",
    category: "Azure",
    area: "IA y aprendizaje automático",
    description: "Crea bots y conéctalos a distintos canales.",
    initials: "B",
    color: "azure-bot",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Databricks",
    category: "Azure",
    area: "Datos y análisis",
    description: "Desarrolla soluciones de datos, analítica e IA.",
    initials: "D",
    color: "azure-data",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Data Factory",
    category: "Azure",
    area: "Datos y análisis",
    description: "Integra y transforma datos entre distintos orígenes.",
    initials: "F",
    color: "azure-data",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Data Explorer",
    category: "Azure",
    area: "Datos y análisis",
    description: "Explora y analiza grandes volúmenes de datos.",
    initials: "D",
    color: "azure-data",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Stream Analytics",
    category: "Azure",
    area: "Datos y análisis",
    description: "Procesa datos de eventos en tiempo real.",
    initials: "S",
    color: "azure-data",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Synapse Analytics",
    category: "Azure",
    area: "Datos y análisis",
    description: "Analiza datos empresariales a gran escala.",
    initials: "S",
    color: "azure-data",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Event Hubs",
    category: "Azure",
    area: "Datos y análisis",
    description: "Recibe y procesa flujos de eventos a gran escala.",
    initials: "E",
    color: "azure-data",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Data Lake Storage",
    category: "Azure",
    area: "Almacenamiento",
    description: "Almacena datos para análisis de alto rendimiento.",
    initials: "L",
    color: "azure-storage",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure Analysis Services",
    category: "Azure",
    area: "Datos y análisis",
    description: "Crea modelos de datos analíticos empresariales.",
    initials: "A",
    color: "azure-data",
    url: "https://portal.azure.com/",
  },
  {
    name: "Azure App Service",
    category: "Azure",
    area: "Cómputo y contenedores",
    description: "Publica aplicaciones web y API en la nube.",
    initials: "A",
    color: "azure-compute",
    url: "https://azure.microsoft.com/es-es/products/app-service/",
  },
  {
    name: "Azure Functions",
    category: "Azure",
    area: "Cómputo y contenedores",
    description: "Ejecuta código sin servidor cuando lo necesitas.",
    initials: "F",
    color: "azure-compute",
    url: "https://azure.microsoft.com/es-es/products/functions/",
  },
  {
    name: "Azure Kubernetes Service",
    category: "Azure",
    area: "Cómputo y contenedores",
    description: "Despliega y administra aplicaciones en Kubernetes.",
    initials: "K",
    color: "azure-compute",
    url: "https://azure.microsoft.com/es-es/products/kubernetes-service/",
  },
  {
    name: "Azure Container Apps",
    category: "Azure",
    area: "Cómputo y contenedores",
    description: "Ejecuta microservicios y aplicaciones en contenedores.",
    initials: "C",
    color: "azure-compute",
    url: "https://azure.microsoft.com/es-es/products/container-apps/",
  },
  {
    name: "Azure Container Instances",
    category: "Azure",
    area: "Cómputo y contenedores",
    description: "Ejecuta contenedores sin administrar servidores.",
    initials: "C",
    color: "azure-compute",
    url: "https://azure.microsoft.com/es-es/products/container-instances/",
  },
  {
    name: "Azure Virtual Machines",
    category: "Azure",
    area: "Cómputo y contenedores",
    description: "Crea máquinas virtuales Windows y Linux.",
    initials: "V",
    color: "azure-compute",
    url: "https://azure.microsoft.com/es-es/products/virtual-machines/",
  },
  {
    name: "Azure Virtual Desktop",
    category: "Azure",
    area: "Cómputo y contenedores",
    description: "Ofrece escritorios y aplicaciones remotos.",
    initials: "D",
    color: "azure-compute",
    url: "https://azure.microsoft.com/es-es/products/virtual-desktop/",
  },
  {
    name: "Azure Static Web Apps",
    category: "Azure",
    area: "Desarrollo y DevOps",
    description: "Publica aplicaciones web desde un repositorio de código.",
    initials: "W",
    color: "azure-compute",
    url: "https://azure.microsoft.com/es-es/products/app-service/static/",
  },
  {
    name: "Azure Container Registry",
    category: "Azure",
    area: "Cómputo y contenedores",
    description: "Almacena y administra imágenes de contenedor.",
    initials: "R",
    color: "azure-compute",
    url: "https://azure.microsoft.com/es-es/products/container-registry/",
  },
  {
    name: "Azure Cosmos DB",
    category: "Azure",
    area: "Bases de datos",
    description: "Base de datos distribuida para aplicaciones globales.",
    initials: "C",
    color: "azure-database",
    url: "https://azure.microsoft.com/es-es/products/cosmos-db/",
  },
  {
    name: "Azure SQL Database",
    category: "Azure",
    area: "Bases de datos",
    description: "Base de datos SQL administrada en la nube.",
    initials: "SQL",
    color: "azure-database",
    url: "https://azure.microsoft.com/es-es/products/azure-sql/database/",
  },
  {
    name: "Azure SQL Managed Instance",
    category: "Azure",
    area: "Bases de datos",
    description:
      "Moderniza cargas de SQL Server con una instancia administrada.",
    initials: "SQL",
    color: "azure-database",
    url: "https://azure.microsoft.com/es-es/products/azure-sql/managed-instance/",
  },
  {
    name: "Azure Database for PostgreSQL",
    category: "Azure",
    area: "Bases de datos",
    description: "Usa PostgreSQL administrado y escalable.",
    initials: "P",
    color: "azure-database",
    url: "https://azure.microsoft.com/es-es/products/postgresql/",
  },
  {
    name: "Azure Database for MySQL",
    category: "Azure",
    area: "Bases de datos",
    description: "Usa MySQL administrado para tus aplicaciones.",
    initials: "M",
    color: "azure-database",
    url: "https://azure.microsoft.com/es-es/products/mysql/",
  },
  {
    name: "Azure Managed Redis",
    category: "Azure",
    area: "Bases de datos",
    description: "Añade almacenamiento de datos en memoria de baja latencia.",
    initials: "R",
    color: "azure-database",
    url: "https://azure.microsoft.com/es-es/products/managed-redis",
  },
  {
    name: "Azure API Management",
    category: "Azure",
    area: "Integración y automatización",
    description: "Publica, protege y administra API.",
    initials: "API",
    color: "azure-integration",
    url: "https://azure.microsoft.com/es-es/products/api-management/",
  },
  {
    name: "Azure Logic Apps",
    category: "Azure",
    area: "Integración y automatización",
    description: "Automatiza flujos entre aplicaciones y servicios.",
    initials: "L",
    color: "azure-integration",
    url: "https://azure.microsoft.com/es-es/products/logic-apps/",
  },
  {
    name: "Azure Service Bus",
    category: "Azure",
    area: "Integración y automatización",
    description: "Conecta aplicaciones con mensajería en la nube.",
    initials: "S",
    color: "azure-integration",
    url: "https://azure.microsoft.com/es-es/products/service-bus/",
  },
  {
    name: "Azure Event Grid",
    category: "Azure",
    area: "Integración y automatización",
    description: "Enruta eventos entre servicios y aplicaciones.",
    initials: "E",
    color: "azure-integration",
    url: "https://azure.microsoft.com/es-es/products/event-grid/",
  },
  {
    name: "Azure App Configuration",
    category: "Azure",
    area: "Integración y automatización",
    description: "Centraliza parámetros y ajustes de aplicaciones.",
    initials: "C",
    color: "azure-integration",
    url: "https://azure.microsoft.com/es-es/products/app-configuration/",
  },
  {
    name: "Azure Virtual Network",
    category: "Azure",
    area: "Redes",
    description: "Conecta y aísla recursos en redes privadas.",
    initials: "N",
    color: "azure-network",
    url: "https://azure.microsoft.com/es-es/products/virtual-network/",
  },
  {
    name: "Azure Front Door",
    category: "Azure",
    area: "Redes",
    description: "Acelera y protege aplicaciones web globales.",
    initials: "F",
    color: "azure-network",
    url: "https://azure.microsoft.com/es-es/products/frontdoor/",
  },
  {
    name: "Azure VPN Gateway",
    category: "Azure",
    area: "Redes",
    description: "Conecta redes locales y recursos de Azure.",
    initials: "VPN",
    color: "azure-network",
    url: "https://azure.microsoft.com/es-es/products/vpn-gateway/",
  },
  {
    name: "Azure Blob Storage",
    category: "Azure",
    area: "Almacenamiento",
    description: "Almacena archivos y datos no estructurados.",
    initials: "B",
    color: "azure-storage",
    url: "https://azure.microsoft.com/es-es/products/storage/blobs/",
  },
  {
    name: "Azure Key Vault",
    category: "Azure",
    area: "Identidad y seguridad",
    description: "Protege claves, certificados y secretos.",
    initials: "K",
    color: "azure-security",
    url: "https://azure.microsoft.com/es-es/products/key-vault/",
  },
  {
    name: "Azure Monitor",
    category: "Azure",
    area: "Administración y gobernanza",
    description: "Observa el rendimiento y el estado de recursos.",
    initials: "M",
    color: "azure-management",
    url: "https://azure.microsoft.com/es-es/products/monitor/",
  },
  {
    name: "Azure IoT Hub",
    category: "Azure",
    area: "Integración y automatización",
    description: "Conecta y administra dispositivos de Internet de las cosas.",
    initials: "IoT",
    color: "azure-iot",
    url: "https://azure.microsoft.com/es-es/products/iot-hub/",
  },
  {
    name: "Azure DocumentDB",
    category: "Azure",
    area: "Bases de datos",
    description:
      "Crea aplicaciones con una base de datos compatible con MongoDB.",
    initials: "D",
    color: "azure-database",
    url: "https://azure.microsoft.com/es-es/products/documentdb",
  },
  {
    name: "Azure Pipelines",
    category: "Desarrollo",
    area: "Desarrollo y DevOps",
    description: "Compila, prueba e implementa software automáticamente.",
    initials: "P",
    color: "azure-devops",
    url: "https://dev.azure.com/",
  },
  {
    name: "Azure Batch",
    category: "Azure",
    area: "Cómputo y contenedores",
    description: "Ejecuta trabajos de cálculo en paralelo a gran escala.",
    initials: "B",
    color: "azure-compute",
    url: "https://azure.microsoft.com/es-es/products/batch/",
  },

  {
    name: "Visual Studio",
    category: "Desarrollo",
    description: "Entorno de desarrollo para crear aplicaciones.",
    initials: "V",
    color: "visual-studio",
    url: "https://visualstudio.microsoft.com/",
  },
  {
    name: "Visual Studio Code",
    category: "Desarrollo",
    description: "Editor de código extensible y ligero.",
    initials: "VS",
    color: "vscode",
    url: "https://code.visualstudio.com/",
  },
  {
    name: "GitHub",
    category: "Desarrollo",
    description: "Aloja código y colabora en proyectos.",
    initials: "GH",
    color: "github",
    url: "https://github.com/",
  },
];

for (const app of apps) {
  if (app.url.startsWith("https://azure.microsoft.com/")) {
    app.url = "https://portal.azure.com/";
  }
}

const categories = [
  "Todas",
  "Microsoft 365",
  "Copilot e IA",
  "Productividad",
  "Creatividad",
  "Power Platform",
  "Dynamics 365",
  "Seguridad",
  "Azure",
  "Desarrollo",
  "Windows",
];

const categoryAreas = {
  "Microsoft 365": "Productividad y colaboración",
  "Copilot e IA": "IA y aprendizaje automático",
  Productividad: "Productividad y colaboración",
  Creatividad: "Creatividad y multimedia",
  "Power Platform": "Aplicaciones empresariales",
  "Dynamics 365": "Aplicaciones empresariales",
  Seguridad: "Identidad y seguridad",
  Azure: "Cómputo y contenedores",
  Desarrollo: "Desarrollo y DevOps",
  Windows: "Windows y dispositivos",
};
const areaOptions = [
  "Productividad y colaboración",
  "IA y aprendizaje automático",
  "Creatividad y multimedia",
  "Aplicaciones empresariales",
  "Identidad y seguridad",
  "Datos y análisis",
  "Bases de datos",
  "Cómputo y contenedores",
  "Desarrollo y DevOps",
  "Integración y automatización",
  "Redes",
  "Almacenamiento",
  "Administración y gobernanza",
  "Windows y dispositivos",
];

const purposeOptions = [
  { id: "ai", label: "Inteligencia artificial" },
  { id: "tasks", label: "Tareas y proyectos" },
  { id: "content", label: "Crear contenido" },
  { id: "data", label: "Analizar datos" },
  { id: "collaboration", label: "Colaborar y comunicarse" },
  { id: "automation", label: "Automatizar procesos" },
  { id: "security", label: "Seguridad e identidad" },
  { id: "development", label: "Desarrollar aplicaciones" },
  { id: "cloud", label: "Nube e infraestructura" },
  { id: "administration", label: "Administrar servicios" },
  { id: "business", label: "Clientes y negocio" },
  { id: "windows", label: "Windows y dispositivos" },
];

const searchInput = document.querySelector("#app-search");
const categoryNav = document.querySelector("#category-filters");
const appGrid = document.querySelector("#app-grid");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const favoriteFilter = document.querySelector("#favorite-filter");
const areaFilter = document.querySelector("#area-filter");
const useFilter = document.querySelector("#use-filter");
const sortSelect = document.querySelector("#sort-apps");
const appDialog = document.querySelector("#app-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogCategory = document.querySelector("#dialog-category");
const dialogDescription = document.querySelector("#dialog-description");
const dialogExtra = document.querySelector("#dialog-extra");
const dialogAudience = document.querySelector("#dialog-audience");
const dialogIcon = document.querySelector("#dialog-icon");
const dialogCapabilities = document.querySelector("#dialog-capabilities");
const dialogUses = document.querySelector("#dialog-uses");
const dialogRelated = document.querySelector("#dialog-related");
const dialogOpenApp = document.querySelector("#dialog-open-app");
let selectedCategory = "Todas";
const favoritesStorageKey = "microsoft-app-catalog-favorites";
const knownAppNames = new Set(apps.map((app) => app.name));

function loadFavorites() {
  try {
    const savedFavorites = JSON.parse(
      localStorage.getItem(favoritesStorageKey) || "[]",
    );
    return new Set(
      Array.isArray(savedFavorites)
        ? savedFavorites.filter((name) => knownAppNames.has(name))
        : [],
    );
  } catch (error) {
    console.error("No se pudieron cargar los favoritos guardados.", error);
    return new Set();
  }
}

const favoriteApps = loadFavorites();

function toggleFavorite(appName) {
  if (favoriteApps.has(appName)) favoriteApps.delete(appName);
  else favoriteApps.add(appName);

  try {
    localStorage.setItem(
      favoritesStorageKey,
      JSON.stringify([...favoriteApps]),
    );
  } catch (error) {
    console.error("No se pudieron guardar los favoritos.", error);
  }
  renderApps({ animate: true });
}

function getAppArea(app) {
  return (
    app.area || categoryAreas[app.category] || "Aplicaciones empresariales"
  );
}

function renderCategories() {
  categoryNav.innerHTML = categories
    .map((category) => {
      const active = category === selectedCategory;
      return `<button class="category-chip${active ? " active" : ""}" type="button" data-category="${category}" aria-pressed="${active}">${category}</button>`;
    })
    .join("");
}

function renderAreaOptions() {
  areaFilter.innerHTML =
    '<option value="Todas">Todas las áreas</option>' +
    areaOptions
      .map((area) => `<option value="${area}">${area}</option>`)
      .join("");
}

function renderPurposeOptions() {
  useFilter.innerHTML =
    '<option value="Todas">Todas las necesidades</option>' +
    purposeOptions
      .map(
        (purpose) => `<option value="${purpose.id}">${purpose.label}</option>`,
      )
      .join("");
}

function getAppPurposes(app) {
  const text = normalizeText(`${app.name} ${app.category} ${app.description}`);
  const contains = (...terms) => terms.some((term) => text.includes(term));
  const purposes = [];

  if (
    app.category === "Copilot e IA" ||
    getAppArea(app) === "IA y aprendizaje automático" ||
    contains(
      "copilot",
      "foundry",
      "inteligencia artificial",
      "machine learning",
      "openai",
    )
  )
    purposes.push("ai");
  if (
    contains(
      "planner",
      "to do",
      "project",
      "tareas",
      "proyectos",
      "devops",
      "kanban",
    )
  )
    purposes.push("tasks");
  if (
    contains(
      "word",
      "excel",
      "powerpoint",
      "onenote",
      "forms",
      "sway",
      "designer",
      "clipchamp",
      "whiteboard",
      "visio",
      "paint",
      "photos",
      "editor",
      "document",
      "presentaci",
      "video",
      "imagen",
      "disen",
      "edita",
      "contenido",
    )
  )
    purposes.push("content");
  if (
    getAppArea(app) === "Datos y análisis" ||
    getAppArea(app) === "Bases de datos" ||
    contains(
      "power bi",
      "fabric",
      "dataverse",
      "datos",
      "database",
      "base de datos",
      "sql",
      "cosmos",
      "redis",
      "data factory",
      "data explorer",
      "analytics",
      "informes",
      "lists",
    )
  )
    purposes.push("data");
  if (
    contains(
      "teams",
      "sharepoint",
      "onedrive",
      "outlook",
      "exchange",
      "viva",
      "loop",
      "bookings",
      "stream",
      "colabora",
      "compart",
      "chat",
      "reun",
      "correo",
      "comunic",
      "comunidades",
      "coordina",
    )
  )
    purposes.push("collaboration");
  if (
    contains(
      "automate",
      "automatiza",
      "automation",
      "logic apps",
      "flujos",
      "workflow",
      "integraci",
      "event grid",
      "service bus",
    )
  )
    purposes.push("automation");
  if (
    app.category === "Seguridad" ||
    contains(
      "defender",
      "entra",
      "intune",
      "purview",
      "sentinel",
      "security",
      "seguridad",
      "key vault",
    )
  )
    purposes.push("security");
  if (
    app.category === "Desarrollo" ||
    contains(
      "visual studio",
      "github",
      "programar",
      "desarrolla software",
      "azure devops",
      "api management",
    )
  )
    purposes.push("development");
  if (
    app.category === "Azure" ||
    getAppArea(app) === "Cómputo y contenedores" ||
    contains("azure", "nube", "cloud", "infraestructura", "servidores")
  )
    purposes.push("cloud");
  if (
    contains(
      "administra",
      "administracion",
      "configur",
      "suscripci",
      "gobierna",
      "supervis",
      "archivo",
      "backup",
      "respaldo",
    )
  )
    purposes.push("administration");
  if (
    app.category === "Dynamics 365" ||
    contains(
      "business central",
      "customer",
      "sales",
      "finance",
      "commerce",
      "supply chain",
      "human resources",
      "clientes",
      "ventas",
      "finanzas",
      "empresa",
    )
  )
    purposes.push("business");
  if (
    app.category === "Windows" ||
    contains("windows", "dispositivos", "pc en la nube")
  )
    purposes.push("windows");

  return purposes;
}

const purposeCapabilities = {
  ai: [
    "Incorporar funciones de inteligencia artificial en tareas o soluciones.",
    "Analizar información y obtener ayuda asistida por IA.",
  ],
  tasks: [
    "Planificar tareas, proyectos y fechas de entrega.",
    "Organizar responsabilidades y hacer seguimiento del avance.",
  ],
  content: [
    "Crear, editar y compartir contenido relacionado con su función.",
    "Preparar materiales para uso personal o colaboración.",
  ],
  data: [
    "Conectar, organizar o consultar datos.",
    "Analizar información y compartir resultados.",
  ],
  collaboration: [
    "Compartir información y coordinar el trabajo con otras personas.",
    "Mantener conversaciones, reuniones o recursos de equipo en un mismo espacio.",
  ],
  automation: [
    "Automatizar tareas repetitivas y procesos.",
    "Conectar aplicaciones y servicios para reducir trabajo manual.",
  ],
  security: [
    "Proteger identidades, dispositivos, datos o recursos.",
    "Supervisar riesgos y administrar controles de seguridad.",
  ],
  development: [
    "Crear, probar o desplegar software y aplicaciones.",
    "Administrar el ciclo de desarrollo y sus herramientas.",
  ],
  cloud: [
    "Crear y administrar recursos o servicios en la nube.",
    "Supervisar infraestructura y soluciones de Azure.",
  ],
  administration: [
    "Administrar usuarios, configuraciones o servicios.",
    "Consultar el estado y los recursos de la plataforma.",
  ],
  business: [
    "Gestionar procesos de clientes, ventas u operaciones.",
    "Consultar información para coordinar el trabajo del negocio.",
  ],
  windows: [
    "Usar o administrar funciones y dispositivos Windows.",
    "Conectar herramientas y servicios de tu entorno de trabajo.",
  ],
};

const purposeAudiences = {
  ai: "Personas que quieren aplicar IA en su trabajo o crear soluciones inteligentes.",
  tasks:
    "Personas y equipos que necesitan organizar tareas, responsables y fechas.",
  content: "Quienes crean, editan o comparten documentos y otros materiales.",
  data: "Quienes necesitan organizar datos, analizarlos y comunicar resultados.",
  collaboration: "Equipos que comparten información y coordinan su trabajo.",
  automation:
    "Equipos que quieren reducir tareas manuales y conectar procesos.",
  security:
    "Equipos de TI y seguridad que protegen usuarios, dispositivos y datos.",
  development: "Personas y equipos que crean, prueban o mantienen software.",
  cloud:
    "Equipos que construyen o administran servicios e infraestructura en la nube.",
  administration:
    "Administradores que gestionan usuarios, configuraciones o servicios.",
  business:
    "Equipos que gestionan clientes, ventas y operaciones empresariales.",
  windows: "Personas que utilizan Windows y sus dispositivos en el día a día.",
};

const appExtraDescriptions = {
  Planner:
    "Permite organizar tareas en planes compartidos, asignar responsables y fechas, y visualizar el progreso del equipo en distintas vistas.",
  "Power BI":
    "Conecta fuentes de datos y presenta la información en informes y paneles que se pueden compartir con otras personas.",
  "Power Automate":
    "Permite crear flujos basados en eventos, horarios o acciones de usuario para coordinar tareas entre servicios compatibles.",
  "Microsoft Teams":
    "Reúne chat, reuniones, llamadas y archivos compartidos para que los equipos coordinen su trabajo desde un mismo espacio.",
  Excel:
    "Combina hojas de cálculo, fórmulas, tablas y gráficos para organizar información y analizarla.",
  Word: "Incluye herramientas de formato, revisión y plantillas para preparar documentos. También permite trabajar con otras personas en archivos compartidos.",
  PowerPoint:
    "Permite organizar ideas en diapositivas, aplicar temas y presentar el resultado. Es útil para clases, reuniones y propuestas.",
  OneNote:
    "Organiza notas en blocs y secciones para reunir ideas, apuntes y referencias. Los blocs pueden compartirse para trabajar en equipo.",
  "Microsoft To Do":
    "Ayuda a crear listas personales, añadir fechas y recordatorios, y mantener a la vista las tareas pendientes.",
  "Microsoft Whiteboard":
    "Ofrece un lienzo compartido para escribir ideas, dibujar y organizar una lluvia de ideas con el equipo.",
  "Microsoft Sway":
    "Sirve para crear presentaciones e historias web con texto, imágenes y otros elementos en un formato adaptable.",
  "Microsoft Bookings":
    "Permite publicar opciones de reserva y coordinar citas mediante calendarios, horarios y páginas de reservas.",
  "Microsoft Clipchamp":
    "Incluye herramientas para montar clips, añadir texto y audio, y exportar vídeos para compartir.",
  "Microsoft Stream":
    "Facilita compartir vídeos de trabajo y consultarlos desde Microsoft 365, según los permisos de la organización.",
  "Viva Engage":
    "Proporciona espacios de comunidad y conversación para compartir novedades e intercambiar conocimiento en una organización.",
  "Viva Learning":
    "Reúne contenidos de aprendizaje para que las personas puedan descubrir formación desde su entorno de trabajo.",
  "Viva Connections":
    "Agrupa noticias, recursos y accesos de la organización en una experiencia para empleados.",
  "Viva Insights":
    "Ofrece información y sugerencias relacionadas con hábitos de trabajo, concentración y bienestar laboral.",
  "Microsoft Access":
    "Permite crear bases de datos de escritorio con tablas, consultas, formularios e informes para gestionar información.",
  "Microsoft Exchange":
    "Proporciona correo y calendario organizativos, junto con herramientas de administración para las comunicaciones de empresa.",
  "Microsoft Project":
    "Ayuda a definir planes, dependencias, recursos y cronogramas para supervisar proyectos y entregas.",
  "Microsoft Visio":
    "Incluye plantillas y formas para representar procesos, redes, estructuras y otros diagramas.",
  "Microsoft Places":
    "Ayuda a coordinar la presencia en la oficina, los espacios de trabajo y la planificación híbrida.",
  "Microsoft Editor":
    "Ofrece sugerencias de ortografía, gramática y estilo mientras se redacta en aplicaciones y sitios compatibles.",
  "Microsoft 365 Archive":
    "Está pensado para conservar contenido de SharePoint que ya no se usa a diario y recuperarlo cuando sea necesario.",
  "Microsoft 365 Backup":
    "Añade opciones de protección y recuperación para datos de SharePoint, OneDrive y Exchange.",
  "Centro de administración de Microsoft 365":
    "Centraliza tareas de administración como gestionar usuarios, revisar suscripciones y configurar servicios de Microsoft 365.",
  "Microsoft Copilot":
    "Es un asistente conversacional para explorar preguntas, obtener ideas y trabajar con texto mediante instrucciones en lenguaje natural.",
  "Microsoft 365 Copilot":
    "Lleva asistencia de IA a las aplicaciones de Microsoft 365 y puede ayudar a trabajar con documentos, correo, reuniones y datos.",
  "Copilot Studio":
    "Permite diseñar agentes, definir cómo responden y conectarlos con información y acciones de la organización.",
  "Power Apps":
    "Permite crear aplicaciones empresariales con poco código y conectarlas con datos y servicios para digitalizar procesos.",
  "Power Pages":
    "Permite crear sitios empresariales de bajo código y publicar experiencias web conectadas a datos del negocio.",
  "Microsoft Fabric":
    "Reúne herramientas para integrar, preparar y analizar datos, y crear informes en un entorno de análisis unificado.",
  "Azure OpenAI":
    "Permite utilizar modelos de IA de Azure para desarrollar experiencias generativas dentro de aplicaciones y servicios.",
  "Microsoft Entra":
    "Ayuda a administrar identidades, autenticación y permisos de acceso a recursos y aplicaciones.",
  "Microsoft Defender":
    "Agrupa capacidades de protección y supervisión para ayudar a identificar y responder a riesgos de seguridad.",
  "Microsoft Designer":
    "Ayuda a crear diseños e imágenes a partir de plantillas y herramientas de creación, incluidas funciones con IA.",
  "Microsoft Foundry":
    "Es un entorno para desarrollar y administrar aplicaciones y agentes de IA, y trabajar con modelos y recursos relacionados.",
  "Microsoft Edge":
    "Es un navegador web con herramientas para consultar sitios, organizar pestañas y acceder a servicios en línea.",
  Bing: "Permite buscar páginas, imágenes y otra información en la web, además de ofrecer experiencias de búsqueda con IA.",
  "Microsoft Photos":
    "Permite explorar, organizar y realizar ediciones básicas en fotos y vídeos guardados en el dispositivo.",
  Paint:
    "Incluye herramientas sencillas para dibujar, colorear, recortar y editar imágenes.",
  Notepad:
    "Es un editor ligero para crear y modificar archivos de texto sin formato.",
  PowerToys:
    "Reúne utilidades opcionales para ajustar y ampliar flujos de trabajo de Windows.",
  "Enlace Móvil":
    "Conecta un teléfono compatible con un PC Windows para consultar contenido y realizar algunas acciones entre dispositivos.",
  "Dynamics 365 Sales":
    "Ayuda a los equipos comerciales a organizar clientes potenciales, oportunidades y actividades de venta.",
  "Dynamics 365 Customer Service":
    "Permite gestionar solicitudes de soporte y coordinar la atención a clientes desde distintos canales.",
  "Dynamics 365 Business Central":
    "Integra procesos de finanzas, ventas, compras e inventario para pequeñas y medianas empresas.",
  "Azure Functions":
    "Permite ejecutar código en respuesta a eventos sin tener que administrar directamente la infraestructura de los servidores.",
  "Azure App Service":
    "Ofrece una plataforma administrada para publicar y escalar aplicaciones web y API.",
  "Azure Cosmos DB":
    "Es una base de datos distribuida para aplicaciones que necesitan almacenar y consultar datos a escala global.",
  "Azure Key Vault":
    "Centraliza el almacenamiento y control de acceso de secretos, claves y certificados usados por aplicaciones.",
  "Visual Studio":
    "Incluye herramientas para editar, compilar, depurar y probar proyectos de software.",
  "Visual Studio Code":
    "Es un editor de código extensible que admite lenguajes, herramientas y flujos de desarrollo mediante extensiones.",
  GitHub:
    "Permite alojar repositorios, revisar cambios y colaborar en el desarrollo de proyectos de software.",
};

function getAppExtraDescription(app) {
  return (
    appExtraDescriptions[app.name] ||
    `${app.description} Forma parte del catálogo de ${app.category} y su ámbito principal es ${getAppArea(app).toLowerCase()}.`
  );
}

function getAppAudience(app) {
  return getAppPurposes(app)
    .slice(0, 2)
    .map((purpose) => purposeAudiences[purpose])
    .join(" ");
}

const appHighlights = {
  Planner: [
    "Crear planes y asignar tareas a las personas del equipo.",
    "Organizar el trabajo en tableros y seguir su progreso.",
    "Coordinar tareas y proyectos en Microsoft 365.",
  ],
  "Power BI": [
    "Conectar y modelar datos de distintas fuentes.",
    "Crear informes y paneles interactivos.",
    "Compartir análisis para ayudar a tomar decisiones.",
  ],
  "Microsoft Copilot": [
    "Hacer preguntas en lenguaje natural y explorar ideas.",
    "Redactar, resumir y transformar contenido con ayuda de IA.",
    "Obtener respuestas y sugerencias a partir de una conversación.",
  ],
  "Microsoft 365 Copilot": [
    "Usar asistencia de IA en aplicaciones de Microsoft 365.",
    "Resumir información y generar borradores.",
    "Ayudar con tareas de Word, Excel, PowerPoint, Outlook y Teams.",
  ],
  "Power Automate": [
    "Crear flujos para automatizar tareas repetitivas.",
    "Conectar aplicaciones y servicios.",
    "Configurar aprobaciones y automatizaciones de procesos.",
  ],
  "Microsoft Teams": [
    "Chatear y organizar conversaciones por equipos.",
    "Realizar reuniones y llamadas.",
    "Compartir archivos y colaborar en canales.",
  ],
  Excel: [
    "Organizar datos en hojas de cálculo.",
    "Aplicar fórmulas y analizar información.",
    "Crear tablas y gráficos para comunicar resultados.",
  ],
  "Microsoft Forms": [
    "Crear encuestas, formularios y cuestionarios.",
    "Recopilar respuestas.",
    "Revisar resultados y exportar datos.",
  ],
  "Microsoft Lists": [
    "Crear listas para organizar información del equipo.",
    "Registrar y dar seguimiento a elementos como tareas o incidencias.",
    "Personalizar vistas y compartir listas.",
  ],
  SharePoint: [
    "Crear sitios para compartir información con un equipo.",
    "Organizar documentos y contenido.",
    "Publicar páginas y recursos internos.",
  ],
  OneDrive: [
    "Guardar y sincronizar archivos.",
    "Compartir documentos con otras personas.",
    "Acceder a archivos desde distintos dispositivos.",
  ],
  Outlook: [
    "Gestionar correo y contactos.",
    "Organizar calendarios, citas y reuniones.",
    "Coordinar comunicaciones de trabajo.",
  ],
  "Microsoft Loop": [
    "Crear espacios de trabajo compartidos.",
    "Colaborar en componentes y páginas dinámicas.",
    "Mantener información del equipo sincronizada entre aplicaciones compatibles.",
  ],
  "Power Apps": [
    "Crear aplicaciones empresariales con poco código.",
    "Conectar apps con datos y servicios.",
    "Digitalizar procesos de trabajo.",
  ],
  "Power Pages": [
    "Crear sitios web empresariales de bajo código.",
    "Publicar páginas para clientes o usuarios externos.",
    "Conectar experiencias web con datos empresariales.",
  ],
  "Copilot Studio": [
    "Crear y configurar agentes de IA.",
    "Conectar agentes con información y acciones.",
    "Publicar agentes en los canales compatibles.",
  ],
  "Microsoft Fabric": [
    "Unificar procesos de datos y análisis.",
    "Preparar, almacenar y analizar información.",
    "Crear informes y experiencias de inteligencia empresarial.",
  ],
  "Azure OpenAI": [
    "Integrar modelos de IA en aplicaciones.",
    "Desarrollar experiencias generativas con controles empresariales de Azure.",
    "Administrar soluciones basadas en modelos de lenguaje.",
  ],
  "Microsoft Entra": [
    "Administrar identidades y accesos.",
    "Configurar autenticación y permisos.",
    "Proteger el acceso a aplicaciones y recursos.",
  ],
  "Microsoft Defender": [
    "Consultar y administrar herramientas de protección.",
    "Ayudar a proteger dispositivos e información.",
    "Revisar alertas y recomendaciones de seguridad.",
  ],
};

function getAppCapabilities(app) {
  if (appHighlights[app.name]) return appHighlights[app.name];
  return getAppPurposes(app)
    .slice(0, 3)
    .map((purpose) => purposeCapabilities[purpose][0]);
}

function getRelatedApps(app) {
  const appPurposes = getAppPurposes(app);
  const candidates = apps
    .filter((candidate) => candidate !== app)
    .map((candidate) => {
      const sharedPurposes = getAppPurposes(candidate).filter((purpose) =>
        appPurposes.includes(purpose),
      ).length;
      const sameCategory = app.category === candidate.category ? 2 : 0;
      const sameArea = getAppArea(app) === getAppArea(candidate) ? 1 : 0;
      return {
        app: candidate,
        score: sharedPurposes * 3 + sameCategory + sameArea,
        sharedPurposes,
      };
    });
  const related = candidates
    .filter((result) => result.sharedPurposes > 0)
    .sort(
      (a, b) => b.score - a.score || a.app.name.localeCompare(b.app.name, "es"),
    );
  const suggestions = candidates
    .filter(
      (result) =>
        !related.includes(result) &&
        (result.app.category === app.category ||
          getAppArea(result.app) === getAppArea(app)),
    )
    .sort(
      (a, b) => b.score - a.score || a.app.name.localeCompare(b.app.name, "es"),
    );
  return [...related, ...suggestions].slice(0, 3).map((result) => result.app);
}

function openAppDialog(app) {
  dialogTitle.textContent = app.name;
  dialogCategory.textContent = `${app.category} · ${getAppArea(app)}`;
  dialogDescription.textContent = app.description;
  dialogExtra.textContent = getAppExtraDescription(app);
  dialogAudience.textContent = getAppAudience(app);
  dialogIcon.innerHTML = appIcon(app);
  dialogCapabilities.innerHTML = getAppCapabilities(app)
    .map((capability) => `<li>${capability}</li>`)
    .join("");
  dialogUses.innerHTML = getAppPurposes(app)
    .map((purpose) => {
      const label = purposeOptions.find(
        (option) => option.id === purpose,
      ).label;
      return `<span class="use-chip">${label}</span>`;
    })
    .join("");
  dialogRelated.innerHTML = getRelatedApps(app)
    .map(
      (
        related,
      ) => `<button class="related-app" type="button" data-app-name="${related.name}" aria-label="Ver detalles de ${related.name}">
    ${appIcon(related)}
    <span><strong>${related.name}</strong><small>${related.description}</small></span>
  </button>`,
    )
    .join("");
  dialogOpenApp.href = app.url;
  if (!appDialog.open) appDialog.showModal();
}

const iconShapes = {
  document:
    '<path d="M7 3.75h7l4 4v12.5H7z"/><path d="M14 3.75v4h4M10 12h5M10 15.5h5"/>',
  tasks:
    '<rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="m8 9 1.3 1.3L12 7.7M13.5 9.5H16M8 15h1.5m2.5 0h4"/>',
  collaboration:
    '<circle cx="9" cy="8" r="3"/><path d="M3.5 19v-1.2a5.5 5.5 0 0 1 11 0V19zM16 5.5a3 3 0 0 1 0 5.8m2.5 2a4.5 4.5 0 0 1 2 3.8V19h-3"/>',
  ai: '<path d="m12 3 1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  creative:
    '<path d="m14.5 4.5 5 5M4 20l4.8-1 10-10a2.1 2.1 0 0 0-3-3l-10 10z"/><path d="m7 13 4 4"/>',
  business:
    '<rect x="3.5" y="7" width="17" height="13" rx="2"/><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3.5 12h17M10 12v2h4v-2"/>',
  security:
    '<path d="M12 3.5 19 6v5.5c0 4.3-2.8 7.5-7 9-4.2-1.5-7-4.7-7-9V6z"/><path d="m9 11.5 2 2 4-4"/>',
  analytics:
    '<path d="M4 19.5h16"/><rect x="6" y="12" width="2.8" height="7.5" rx=".7"/><rect x="10.6" y="8.5" width="2.8" height="11" rx=".7"/><rect x="15.2" y="5" width="2.8" height="14.5" rx=".7"/>',
  database:
    '<ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3"/>',
  cloud:
    '<path d="M7 18.5h10a4 4 0 0 0 .4-8A5.5 5.5 0 0 0 7 9.3a4.6 4.6 0 0 0 0 9.2z"/>',
  code: '<path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4l-3 16"/>',
  integration:
    '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 6h8M7.3 7.7l3.4 8.5m6-8.5-3.4 8.5"/>',
  network:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  storage:
    '<path d="M4 6c0-1.4 3.6-2.5 8-2.5s8 1.1 8 2.5-3.6 2.5-8 2.5S4 7.4 4 6z"/><path d="M4 6v12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5V6M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5"/>',
  settings:
    '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="8" cy="18" r="2" fill="currentColor" stroke="none"/>',
  windows:
    '<path d="M3.5 5.5 10 4v7H3.5zM11.5 3.7l9-1.2V11h-9zM3.5 12.5H10v7l-6.5-1.4zM11.5 12.5h9v8.5l-9-1.2z"/>',
  apps: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
};

function getSymbolName(app) {
  const name = normalizeText(app.name);
  if (app.category === "Dynamics 365") return "business";
  if (app.category === "Seguridad") return "security";
  if (/copilot|foundry/.test(name)) return "ai";
  if (
    /microsoft access|cosmos db|sql database|managed redis|postgresql|mysql|documentdb|dataverse/.test(
      name,
    )
  )
    return "database";
  if (/planner|to do|microsoft project/.test(name)) return "tasks";
  if (/teams|sharepoint|viva|loop|places|bookings|outlook/.test(name))
    return "collaboration";
  if (/forms|lists/.test(name)) return "document";
  if (/designer|clipchamp|photos|paint|sway|whiteboard/.test(name))
    return "creative";
  if (/power apps|power pages/.test(name)) return "apps";

  const area = getAppArea(app);
  if (area === "IA y aprendizaje automático") return "ai";
  if (area === "Datos y análisis") return "analytics";
  if (area === "Bases de datos") return "database";
  if (area === "Cómputo y contenedores") return "cloud";
  if (area === "Desarrollo y DevOps") return "code";
  if (area === "Integración y automatización") return "integration";
  if (area === "Redes") return "network";
  if (area === "Almacenamiento") return "storage";
  if (area === "Administración y gobernanza") return "settings";
  if (area === "Identidad y seguridad") return "security";
  if (area === "Creatividad y multimedia") return "creative";
  if (area === "Windows y dispositivos") return "windows";
  if (/power bi|fabric|excel|data|analytics/.test(name)) return "analytics";
  if (app.category === "Desarrollo") return "code";
  if (app.category === "Windows") return "windows";
  if (app.category === "Microsoft 365") return "document";
  return "apps";
}

function appIcon(app) {
  const iconUrl = app.logo
    ? `${microsoftIconBase}${app.logo}_48x1.svg`
    : productLogoUrls[app.name];
  const image = iconUrl
    ? `<img class="app-logo" src="${iconUrl}" alt="" loading="lazy" onerror="this.remove()">`
    : "";
  const fallback = `<span class="app-symbol color-${app.color}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${iconShapes[getSymbolName(app)]}</svg></span>`;
  return `<span class="app-icon-wrap">${fallback}${image}</span>`;
}

function getVisibleApps() {
  const query = normalizeText(searchInput.value.trim());
  const visible = apps.filter((app) => {
    const matchesCategory =
      selectedCategory === "Todas" ||
      app.category === selectedCategory ||
      (selectedCategory === "Productividad" &&
        app.category === "Microsoft 365");
    const matchesArea =
      areaFilter.value === "Todas" || getAppArea(app) === areaFilter.value;
    const matchesPurpose =
      useFilter.value === "Todas" ||
      getAppPurposes(app).includes(useFilter.value);
    const matchesFavorite =
      favoriteFilter.value !== "favorites" || favoriteApps.has(app.name);
    const searchableText = normalizeText(
      `${app.name} ${app.category} ${getAppArea(app)} ${app.description} ${getAppExtraDescription(app)} ${getAppAudience(app)} ${getAppPurposes(app).join(" ")} ${getAppCapabilities(app).join(" ")}`,
    );
    const matchesQuery = !query || searchableText.includes(query);
    return (
      matchesCategory &&
      matchesArea &&
      matchesPurpose &&
      matchesFavorite &&
      matchesQuery
    );
  });
  visible.sort((a, b) => {
    const favoriteOrder =
      Number(favoriteApps.has(b.name)) - Number(favoriteApps.has(a.name));
    if (favoriteOrder) return favoriteOrder;
    if (sortSelect.value === "az") return a.name.localeCompare(b.name, "es");
    if (sortSelect.value === "za") return b.name.localeCompare(a.name, "es");
    return 0;
  });
  return visible;
}

function renderApps({ animate = false } = {}) {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const previousPositions = new Map();
  if (animate && !reducedMotion) {
    appGrid.querySelectorAll(".app-card").forEach((card) => {
      previousPositions.set(
        card.dataset.cardName,
        card.getBoundingClientRect(),
      );
    });
  }

  const visibleApps = getVisibleApps();
  resultsCount.textContent = `${visibleApps.length} ${visibleApps.length === 1 ? "app o servicio" : "apps y servicios"}`;
  appGrid.innerHTML = visibleApps
    .map((app) => {
      const isFavorite = favoriteApps.has(app.name);
      return `<article class="app-card" data-card-name="${app.name}">
      <button class="app-card-open" type="button" data-app-name="${app.name}" aria-label="Ver detalles de ${app.name}">
        ${appIcon(app)}
        <span class="app-name">${app.name}</span>
        <span class="app-description">${app.description}</span>
        <span class="app-category">${app.category}</span>
      </button>
      <button class="favorite-button${isFavorite ? " is-favorite" : ""}" type="button" data-favorite-name="${app.name}" aria-label="${isFavorite ? "Quitar de favoritos" : "Añadir a favoritos"}: ${app.name}" aria-pressed="${isFavorite}" title="${isFavorite ? "Quitar de favoritos" : "Añadir a favoritos"}">
        <span aria-hidden="true">${isFavorite ? "★" : "☆"}</span>
      </button>
    </article>`;
    })
    .join("");
  appGrid.hidden = visibleApps.length === 0;
  emptyState.hidden = visibleApps.length !== 0;

  if (!animate || reducedMotion) return;
  appGrid.querySelectorAll(".app-card").forEach((card) => {
    const previousPosition = previousPositions.get(card.dataset.cardName);
    if (previousPosition) {
      const currentPosition = card.getBoundingClientRect();
      const offsetX = previousPosition.left - currentPosition.left;
      const offsetY = previousPosition.top - currentPosition.top;
      if (Math.abs(offsetX) < 1 && Math.abs(offsetY) < 1) return;
      card.animate(
        [
          {
            transform: `translate(${offsetX}px, ${offsetY}px) scale(.97)`,
            opacity: 0.72,
          },
          { transform: "translate(0, 0) scale(1)", opacity: 1 },
        ],
        { duration: 560, easing: "cubic-bezier(.16, 1, .3, 1)" },
      );
      return;
    }

    card.animate(
      [
        { transform: "translateY(12px) scale(.98)", opacity: 0 },
        { transform: "translateY(0) scale(1)", opacity: 1 },
      ],
      { duration: 420, easing: "cubic-bezier(.16, 1, .3, 1)" },
    );
  });
}

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es");
}

categoryNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  renderCategories();
  renderApps();
});

searchInput.addEventListener("input", renderApps);
favoriteFilter.addEventListener("change", renderApps);
areaFilter.addEventListener("change", renderApps);
useFilter.addEventListener("change", renderApps);
sortSelect.addEventListener("change", renderApps);
document.querySelector("#clear-search").addEventListener("click", () => {
  selectedCategory = "Todas";
  searchInput.value = "";
  favoriteFilter.value = "all";
  areaFilter.value = "Todas";
  useFilter.value = "Todas";
  sortSelect.value = "featured";
  renderCategories();
  renderApps();
  searchInput.focus();
});

document.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite-name]");
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favoriteName);
    return;
  }
  const appButton = event.target.closest("[data-app-name]");
  if (!appButton) return;
  const app = apps.find(
    (candidate) => candidate.name === appButton.dataset.appName,
  );
  if (app) openAppDialog(app);
});

document
  .querySelector("#dialog-close")
  .addEventListener("click", () => appDialog.close());
document
  .querySelector("#dialog-back")
  .addEventListener("click", () => appDialog.close());
appDialog.addEventListener("click", (event) => {
  if (event.target === appDialog) appDialog.close();
});

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

renderAreaOptions();
renderPurposeOptions();
renderCategories();
renderApps();
