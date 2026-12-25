/* Descripciones de "Qué ofrece".
   'Plan':['introducción','beneficio|beneficio|beneficio']
   Un beneficio que empieza con ~ es personal y no se muestra en la modalidad Compartida.
   Una introducción que empieza con = no lleva adelante el nombre del servicio y del plan. */
const DESCRIPCIONES={
/* ===== INTELIGENCIA ARTIFICIAL ===== */
'ChatGPT':{
'Go':['ofrece un acceso ampliado a las funciones más usadas de la inteligencia artificial de OpenAI, pensado para quienes necesitan más que la versión gratuita a un costo menor.','Límites más altos en carga de archivos y análisis de datos.|Creación de imágenes ampliada.|Mayor memoria para recordar detalles de sus conversaciones.|Acceso a proyectos, tareas y GPT personalizados.|Puede mostrar anuncios y no incluye las herramientas avanzadas de Plus.'],
'Plus':['ofrece acceso ampliado y prioritario a las herramientas de inteligencia artificial de OpenAI, pensado para un uso diario más ágil y completo que la versión gratuita.','Acceso a modelos avanzados con mayor capacidad de razonamiento y mejores respuestas.|Límites de uso mucho más altos en mensajes, carga de archivos y análisis de datos.|Funciones multimodales completas, como generación de imágenes, modo de voz avanzado y búsqueda web integrada.|Acceso a GPTs personalizados y posibilidad de crear los propios.|Mayor velocidad y disponibilidad incluso en horarios de alta demanda.'],
'Pro 100':['ofrece un nivel de uso profesional de la inteligencia artificial de OpenAI, pensado para quienes trabajan con ella todos los días y superan los límites de Plus.','Todos los beneficios de Plus.|Alrededor de 5 veces el uso de Plus.|Razonamiento Pro para tareas complejas.|Mayor contexto para trabajar con textos y archivos extensos.|~USD 100 mensuales en créditos de API.'],
'Pro 200':['ofrece un uso intensivo de la inteligencia artificial de OpenAI, pensado para profesionales con proyectos exigentes y continuos.','Todos los beneficios de Pro 100.|Límites de uso superiores.|Modo Ultrafast en funciones seleccionadas.|Razonamiento Pro y contexto ampliado.|~USD 200 mensuales en créditos de API.'],
'Pro 500':['ofrece el mayor nivel de uso individual de OpenAI, pensado para usuarios avanzados que necesitan la máxima capacidad disponible.','Todos los beneficios de Pro 200.|El límite de uso individual más alto.|Razonamiento Pro para tareas de gran complejidad.|~USD 500 mensuales en créditos de API.']},
'Claude':{
'Pro':['ofrece acceso ampliado al asistente de inteligencia artificial de Anthropic, pensado para escribir, analizar y programar a diario.','Al menos 5 veces el uso del plan gratuito.|Acceso a más modelos, incluido Opus.|Claude Code para programar.|Proyectos ilimitados para organizar su trabajo.|Investigación y conexión con otras aplicaciones.'],
'Max':['ofrece un uso muy superior del asistente de Anthropic, pensado para quienes trabajan con Claude de forma frecuente.','Todos los beneficios de Pro.|5 veces el uso de Pro.|Respuestas más largas.|Prioridad en alta demanda y acceso anticipado a novedades.|~USD 100 mensuales en créditos de API.'],
'Ultra':['ofrece el nivel de uso individual más alto de Claude, pensado para jornadas extensas y proyectos de gran volumen.','Todos los beneficios de Max.|10 veces el uso semanal de Pro.|Sin límite de 5 horas en cuentas verificadas.|Acceso prioritario a nuevos modelos y funciones.|~USD 200 mensuales en créditos de API.']},
'Gemini':{
'Plus 400 GB':['ofrece más acceso a la inteligencia artificial de Google y espacio adicional, pensado para mejorar las tareas de todos los días.','El doble de uso que el plan gratuito.|Más acceso a modelos avanzados e investigación profunda.|Gemini integrado en Gmail.|200 créditos mensuales de Flow para crear videos.|~400 GB de almacenamiento para Gmail, Drive y Fotos.'],
'Pro 5 TB':['ofrece un acceso ampliado a los modelos de Google, pensado para estudiar, trabajar y crear con mayor capacidad.','4 veces el uso estándar.|Contexto de 1 millón de tokens para archivos extensos.|Gemini en Gmail, Documentos, Hojas de cálculo, Drive y Presentaciones.|1.000 créditos mensuales de Flow.|~5 TB de almacenamiento.'],
'Ultra 5x':['ofrece un acceso superior a la inteligencia artificial de Google, pensado para profesionales y creadores exigentes.','5 veces el uso de Pro.|Deep Think para razonamientos complejos.|10.000 créditos mensuales de Flow.|~20 TB de almacenamiento.|~YouTube Premium en países disponibles.'],
'Ultra 20x':['ofrece el máximo nivel de acceso a la inteligencia artificial de Google, pensado para uso intensivo.','20 veces el uso de Pro.|25.000 créditos mensuales de Flow.|Acceso a Project Genie.|~30 TB de almacenamiento.|~YouTube Premium en países disponibles.']},
'Google Veo':{
'AI Pro':['ofrece acceso al generador de video con inteligencia artificial de Google, pensado para crear clips a partir de textos e imágenes.','Uso de Veo desde Gemini y Flow.|1.000 créditos mensuales de Flow.|Creación de videos con audio.|Beneficios del plan Google AI Pro.'],
'AI Ultra':['ofrece el mayor acceso al generador de video de Google, pensado para creadores con alto volumen de producción.','Límites superiores en Veo.|Desde 10.000 créditos mensuales de Flow.|Creación de videos con audio.|Beneficios del plan Google AI Ultra.']},
'HeyGen':{
'Creator':['ofrece creación de videos con avatares y voces de inteligencia artificial, pensado para creadores individuales.','600 créditos mensuales.|Videos de hasta 30 minutos en 1080p.|Exportación sin marca de agua.|Avatar 6 Turbo.|Voces y traducción en más de 175 idiomas y dialectos.'],
'Pro':['ofrece mayor calidad y capacidad para producir videos con avatares, pensado para creadores con más volumen de trabajo.','1.000 créditos mensuales.|Exportación en 4K.|Procesamiento más rápido.|Avatar 6 Pro.|Edición de guiones traducidos.'],
'Business':['ofrece producción de videos con avatares para equipos, pensado para empresas que crean contenido en conjunto.','1.500 créditos compartidos.|Videos de hasta 60 minutos en 4K.|Espacio de trabajo en equipo.|Acceso con SSO y exportación SCORM para capacitaciones.']},
'Grok':{
'Plus':['ofrece más acceso a la inteligencia artificial de xAI, pensado para un uso cotidiano conectado con X.','Más uso que el plan gratuito.|Chat, voz y creación de imágenes.|Información actualizada desde X.|~Beneficios de X Premium al conectar la cuenta.'],
'Premium':['ofrece en una sola suscripción las herramientas de Grok, X y Cursor, pensado para quienes usan inteligencia artificial todos los días.','Todos los beneficios de Plus.|4 veces el uso de Plus.|Acceso a Grok Bot.|Beneficios de Cursor Pro para programar.|~Beneficios de X Premium.'],
'Super':['ofrece límites mucho más altos en Grok y Cursor, pensado para un uso profesional diario.','Todos los beneficios de Premium.|15 veces el uso de Plus.|Acceso prioritario a los modelos en horarios de alta demanda.|Mayor capacidad para Grok Bot.'],
'Ultra':['ofrece el máximo nivel de uso de Grok, pensado para usuarios avanzados y trabajos intensivos.','Todos los beneficios de Super.|50 veces el uso de Plus.|Acceso anticipado a nuevos productos y modelos.|Mayor capacidad para Grok Bot.']},
'Perplexity':{
'Pro':['ofrece un buscador con inteligencia artificial que responde citando sus fuentes, pensado para investigar con mayor profundidad.','Búsquedas Pro ampliadas.|Elección entre modelos avanzados.|Carga y análisis de archivos.|Respuestas con fuentes para verificar la información.|Navegador Comet con Comet Plus.'],
'Max':['ofrece el nivel más completo de Perplexity, pensado para profesionales que investigan de forma intensiva.','Todos los beneficios de Pro.|Límites de uso superiores.|Acceso a los modelos más potentes.|Acceso anticipado a novedades.'],
'Education Pro':['ofrece los beneficios de Pro para el ámbito educativo, pensado para estudiantes y docentes.','Funciones de Perplexity Pro a precio reducido.|Modo de aprendizaje para estudiar.|Respuestas con fuentes citadas.|Requiere verificación de estudiante o docente.']},
'Suno':{
'Pro':['ofrece creación de canciones con inteligencia artificial, pensado para quienes desean producir y publicar su música.','2.500 créditos mensuales.|Acceso a los modelos avanzados.|20 descargas de canciones por mes.|Derechos de uso comercial según sus términos.|Generación prioritaria y edición avanzada.'],
'Premier':['ofrece mayor volumen y control en la producción musical, pensado para creadores activos.','Todos los beneficios de Pro.|10.000 créditos mensuales.|60 descargas de canciones por mes.|Suno Studio para editar y producir por pistas.']},
'Rita AI':{
'Pro':['ofrece varios modelos de inteligencia artificial en un solo lugar, pensado para alternar entre herramientas sin contratar cada una.','Más créditos que el plan gratuito.|Acceso a distintos modelos de chat.|Creación de imágenes.|Beneficios exactos a confirmar por WhatsApp.']},
'Midjourney':{
'Basic':['ofrece creación de imágenes y videos artísticos con inteligencia artificial, pensado para comenzar o para un uso ocasional.','Alrededor de 3,3 horas de generación rápida por mes.|Hasta 3 imágenes en proceso a la vez.|Uso comercial según sus términos.|Imágenes de alta calidad artística.'],
'Standard':['ofrece mayor capacidad para crear imágenes, pensado para un uso frecuente.','15 horas de generación rápida por mes.|Modo Relax ilimitado para imágenes.|Video en SD y HD.|Uso comercial según sus términos.'],
'Pro':['ofrece creación profesional con mayor privacidad, pensado para diseñadores y trabajos con clientes.','30 horas de generación rápida por mes.|Modo privado (Stealth).|Hasta 12 imágenes en proceso a la vez.|Modo Relax ilimitado para imágenes y video en SD.'],
'Mega':['ofrece la mayor capacidad de Midjourney, pensado para producción a gran escala.','Todos los beneficios de Pro.|60 horas de generación rápida por mes, el doble que Pro.|Hasta 12 videos en proceso a la vez.|Modo privado (Stealth).']},
'Runway':{
'Standard':['ofrece creación y edición de video con inteligencia artificial, pensado para creadores que inician sus proyectos.','625 créditos mensuales.|Más modelos de video e imagen.|Exportación sin marca de agua.|Escalado a 4K.'],
'Pro':['ofrece más capacidad y herramientas de video, pensado para creadores con mayor producción.','Todos los beneficios de Standard.|2.250 créditos mensuales.|Voces personalizadas.|~500 GB de almacenamiento.'],
'Max':['ofrece el mayor volumen individual de Runway, pensado para producción constante y profesional.','Todos los beneficios de Pro.|9.500 créditos mensuales.|Exportación HDR y ProRes.|Los créditos sin usar se conservan un mes más.|~500 GB de almacenamiento.']},
'Kling AI':{
'Standard':['ofrece generación de videos e imágenes con inteligencia artificial, pensado para comenzar a crear contenido.','660 créditos mensuales.|Videos sin marca de agua.|Calidad superior a la versión gratuita.|Creación a partir de textos e imágenes.'],
'Pro':['ofrece más capacidad para generar videos, pensado para quienes publican contenido con regularidad.','3.000 créditos mensuales.|Procesamiento prioritario.|Funciones avanzadas.|Acceso prioritario a novedades.'],
'Premier':['ofrece un alto volumen de generación de video, pensado para producción profesional.','Todos los beneficios de Pro.|Desde 8.000 créditos mensuales.|Mayor prioridad de procesamiento.|Acceso prioritario a novedades.'],
'Ultra':['ofrece el mayor nivel de Kling AI, pensado para estudios y creadores con producción intensiva.','Todos los beneficios de Premier.|El mayor volumen de créditos.|Acceso anticipado a funciones.|Máxima capacidad de creación.']},
'Adobe Firefly':{
'Standard':['ofrece las herramientas creativas de inteligencia artificial de Adobe, pensado para generar contenido propio.','Créditos generativos mensuales.|Creación de imágenes, video y audio.|Uso comercial del contenido.|Edición asistida por inteligencia artificial.'],
'Pro':['ofrece más capacidad creativa, pensado para quienes producen imágenes y videos con frecuencia.','Más créditos generativos.|Mayor generación de video.|Adobe Express Premium incluido.|Uso comercial del contenido.'],
'Premium':['ofrece el nivel más alto de Firefly, pensado para producción intensiva.','El mayor número de créditos generativos.|Alta capacidad de generación de video.|Creación de imágenes y audio.|Uso comercial del contenido.']},
'Ideogram':{
'Basic':['ofrece creación de imágenes con textos legibles, pensado para carteles, logos y publicaciones.','Créditos mensuales.|Descargas en mejor calidad.|Textos claros dentro de las imágenes.|Variedad de estilos visuales.'],
'Plus':['ofrece mayor capacidad y privacidad para crear imágenes, pensado para un uso frecuente.','Más créditos mensuales.|Generación privada.|Carga de imágenes propias.|Textos claros dentro de las imágenes.'],
'Pro':['ofrece creación de imágenes a mayor escala, pensado para diseñadores y negocios.','Muchos más créditos mensuales.|Generación por lotes.|Generación privada.|Carga de imágenes propias.']},
/* ===== DISEÑO Y APLICACIONES ===== */
'Recraft':{
'Pro':['ofrece creación de vectores, íconos e imágenes con inteligencia artificial, pensado para diseñadores y marcas.','Créditos mensuales.|Imágenes privadas.|Derechos comerciales.|Exportación vectorial.|Estilos coherentes para todo un proyecto.']},
'Looka':{
'Brand Kit':['ofrece un logo y una identidad visual completa, pensado para emprendimientos y marcas nuevas.','Archivos del logo listos para usar.|Kit de marca con colores y tipografías.|Plantillas para redes, tarjetas y papelería.|Diseño coherente en todos sus materiales.'],
'Brand Kit Web':['ofrece identidad visual y presencia en internet, pensado para lanzar una marca de forma completa.','Todos los beneficios de Brand Kit.|Creación de sitio web.|Logo y colores aplicados al sitio.|Plantillas para sus materiales.']},
'Designs.ai':{
'Basic':['ofrece herramientas de diseño con inteligencia artificial, pensado para crear contenido sencillo.','Creación de logos y diseños.|Plantillas editables.|Exportaciones limitadas.|Uso desde el navegador.'],
'Pro':['ofrece un conjunto más amplio de herramientas creativas, pensado para producir contenido con frecuencia.','Más exportaciones.|Creación de videos, voces e imágenes.|Más créditos de inteligencia artificial.|Logos y diseños editables.']},
'Kittl':{
'Pro':['ofrece diseño gráfico profesional desde el navegador, pensado para logos, estampados y productos.','Plantillas y recursos premium.|Exportación vectorial.|Licencia comercial.|Créditos de inteligencia artificial.|Efectos avanzados para textos.'],
'Expert':['ofrece mayor capacidad y una licencia más amplia, pensado para diseñadores que venden sus creaciones.','Todos los beneficios de Pro.|Más créditos de inteligencia artificial.|Licencia comercial más amplia.|Recursos premium y exportación vectorial.']},
'Figma AI':{
'Collab':['ofrece herramientas para trabajar ideas en equipo, pensado para quienes participan de un proyecto sin diseñar pantallas.','FigJam para pizarras y lluvia de ideas.|Figma Slides para presentaciones.|Comentarios y colaboración en tiempo real.|Créditos de inteligencia artificial.'],
'Dev':['ofrece herramientas para llevar los diseños al código, pensado para programadores.','Dev Mode para inspeccionar diseños.|Medidas, estilos y código de cada elemento.|FigJam y Figma Slides.|Créditos de inteligencia artificial.'],
'Full':['ofrece el conjunto completo de Figma, pensado para diseñadores de interfaces y productos digitales.','Figma Design completo.|Dev Mode, FigJam y Figma Slides.|Figma Make para crear prototipos con inteligencia artificial.|Más créditos de inteligencia artificial.']},
'Uizard':{
'Pro':['ofrece creación de prototipos de aplicaciones y sitios con inteligencia artificial, pensado para diseñar sin conocimientos previos.','Más proyectos y pantallas.|Más generaciones con inteligencia artificial.|Exportación de diseños.|Plantillas editables.'],
'Business':['ofrece prototipos con mayores límites, pensado para equipos y empresas.','Todos los beneficios de Pro.|Límites superiores.|Funciones de marca.|Herramientas para trabajar en equipo.']},
'CapCut':{
'Standard':['ofrece edición de video sencilla desde el celular, pensado para publicaciones en redes sociales.','Uso exclusivo en celular.|Exportación sin marca de agua hasta 1080p.|Más plantillas y efectos.|Herramientas básicas de inteligencia artificial.|~Almacenamiento en la nube.'],
'Pro':['ofrece edición de video completa en todos sus dispositivos, pensado para creadores de contenido.','Uso en celular, computadora y web.|Exportación en 4K a 60 fps y HDR.|Todas las plantillas y los efectos premium.|Herramientas completas de inteligencia artificial.|~1 TB de almacenamiento en la nube.'],
'Ultra':['ofrece el nivel más alto de CapCut, pensado para quienes crean con inteligencia artificial todos los días.','Todos los beneficios de Pro.|Funciones exclusivas de inteligencia artificial.|Muchos más créditos mensuales.|~1 TB de almacenamiento en la nube.'],
'Teams':['ofrece edición de video colaborativa, pensado para equipos y agencias.','Funciones premium de edición.|Espacio de trabajo compartido.|Kit de marca.|Administración de miembros.']},
'Canva':{
'Pro':['ofrece diseño gráfico con recursos premium, pensado para emprendedores, creadores y profesionales.','Plantillas, fotos y elementos premium.|Quitar fondos y redimensionar diseños.|5 kits de marca.|Programación de publicaciones en redes.|Plan para 1 persona.|~100 GB de almacenamiento.'],
'Business':['ofrece diseño y gestión de marca a mayor escala, pensado para negocios y equipos.','Todos los beneficios de Pro.|100 kits de marca.|Funciones de equipo y aprobaciones.|Mayor uso de inteligencia artificial.|~500 GB de almacenamiento.'],
'Educación':['ofrece recursos de diseño para la enseñanza, pensado para docentes y estudiantes.','Plantillas y elementos premium para clases.|Presentaciones, fichas y trabajos prácticos.|Colaboración en el aula.|Solo para docentes y estudiantes verificados por Canva.']},
'Adobe Express':{
'Premium':['ofrece creación rápida de diseños y videos, pensado para redes sociales, volantes y presentaciones.','Plantillas y recursos premium.|Quitar fondos en un clic.|Kits de marca.|Más créditos generativos.|~Más almacenamiento.']},
'Acrobat':{
'Standard':['ofrece las herramientas esenciales de Adobe para trabajar con PDF, pensado para tareas de oficina y estudio.','Edición de textos e imágenes.|Conversión a Word, Excel y PowerPoint.|Firmas electrónicas.|Protección con contraseña.'],
'Pro':['ofrece el conjunto completo de herramientas PDF de Adobe, pensado para un uso profesional.','Todos los beneficios de Standard.|Reconocimiento de texto (OCR) en escaneos.|Comparación de documentos.|Censura de información confidencial.|Formularios avanzados.']},
'Microsoft Office':{
'365 Personal':['=Microsoft 365 Personal ofrece las aplicaciones de Office siempre actualizadas, pensado para el uso individual en el trabajo, el estudio y el hogar.','Word, Excel, PowerPoint, Outlook y OneNote.|Uso en 5 dispositivos a la vez.|Copilot estándar integrado.|Plan para 1 persona.|~1 TB de almacenamiento en OneDrive.'],
'365 Familia':['=Microsoft 365 Familia ofrece las aplicaciones de Office para todo el grupo familiar, pensado para compartir una sola suscripción.','Hasta 6 personas.|Word, Excel, PowerPoint, Outlook y OneNote.|Uso en varios dispositivos.|Copilot solo para el titular.|~Almacenamiento en OneDrive para el grupo.'],
'365 Premium':['=Microsoft 365 Premium ofrece las aplicaciones de Office con el mayor uso de inteligencia artificial, pensado para quienes buscan más productividad.','Todos los beneficios de Familia.|Mayor uso de Copilot.|Agentes Investigador y Analista.|Funciones de inteligencia artificial solo para el titular.']},
/* ===== STREAMING ===== */
'Netflix':{
'Estándar':['ofrece series, películas y documentales sin interrupciones, pensado para verlos en el hogar con buena calidad.','Calidad Full HD.|2 pantallas a la vez.|Sin anuncios.|Descargas en 2 dispositivos.|Catálogo de series, películas y juegos.'],
'Premium':['ofrece la mejor experiencia de Netflix, pensado para hogares con varios usuarios y pantallas 4K.','Calidad 4K con HDR.|4 pantallas a la vez.|Audio espacial.|Descargas en 6 dispositivos.|Sin anuncios.'],
'Extra':['ofrece una cuenta propia de Netflix para una persona que vive fuera del hogar del titular.','Cuenta y contraseña propias.|1 pantalla a la vez.|Acceso al catálogo de Netflix.|Depende de un plan Estándar o Premium activo.']},
'Disney+':{
'Estándar con anuncios':['ofrece el contenido de Disney, Pixar, Marvel, Star Wars y National Geographic a un costo menor.','Calidad Full HD.|2 pantallas a la vez.|Series, películas y estrenos originales.|Incluye anuncios.'],
'Estándar':['ofrece el contenido de Disney, Pixar, Marvel, Star Wars y National Geographic, pensado para disfrutar en familia.','Calidad Full HD.|2 pantallas a la vez.|Series y películas sin anuncios.|Descargas para ver sin conexión.'],
'Premium':['ofrece la experiencia más completa de Disney+, pensado para hogares con varias pantallas.','Calidad 4K y HDR.|4 pantallas a la vez.|Sonido Dolby Atmos.|Descargas para ver sin conexión.|Series y películas sin anuncios.']},
'Prime Video':{
'Prime Video':['=Prime Video ofrece series, películas y producciones originales de Amazon, pensado para ver en cualquier dispositivo.','Catálogo de Prime Video.|Series y películas originales.|Descargas para ver sin conexión.|Puede incluir anuncios según el país.'],
'Prime Video Ultra':['=Prime Video Ultra ofrece una experiencia superior del catálogo de Amazon, pensado para quienes buscan mejor imagen y sonido.','Catálogo de Prime Video.|Sin anuncios.|Calidad 4K y audio mejorado.|Disponible según el país.'],
'Amazon Prime':['=Amazon Prime ofrece entretenimiento y beneficios de compra en una sola membresía, pensado para clientes de Amazon.','Acceso a Prime Video.|~Beneficios en envíos de Amazon.|Música y otros extras según el país.|Series y películas originales.']},
'HBO Max':{
'Básico con anuncios':['ofrece series y películas de HBO, Warner y DC a un costo menor.','Calidad Full HD.|2 pantallas a la vez.|Series originales y estrenos.|Incluye anuncios.'],
'Estándar':['ofrece series y estrenos de HBO, Warner y DC, pensado para verlos con mayor comodidad.','Calidad Full HD.|2 pantallas a la vez.|Hasta 30 descargas para ver sin conexión.|Series originales y estrenos de cine.'],
'Premium':['ofrece la mejor calidad de HBO Max, pensado para hogares con varias pantallas.','Calidad 4K y Dolby Atmos en títulos seleccionados.|4 pantallas a la vez.|Hasta 100 descargas para ver sin conexión.|Series originales y estrenos de cine.']},
'Paramount+':{
'Essential':['ofrece series, películas y producciones originales de Paramount a un costo menor.','Catálogo principal.|Series originales.|Contenido infantil y familiar.|Incluye anuncios.'],
'Premium':['ofrece el catálogo más completo de Paramount+, pensado para quienes buscan más calidad y contenido.','Menos anuncios.|Calidad 4K en títulos seleccionados.|Descargas para ver sin conexión.|Contenido de SHOWTIME.']},
'Crunchyroll':{
'Fan':['ofrece el catálogo de anime de Crunchyroll sin interrupciones, pensado para un solo usuario.','Anime sin anuncios.|1 pantalla a la vez.|Episodios nuevos poco después de su estreno en Japón.|Series subtituladas y dobladas.'],
'Mega Fan':['ofrece más pantallas y anime para llevar, pensado para verdaderos seguidores.','Todos los beneficios de Fan.|Hasta 4 pantallas a la vez.|Descargas para ver sin conexión.|Juegos de Crunchyroll Game Vault.'],
'Ultimate Fan':['ofrece el nivel más completo de Crunchyroll, pensado para familias y grandes seguidores del anime.','Todos los beneficios de Mega Fan.|Hasta 6 pantallas a la vez.|~Beneficios extra en la tienda.|Descargas y juegos incluidos.']},
'ViX':{
'Premium':['ofrece entretenimiento en español, pensado para quienes disfrutan de novelas, series y deportes.','Series y películas originales.|Deportes en vivo seleccionados.|Catálogo ampliado respecto de la versión gratuita.|Novelas y contenido exclusivo.']},
'Apple TV':{
'Apple TV':['=Apple TV ofrece series y películas originales de Apple, pensado para quienes buscan producciones de alta calidad.','Series y películas originales.|Calidad 4K HDR y Dolby Atmos.|Originales sin anuncios.|Posibilidad de compartir en familia.']},
'DAZN':{
'Estándar':['ofrece deportes en vivo y a demanda, pensado para seguir las competiciones desde cualquier dispositivo.','Eventos deportivos en vivo.|Repeticiones y resúmenes.|Contenido original sobre deportes.|La programación cambia según el país.'],
'Premium':['ofrece una cobertura deportiva más amplia, pensado para quienes no quieren perderse los eventos principales.','Más eventos y competiciones.|Transmisiones en vivo.|Repeticiones y resúmenes.|La programación cambia según el país.']},
'Twitch':{
'Suscripción a canal Nivel 1':['=La suscripción de Nivel 1 en Twitch permite apoyar a un canal y acceder a sus beneficios exclusivos.','Apoyo directo a un canal a elección.|Emotes exclusivos del canal.|Insignia de suscriptor en el chat.|Beneficios adicionales según cada canal.'],
'Turbo':['ofrece una experiencia más fluida en toda la plataforma, pensado para quienes ven muchos canales.','Menos anuncios en Twitch.|Insignia y emotes exclusivos.|Más días de almacenamiento de transmisiones.|Válido en toda la plataforma.']},
'Apple One':{
'Individual':['ofrece los principales servicios de Apple en una sola suscripción, pensado para una persona.','Apple Music.|Apple TV.|Apple Arcade.|50 GB de iCloud+.'],
'Familiar':['ofrece los principales servicios de Apple para compartir, pensado para el grupo familiar.','Apple Music, Apple TV y Apple Arcade.|Hasta 6 personas.|Cada integrante usa su propia cuenta.|200 GB de iCloud+.'],
'Premier':['ofrece el paquete más completo de Apple, pensado para familias que usan todos sus servicios.','Todos los beneficios del plan Familiar.|News+ y Fitness+ según el país.|Apple Music, Apple TV y Apple Arcade.|2 TB de iCloud+.']},
'YouTube':{
'Premium Lite':['=YouTube Premium Lite ofrece una forma más económica de ver YouTube con menos interrupciones.','Menos anuncios en la mayoría de los videos.|Uso en celular, computadora y TV.|Puede mostrar anuncios en contenido musical.|No incluye YouTube Music Premium.']}
};

/* Servicios con planes Individual, Compartido, Dúo y Familiar */
Object.entries({
'YouTube':['YouTube Premium','videos sin interrupciones','Videos sin anuncios.|Descargas para ver sin conexión.|Reproducción en segundo plano.|YouTube Music Premium incluido.'],
'YouTube Music':['YouTube Music Premium','música, videoclips y presentaciones en vivo','Música sin anuncios.|Descargas para escuchar sin conexión.|Reproducción en segundo plano.'],
'Spotify':['Spotify Premium','música y podcasts','Música sin anuncios.|Descargas para escuchar sin conexión.|Saltos ilimitados.|Alta calidad de audio.'],
'Apple Music':['Apple Music','el catálogo musical de Apple','Música sin anuncios.|Audio sin pérdida y audio espacial.|Descargas para escuchar sin conexión.'],
'Deezer':['Deezer','música y podcasts','Música sin anuncios.|Audio sin pérdida.|Descargas para escuchar sin conexión.'],
'Tidal':['Tidal','música en alta fidelidad','Música sin anuncios.|Audio de alta resolución.|Descargas para escuchar sin conexión.'],
'Qobuz':['Qobuz','música en alta resolución','Audio de alta resolución.|Descargas para escuchar sin conexión.|Contenido editorial sobre artistas y discos.'],
'Anghami':['Anghami','música árabe e internacional','Música sin anuncios.|Mejor calidad de audio.|Descargas para escuchar sin conexión.']
}).forEach(([servicio,[n,que,b]])=>{
  DESCRIPCIONES[servicio]={...DESCRIPCIONES[servicio],
    'Individual original':[`=${n} Individual ofrece ${que}, pensado para una sola persona con cuenta propia.`,b+'|Cuenta individual propia.'],
    'Individual compartido':[`=${n} Individual compartido ofrece ${que} con un perfil propio dentro de un plan familiar, a un costo menor.`,b+'|Perfil propio dentro de un plan familiar.|El proveedor puede exigir vivir en la misma casa.'],
    'Dúo':[`=${n} Dúo ofrece ${que}, pensado para dos personas.`,b+'|Plan privado para un máximo de 2 personas.|Cada una usa su propia cuenta.'],
    'Familiar':[`=${n} Familiar ofrece ${que}, pensado para todo el grupo familiar.`,b+'|Plan exclusivo para el cliente.|Hasta 6 cuentas.']
  };
});

/* Arma la descripción del producto elegido */
function describir(p,s,seccion){
  const nombre=p.id.split('|')[1],punto=t=>/[.!?]$/.test(t)?t:t+'.';
  if(seccion==='planes'){
    const d=DESCRIPCIONES[s.nombre]?.[nombre];
    if(!d)return null;
    const lista=d[1].split('|').filter(x=>p.tipo!=='Compartida'||x[0]!=='~').map(x=>x.replace('~',''));
    return {intro:(d[0][0]==='='?d[0].slice(1):`${s.nombre} ${nombre} ${d[0]}`)+' Incluye:',incluye:lista};
  }
  const extra=p.incluye.map(punto);
  if(seccion==='tarjetas')return {
    intro:`La tarjeta de regalo de ${s.nombre} por ${p.medida} permite cargar saldo en la cuenta que usted elija, pensada para uso propio o para regalar. Incluye:`,
    incluye:[`Importe de ${p.medida}.`,'Código digital para canjear.',...extra]};
  if(seccion==='cuentas')return {
    intro:`La cuenta de ${s.nombre} permite comenzar a jugar con un perfil ya creado, sin empezar desde cero. Incluye:`,
    incluye:[...extra,'Datos de acceso para ingresar al juego.','Asistencia por WhatsApp ante cualquier consulta.']};
  const juego=s.cat.includes('juegos');
  return {
    intro:juego?`Esta recarga de ${s.nombre} suma contenido directamente en su cuenta, pensada para mejorar su experiencia de juego. Incluye:`
      :`Esta recarga de ${s.nombre} acredita saldo en su cuenta, pensada para pagar solo por lo que utiliza. Incluye:`,
    incluye:[...extra.map(x=>x.replace('Necesitamos tu ID','Se requiere su ID').replace('en tu cuenta','en su cuenta').replace('que uses','que utilice')),juego?'Se conserva el progreso de su cuenta.':'Sin suscripción mensual.']};
}
