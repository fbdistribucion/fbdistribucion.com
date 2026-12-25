// VERSIÓN 2
// URL de tu Apps Script para las reseñas (termina en /exec)
const RESENAS_URL='';

// "precio" de cada plan = 1 mes. Los factores calculan el resto.
const DURACIONES=[
  {nombre:'1 mes',dias:'30 días',factor:1},
  {nombre:'3 meses',dias:'90 días',factor:2.7},
  {nombre:'6 meses',dias:'180 días',factor:5},
  {nombre:'1 año',dias:'365 días',factor:9}
];
const MODOS={
  'Compartida':{factor:1,desc:'Cuenta compartida con otros usuarios. Los límites de uso se comparten y los beneficios personales (créditos de API, almacenamiento o regalos) no están incluidos.'},
  'Privada':{factor:1.65,desc:'Cuenta exclusiva para vos, sin acceso al correo vinculado.'},
  'Recargable':{factor:2.1,recarga:true,desc:'Activamos el plan en tu propia cuenta. Puede demorar hasta 24 horas.'},
  'Acceso Completo':{factor:2.5,desc:'Cuenta con nuestro correo y acceso completo.'},
  'Desde nuestro correo':{factor:1,desc:'Te entregamos el plan con una cuenta de nuestro correo.'},
  'Recarga en tu correo':{factor:1.3,recarga:true,desc:'Activamos el plan en tu propia cuenta. Puede demorar hasta 24 horas.'}
};
const IA=['Compartida','Privada','Recargable','Acceso Completo'];
const FAM=['Desde nuestro correo','Recarga en tu correo'];
const P=(nombre,texto,precio=1000)=>({nombre,precio,incluye:texto.split('|')});
const COLORES={ia:['#1e1b4b','#6366f1'],'diseno apps':['#831843','#ec4899'],apps:['#7f1d1d','#dc2626'],streaming:['#064e3b','#10b981'],juegos:['#27272a','#71717a']};
const S=(cat,nombre,desc,planes,extra={})=>({cat,nombre,desc,planes,modos:IA,color:COLORES[cat],icono:nombre.slice(0,2).toUpperCase(),...extra});
const T=(montos=[10,15,20,25,50,100])=>montos.map(m=>({monto:'USD '+m,precio:m*100}));
const G=texto=>({tarjetas:T(),infoTarjeta:texto.split('|')});
const SALDO=(que)=>[5,10,20,50].map(m=>({nombre:`${que} USD ${m}`,precio:m*100,incluye:[`${que} por USD ${m}`,'Se acredita en tu cuenta','El consumo depende del modelo que uses']}));

// Planes con Individual / Compartido / Dúo / Familiar
function fam(beneficios,{duo=true,cupos=6}={}){
  const l=[
    P('Individual original','Cuenta individual propia|'+beneficios),
    P('Individual compartido','Un perfil propio dentro de un plan familiar|'+beneficios+'|El proveedor puede exigir vivir en la misma casa',700)
  ];
  if(duo)l.push(P('Dúo','Privado, para máximo 2 personas|Cada una con su cuenta|'+beneficios,1400));
  l.push(P('Familiar',`Plan exclusivo para el cliente|Hasta ${cupos} cuentas|`+beneficios,1800));
  return l;
}
const F={modos:FAM};

const CATALOGO=[
/* ===== INTELIGENCIA ARTIFICIAL ===== */
S('ia','ChatGPT','Asistente de IA de OpenAI.',[
  P('Go','Más mensajes y archivos que el plan gratis|Más memoria|Creación de imágenes ampliada|Puede mostrar anuncios|No incluye las herramientas avanzadas de Plus'),
  P('Plus','Razonamiento avanzado|Más límites y sin anuncios|Investigación profunda|Proyectos, tareas programadas y GPT personalizados|Imágenes, archivos, datos y voz|Codex para programar'),
  P('Pro 100','Todo lo de Plus|Alrededor de 5 veces el uso de Plus|Razonamiento Pro y más contexto|USD 100 mensuales en créditos de API'),
  P('Pro 200','Todo lo de Pro 100|Más uso|Modo Ultrafast en funciones seleccionadas|USD 200 mensuales en créditos de API'),
  P('Pro 500','Todo lo de Pro 200|El mayor uso individual|USD 500 mensuales en créditos de API')
]),
S('ia','Claude','Asistente de IA de Anthropic.',[
  P('Pro','Al menos 5 veces el uso del plan gratis|Más modelos, incluido Opus|Claude Code|Proyectos ilimitados|Investigación y conectores'),
  P('Max','Todo lo de Pro|5 veces el uso de Pro|Respuestas más largas|Prioridad y acceso anticipado|USD 100 mensuales en créditos de API'),
  P('Ultra','Todo lo de Max|Uso muy superior (10 veces Pro por semana)|Sin límite de 5 horas|USD 200 mensuales en créditos de API')
]),
S('ia','Gemini','IA de Google integrada con sus apps.',[
  P('Plus 400 GB','El doble de uso que el plan gratis|400 GB de almacenamiento|Gemini en Gmail|200 créditos mensuales de Flow'),
  P('Pro 5 TB','4 veces el uso estándar|5 TB|Contexto de 1 millón de tokens|Gemini en Gmail, Docs, Sheets, Drive y Slides|1.000 créditos de Flow'),
  P('Ultra 5x','5 veces el uso de Pro|20 TB|Deep Think|10.000 créditos de Flow|YouTube Premium en países disponibles'),
  P('Ultra 20x','20 veces el uso de Pro|30 TB|25.000 créditos de Flow|Project Genie|YouTube Premium en países disponibles')
]),
S('ia','Google Veo','Video con IA de Google (incluido en los planes Google AI).',[
  P('AI Pro','Acceso a Veo desde Gemini y Flow|1.000 créditos mensuales de Flow|Incluye los beneficios de Google AI Pro'),
  P('AI Ultra','Mayor acceso a Veo|Desde 10.000 créditos mensuales de Flow|Incluye los beneficios de Google AI Ultra')
]),
S('ia','HeyGen','Videos con avatares y traducción con IA.',[
  P('Creator','600 créditos mensuales|Videos de hasta 30 min en 1080p|Sin marca de agua|Avatar 6 Turbo'),
  P('Pro','1.000 créditos mensuales|4K|Procesamiento más rápido|Avatar 6 Pro|Edición de guiones traducidos'),
  P('Business','1.500 créditos compartidos|Hasta 60 min en 4K|Trabajo en equipo|SSO y SCORM')
]),
S('ia','Grok','IA de xAI, conectada con X.',[
  P('Plus','Más uso de Grok que el plan gratis|Modelos Grok'),
  P('Premium','Todo lo de Plus|Más uso|Incluye beneficios de X Premium y Cursor Pro'),
  P('Super','Todo lo de Premium|Límites mucho más altos'),
  P('Ultra','El máximo nivel de uso|Pensado para uso intensivo')
]),
S('ia','Perplexity','Buscador con IA que cita fuentes.',[
  P('Pro','Búsquedas Pro ampliadas|Elección de modelos avanzados|Subida de archivos|Navegador Comet con Comet Plus'),
  P('Max','Todo lo de Pro|Límites mayores|Modelos más potentes|Acceso anticipado a novedades'),
  P('Education Pro','Beneficios Pro a precio reducido|Requiere verificación de estudiante o docente')
]),
S('ia','Suno','Creación de canciones con IA.',[
  P('Pro','Más créditos mensuales|Descargas|Derechos de uso comercial según sus términos|Generación prioritaria'),
  P('Premier','Todo lo de Pro|Muchos más créditos|Suno Studio')
]),
S('ia','DeepSeek','IA de chat y programación. El chat es gratis; se recarga saldo de API.',undefined,{recargas:SALDO('Saldo de API')}),
S('ia','Rita AI','Asistente que reúne varios modelos de IA.',[
  P('Pro','Más créditos que el plan gratis|Acceso a varios modelos de chat e imagen|Beneficios exactos a confirmar por WhatsApp')
]),
S('ia','Midjourney','Imágenes y video con IA.',[
  P('Basic','Tiempo rápido limitado cada mes|Uso comercial según sus términos'),
  P('Standard','Más tiempo rápido|Modo Relax ilimitado para imágenes'),
  P('Pro','Más tiempo rápido|Modo privado (Stealth)|Más generaciones simultáneas'),
  P('Mega','El doble de tiempo rápido que Pro|Todo lo de Pro')
]),
S('ia','Stable Diffusion','Imágenes con los modelos de Stability AI.',undefined,{recargas:SALDO('Créditos')}),
S('ia','Flux AI','Imágenes con los modelos FLUX.',undefined,{recargas:SALDO('Créditos')}),
S('ia','Runway','Video con IA.',[
  P('Standard','Créditos mensuales|Más modelos de video e imagen|Sin marca de agua|Escalado 4K'),
  P('Pro','Todo lo de Standard|Más créditos|Voz personalizada|Más almacenamiento'),
  P('Max','9.500 créditos mensuales|Exportación HDR y ProRes|500 GB')
]),
S('ia','Kling AI','Video e imagen con IA.',[
  P('Standard','Créditos mensuales|Sin marca de agua|Calidad superior'),
  P('Pro','Más créditos|Prioridad|Funciones avanzadas'),
  P('Premier','Muchos más créditos|Todo lo de Pro'),
  P('Ultra','El mayor volumen de créditos|Acceso anticipado a funciones')
]),
S('ia','Adobe Firefly','IA creativa de Adobe.',[
  P('Standard','Créditos generativos mensuales|Imagen, video y audio|Uso comercial'),
  P('Pro','Más créditos|Más generación de video|Incluye Adobe Express Premium'),
  P('Premium','El mayor número de créditos|Pensado para producción intensiva')
]),
S('ia','Ideogram','Imágenes con texto legible.',[
  P('Basic','Créditos mensuales|Descargas en mejor calidad'),
  P('Plus','Más créditos|Generación privada|Subida de imágenes'),
  P('Pro','Muchos más créditos|Generación por lotes')
]),
S('diseno apps','Recraft','Vectores, íconos e imágenes con IA.',[
  P('Pro','Créditos mensuales|Imágenes privadas|Derechos comerciales|Exportación vectorial')
]),
S('diseno apps','Looka','Logos e identidad de marca.',[
  P('Brand Kit','Archivos del logo|Kit de marca con plantillas'),
  P('Brand Kit Web','Todo lo de Brand Kit|Creación de sitio web')
]),
S('diseno apps','Designs.ai','Logos, videos, voces y diseños con IA.',[
  P('Basic','Herramientas de diseño|Exportaciones limitadas'),
  P('Pro','Más exportaciones|Videos, voces e imágenes|Más créditos de IA')
]),
S('diseno apps','Kittl','Diseño gráfico y estampados.',[
  P('Pro','Plantillas y recursos premium|Exportación vectorial|Licencia comercial|Créditos de IA'),
  P('Expert','Todo lo de Pro|Más créditos de IA|Licencia más amplia')
]),
S('diseno apps','Figma AI','Diseño de interfaces con IA.',[
  P('Collab','FigJam y Slides|Comentarios y colaboración|Créditos de IA'),
  P('Dev','Dev Mode para programadores|FigJam y Slides|Créditos de IA'),
  P('Full','Figma Design completo|Dev Mode, FigJam, Slides y Make|Más créditos de IA')
]),
S('diseno apps','Uizard','Prototipos de apps con IA.',[
  P('Pro','Más proyectos y pantallas|Más generaciones con IA|Exportación'),
  P('Business','Todo lo de Pro|Mayores límites|Funciones de marca y equipo')
]),

/* ===== DISEÑO Y APPS ===== */
S('diseno apps','CapCut','Edición de video.',[
  P('Standard','Solo celular|Sin marca de agua, hasta 1080p|Más plantillas y efectos|IA básica|Unos 100 GB'),
  P('Pro','Celular, PC y web|4K a 60 fps y HDR|Todas las plantillas premium|IA completa|1 TB'),
  P('Ultra','Todo lo de Pro|IA exclusiva|Muchos más créditos'),
  P('Teams','Edición premium|Espacio compartido|Administración de miembros')
]),
S('diseno apps','Canva','Diseño gráfico.',[
  P('Pro','1 persona|Plantillas y elementos premium|Quitar fondo y redimensionar|5 kits de marca|100 GB'),
  P('Business','Todo lo de Pro|100 kits de marca|Funciones de equipo|Más IA|500 GB'),
  P('Educación','Solo docentes y estudiantes verificados por Canva|Recursos premium para clases')
]),
S('diseno apps','Adobe Express','Diseños y videos rápidos.',[
  P('Premium','Plantillas y recursos premium|Quitar fondo|Kits de marca|Más créditos generativos|Más almacenamiento')
]),
S('apps','Acrobat','PDF de Adobe.',[
  P('Standard','Editar texto e imágenes|Convertir a Word, Excel y PowerPoint|Firmas electrónicas|Proteger con contraseña'),
  P('Pro','Todo lo de Standard|OCR de escaneos|Comparar documentos|Censurar información|Formularios avanzados')
]),
S('apps','Microsoft Office','Microsoft 365.',[
  P('365 Personal','1 persona, 5 dispositivos a la vez|Word, Excel, PowerPoint, Outlook y OneNote|Copilot estándar|1 TB'),
  P('365 Familia','Hasta 6 personas|Las mismas apps|Almacenamiento para el grupo|Copilot solo para el titular'),
  P('365 Premium','Todo lo de Familia|Más Copilot|Agentes Investigador y Analista')
]),

/* ===== VIDEO ===== */
S('streaming','Netflix','Series y películas.',[
  P('Estándar con anuncios','Full HD|2 pantallas a la vez|Con anuncios|Catálogo mayormente completo'),
  P('Estándar','Full HD|2 pantallas a la vez|Sin anuncios|Descargas en 2 dispositivos'),
  P('Premium','4K con HDR|4 pantallas a la vez|Audio espacial|Descargas en 6 dispositivos'),
  P('Miembro extra','Cuenta propia para alguien fuera del hogar|1 pantalla|Depende de un plan Estándar o Premium')
],G('Saldo para Netflix|La región debe coincidir con la de tu cuenta')),
S('streaming','Disney+','Disney, Pixar, Marvel, Star Wars y más.',[
  P('Estándar con anuncios','Full HD|2 pantallas|Con anuncios'),
  P('Estándar','Full HD|2 pantallas|Sin anuncios|Descargas'),
  P('Premium','4K y HDR|4 pantallas|Dolby Atmos|Descargas')
],G('Saldo para Disney+|Según la región')),
S('streaming','Prime Video','Series y películas de Amazon.',[
  P('Prime Video','Catálogo de Prime Video|Puede incluir anuncios según el país'),
  P('Prime Video Ultra','Sin anuncios|4K y audio mejorado|Disponible según el país'),
  P('Amazon Prime','Prime Video|Envíos con beneficios|Música y otros extras según el país')
],G('Tarjeta de Amazon|Sirve para Prime según la región')),
S('streaming','HBO Max','Series y estrenos de Warner y HBO.',[
  P('Básico con anuncios','Full HD|2 pantallas|Con anuncios'),
  P('Estándar','Full HD|2 pantallas|Descargas'),
  P('Premium','4K y Dolby Atmos|4 pantallas|Más descargas')
],G('Saldo para HBO Max|Según la región')),
S('streaming','Paramount+','Series, películas y deportes.',[
  P('Essential','Catálogo principal|Con anuncios'),
  P('Premium','Menos anuncios|4K en títulos seleccionados|Descargas|Contenido de SHOWTIME')
],G('Saldo para Paramount+|Según la región')),
S('streaming','Crunchyroll','Anime.',[
  P('Fan','Anime sin anuncios|1 pantalla'),
  P('Mega Fan','Sin anuncios|Varias pantallas|Descargas|Juegos'),
  P('Ultimate Fan','Más pantallas|Todo lo de Mega Fan|Beneficios extra en la tienda')
],G('Saldo o membresía de Crunchyroll|Según la región')),
S('streaming','ViX','Contenido en español.',[
  P('Premium','Series y películas originales|Deportes en vivo seleccionados|Catálogo ampliado')
],G('Saldo para ViX Premium|Según la región')),
S('streaming','Apple TV','Originales de Apple.',[
  P('Apple TV','Series y películas originales|4K HDR y Dolby Atmos|Compartir en familia|Sin anuncios en los originales')
]),
S('streaming','DAZN','Deportes en vivo.',[
  P('Estándar','Deportes en vivo y a demanda|El contenido cambia según el país'),
  P('Premium','Más eventos y competiciones|Según el país')
],G('Saldo para DAZN|Según la región')),
S('streaming','Twitch','Transmisiones en vivo.',[
  P('Suscripción a canal Nivel 1','Apoyo a un canal|Emotes e insignia del canal'),
  P('Turbo','Menos anuncios en Twitch|Insignia y emotes exclusivos|Más días de VOD')
],G('Saldo para Twitch|Suscripciones y Bits')),
S('streaming','Rakuten TV','Alquiler y compra de películas.',undefined,G('Saldo para Rakuten TV|Alquiler y compra según el país')),
S('streaming','Cinemark','Cine.',undefined,G('Saldo para entradas y confitería|Válida según el país')),
S('streaming','Ticketmaster','Entradas para eventos.',undefined,G('Saldo para entradas|Válida según el país')),

/* ===== MÚSICA Y VIDEO CON PLANES FAMILIARES ===== */
S('streaming','YouTube','YouTube Premium.',[
  ...fam('Videos sin anuncios|Descargas|Reproducción en segundo plano|Incluye YouTube Music Premium',{cupos:6}),
  P('Premium Lite','Menos anuncios en la mayoría de videos|No incluye YouTube Music Premium')
],{...F,...G('Tarjeta de Google Play|La región debe coincidir')}),
S('streaming','YouTube Music','Música de YouTube.',fam('Sin anuncios|Descargas|Reproducción en segundo plano',{duo:false}),F),
S('streaming','Spotify','Música y podcasts.',fam('Música sin anuncios|Descargas|Saltos ilimitados|Alta calidad de audio'),
  {...F,tarjetas:T([10,30,60]),infoTarjeta:['Saldo para Spotify Premium','Solo sirve para el plan Individual','La región debe coincidir']}),
S('streaming','Apple Music','Música de Apple.',fam('Sin anuncios|Audio sin pérdida y espacial|Descargas',{duo:false}),F),
S('streaming','Apple One','Paquete de servicios Apple.',[
  P('Individual','Apple Music, Apple TV, Arcade y 50 GB de iCloud+'),
  P('Familiar','Lo mismo para hasta 6 personas|200 GB de iCloud+'),
  P('Premier','Todo lo anterior|News+ y Fitness+ según el país|2 TB de iCloud+')
],F),
S('streaming','Deezer','Música.',fam('Sin anuncios|Descargas|Audio sin pérdida'),{...F,...G('Saldo para Deezer|Según la región')}),
S('streaming','Tidal','Música en alta fidelidad.',fam('Sin anuncios|Alta resolución|Descargas',{duo:false}),F),
S('streaming','Qobuz','Música en alta resolución.',fam('Audio de alta resolución|Descargas sin conexión|Contenido editorial'),F),
S('streaming','Anghami','Música árabe e internacional.',fam('Sin anuncios|Descargas|Mejor calidad de audio',{duo:false}),F)
];

/* ===== JUEGOS (sin meses) ===== */
const RECARGAS={
  'Valorant':'Valorant Points','Honkai: Star Rail':'Esquirlas Oníricas','Zenless Zone Zero':'Monocromos','Call of Duty: Mobile':'CP',
  'Brawl Stars':'Gemas','Clash of Clans':'Gemas','Pokémon GO':'Pokémonedas','Whiteout Survival':'Gemas','Last War: Survival':'Diamantes',
  'Wuthering Waves':'Lunitas','Delta Force':'Delta Coins','Marvel Rivals':'Lattice','Clash Royale':'Gemas','Blood Strike':'Oro',
  'Arena Breakout':'Bonos','Arknights: Endfield':'Moneda premium','Identity V':'Ecos','Rise of Kingdoms':'Gemas','Kingshot':'Gemas',
  'Neverness to Everness':'Moneda premium','Roblox':'Robux','Fortnite':'paVos','Minecraft':'Minecoins','Call of Duty':'Puntos COD',
  'Monopoly GO':'Dados y artículos','ARC Raiders':'Raider Tokens','Diablo IV':'Platino','Helldivers 2':'Supercréditos',
  'Path of Exile 2':'Puntos','ELDEN RING':'Artículos y contenido','Albion Online':'Oro','Final Fantasy XIV':'Crysta / tiempo de juego',
  'Old School RuneScape':'Bonds'
};
const CUENTAS=['Roblox','Fortnite','Minecraft','Valorant','GTA 5','League of Legends','Genshin Impact','Free Fire','PUBG Mobile','Wuthering Waves',
  'Honkai: Star Rail','Zenless Zone Zero','EA SPORTS FC','Steam','Call of Duty','Apex Legends','Pokémon GO','Forza Horizon 6','ARC Raiders'];
const TARJETAS=['Roblox','Fortnite','Minecraft','Call of Duty','Diablo IV','Steam'];

[...new Set([...Object.keys(RECARGAS),...CUENTAS])].forEach(j=>{
  const m=RECARGAS[j];
  CATALOGO.push(S('juegos',j,'Juego: '+[m&&'recargas',CUENTAS.includes(j)&&'cuentas',TARJETAS.includes(j)&&'tarjetas'].filter(Boolean).join(', ')+'.',undefined,{
    recargas:m&&['chico','mediano','grande'].map((t,i)=>({nombre:`${m}: paquete ${t}`,precio:(i+1)*1000,incluye:[`${m} para ${j}`,'Cantidad exacta a confirmar por WhatsApp','Necesitamos tu ID o datos de la cuenta']})),
    cuentas:CUENTAS.includes(j)?[{nombre:'Cuenta',precio:1000,incluye:[`Cuenta de ${j}`,'Nivel y contenido a confirmar por WhatsApp']}]:undefined,
    tarjetas:TARJETAS.includes(j)?T([10,20,25,50,100]):undefined,
    infoTarjeta:[`Saldo oficial para ${j}`,'La región y la plataforma deben coincidir']
  }));
});
