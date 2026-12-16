# Antifaz 🎭

Dos juegos de fiesta en un solo celular, directo en el navegador o instalado como app: sin cuentas y sin guardar datos.

Las palabras están pensadas para jugar en México: comida, famosos, tele, lugares y tradiciones de aquí, más referencias de cultura general que todos conocen.

- **El Impostor**: todos reciben la misma palabra secreta… menos el impostor. Den pistas sin delatarse y descubran quién está fingiendo.
- **Adivina mi personaje**: ponte el celular en la frente, presiona **VER** y haz preguntas de sí o no para descubrir quién, qué o dónde eres.

## Cómo se juega

### El Impostor (3+ jugadores)
1. Escriban los nombres de todos, en el orden en que están sentados.
2. Elijan una o varias categorías, cuántos impostores habrá y cuánto dura la ronda.
3. Pásense el celular: cada quien **desliza la tarjeta hacia arriba** para ver su rol. Al soltarla se vuelve a tapar.
4. Se sortea quién empieza. Por turnos, cada jugador dice **una palabra** relacionada con la palabra secreta.
5. Cuando se acaba el tiempo, voten a quién acusar y revelen al impostor.

Gana el grupo si atrapa a todos los impostores. Si no, ganan ellos.

### Adivina mi personaje (2+ jugadores)
1. Elijan categorías (personajes, celebridades, grupos, lugares, eventos…) y el tiempo por turno.
2. El jugador en turno se pone el celular en la frente, con la pantalla hacia los demás, y presiona **VER**.
3. Hace preguntas de sí o no hasta adivinar. Los demás tocan **¡Adivinó!**, o **Otro** si nadie conoce al personaje.
4. Si se acaba el tiempo aparece la animación de **¡Se acabó el tiempo!** y el jugador puede ver quién era.

## Detalles

- **Nada de la partida se guarda.** No usa `localStorage`, cookies ni servidor. Al recargar, todo vuelve a empezar.
- **Se instala como app (PWA).** Desde el menú (o el botón **Instalar como app** de la pantalla de inicio) queda en la pantalla principal del celular, se abre sin la barra del navegador y funciona sin internet. El service worker sólo guarda los archivos de la app (HTML, CSS, JS, íconos y tipografías), nunca jugadores ni puntajes. En iPhone se instala desde Safari con **Compartir → Agregar a inicio**.
- **Protección contra recargas accidentales.** Con jugadores registrados, recargar o cerrar la pestaña pide confirmación. `F5` / `Ctrl+R` / `Cmd+R` abren un aviso propio de "¿Reiniciar el juego?". El botón o gesto de "atrás" del celular navega dentro del juego en lugar de salir. El "jalar para recargar" está desactivado.
- **Un dinosaurio para cada jugador.** Al escribir un nombre, el jugador recibe un dinosaurio propio (7 especies, varios colores y accesorios) que aparece en la lista, al pasarse el celular, en la ruleta de quién empieza, en la votación y en los resultados. Todos son ilustraciones originales dibujadas con SVG desde código.
- **Temporada navideña.** Nieve, luces en la parte superior, gorros y cuernos de reno en los dinosaurios, cascabeles al agregar jugadores y una categoría de "Navidad". Todo se quita de una vez cambiando `NAVIDAD` a `false` al inicio de `js/app.js`.
- **Pensado para celular.** La pantalla se mantiene encendida durante el juego (si el navegador lo permite), hay vibración al revelar y al acabar el tiempo, y en "Adivina mi personaje" la palabra se ajusta para leerse de lejos, también en horizontal.
- **Sonidos generados en vivo** con Web Audio API: no hay archivos de audio. Se pueden silenciar desde la barra superior.
- **Sin dependencias ni proceso de compilación**: HTML, CSS y JavaScript puros. Sólo las tipografías (Unbounded y Outfit) se cargan desde Google Fonts. Si no cargan, se usan las del sistema.

## Estructura

```
index.html            Página única
css/styles.css        Estilos y animaciones
js/data.js            Categorías y palabras (aquí se agregan nuevas)
js/sound.js           Efectos de sonido sintetizados
js/dinos.js           Dinosaurios de los jugadores (SVG) y sus accesorios
js/app.js             Lógica de pantallas y de ambos juegos
manifest.webmanifest  Datos para instalarla como app (nombre, colores, íconos)
sw.js                 Service worker: guarda los archivos para usarla sin internet
assets/               Íconos (incluye los de la app instalada)
.nojekyll             Indica a GitHub Pages que publique los archivos tal cual
```

### Agregar categorías

Edita `js/data.js` y añade un objeto a la lista:

```js
{ id: 'colores', name: 'Colores', icon: '🎨', words: ['Rojo', 'Azul', 'Verde', ...] }
```

El `id` debe ser único. Todas las categorías aparecen en los dos juegos. Las que salen primero en "Adivina mi personaje" se definen en `GUESS_PRIORITY`, al inicio de `js/app.js`.

## Probar en tu computadora

Abre `index.html` directamente en el navegador, o levanta un servidor local:

```bash
python3 -m http.server 8000
# y abre http://localhost:8000
```

Para probarlo en tu celular dentro de la misma red Wi-Fi, usa la IP de tu computadora (por ejemplo `http://192.168.1.20:8000`). Algunas funciones, como mantener la pantalla encendida o instalarla como app, sólo funcionan con HTTPS, como en GitHub Pages. Abierto como archivo (`file://`) no se activa el modo sin internet.

El service worker responde con la versión guardada y descarga la nueva en segundo plano, así que los cambios se ven a la segunda recarga. Al publicar una versión nueva, sube `VERSION` en `sw.js` para limpiar la caché anterior.

## Créditos y licencia

Creado por **David Ramos** ([@DavidRamosV](https://github.com/DavidRamosV)).

Distribuido bajo la [licencia MIT](LICENSE): puedes usarlo, modificarlo y compartirlo libremente, siempre que conserves el aviso de copyright y la licencia en las copias o versiones derivadas.
