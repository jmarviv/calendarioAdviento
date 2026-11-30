// =====================================================================
//  CONTENIDO DEL CALENDARIO  (edita solo este archivo)
// ---------------------------------------------------------------------
//  Cada día puede tener:
//    titulo : texto grande de arriba
//    texto  : mensaje (puedes usar <br> para saltos de línea)
//    imagen : ruta a una foto, p. ej. "fotos/dia01.jpg"
//    youtube: el código de un vídeo de YouTube, p. ej. "dQw4w9WgXcQ"
//             (lo que va después de "watch?v=" en el enlace)
//    video  : ruta a un vídeo corto, p. ej. "videos/dia05.mp4"
//  Puedes combinar: una foto + texto, un vídeo + texto, etc.
// =====================================================================

window.CALENDARIO = {
  anio: 2026,

  // MODO PRUEBAS
  //   true  = se pueden abrir TODAS las casillas (para probar y toquetear)
  //   false = solo se abre la de hoy y las de días anteriores
  // ¡Acuérdate de ponerlo en false antes de mandarle el enlace!
  abrirTodas: true,

  nombre: "mi amor",          // cómo llamarla/llamarle en la portada
  dias: {
    1:  { titulo: "¡Arranca la Navidad!", texto: "Durante 24 días vas a tener una sorpresita cada mañana.<br>Hoy solo una regla: prohibido abrir las casillas del futuro. 😇" },
    2:  { titulo: "Vale por…", texto: "…un desayuno en la cama este fin de semana. Canjeable sin fecha de caducidad (bueno, hasta el día 24)." },
    3:  { titulo: "Cosas que me encantan de ti (1/3)", texto: "Cómo te ríes de tus propios chistes antes de terminar de contarlos." },
    4:  { titulo: "Chiste malo del día", texto: "¿Qué le dice un árbol de Navidad a otro?<br><br>¡Déjate de bolas!" },
    5:  { titulo: "Reto navideño", texto: "Hoy tienes que mandarme un audio cantando un villancico. Entero. Con sentimiento." },
    6:  { titulo: "Nuestro primer recuerdo", texto: "Aquí va una foto nuestra (¡cámbiala en contenido.js!)." },
    7:  { titulo: "Vale por…", texto: "…una tarde de peli y manta. Tú eliges la peli (aunque sea la de siempre)." },
    8:  { titulo: "Pregunta trampa", texto: "Si fuéramos dos adornos del árbol, ¿cuáles seríamos? Respuesta obligatoria esta noche." },
    9:  { titulo: "Cosas que me encantan de ti (2/3)", texto: "Que siempre sabes cuándo necesito un abrazo, incluso antes que yo." },
    10: { titulo: "Plan sorpresa", texto: "Esta noche te recojo. Ropa de abrigo. No hagas preguntas. 🧣" },
    11: { titulo: "Chiste malo del día", texto: "¿Por qué Papá Noel no tiene hijos?<br><br>Porque solo viene una vez al año. 🙈" },
    12: { titulo: "Canción del día", texto: "Ponte esta canción y piensa en mí. (Cambia el vídeo en contenido.js)." },
    13: { titulo: "Vale por…", texto: "…un masaje de 20 minutos. Cronometrados. Bueno, 25." },
    14: { titulo: "Ecuador del calendario", texto: "Ya llevas 14 sorpresas. Quedan 10. Y yo sigo igual de pillado/a por ti." },
    15: { titulo: "Reto navideño", texto: "Hoy decoramos algo de casa juntos con lo más hortera que encontremos." },
    16: { titulo: "Lo que más quiero hacer contigo en 2027", texto: "Un viaje. A donde tú digas. Empieza a pensar destinos. ✈️" },
    17: { titulo: "Cosas que me encantan de ti (3/3)", texto: "Todo lo demás. Ya no cabía en tres casillas." },
    18: { titulo: "Chiste malo del día", texto: "¿Cómo se llama el primo vegetariano de Papá Noel?<br><br>Papá Nabo." },
    19: { titulo: "Vale por…", texto: "…una cena hecha por mí. Con postre. Y fregando yo después." },
    20: { titulo: "Foto favorita", texto: "Mi foto favorita de este año contigo (cámbiala en contenido.js)." },
    21: { titulo: "El día más corto del año", texto: "Hoy hay menos horas de luz, así que tendremos que ponerle más amor. 💡" },
    22: { titulo: "¿Nos ha tocado la lotería?", texto: "Da igual lo que salga hoy: el premio gordo ya me tocó contigo. 🎟️" },
    23: { titulo: "Último reto", texto: "Esta noche, chocolate caliente y me cuentas tu recuerdo favorito de estas navidades." },
    24: { titulo: "¡Nochebuena! 🎄", texto: "Gracias por estos 24 días y por todos los demás.<br>Te quiero muchísimo. ¡Feliz Navidad!" },
    25: { titulo: "¡FELIZ NAVIDAD! 🎅🎁", texto: "Sorpresa final: hoy el regalo soy yo. Todo el día para ti. ❤️" }
  }
};
