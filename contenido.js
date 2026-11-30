// =====================================================================
//  CONTENIDO DEL CALENDARIO  (edita solo este archivo)
// ---------------------------------------------------------------------
//  Tipos de casilla (campo "tipo"):
//    "video"  : archivo: "multimedia/1.mp4"   + texto (la anotación)
//    "foto"   : archivo: "multimedia/3.jpg"   + texto (la anotación)
//    "bono"   : texto  -> sale como un ticket. Si el texto es solo un
//               número (p. ej. "5261"), sale en grande como número.
//    "dato"   : texto  -> "¿Sabías que…?"
//    "chiste" : texto  -> "Chiste malo del día"
//  Opcional: youtube: "código" en lugar de archivo, para un vídeo de YouTube.
// =====================================================================

window.CALENDARIO = {
  anio: 2026,

  // MODO PRUEBAS
  //   true  = se pueden abrir TODAS las casillas (para probar y toquetear)
  //   false = solo se abre la de hoy y las de días anteriores
  // ¡Acuérdate de ponerlo en false antes de mandarle el enlace!
  abrirTodas: false,

  dias: {
    1:  { tipo: "video",  archivo: "multimedia/1.mp4",  texto: "Explicación" },
    2:  { tipo: "bono",   texto: "Te dejo gili gili 10 segundos" },
    3:  { tipo: "foto",   archivo: "multimedia/3.jpg",  texto: "MAGAAAA" },
    4:  { tipo: "video",  archivo: "multimedia/4.mp4",  texto: "Recuerdo de Tarragona" },
    5:  { tipo: "bono",   texto: "Tomo yo una decisión (lo que tú quieras)" },
    6:  { tipo: "dato",   texto: "Los gatos no identifican el sabor dulce." },
    7:  { tipo: "video",  archivo: "multimedia/7.mp4",  texto: "Recuerdo de Bélgica" },
    8:  { tipo: "foto",   archivo: "multimedia/8.jpg",  texto: "MI MADRIDISTA" },
    9:  { tipo: "bono",   texto: "Vemos un musical" },
    10: { tipo: "foto",   archivo: "multimedia/10.jpg", texto: "Por más disfraces juntos" },
    11: { tipo: "dato",   texto: "El país más antiguo del que se tiene registro es San Marino y se encuentra en Europa. Fue constituido en el año 301 d.C." },
    12: { tipo: "bono",   texto: "Te dejo cocinar 1 noche" },
    13: { tipo: "video",  archivo: "multimedia/13.mp4", texto: "Recuerdo de Escocia" },
    14: { tipo: "foto",   archivo: "multimedia/14.jpg", texto: "Aguacate: ¿a que no te lo esperabas?" },
    15: { tipo: "chiste", texto: "¿Cómo se despiden los químicos?<br><br>Ácido un placer." },
    16: { tipo: "dato",   texto: "En España hay un bar por cada 75 personas." },
    17: { tipo: "video",  archivo: "multimedia/17.mp4", texto: "Recuerdo de Maastricht" },
    18: { tipo: "chiste", texto: "¿De dónde sale la porcelana?<br><br>De las porceovejas." },
    19: { tipo: "foto",   archivo: "multimedia/19.jpg", texto: "Por más aventuras a tu lado" },
    20: { tipo: "chiste", texto: "Iba a contar un chiste sobre sodio…<br><br>pero Na." },
    21: { tipo: "foto",   archivo: "multimedia/21.jpg", texto: "Gracias por apoyarme en todo siempre" },
    22: { tipo: "bono",   texto: "Hoy te invito a sushi" },
    23: { tipo: "bono",   texto: "Hoy te debo unos churros" },
    24: { tipo: "bono",   texto: "5261" }
  }
};
