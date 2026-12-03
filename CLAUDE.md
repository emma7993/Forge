# Forge — contexto del proyecto

App de entrenamiento con peso corporal (PWA) inspirada en Freeletics, con rachas estilo Duolingo, niveles por minerales (Cobre → Diamante) y un modelo 3D que demuestra cada ejercicio. Dueño: Emma (emma7993). Idioma de la app y de las respuestas: español, tono formal y conciso.

## Publicación
- Rama `main` → se publica sola en Netlify (sitio privado `stunning-heliotrope-0f8dc1.netlify.app`) y, si ya está conectado, en Cloudflare Pages.
- Sitio estático, sin compilación: `netlify.toml` publica la raíz.
- En cada cambio: subir `APPV` (constante en `index.html`, formato `AAAA.MM.DD`) y la versión de caché `CACHE` en `sw.js` (`forge-vNN`), para que el iPhone cargue la versión nueva. La versión se ve en Avisos.

## Estructura
- `index.html`: toda la app (HTML, CSS y JS en un archivo). Partes clave:
  - `EX`: catálogo de ejercicios. Campos: `a` (número de animación en `anim/`), o `p` (posturas hechas a mano, vista lateral, 11 puntos H S E1 A1 E2 A2 P K1 F1 K2 F2; el suelo está en y=90), `pat` (patrón de movimiento), `lv` (1-3), `t` (por tiempo), `uni` (un lado; se hace en dos pasos con espejo), `alt` (alterno, un solo paso "por lado"), `wu`/`cd` (calentamiento/enfriamiento), `only`, `spd` (velocidad de animación), `hold` (pose congelada), `per`/`seg` (ritmo de posturas).
  - Generador: `genSession` arma circuitos sin descanso entre ejercicios y con descanso entre rondas; `warmup` y `cooldown` eligen movilidad y estiramientos según los patrones de la sesión (`WU`, `STR`, `pickMob`). Plantillas `TPL`/`WEEKTPL`: cuerpo completo con 1-3 días, división piernas/tren superior con 4 o más.
  - Nivel por grupo (`prof.lvP` up/low/core, 0-3) desde la prueba inicial; progresión por retroalimentación (`prof.vol`). Nunca se eligen ejercicios por encima del nivel.
  - Reproductor estilo historia: deslizar o tocar avanza, flechas ‹ ›, mantener presionado pausa, botón Pausa abajo. Ejercicios por tiempo: cuenta para prepararse de 5 s (azul) y últimos 5 s en rojo. Descanso con letrero azul y la animación del siguiente ejercicio.
  - Racha (`stk()`): se congela al faltar a 2 sesiones planeadas; se descongela con brasas (60/120/200/300 según días; después de 30 días se pierde). Desentrenamiento: 14 días → menos volumen; 30 días → baja un nivel.
  - Revisor 3D: abrir con `#revisor` o en Avisos → Revisor de ejercicios 3D. Respaldo de datos en Avisos.
- `anim/NNN.json`: clips retargeteados del paquete TricksUp Calisthenics (licencia de Fab) a 20 fps, 22 huesos Mixamo. `200.json` = lagartija con rodillas (derivada de la lagartija), `201.json` = burpee sin salto.
- `thumbs/`: miniaturas webp 180×180. `models/forge.glb`: personaje Mixamo. `vendor/`: Three.js r147.

## Datos del usuario
Se guardan en `localStorage` (`forja_prof`, `forja_hist`, `forge_revisor`); las claves conservan el nombre anterior "forja" por compatibilidad.

## Pendientes conocidos
- Mejorar el estilo general tipo Freeletics en Hoy, Entrenamientos, Ejercicios y Progreso (el reproductor ya tiene el nuevo estilo).
- Rehacer con captura real las posturas hechas a mano que se vean rígidas (lagartija inclinada, superman, hollow, V-ups).
- Verificar en iPhone: pantalla encendida (indicador "Pantalla activa") y sonido.
- Opcional: proteger el sitio de Cloudflare con Cloudflare Access.
