// URL de tu Apps Script para las reseñas (termina en /exec)
const RESENAS_URL='';

// Precios: "precio" de cada plan = 1 mes. Los factores calculan el resto.
const DURACIONES=[
  {nombre:'1 mes',dias:'30 días',factor:1},
  {nombre:'3 meses',dias:'90 días',factor:2.7},
  {nombre:'6 meses',dias:'180 días',factor:5},
  {nombre:'1 año',dias:'365 días',factor:9}
];
const MODOS={
  'Compartida':{factor:1,desc:'Cuenta compartida con otros usuarios. Los límites de uso del plan se comparten y los beneficios personales (créditos de API, almacenamiento o regalos) no están incluidos.'},
  'Privada':{factor:1.65,desc:'Cuenta exclusiva para vos, sin acceso al correo vinculado.'},
  'Recargable':{factor:2.1,recarga:true,desc:'Activamos el plan en tu propia cuenta. Puede demorar hasta 24 horas.'},
  'Acceso Completo':{factor:2.5,desc:'Cuenta con nuestro correo y acceso completo.'},
  'Desde nuestro correo':{factor:1,desc:'Te entregamos el plan con una cuenta de nuestro correo.'},
  'Recarga en tu correo':{factor:1.3,recarga:true,desc:'Activamos el plan en tu propia cuenta. Puede demorar hasta 24 horas.'}
};
const IA=['Compartida','Privada','Recargable','Acceso Completo'];
const FAM=['Desde nuestro correo','Recarga en tu correo'];
const P=(nombre,incluye,precio=1000)=>({nombre,precio,incluye});

const CATALOGO=[
{nombre:'ChatGPT',cat:'ia',icono:'AI',color:['#0f766e','#10b981'],desc:'Asistente de IA de OpenAI.',modos:IA,planes:[
  P('Go',['Más mensajes y archivos que el plan gratis','Más memoria entre conversaciones','Creación de imágenes con límites ampliados','Puede mostrar anuncios','No incluye las herramientas avanzadas de Plus']),
  P('Plus',['Modelos de razonamiento avanzado','Límites más altos que Go y sin anuncios','Investigación profunda','Proyectos, tareas programadas y GPT personalizados','Imágenes, archivos, análisis de datos y voz','Codex para programar']),
  P('Pro 100',['Todo lo de Plus','Alrededor de 5 veces el uso de Plus','Razonamiento Pro y más contexto','Investigación profunda al máximo y más imágenes','USD 100 mensuales en créditos de API']),
  P('Pro 200',['Todo lo de Pro 100','Más uso que Pro 100','Modo Ultrafast en funciones seleccionadas','USD 200 mensuales en créditos de API']),
  P('Pro 500',['Todo lo de Pro 200','El mayor nivel de uso individual','Ultrafast en más modelos','USD 500 mensuales en créditos de API'])
]},
{nombre:'Claude',cat:'ia',icono:'CL',color:['#9a3412','#f97316'],desc:'Asistente de IA de Anthropic.',modos:IA,planes:[
  P('Pro',['Al menos 5 veces el uso del plan gratis','Acceso a más modelos, incluido Opus','Claude Code para programar','Proyectos ilimitados','Investigación, conectores y delegación de tareas']),
  P('Max 5x',['Todo lo de Pro','5 veces el uso de Pro','Respuestas más largas','Prioridad en horas de mucha demanda y acceso anticipado','USD 100 mensuales en créditos de API']),
  P('Max 20x',['Todo lo de Max 5x','20 veces el uso de Pro por sesión','USD 200 mensuales en créditos de API'])
]},
{nombre:'Gemini',cat:'ia',icono:'GM',color:['#1d4ed8','#7c3aed'],desc:'IA de Google integrada con sus apps.',modos:IA,planes:[
  P('Plus 400 GB',['El doble de uso que el plan gratis','400 GB de almacenamiento','Gemini en Gmail','200 créditos mensuales de Flow (imagen y video)','Se puede compartir en familia']),
  P('Pro 5 TB',['4 veces el uso estándar','5 TB de almacenamiento','Contexto de 1 millón de tokens','Gemini en Gmail, Docs, Sheets, Drive y Slides','1.000 créditos mensuales de Flow','YouTube Premium Lite en países disponibles']),
  P('Ultra 5x',['5 veces el uso de Pro','20 TB de almacenamiento','Deep Think','10.000 créditos mensuales de Flow','YouTube Premium en países disponibles']),
  P('Ultra 20x',['20 veces el uso de Pro','30 TB de almacenamiento','25.000 créditos mensuales de Flow','Project Genie','YouTube Premium en países disponibles'])
]},
{nombre:'HeyGen',cat:'ia',icono:'HG',color:['#4c1d95','#a855f7'],desc:'Videos con avatares y traducción con IA.',modos:IA,planes:[
  P('Creator',['600 créditos mensuales','Videos de hasta 30 minutos en 1080p','Sin marca de agua','Avatar 6 Turbo','1 usuario']),
  P('Pro',['1.000 créditos mensuales','Exportación en 4K','Procesamiento más rápido','Avatar 6 Pro y modelos avanzados','Edición y revisión de guiones traducidos','1 usuario']),
  P('Business',['1.500 créditos mensuales compartidos','Videos de hasta 60 minutos en 4K','Espacio de trabajo para equipos','Inicio de sesión SSO y exportación SCORM','Usuarios adicionales con costo aparte'])
]},
{nombre:'CapCut',cat:'diseno apps',icono:'CC',color:['#111827','#ec4899'],desc:'Edición de video.',modos:IA,planes:[
  P('Standard',['Solo para celular','Sin marca de agua, hasta 1080p','Más plantillas, efectos y materiales','Herramientas de IA básicas','Aproximadamente 100 GB en la nube']),
  P('Pro',['Celular, computadora y web','Exportación 4K a 60 fps y HDR','Todas las plantillas y efectos premium','IA completa: seguimiento de cámara, aislar voz, subtítulos, avatares, imagen y video','Créditos de IA mensuales','1 TB en la nube']),
  P('Ultra',['Todo lo de Pro','Funciones de IA exclusivas','Muchos más créditos de IA']),
  P('Teams',['Funciones de edición premium','Espacio y materiales compartidos para equipos','Administración de miembros'])
]},
{nombre:'Canva',cat:'diseno apps',icono:'CV',color:['#06b6d4','#6366f1'],desc:'Diseño gráfico.',modos:IA,planes:[
  P('Pro',['1 persona','Más de 3,6 millones de plantillas','Fotos, videos y audios premium','Quitar fondo, redimensionar, traducir y borrador mágico','5 kits de marca','Programación de publicaciones','100 GB en la nube']),
  P('Business',['Todo lo de Pro','100 kits de marca con aprobaciones','Herramientas de equipo y administración','Flourish para gráficos de datos','Más uso de IA','500 GB en la nube']),
  P('Educación',['Para docentes y estudiantes que Canva verifique como elegibles','Plantillas y elementos premium','Herramientas para clases y trabajo en grupo'])
]},
{nombre:'Microsoft Office',cat:'apps',icono:'MS',color:['#991b1b','#dc2626'],desc:'Microsoft 365.',modos:IA,planes:[
  P('365 Personal',['1 persona, hasta 5 dispositivos a la vez','Word, Excel, PowerPoint, Outlook y OneNote','Copilot con límites estándar','1 TB en OneDrive']),
  P('365 Familia',['Hasta 6 personas','Las mismas aplicaciones que Personal','Almacenamiento en OneDrive para el grupo','Copilot solo para el titular']),
  P('365 Premium',['Todo lo de Familia','Límites más altos de Copilot (solo titular)','Agentes Investigador y Analista','Más uso de voz, visión e imágenes'])
]},
{nombre:'Spotify',cat:'streaming',icono:'SP',color:['#064e3b','#1db954'],desc:'Música y podcasts.',modos:FAM,planes:[
  P('Individual original',['Cuenta individual Premium','Música sin anuncios','Descargas para escuchar sin conexión','Saltos ilimitados y alta calidad de audio']),
  P('Individual compartido',['Un perfil propio dentro de un plan familiar','Beneficios Premium en tu perfil','Spotify exige que los miembros vivan en la misma casa'],700),
  P('Dúo',['Privado, para máximo 2 personas','Cada una con su cuenta Premium','Spotify exige vivir en la misma casa'],1400),
  P('Familiar',['Plan familiar exclusivo para el cliente','Hasta 6 cuentas Premium','Controles para menores','Spotify exige vivir en la misma casa'],1800)
],
infoTarjeta:['Saldo para Spotify Premium','Solo sirve para el plan Individual, no para Dúo ni Familiar','La región de la tarjeta debe coincidir con la de tu cuenta'],
tarjetas:[{monto:'USD 10',precio:1000},{monto:'USD 30',precio:3000},{monto:'USD 60',precio:6000}]},
{nombre:'Netflix',cat:'streaming',icono:'N',color:['#450a0a','#e50914'],desc:'Series y películas.',
infoTarjeta:['Saldo para pagar tu suscripción de Netflix','Se canjea en netflix.com','La región de la tarjeta debe coincidir con la de tu cuenta'],
tarjetas:[{monto:'USD 20',precio:2000},{monto:'USD 25',precio:2500},{monto:'USD 30',precio:3000},{monto:'USD 50',precio:5000},{monto:'USD 60',precio:6000},{monto:'USD 100',precio:10000}]},
{nombre:'Roblox',cat:'juegos',icono:'RB',color:['#27272a','#71717a'],desc:'Recargas, cuentas y tarjetas.',
infoTarjeta:['Saldo para tu cuenta de Roblox','Se canjea en el sitio oficial'],
tarjetas:[{monto:'USD 10',precio:1000},{monto:'USD 25',precio:2500},{monto:'USD 50',precio:5000}],
recargas:[
  {nombre:'Robux: paquete chico',precio:1000,incluye:['Robux para tu cuenta','Cantidad a confirmar por WhatsApp']},
  {nombre:'Robux: paquete grande',precio:3000,incluye:['Robux para tu cuenta','Cantidad a confirmar por WhatsApp']}
],
cuentas:[{nombre:'Cuenta de Roblox',precio:1000,incluye:['Contenido de la cuenta a confirmar por WhatsApp']}]}
];
