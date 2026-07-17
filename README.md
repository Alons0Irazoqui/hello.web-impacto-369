# Impacto 3-6-9 — Brief de Negocio para Landing Page

> Este documento es el brief de negocio, branding y dirección de diseño para la landing page de **Impacto 3-6-9**. Está pensado para el desarrollador que va a construir el sitio, iterando sobre una plantilla HTML base y trabajando con Claude Code de forma conversacional hasta lograr el resultado deseado.

---

## 1. Resumen del proyecto

- **Qué se construye:** una landing page de una sola página (one-page) para presentar la cooperativa, su propuesta de valor y sus datos de contacto.
- **Punto de partida:** ya existe una plantilla HTML base y un prompt inicial para adaptarla a este negocio. No se parte de cero.
- **Cómo se construye:** el desarrollador itera sobre esa plantilla dándole instrucciones a Claude, sección por sección, hasta que el resultado coincida con lo descrito en este documento.
- **Este README cubre:** quién es el cliente, de qué trata su negocio, su identidad visual (logo y paleta de colores), de dónde sacar las imágenes reales, el estilo de diseño esperado, y los efectos/funcionalidades que debe tener el sitio.

---

## 2. Información del negocio

| Campo | Dato |
|---|---|
| **Nombre de marca** | IMPACTO 3-6-9 |
| **Nombre completo (como aparece en redes)** | Cooperativa Impacto 369 Potosí Mayab |
| **Tipo de negocio** | Cooperativa de consumo |
| **Teléfono** | 55 6481 9302 &nbsp;→&nbsp; formato internacional: `+52 55 6481 9302` |
| **WhatsApp (sugerido para CTA)** | `https://wa.me/525564819302` |
| **Facebook (1)** | https://www.facebook.com/share/1G3b6LjB3K/ |
| **Facebook (2)** | https://www.facebook.com/share/18ibnCAkDe/ |

> El cliente indicó que una de las dos ligas es "la página" y la otra "la fanpage", pero no especificó cuál es cuál ni qué contenido le parece más impactante — dejó ese criterio a quien vea el material desde afuera. **Revisa ambas** antes de elegir imágenes (ver sección 4).

### 2.1 ¿Qué hace el negocio?

Con las palabras del propio cliente:

> "No vendo producto, pero sí hacemos redes con personas. Es una cooperativa de consumo donde se obtienen beneficios económicos al hacer red."

Es decir: **no es una tienda ni vende un producto físico.** Es una cooperativa donde las personas participan, hacen una aportación económica e invitan a otras personas a sumarse a la red; a cambio obtienen beneficios económicos y de consumo.

### 2.2 Contexto adicional (extraído del video explicativo del cliente)

El cliente compartió un video institucional/explicativo (ver sección 4.1) que amplía el modelo de negocio. Resumen de lo que dice, en orden:

- **Filosofía central (frase textual del video):** *"La cooperación es la convicción plena de que nadie puede llegar a la meta si no llegamos todos."*
- Es una comunidad **"integrada por personas con intereses individuales y colectivos"**.
- Busca **"activar el flujo"** económico (se ilustra con un apretón de manos y la bandera de México — el negocio opera en México).
- Los beneficios se pueden usar en **tiendas departamentales y negocios locales** (componente de consumo/beneficio de compra).
- Existen **requisitos para participar**: (1) realizar una aportación económica (se menciona una cifra de referencia de **$900 MXN**), y (2) invitar a otras personas a la red.
- El sistema avanza por **"tableros"** (niveles), del Tablero #1 en adelante, cada uno con beneficios crecientes: por ejemplo, el **Tablero #5** ofrece un viaje/noches en **Cancún, México**, y niveles superiores incluyen beneficios en efectivo ("capitalízate").
- El mensaje se enmarca en el **año internacional de las cooperativas**, como respaldo/contexto institucional del modelo.

**Nota para el desarrollador:** esta información es de contexto/negocio para que entiendas el tono y la narrativa de la marca (útil para redactar textos de la landing, sección "cómo funciona", "beneficios", etc.). No es un mandato de diseño literal — no hace falta recrear el video ni mostrar montos/tableros específicos a menos que el cliente lo pida explícitamente; prioriza siempre lo que el cliente confirme directamente contigo.

---

## 3. Branding y paleta de colores

El negocio no proporcionó un manual de marca, así que la paleta y el estilo del logo se derivaron analizando el video institucional que compartió el cliente (animación 2D con el logo apareciendo repetidamente sobre fondo azul/negro).

### 3.1 El logo

- **Símbolo:** un ícono circular formado por tres siluetas de personas sobre una mano abierta (dando/recibiendo), envuelto por una flecha circular con un pequeño detalle tipo cursor/puntero — transmite la idea de "red", "ciclo" y "comunidad".
- **Logotipo (texto):** "IMPACTO" en mayúsculas, tipografía de palo (sans-serif) gruesa y redondeada, y debajo "3-6-9" en el mismo estilo, tamaño menor.
- **Funciona en versión de color (azules) y en versión monocromática blanca** (aparece así al cierre del video sobre fondo negro), lo cual es una buena señal: es un logo con buen contraste que aguanta ambas versiones.

**⚠️ Importante — el logo tiene fondo y hay que quitárselo:** en todo el material de referencia, el logo aparece incrustado sobre un fondo (azul degradado o negro sólido), nunca aislado con transparencia. El desarrollador debe conseguir el archivo del logo (lo más probable es que esté disponible como foto de perfil en alguna de las dos páginas de Facebook, en mejor resolución que el video) y **quitarle el fondo** para obtener un PNG transparente. Ese PNG transparente es el que se debe usar en el header, el favicon y, sobre todo, en la pantalla de carga (ver sección 5).

**Punto de partida ya generado:** dentro de este mismo proyecto dejé un archivo en [`assets/logo-impacto-369-referencia.png`](assets/logo-impacto-369-referencia.png). Es el logo con el fondo ya removido (extraído y procesado del frame final del video, donde aparece en blanco sobre negro). **Sirve solo como referencia/placeholder de desarrollo**, porque al venir de un video viene en baja resolución (~330×370 px, equivalente a un video 480p). Para producción, consigue una versión en alta resolución directamente del cliente o de la foto de perfil de Facebook antes de dejar el sitio como definitivo.

### 3.2 Paleta de colores (muestreada directamente del material de marca)

| Color | Hex aprox. | Uso sugerido |
|---|---|---|
| 🔵 Azul eléctrico | `#1091F9` | Parte superior del ícono del logo, acentos, botones/CTA |
| 🔵 Azul medio | `#1B72E6` | Parte inferior del ícono (mano), degradados, hover states |
| 🔷 Azul royal / índigo | `#291AB3` | Fondos de sección, degradados de fondo |
| 🟦 Azul marino profundo | `#0C0052` | Fondo oscuro principal (hero, footer), esquinas de degradado |
| ⚫ Negro | `#000000` | Fondo de tarjetas de texto/frases destacadas, alto contraste |
| ⚪ Blanco | `#FFFFFF` | Texto principal sobre fondo oscuro, logotipo |
| 🟢 Cian neón / turquesa | `#31FFFB` | **Color de acento** — palabras clave destacadas, glow/resplandor en textos, detalles interactivos |
| 🟣 Púrpura (secundario) | `#A25ED7` | Detalles ilustrativos, iconografía secundaria (uso moderado) |
| 🟩 Verde azulado (secundario) | `#2CECD7` | Detalles ilustrativos secundarios (uso moderado) |

**Cómo se usan en el video (guía de proporción):** el azul marino profundo y el negro dominan como fondo; los azules eléctrico/medio visten el ícono del logo; el cian neón se usa *solo* para resaltar palabras clave dentro de frases (efecto "glow"); blanco para el resto del texto. Los tonos púrpura/verde azulado/dorado/coral aparecen únicamente como acentos decorativos en ilustraciones, nunca como color dominante. Esta misma jerarquía es la que debe respetar la landing page: **azul marino + negro como base, cian neón como acento de impacto, blanco para legibilidad.**

### 3.3 Tipografía

En el material de marca se usa una tipografía de palo (sans-serif), en mayúsculas, con trazo grueso y esquinas redondeadas — transmite solidez y cercanía a la vez. Para la web, busca una fuente sans-serif moderna con un peso *bold/black* disponible para títulos (ej. algo de la familia de Poppins, Montserrat, Sora o similar — la decisión final de la fuente exacta queda a criterio del desarrollador/Claude, siempre que mantenga ese carácter grueso y contemporáneo) y un peso regular/medium legible para texto de cuerpo.

---

## 4. Fuente de las imágenes reales

**La carpeta `imagenes/` de este proyecto solo contiene un video** (`WhatsApp Video 2026-07-16 at 7.06.13 PM.mp4`), que es el material explicativo que envió el cliente y que se usó para escribir este documento (branding, mensajes clave, modelo de negocio). **No contiene fotografías del negocio.**

Según el propio cliente:

> "Todas las imágenes están en la fanpage, no sé cuál te pudiera parecer impactante — tú que la estás viendo desde fuera."

**Instrucción para el desarrollador: todas las imágenes reales para la landing page (fotos de personas, eventos, oficinas, testimonios, banners, etc.) deben obtenerse directamente de Facebook**, no de esta carpeta local:

- https://www.facebook.com/share/1G3b6LjB3K/
- https://www.facebook.com/share/18ibnCAkDe/

Revisa el contenido de ambas páginas y usa tu criterio (el cliente explícitamente lo delegó) para elegir las fotos más profesionales e impactantes para una landing premium: buenas fotos de personas reales, eventos, reuniones, testimonios, cualquier gráfica de marca de buena calidad. Evita capturas de baja resolución, memes o imágenes con exceso de texto encima.

### 4.1 Sobre el video de referencia

El video en `imagenes/` es una animación 2D tipo explicador institucional (~4 min 13 s), con el logo apareciendo sobre fondo azul marino/negro y texto animado explicando el modelo de cooperación. Es útil como **referencia de tono, mensaje y branding**, no como fuente de imágenes para recortar (su resolución es baja, 480p). Si se quiere usar contenido audiovisual en el sitio (por ejemplo, un video de fondo en el hero o un botón "ver video"), este mismo archivo puede servir, pero valida primero con el cliente si es el video que quiere mostrar públicamente en la landing.

---

## 5. Dirección de diseño / estilo visual

El estilo debe sentirse **premium, corporativo y de nivel enterprise** — algo "big tech", elegante y a la vez **minimalista**. Piensa en la seriedad visual de una fintech o empresa tecnológica grande, no en el estilo "network marketing genérico" que suele verse en este tipo de negocios.

Lineamientos concretos:

- **Minimalismo con propósito:** espacios en blanco/negativos generosos, jerarquía tipográfica clara, nada saturado de elementos.
- **Paleta contenida:** azul marino/negro como base, cian neón como único acento fuerte (ver sección 3.2). No mezclar colores decorativos de las ilustraciones como si fueran parte del branding principal.
- **Sensación "high-tech":** degradados sutiles, glassmorphism o tarjetas con bordes suaves y sombra ligera, iconografía delgada (line icons) en vez de ilustraciones tipo caricatura.
- **Confianza y solidez:** tipografía fuerte en títulos, buen contraste, layout simétrico y ordenado — esto es clave porque es un negocio que maneja dinero/aportaciones de las personas; la landing debe transmitir seriedad y credibilidad, no verse "amateur" ni "de esquema rápido".
- **Responsive de verdad:** debe verse igual de premium en móvil (la mayoría del tráfico de Facebook probablemente entra desde celular).

---

## 6. Efectos, animaciones y funcionalidades requeridas

Estos son requerimientos explícitos a implementar (el *cómo* técnico queda a criterio del desarrollador/Claude, iterando sobre la plantilla base):

- [ ] **Pantalla de carga (loading screen):** al entrar al sitio, mostrar una pantalla de carga con el logo (versión transparente, ver sección 3.1) centrado y un spinner/loader animado alrededor o debajo del logo. Debe desvanecerse (fade out) suavemente hacia el contenido una vez que la página termina de cargar.
- [ ] **Animaciones al hacer scroll:** los elementos de cada sección deben revelarse con animación al entrar en el viewport (fade-in / slide-up), no aparecer de golpe. Aplica a bloques de texto, tarjetas, imágenes y estadísticas.
- [ ] **Efecto máquina de escribir en el título del Hero:** el título principal (o una frase dentro de él) debe escribirse letra por letra tipo "typewriter", como si se tecleara en vivo.
- [ ] **Texto del Hero con letras que cambian de color:** además del efecto de máquina de escribir, las letras del título deben tener algún tratamiento de color animado (ej. degradado que se mueve, o cada letra cambiando de tono) usando la paleta de marca — en particular el cian neón como acento, consistente con cómo se usa ese color en el video de marca.
- [ ] **Header/nav con comportamiento al scroll** (ej. cambia de transparente a sólido conforme se baja) — recomendado para reforzar la sensación premium, aunque no fue pedido explícitamente; queda a criterio de diseño.
- [ ] **Botón de contacto directo a WhatsApp** usando el teléfono `55 6481 9302` (`https://wa.me/525564819302`), visible como CTA principal.

---

## 7. Cómo trabajar con Claude en este proyecto

- El desarrollador **puede y debe iterar libremente** dándole instrucciones a Claude cuantas veces sea necesario hasta lograr el resultado deseado — no hay que acertar todo en un solo intento. Prueba, ajusta, refina sección por sección.
- Usa este README como la fuente de verdad del negocio y del estilo esperado cuando le des contexto a Claude (branding, tono, paleta, efectos requeridos).
- Cuando algo no esté 100% especificado aquí (ej. copy exacto, fuente tipográfica final, textos legales), es una decisión abierta de diseño — resuélvelo con buen criterio visual siguiendo la dirección de la sección 5, o confírmalo directamente con el cliente si es un dato de negocio (montos, condiciones, etc.).
- Prioridad si algo entra en conflicto: **confirmación directa del cliente > este README > supuestos del video**. El video es material de apoyo para entender el negocio, no un guion literal a seguir.

---

## 8. Checklist rápido antes de entregar

- [ ] Logo con fondo removido, en buena resolución, usado en header, favicon y pantalla de carga.
- [ ] Imágenes reales obtenidas de Facebook (no placeholders, no las del video).
- [ ] Paleta de colores de la sección 3.2 aplicada de forma consistente.
- [ ] Pantalla de carga con spinner + logo funcionando.
- [ ] Animaciones de scroll en todas las secciones.
- [ ] Efecto máquina de escribir + color animado en el título del Hero.
- [ ] Teléfono y botón de WhatsApp visibles y funcionales.
- [ ] Sitio responsive y revisado en móvil.
- [ ] Estilo general se siente premium/corporativo, no "genérico de red de mercadeo".

---

## 9. Contacto rápido

- **Teléfono / WhatsApp:** +52 55 6481 9302 — https://wa.me/525564819302
- **Facebook 1:** https://www.facebook.com/share/1G3b6LjB3K/
- **Facebook 2:** https://www.facebook.com/share/18ibnCAkDe/
