const questions = [
  // MATEMÁTICA
  {
    id: 1,
    subject: "Matemática",
    topic: "Geometría",
    isFrequent: true,
    text: "Para hallar el volumen de una esfera con radio de 5 cm (usando la fórmula V = 4/3πr³), el resultado es:",
    options: [
      { text: "523.6 cm³", isCorrect: true },
      { text: "104.7 cm³", isCorrect: false },
      { text: "314.1 cm³", isCorrect: false },
      { text: "78.5 cm³", isCorrect: false }
    ],
    explanation: "Aplicando la fórmula: V = (4/3) * π * (5)³ = (4/3) * 3.14159 * 125 ≈ 523.6 cm³."
  },
  {
    id: 2,
    subject: "Matemática",
    topic: "Estadística",
    isFrequent: false,
    text: "Si a un grupo de estudiantes se le agrega uno nuevo con una nota muy superior al resto, ¿qué ocurre con la media aritmética?",
    options: [
      { text: "Es mayor que la anterior", isCorrect: true },
      { text: "Es menor que la anterior", isCorrect: false },
      { text: "Se mantiene igual", isCorrect: false },
      { text: "Depende de la mediana", isCorrect: false }
    ],
    explanation: "La media aritmética es sensible a los valores extremos. Un valor muy alto empujará el promedio (media) hacia arriba."
  },
  {
    id: 3,
    subject: "Matemática",
    topic: "Álgebra",
    isFrequent: true,
    text: "Las soluciones de una ecuación cuadrática de la forma ax²+bx+c=0 son los valores que:",
    options: [
      { text: "Hacen la ecuación verdadera al sustituir x", isCorrect: true },
      { text: "Siempre son números reales positivos", isCorrect: false },
      { text: "Son los puntos donde la curva corta el eje y", isCorrect: false },
      { text: "Son siempre dos valores distintos", isCorrect: false }
    ],
    explanation: "Las soluciones o 'raíces' de una ecuación son exactamente los valores numéricos que, al reemplazar la incógnita x, cumplen con la igualdad a cero."
  },
  {
    id: 4,
    subject: "Matemática",
    topic: "Funciones",
    isFrequent: false,
    text: "En una función definida como y = f(x), el rango se define como:",
    options: [
      { text: "El conjunto de valores de y que produce la función", isCorrect: true },
      { text: "El conjunto de valores de x que admite la función", isCorrect: false },
      { text: "La distancia entre el valor máximo y mínimo", isCorrect: false },
      { text: "El punto donde la gráfica cruza el origen", isCorrect: false }
    ],
    explanation: "El dominio son todos los valores posibles de 'x' (entrada), mientras que el rango es el conjunto de todos los valores resultantes 'y' (salida)."
  },
  {
    id: 5,
    subject: "Matemática",
    topic: "Trigonometría",
    isFrequent: true,
    text: "En un triángulo rectángulo, si se conoce la longitud del cateto opuesto y de la hipotenusa, ¿cómo se calcula el ángulo?",
    options: [
      { text: "Arcoseno del cociente opuesto/hipotenusa", isCorrect: true },
      { text: "Arcoseno del cociente adyacente/hipotenusa", isCorrect: false },
      { text: "Arcotangente del cociente opuesto/adyacente", isCorrect: false },
      { text: "Arcocoseno del cociente adyacente/hipotenusa", isCorrect: false }
    ],
    explanation: "La función seno relaciona el cateto opuesto y la hipotenusa (sen θ = opuesto/hipotenusa). Para hallar el ángulo θ, se usa la función inversa, el arcoseno (sen⁻¹)."
  },
  {
    id: 6,
    subject: "Matemática",
    topic: "Estadística",
    isFrequent: false,
    text: "¿Cuál de las siguientes es un ejemplo de variable cuantitativa continua?",
    options: [
      { text: "Diámetro del tronco", isCorrect: true },
      { text: "Número de frutos", isCorrect: false },
      { text: "Número de árbol", isCorrect: false },
      { text: "Especie de la planta", isCorrect: false }
    ],
    explanation: "Una variable continua puede tomar cualquier valor dentro de un intervalo (ej. 15.3 cm), como el diámetro. El número de frutos es discreto (1, 2, 3...) y la especie es cualitativa."
  },
  {
    id: 7,
    subject: "Matemática",
    topic: "Geometría",
    isFrequent: true,
    text: "El área lateral de un prisma recto se calcula multiplicando:",
    options: [
      { text: "Perímetro de la base × altura", isCorrect: true },
      { text: "Área de la base × altura", isCorrect: false },
      { text: "(Perímetro de la base × altura) / 2", isCorrect: false },
      { text: "Área de la base + Área lateral", isCorrect: false }
    ],
    explanation: "Si 'desenrollas' el área lateral de un prisma, obtienes un rectángulo cuya base es el perímetro de la base del prisma y su altura es la altura del prisma."
  },
  {
    id: 8,
    subject: "Matemática",
    topic: "Lógica",
    isFrequent: false,
    text: "Dadas las proposiciones p='9×6=60' y q='los rectángulos tienen ángulos rectos', ¿qué expresa la operación lógica ~p ∨ ~q?",
    options: [
      { text: "No es verdad que 9×6=60 o los rectángulos no tienen ángulos rectos", isCorrect: true },
      { text: "9×6=60 y los rectángulos tienen ángulos rectos", isCorrect: false },
      { text: "Es verdad que 9×6=60 o los rectángulos no tienen ángulos rectos", isCorrect: false },
      { text: "No es verdad que 9×6=60 y los rectángulos no tienen ángulos rectos", isCorrect: false }
    ],
    explanation: "El símbolo '~' representa la negación ('no es verdad que' o 'no'), y el símbolo '∨' representa la disyunción lógica ('o')."
  },
  {
    id: 9,
    subject: "Matemática",
    topic: "Matemática financiera",
    isFrequent: false,
    text: "En un préstamo, el balance pendiente de lo que debe un socio es igual a:",
    options: [
      { text: "Lo prestado menos lo pagado", isCorrect: true },
      { text: "Lo prestado más lo pagado", isCorrect: false },
      { text: "El interés menos lo pagado", isCorrect: false },
      { text: "Lo prestado más el interés más lo pagado", isCorrect: false }
    ],
    explanation: "El balance o capital pendiente se reduce restando las amortizaciones (lo pagado) del capital original (lo prestado)."
  },
  {
    id: 10,
    subject: "Matemática",
    topic: "Estadística",
    isFrequent: true,
    text: "Según la tabla de servicios de videojuegos: Redes 7,060 / En línea 4,130 / Pregrabados 2,660. ¿Cuál es el servicio más utilizado?",
    options: [
      { text: "Redes (Opción A)", isCorrect: true },
      { text: "En línea (Opción B)", isCorrect: false },
      { text: "Pregrabados (Opción C)", isCorrect: false },
      { text: "Ninguno (Opción D)", isCorrect: false }
    ],
    explanation: "Al comparar los valores, Redes tiene la mayor cantidad (7,060), indicando que es el servicio más utilizado."
  },

  // LENGUA ESPAÑOLA
  {
    id: 11,
    subject: "Lengua Española",
    topic: "Comprensión lectora",
    isFrequent: true,
    text: "La oración 'Es imposible pensar en una sociedad sin familias' en un artículo de opinión probablemente expresa:",
    options: [
      { text: "La tesis central del texto", isCorrect: true },
      { text: "Un argumento secundario", isCorrect: false },
      { text: "Una cita textual de autoridad", isCorrect: false },
      { text: "La conclusión del artículo", isCorrect: false }
    ],
    explanation: "Esta afirmación rotunda y general sirve como premisa o tesis central (idea principal a defender) alrededor de la cual el autor estructurará sus argumentos."
  },
  {
    id: 12,
    subject: "Lengua Española",
    topic: "Tipos de texto",
    isFrequent: true,
    text: "Una característica fundamental de un texto expositivo es:",
    options: [
      { text: "Abordar un tema de forma objetiva", isCorrect: true },
      { text: "Defender una opinión personal", isCorrect: false },
      { text: "Narrar una historia ficticia", isCorrect: false },
      { text: "Usar rimas y métrica", isCorrect: false }
    ],
    explanation: "El texto expositivo busca informar y explicar un tema de manera clara y objetiva, sin incluir juicios de valor ni opiniones personales del autor."
  },
  {
    id: 13,
    subject: "Lengua Española",
    topic: "Intención comunicativa",
    isFrequent: false,
    text: "Si el Banco Central publica una infografía sobre medidas de seguridad en los billetes, su intención principal es:",
    options: [
      { text: "Que los ciudadanos puedan identificarlos y evitar falsificaciones", isCorrect: true },
      { text: "Que los bancos aumenten sus tasas de interés", isCorrect: false },
      { text: "Que la policía arreste a los falsificadores", isCorrect: false },
      { text: "Que se dejen de usar billetes de alta denominación", isCorrect: false }
    ],
    explanation: "La función de este tipo de textos informativos e instructivos institucionales es educar a la población para prevenir fraudes."
  },
  {
    id: 14,
    subject: "Lengua Española",
    topic: "Textos multimodales",
    isFrequent: true,
    text: "En un artículo de revista, si se dice que una imagen 'complementa' el texto, significa que:",
    options: [
      { text: "Añade información visual que el texto no ofrece", isCorrect: true },
      { text: "Repite exactamente lo que dice el texto", isCorrect: false },
      { text: "Contradice la información escrita", isCorrect: false },
      { text: "Sirve solo como adorno estético", isCorrect: false }
    ],
    explanation: "Complementar significa aportar elementos nuevos que enriquecen la comprensión del mensaje global, no solo adornar ni repetir."
  },
  {
    id: 15,
    subject: "Lengua Española",
    topic: "Narración",
    isFrequent: false,
    text: "En la técnica del 'Storytelling' (narración de historias), el elemento motor más importante es:",
    options: [
      { text: "El conflicto o problema que impulsa la historia", isCorrect: true },
      { text: "La descripción detallada del paisaje", isCorrect: false },
      { text: "La longitud del relato", isCorrect: false },
      { text: "El uso de palabras técnicas", isCorrect: false }
    ],
    explanation: "El conflicto (el obstáculo que el protagonista debe superar) es lo que genera tensión, interés y mueve la trama hacia adelante."
  },
  {
    id: 16,
    subject: "Lengua Española",
    topic: "Medios de comunicación",
    isFrequent: false,
    text: "Según las noticias recientes, las cumbres internacionales sobre medioambiente tienen como objetivo primordial:",
    options: [
      { text: "Combatir el calentamiento global reduciendo emisiones", isCorrect: true },
      { text: "Aumentar la producción de combustibles fósiles", isCorrect: false },
      { text: "Promover el turismo ecológico exclusivo", isCorrect: false },
      { text: "Crear nuevos impuestos globales", isCorrect: false }
    ],
    explanation: "El tema central de estas reuniones (como las COP) es llegar a acuerdos vinculantes para frenar el cambio climático mediante la reducción de gases de efecto invernadero."
  },
  {
    id: 17,
    subject: "Lengua Española",
    topic: "Gramática",
    isFrequent: true,
    text: "¿Cuál es la principal diferencia entre un texto argumentativo y uno expositivo?",
    options: [
      { text: "El argumentativo defiende una postura; el expositivo informa", isCorrect: true },
      { text: "El expositivo usa argumentos; el argumentativo no", isCorrect: false },
      { text: "El argumentativo es literario; el expositivo es periodístico", isCorrect: false },
      { text: "No hay diferencia, son lo mismo", isCorrect: false }
    ],
    explanation: "El argumentativo busca persuadir al lector sobre una tesis usando argumentos, mientras que el expositivo solo explica o informa sobre un tema de forma neutral."
  },
  {
    id: 18,
    subject: "Lengua Española",
    topic: "Comprensión lectora",
    isFrequent: false,
    text: "El hecho de que China lidere actualmente la producción de energía solar demuestra:",
    options: [
      { text: "Un cambio en su política ambiental", isCorrect: true },
      { text: "Que tiene menos sol que otros países", isCorrect: false },
      { text: "Un aumento en su dependencia del carbón", isCorrect: false },
      { text: "Que la energía solar es más cara de producir", isCorrect: false }
    ],
    explanation: "Históricamente dependiente del carbón, la fuerte inversión china en renovables indica un giro estratégico en sus políticas medioambientales y energéticas."
  },

  // CIENCIAS SOCIALES
  {
    id: 19,
    subject: "Ciencias Sociales",
    topic: "Historia RD",
    isFrequent: true,
    text: "Ordena cronológicamente los siguientes eventos de la historia dominicana:\n1. Era de Trujillo\n2. Independencia Nacional\n3. Guerra de Restauración",
    options: [
      { text: "2, 3, 1", isCorrect: true },
      { text: "1, 2, 3", isCorrect: false },
      { text: "3, 1, 2", isCorrect: false },
      { text: "2, 1, 3", isCorrect: false }
    ],
    explanation: "Independencia (1844) fue primero, seguida por la Guerra de Restauración contra España (1863), y mucho después la Era de Trujillo (1930)."
  },
  {
    id: 20,
    subject: "Ciencias Sociales",
    topic: "Democracia",
    isFrequent: false,
    text: "Un proceso donde los ciudadanos acuden a las urnas para decidir a favor o en contra de un proyecto de explotación minera se conoce como:",
    options: [
      { text: "Referéndum consultivo", isCorrect: true },
      { text: "Elecciones presidenciales", isCorrect: false },
      { text: "Plebiscito constitucional", isCorrect: false },
      { text: "Iniciativa legislativa popular", isCorrect: false }
    ],
    explanation: "Un referéndum es un mecanismo de participación ciudadana mediante el cual se somete a votación popular una ley o un asunto de especial importancia para el Estado."
  },
  {
    id: 21,
    subject: "Ciencias Sociales",
    topic: "Derechos humanos",
    isFrequent: true,
    text: "Olympe de Gouges redactó la Declaración de los Derechos de la Mujer y de la Ciudadana (1791) como respuesta a:",
    options: [
      { text: "La Declaración de Derechos que excluía a las mujeres", isCorrect: true },
      { text: "La monarquía absoluta de Luis XVI", isCorrect: false },
      { text: "La invasión napoleónica al resto de Europa", isCorrect: false },
      { text: "Las desigualdades de la Revolución Industrial", isCorrect: false }
    ],
    explanation: "De Gouges reaccionó ante la 'Declaración de los Derechos del Hombre y del Ciudadano' de 1789, la cual invisibilizaba a las mujeres y no les otorgaba derechos políticos."
  },
  {
    id: 22,
    subject: "Ciencias Sociales",
    topic: "Economía RD",
    isFrequent: false,
    text: "Una característica clave de la apertura económica dominicana en la década de los 90 fue:",
    options: [
      { text: "Reducción de impuestos y aranceles a importaciones", isCorrect: true },
      { text: "Aumento del proteccionismo estatal", isCorrect: false },
      { text: "Cierre de todas las zonas francas", isCorrect: false },
      { text: "Nacionalización masiva de empresas privadas", isCorrect: false }
    ],
    explanation: "En los años 90 se implementaron reformas arancelarias y de libre comercio para insertar a la República Dominicana en el mercado global, bajando los impuestos de importación."
  },
  {
    id: 23,
    subject: "Ciencias Sociales",
    topic: "Derechos y deberes",
    isFrequent: true,
    text: "Si un grupo de activistas bloquea violentamente las puertas de varios restaurantes, impidiendo el paso, ¿qué derechos constitucionales están violando?",
    options: [
      { text: "Derecho a libre circulación y propiedad privada", isCorrect: true },
      { text: "Derecho a la libre expresión", isCorrect: false },
      { text: "Derecho a la protesta pacífica", isCorrect: false },
      { text: "Derecho al trabajo y educación", isCorrect: false }
    ],
    explanation: "Aunque existe el derecho a la protesta, este no debe ser violento ni puede vulnerar los derechos de terceros al libre tránsito y al uso de su propiedad o negocio."
  },
  {
    id: 24,
    subject: "Ciencias Sociales",
    topic: "Globalización",
    isFrequent: false,
    text: "El hecho de que hoy en día más de 272 millones de personas vivan fuera de sus países de origen es una consecuencia directa de:",
    options: [
      { text: "La migración internacional impulsada por la globalización", isCorrect: true },
      { text: "El fomento del turismo a gran escala", isCorrect: false },
      { text: "Las políticas de exilio político masivo", isCorrect: false },
      { text: "El crecimiento demográfico natural de los países", isCorrect: false }
    ],
    explanation: "La globalización facilita el flujo de capitales y personas, creando interconexiones que impulsan a millones a migrar en busca de mejores oportunidades económicas."
  },
  {
    id: 25,
    subject: "Ciencias Sociales",
    topic: "Historia RD",
    isFrequent: true,
    text: "¿Qué eventos están directamente relacionados con la llegada de los europeos a la isla de La Española y la resistencia indígena?",
    options: [
      { text: "La Matanza de Jaragua y el Sermón de Montesinos", isCorrect: true },
      { text: "El Grito de Capotillo y la Batalla de Azua", isCorrect: false },
      { text: "La Invasión de Drake y la Paz de Basilea", isCorrect: false },
      { text: "Las Devastaciones de Osorio y el Tratado de Ryswick", isCorrect: false }
    ],
    explanation: "La Matanza de Jaragua (1503) fue un episodio violento de sometimiento indígena, y el Sermón de Montesinos (1511) fue la primera protesta pública contra los abusos a los taínos."
  },
  {
    id: 26,
    subject: "Ciencias Sociales",
    topic: "Historia mundial",
    isFrequent: true,
    text: "Durante la Guerra Fría, las grandes potencias (EE.UU. y URSS) apoyaron a distintos bandos en guerras locales porque este periodo se caracterizó por ser:",
    options: [
      { text: "Un conflicto ideológico, político y económico entre capitalismo y comunismo", isCorrect: true },
      { text: "Una guerra exclusiva por el control de recursos minerales en África", isCorrect: false },
      { text: "Un enfrentamiento de tipo religioso entre oriente y occidente", isCorrect: false },
      { text: "Una disputa territorial confinada solo a Europa del Este", isCorrect: false }
    ],
    explanation: "La Guerra Fría fue un enfrentamiento global donde ambas superpotencias buscaban expandir su influencia ideológica (capitalismo vs comunismo) apoyando conflictos 'proxy' o indirectos."
  },

  // CIENCIAS NATURALES
  {
    id: 27,
    subject: "Ciencias Naturales",
    topic: "Electricidad",
    isFrequent: true,
    text: "Un circuito tiene una batería de 9V y una resistencia de 2Ω, produciendo 4.5A. Si se cambia la batería por una de 18V manteniendo la resistencia, ¿qué ocurre con la corriente?",
    options: [
      { text: "Aumenta a 9A (Ley de Ohm)", isCorrect: true },
      { text: "Disminuye a 2.25A", isCorrect: false },
      { text: "Se mantiene constante en 4.5A", isCorrect: false },
      { text: "Aumenta exponencialmente a 36A", isCorrect: false }
    ],
    explanation: "Según la Ley de Ohm (I = V/R), si duplicas el voltaje (de 9V a 18V) y mantienes la resistencia (2Ω), la corriente también se duplica (18V / 2Ω = 9A)."
  },
  {
    id: 28,
    subject: "Ciencias Naturales",
    topic: "Química — pH",
    isFrequent: true,
    text: "Se tienen tres soluciones con los siguientes valores de pH: S1=3, S2=7, S3=11. ¿Cómo se clasifican estas soluciones?",
    options: [
      { text: "S1 es ácida, S2 es neutra y S3 es básica", isCorrect: true },
      { text: "S1 es básica, S2 es ácida y S3 es neutra", isCorrect: false },
      { text: "Todas las soluciones son ácidas", isCorrect: false },
      { text: "S1 y S3 son sustancias neutras", isCorrect: false }
    ],
    explanation: "En la escala de pH (0 a 14): menor a 7 es ácido, exactamente 7 es neutro (como el agua pura), y mayor a 7 es básico o alcalino."
  },
  {
    id: 29,
    subject: "Ciencias Naturales",
    topic: "Biología",
    isFrequent: false,
    text: "¿Qué biomoléculas constituyen la principal fuente de energía de uso rápido para las células?",
    options: [
      { text: "Los carbohidratos", isCorrect: true },
      { text: "Las proteínas", isCorrect: false },
      { text: "Los lípidos (grasas)", isCorrect: false },
      { text: "Las vitaminas", isCorrect: false }
    ],
    explanation: "Los carbohidratos (como la glucosa) son la fuente de energía primaria y de más fácil acceso para el metabolismo celular. Los lípidos son energía de reserva."
  },
  {
    id: 30,
    subject: "Ciencias Naturales",
    topic: "Física",
    isFrequent: true,
    text: "El enunciado correcto de la Ley de Ohm establece que la corriente eléctrica que fluye por un circuito es:",
    options: [
      { text: "Directamente proporcional al voltaje e inversamente a la resistencia", isCorrect: true },
      { text: "Inversamente proporcional al voltaje y directamente a la resistencia", isCorrect: false },
      { text: "Igual al producto del voltaje multiplicado por la resistencia", isCorrect: false },
      { text: "Constante sin importar las variaciones de voltaje y resistencia", isCorrect: false }
    ],
    explanation: "I = V/R. A mayor voltaje, mayor corriente (relación directa). A mayor resistencia, menor corriente (relación inversa)."
  },
  {
    id: 31,
    subject: "Ciencias Naturales",
    topic: "Evolución",
    isFrequent: true,
    text: "Según la teoría de Charles Darwin, las especies cambian a lo largo del tiempo debido a que:",
    options: [
      { text: "Los individuos con características favorables sobreviven y se reproducen más", isCorrect: true },
      { text: "Los individuos deciden cambiar conscientemente para adaptarse al entorno", isCorrect: false },
      { text: "Las mutaciones siempre ocurren de forma perfectamente dirigida al ambiente", isCorrect: false },
      { text: "El medio ambiente modifica directamente los genes durante la vida del organismo", isCorrect: false }
    ],
    explanation: "Esto describe la Selección Natural: la naturaleza 'selecciona' a los organismos mejor adaptados, que logran dejar más descendencia con esos rasgos ventajosos."
  },
  {
    id: 32,
    subject: "Ciencias Naturales",
    topic: "Química orgánica",
    isFrequent: false,
    text: "¿Cuál es la característica principal que define a los compuestos orgánicos?",
    options: [
      { text: "Están basados en cadenas de átomos de carbono", isCorrect: true },
      { text: "Siempre se disuelven fácilmente en agua", isCorrect: false },
      { text: "Tienen puntos de fusión extremadamente altos", isCorrect: false },
      { text: "No contienen oxígeno en su estructura molecular", isCorrect: false }
    ],
    explanation: "La química orgánica es esencialmente la química del carbono. Todos los compuestos orgánicos tienen un esqueleto formado por enlaces carbono-carbono y carbono-hidrógeno."
  },
  {
    id: 33,
    subject: "Ciencias Naturales",
    topic: "Física — Ondas",
    isFrequent: true,
    text: "La radiación ultravioleta (UV) del sol puede causar daños en la piel porque:",
    options: [
      { text: "Tiene alta frecuencia y energía capaz de dañar el ADN celular", isCorrect: true },
      { text: "Tiene muy baja frecuencia y penetra profundamente los músculos", isCorrect: false },
      { text: "Es una onda mecánica sonora que rompe las membranas celulares", isCorrect: false },
      { text: "Su temperatura instantánea quema la superficie de la piel", isCorrect: false }
    ],
    explanation: "Las ondas UV tienen longitudes de onda cortas y frecuencias altas, lo que les da suficiente energía (fotones) para romper enlaces químicos y dañar el material genético."
  },
  {
    id: 34,
    subject: "Ciencias Naturales",
    topic: "Ecosistemas",
    isFrequent: false,
    text: "En la cadena trófica de un ecosistema, ¿cuál es la función principal de los organismos productores?",
    options: [
      { text: "Producir materia orgánica a partir de inorgánica mediante fotosíntesis", isCorrect: true },
      { text: "Consumir otros organismos para obtener energía", isCorrect: false },
      { text: "Descomponer la materia muerta y reciclar los nutrientes", isCorrect: false },
      { text: "Regular pasivamente la temperatura del medio ambiente", isCorrect: false }
    ],
    explanation: "Los productores (como plantas y algas) son organismos autótrofos; utilizan la energía del sol para sintetizar su propio alimento (glucosa), sirviendo de base a toda la red alimentaria."
  }
];

export default questions;
