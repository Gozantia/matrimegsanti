# Especificaciones Maestras — Sitio Web de Boda (Megan & Santi)

> **Estado del documento:** Especificación Maestra v2 (Actualizada con el contenido real del Google Doc)  
> **Repositorio objetivo:** GitHub (`matrimegsanti`)  
> **Despliegue:** Vercel  
> **CMS:** Sanity (v3)  
> **Fecha límite de RSVP:** 1 de abril *(confirmar año del evento: en 2027 el 5 de junio cae sábado)*

---

## 1. Visión General del Proyecto

Sitio web informativo, bilingüe y editable para la boda de **Megan y Santiago** en **Medellín, Colombia** (`Casa Prado, Prado Centro`). Está diseñado con tres pilares técnicos principales:

1. **Experiencia bilingüe inteligente (ES / EN):** Detección automática por ubicación del invitado (Colombia en español; Australia, Reino Unido, Irlanda, Asia y resto del mundo en inglés), con cambio manual disponible en todo momento.
2. **Contenido 100% administrable (Sanity CMS):** Estructurado para aprender y practicar modelado de datos, contenido localizado (`es`/`en`), listas estructuradas y publicación en Sanity.
3. **Confirmación de asistencia (RSVP) conectada a Google Sheets:** Formulario donde cada invitado confirma su asistencia y puede agregar a su(s) acompañante(s), sincronizando las respuestas en tiempo real con una hoja de cálculo de Google.

---

## 2. Stack Tecnológico Recomendado

| Capa | Tecnología | Justificación |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) + TypeScript | Integración nativa con Vercel, soporte para Edge Middleware (geo-IP) y rutas API seguras para Google Sheets. |
| **Estilos** | Tailwind CSS | Desarrollo rápido, responsivo (mobile-first) y fácil de mantener. |
| **CMS** | Sanity v3 (`next-sanity`) | Permite embeber Sanity Studio directamente en `/studio` dentro del mismo proyecto para practicar sin mantener dos repositorios. |
| **Animación** | Framer Motion / GSAP o Lottie (`lottie-react`) | Ideal para animar los vectores de bienvenida (SVG o JSON) con control de reproducción y fluidez. |
| **Base de respuestas RSVP** | Google Sheets API (Service Account) o Google Apps Script | Centraliza confirmados y acompañantes en Google Sheets sin costo adicional de base de datos. |
| **Hosting & CI/CD** | GitHub + Vercel | Despliegues automáticos en cada `push` y previews por rama. |

---

## 3. Requerimientos Funcionales

### 3.1. Intro con Animación de Vectores
- **Comportamiento:** Al ingresar al sitio, se presenta una animación de bienvenida basada en los vectores diseñados por los novios.
- **Controles de UX:**
  - Botón discreto **"Saltar intro / Skip"** visible desde el inicio.
  - Guardar estado en `sessionStorage` para no repetir la animación completa si el invitado recarga la página o vuelve desde otra sección durante la misma visita.
- **Activos pendientes:**
  - `[PENDIENTE]` Exportar los vectores desde Google Drive en formato **SVG limpio** (preferido para animar por código) o **Lottie JSON** (si proviene de After Effects/Rive).

### 3.2. Multi-idioma y Geolocalización (ES / EN)
- **Idiomas soportados:** Español (`es`) e Inglés (`en`).
- **Detección automática (Edge Middleware en Vercel):**
  - Leer la cabecera `x-vercel-ip-country` en la primera visita (si no hay cookie de preferencia):
    - `CO` (y opcionalmente otros países hispanohablantes) → `/es`
    - `AU`, `GB`, `IE`, países de Asia y resto del mundo → `/en`
  - Respaldo mediante `Accept-Language` del navegador para entorno local.
- **Selector manual:**
  - Switch `ES | EN` siempre visible en la barra de navegación.
  - Persistir la elección manual en una cookie (`NEXT_LOCALE`).

### 3.3. Arquitectura de Contenido (Extraído del Google Doc)

> [!NOTE]
> El Google Doc original está redactado en inglés y pensado especialmente para viajeros internacionales. Para la versión en español (`/es`), los textos principales de la boda se traducirán y las secciones de viaje pueden mostrarse resumidas o adaptadas en Sanity.

#### A. Portada / Invitación (`The Invite`)
- **Título:** Megan & Santiago (junto con sus familias) invitan a celebrar su unión.
- **Fecha y hora:** Sábado 5 de junio *(confirmar año)* — **4:00 PM** Ceremonia seguida de recepción.
- **Lugar:** **Casa Prado**, Prado Centro, Medellín.
- **Transporte / Parqueadero:** Se recomienda llegar en Uber/Taxi. Hay parqueadero en calle alrededor del lugar *(por confirmar: detalle de vigilante)*.
- **Código de vestimenta y clima:** **Tropical chic** (colorido, floral, estampado, con elegancia). Temperatura promedio 20–29 °C con probabilidad de lluvia. Incluir **galería de inspiración de vestimenta** (*Dress Code Inspiration*).
- **Regalos (*Wishing well*):** *"Your presence is our present"*. Habrá un buzón/lluvia de sobres (*wishing well*) en la recepción para quienes deseen contribuir.
- **Contacto directo:**
  - Megan (WhatsApp): `@meganjallman` (`+61 403 787 023`)
  - Santiago (WhatsApp): `@gozantia` (`+57 319 5250058`)

#### B. Cronograma de Eventos (`The Wedding — Important Dates`)
- **Fin de semana anterior (29/30 de mayo):** Despedidas (*Hens / Bucks* — por confirmar).
- **Semana anterior:** Actividades grupales para quienes estén en la ciudad (walking tour, clase de baile, caminata/hike, etc.).
- **Sábado 5 de junio:** ¡La boda! (4:00 PM).
- **Domingo 6 de junio:** Día de recuperación (*Recovery*).
- **Semana siguiente:** Posible viaje fuera de la ciudad según interés y fechas de viaje (por definir).

#### C. Guía para Viajeros Internacionales (`International Travellers`)
Dado su volumen, se recomienda organizarla como una página dedicada (`/travel` o pestañas/acordeones) para no saturar la portada:
1. **Vuelos (`Flights`):**
   - Agencia recomendada (AU → CO): [Dua Travel](https://explorar.duatravel.co/) y [Google Flights](https://www.google.com/travel/flights).
   - Destino: Aeropuerto Internacional José María Córdova (**MDE**) en Medellín (o vía Bogotá **BOG** + vuelo de ~1 h).
   - Rutas desde Australia (vía Santiago de Chile **SCL** con QANTAS/LATAM/JetSmart/Avianca/Copa, o vía EE. UU.) y desde Europa (Londres, Madrid directo con Air Europa, Dublín).
2. **Visas y Requisitos de Entrada (`Visas & Entry`):**
   - 90 días sin visa para ciudadanos de Australia, Irlanda y Reino Unido (pasaporte con >6 meses de vigencia, tiquete de salida, dirección de estadía, contacto).
   - Tránsito por EE. UU.: requiere **ESTA** ([esta.cbp.dhs.gov/esta](https://esta.cbp.dhs.gov/esta)).
   - Recomendación de fotografiar el sello de entrada a Colombia (necesario para hoteles/retenes).
   - Seguro de viaje, eSIM ([Airalo](https://www.airalo.com/)) y enlaces oficiales de viaje (Smartraveller AU, DFA IE, GOV.UK).
3. **Transporte desde el Aeropuerto (`Airport Transport`):**
   - Efectivo en cajeros (nivel 1 sobre llegadas internacionales en MDE).
   - **Taxis oficiales del aeropuerto** (blancos con franja azul, tarifa fija ~$132,000 COP a feb 2026) y **Bus oficial a San Diego Mall** (~$20,000 COP). *(Transporte pre-reservado: por definir).*
4. **Alojamiento (`Where to Stay`):**
   - Referencia de ubicación de los novios: [Conjunto Residencial Providencia](http://maps.app.goo.gl/N3uWNeGyuBaNMt7f8?g_st=ia) en Laureles.
   - Zonas sugeridas: **Laureles - Estadio** (tranquilo, evitar vías principales como La 70 y Av. San Juan), **El Poblado** (turístico, más alejado del centro, precaución nocturna), **El Centro** (cerca de Casa Prado).
   - Plataformas: Airbnb, Booking.com o reserva directa. *(Pendiente completar: zonas a evitar).*
5. **Qué hacer y dónde comer (`Planning Your Trip`):**
   - Listas de Google Maps: [Restaurants & Cafes](https://maps.app.goo.gl/84bexza313Q19Re38), [Medellin Places & Activities](https://maps.app.goo.gl/4nZ2Ksw5DRkazZJ9A), [Exploring Colombia](https://maps.app.goo.gl/puaqcMTqWdLJRe1e8).
   - Tours e historia: Comuna 13 ([GuruWalk](https://www.guruwalk.com/medellin)), [Museo Casa de la Memoria](https://www.museocasadelamemoria.gov.co/), [Museo de Antioquia](https://museodeantioquia.co/).
   - Baile: [Son Havana](https://www.instagram.com/sonhavana/), [Dancefree](https://www.instagram.com/dancefreeco/), [Tibirí](https://www.instagram.com/tibiribar/), [Social Club](https://www.instagram.com/socialclubacademia/).
   - Restaurantes favoritos: Café Zorba, Home, Crepes & Waffles, Talía, Mamasita, Pletórico Café, Romero, Las Veganas, La Miguería.
   - Aventura y escapadas: Parapente, caminatas (El Volador, Tres Cruces, Picacho), Santa Elena, Santa Fe de Antioquia, Guatapé y El Peñol.
6. **Seguridad e Idioma (`Safety & Language`):**
   - Consejos prácticos ("no dar papaya", caminatas en grupo de mañana, no aceptar bebidas de extraños, usar Metro/Uber en lugar de taxis de calle) + mini guía de frases útiles en español.

### 3.4. Sistema RSVP con Acompañantes + Google Sheets
- **Fecha límite visible:** 1 de abril.
- **Flujo del formulario:**
  1. **Invitado titular:** Nombre completo, correo electrónico, WhatsApp/teléfono, confirmación (`Sí asistiré` / `No podré asistir`), restricciones alimentarias/alergias.
  2. **Acompañantes dinámicos:** Botón **"+ Agregar acompañante"** para añadir 1 o más acompañantes (Nombre completo, restricciones alimentarias/alergias, nota opcional).
  3. **Extras opcionales:** Evento(s) a los que asiste (Boda / Recovery / Actividades semana previa), mensaje para los novios.
- **Integración con Google Sheets:**
  - Envío desde el navegador a `POST /api/rsvp` (Next.js) — nunca exponer credenciales de Google en el cliente.
  - **Estructura recomendada (1 fila por persona para facilitar conteo de platos/sillas):**  
    `Timestamp | ID Grupo | Rol (Titular / Acompañante) | Nombre Completo | Asiste (Sí/No) | Email | WhatsApp | Restricciones Alimentarias | Idioma | Mensaje`

---

## 4. Arquitectura de Datos en Sanity CMS (Para Practicar)

Modelado sugerido para practicar conceptos clave de Sanity v3:

- **Tipos de traducción reutilizables:**
  - `localeString` (`es: string`, `en: string`)
  - `localeText` (`es: text`, `en: text`)
  - `localeRichText` (`es: portableText`, `en: portableText`)
- **Documentos principales:**
  - `siteSettings` (Singleton): Título SEO, textos de navegación, fecha límite RSVP, contactos WhatsApp, configuración de intro.
  - `weddingPage` (Singleton): Invitación, detalles de Casa Prado, dress code (con galería de inspiración), wishing well y cronograma de fechas.
  - `travelGuide` (Singleton o Colección por categoría): Vuelos, visas, transporte aeropuerto, zonas de alojamiento, mapas, recomendaciones de comida/tours, seguridad y frases útiles.
  - `faqItem` (Colección): Pregunta y respuesta bilingüe + orden.

---

## 5. Comentarios, Pendientes y Sugerencias sobre el Alcance

### A. Puntos abiertos detectados en el Google Doc
1. **Año exacto del evento:** El doc menciona *"Saturday June 5th"* y *"Sunday June 6th"* (en 2027 el 5 de junio es sábado; en 2026 cae viernes). Conviene confirmarlo antes de configurar la cuenta regresiva.
2. **Campos por definir en el doc:** Parqueadero con vigilante (`?`), despedidas de solteros (`?`), transporte pre-reservado desde el aeropuerto (`?`), tips de El Centro y zonas de alojamiento a evitar, e imágenes para *Dress Code Inspiration*.
3. **Traducción al español:** El doc base está en inglés; se recomienda definir en Sanity los textos en español (al menos para Invitación, Cronograma, Dress Code, Wishing Well y RSVP).

### B. Decisiones técnicas clave
1. **¿RSVP abierto o con lista cerrada / cupos?**
   - *Alcance MVP (Abierto):* Cualquiera con el enlace confirma y agrega acompañantes (con un límite configurable, ej. máx. 4–5). Más rápido de implementar.
   - *Alcance Avanzado (Lista cerrada):* Requiere código de invitación o búsqueda de nombre para limitar el número máximo de acompañantes por invitado.
2. **Privacidad del sitio:** Al contener direcciones residenciales de referencia, teléfonos personales y fechas reales, se recomienda configurar `noindex` (`robots.txt` + meta tag) para evitar indexación en Google, o proteger el acceso con una clave simple de invitado.
3. **Respaldo del RSVP:** Añadir protección anti-spam básica (honeypot) en `/api/rsvp` y considerar guardar copia de respaldo o enviar notificación por email además de escribir en Google Sheets.

### C. Fases sugeridas (para avanzar sin agotar créditos)
- **Fase 1 — Cimientos:** Crear repo en GitHub, inicializar Next.js + Tailwind, configurar rutas `/es` y `/en` + Middleware geo-IP, y embeber Sanity Studio en `/studio`.
- **Fase 2 — Modelado en Sanity + Carga de Contenido:** Crear esquemas bilingües y poblar Sanity con la información de este documento.
- **Fase 3 — Intro Vectorial y Maquetación:** Integrar los vectores de Google Drive y diseñar la portada + guía de viaje (mobile-first).
- **Fase 4 — RSVP + Google Sheets:** Construir el formulario dinámico con acompañantes y conectarlo a Google Sheets.
- **Fase 5 — QA y Despliegue:** Pruebas en móvil, OpenGraph para WhatsApp, `noindex`, dominio y deploy en Vercel.
