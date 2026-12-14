/*
 * Capítulos del libro "La magia de los helados" (contenido fiel al ebook).
 * Solo se lee en el servidor: cada pantalla recibe únicamente lo que muestra,
 * así el celular no descarga los 11 capítulos completos para ver el inicio.
 */
import "server-only";
import type { CapIndice, Capitulo } from "@dulce/lib/tipos";

export const CAPITULOS: Capitulo[] = [
{ id: "bienvenida", corto: "Bienvenida", kicker: "Antes de empezar · Capítulo 1", titulo: "El mundo de los helados artesanales",
  bajada: "Un postre con historia, una técnica que se aprende y una oportunidad al alcance de tu cocina.",
  bloques: [
  { t: "cita", txt: "Esa sensación de “¡lo hice yo!” es la verdadera magia.", autor: "Emprende Dulce, carta de bienvenida" },
  { t: "texto", titulo: "¡Hola! Qué alegría que estés acá", parrafos: [
    "Escribí La magia de los helados pensando en vos. En la mamá que quiere sorprender a sus hijos un domingo a la tarde, en la amiga que siempre lleva el postre a las reuniones y en la mujer que mira su cocina y piensa que de ahí puede salir algo más: un ingreso extra, un proyecto propio, una nueva etapa.",
    "Mucha gente cree que el helado artesanal es cosa de heladerías, con máquinas enormes y fórmulas secretas. La verdad es otra: con una cacerola, un batidor, un freezer común y las proporciones correctas se pueden lograr helados cremosos, sabrosos y dignos de vidriera.",
    "Mi consejo: no intentes hacerlas todas juntas. Elegí la que más te tiente, preparala con calma y disfrutá ese momento en que la probás por primera vez.",
    "P. D.: si es tu primera vez, empezá por la Vainilla sin máquina (receta 51). Lleva cuatro ingredientes, no necesita máquina y sale perfecta."],
    boton: ["Ver la Vainilla sin máquina", "/recetas/51"] },
  { t: "texto", titulo: "Un poco de historia", parrafos: [
    "Mucho antes de que existieran las heladeras y los freezers, distintas culturas ya preparaban postres fríos con nieve o hielo traídos de las montañas, mezclados con frutas, miel o jugos. Eran un lujo reservado para pocos, porque conservar el frío era costoso y difícil.",
    "Con el paso de los siglos, en Italia y en Francia se perfeccionaron las técnicas, y los helados de crema llegaron a los cafés y a las mesas de fiesta. En el Río de la Plata, la llegada de miles de inmigrantes italianos dejó una tradición heladera muy fuerte: la bocha, el cucurucho, el cuarto kilo y los sabores como el sambayón o el dulce de leche son parte de nuestra cultura cotidiana."] },
  { t: "tarjetas", titulo: "¿Qué hace “artesanal” a un helado?", intro: "Se elabora en tandas pequeñas, con ingredientes reales —leche, crema, fruta, chocolate— y para consumirse en poco tiempo. Tocá cada tarjeta.", items: [
    ["Menos aire", "Las máquinas industriales incorporan mucho aire para aumentar el volumen. El artesanal tiene menos, por eso es más denso, más sabroso y un pote pesa más."],
    ["Ingredientes que se reconocen", "Fruta de verdad, chocolate de verdad, dulce de leche de verdad."],
    ["Frescura", "Se elabora para disfrutarse en días o pocas semanas, no meses."],
    ["Personalidad", "Cada helado lleva el toque de quien lo hace: un poco más de limón, una veta más generosa, una combinación propia."]] },
  { t: "tarjetas", titulo: "Tres familias, infinitos sabores", intro: "Todas las recetas pertenecen a una de estas tres familias. Conocerlas te ayuda a entender por qué cada receta lleva lo que lleva.", items: [
    ["I · Helados de crema", "Tienen base de leche y crema, y a veces yemas cocidas. Son untuosos, redondos y se derriten despacio en la boca. Vainilla, chocolate, dulce de leche y todos los clásicos de heladería."],
    ["II · Helados al agua", "También llamados sorbetes. Llevan fruta, agua y azúcar, sin lácteos ni huevo. Son livianos, intensos y muy refrescantes. Aptos para quienes no consumen leche."],
    ["III · Semifríos y sin máquina", "Se hacen con crema batida, que aporta el aire que en una heladería da la máquina. No necesitan batirse durante la congelación y muchos se cortan en rodajas, como una torta."]] },
  { t: "carrusel", titulo: "Por qué el helado es una gran oportunidad", items: [
    ["Se vende todo el año", "En verano es protagonista, y en invierno se transforma en postre: tortas heladas, semifríos, copas para cumpleaños."],
    ["La inversión inicial es baja", "Podés empezar con lo que ya tenés en tu cocina y un freezer."],
    ["Tiene buen margen", "Cuando calculás bien tus costos. La calculadora de esta app hace la cuenta con vos."],
    ["Es fácil de personalizar", "Sabores propios, packaging con tu marca, combos para fechas especiales."],
    ["Para tener en cuenta", "Emprender con alimentos implica responsabilidades: higiene, cadena de frío y requisitos legales de tu localidad."]] },
  { t: "quiz", id: "mitos", titulo: "Mitos y verdades del helado casero", intro: "¿Verdadero o falso? Tocá tu respuesta.", ops: ["Verdadero", "Falso"], preguntas: [
    ["“Sin máquina no sale cremoso.”", 1, "Falso. Con la técnica correcta —crema batida o batido manual— se logran helados muy cremosos. El módulo 4 lo demuestra."],
    ["“Para que sea más sano, le saco azúcar.”", 1, "Cuidado. En el helado, el azúcar es estructura: sin ella, se vuelve un bloque de hielo. Mejor elegí sorbetes de fruta o porciones más chicas."],
    ["“El frío adormece el gusto: antes de congelarse, la mezcla tiene que saber un poco más dulce.”", 0, "Verdadero. Por eso la mezcla siempre tiene que saber un poco más dulce e intensa de lo que esperás del resultado final."],
    ["“El helado casero dura meses.”", 1, "No. Sin conservantes, se disfruta mejor fresco. Esa es, justamente, su gracia."],
    ["“Para que sea casero tiene que llevar huevo.”", 1, "Falso. Los sorbetes, los helados económicos y los sin máquina de este libro se hacen sin yemas."],
    ["“El helado artesanal tiene menos aire que el industrial.”", 0, "Verdadero. Por eso es más denso, más sabroso y un pote pesa más."],
    ["“Hacen falta ingredientes caros.”", 1, "No necesariamente. El módulo 3 usa leche, leche en polvo y maicena: ingredientes accesibles que rinden mucho."]],
    resultados: [[0, "Seguí leyendo", "Hay muchos mitos dando vueltas. Este capítulo y el recetario te van a dar seguridad."], [4, "¡Muy bien!", "Ya distinguís lo que es mito de lo que es técnica."], [7, "¡Experta en helado!", "Acertaste todas. Estás lista para la cocina."]] },
  { t: "reflexion", id: "motivo", pregunta: "¿Por qué querés hacer helados? ¿Para tu familia, un ingreso extra, un proyecto propio?", ayuda: "Escribilo: te va a servir para volver a tu porqué en los días difíciles." },
  { t: "dato", titulo: "Una frase para tu cocina", txt: "“Las cosas grandes no se hacen de golpe: se hacen de a una bocha por vez.”" }] },

{ id: "como-usar", corto: "Cómo usar el recetario", kicker: "Capítulo 2", titulo: "Cómo usar este recetario",
  bajada: "Todas las recetas siguen la misma estructura, para que encuentres todo de un vistazo.",
  bloques: [
  { t: "carrusel", titulo: "La anatomía de cada receta", items: [
    ["La foto", "La foto del helado terminado, para que sepas a qué apuntar."],
    ["El nombre", "Y una línea que resume su sabor."],
    ["Los datos rápidos", "Tiempo de preparación activa, tiempo de congelación (con el reposo previo, si lo lleva), rendimiento y dificultad."],
    ["Los ingredientes", "Con cantidades exactas en gramos y mililitros, y su equivalencia en tazas o cucharadas."],
    ["La preparación", "En un máximo de ocho pasos cortos."],
    ["El recuadro final", "El secreto de textura, cómo conservarlo y una idea para presentarlo y venderlo."]] },
  { t: "tarjetas", titulo: "Dificultad, tiempos y porciones", items: [
    ["Fácil", "Mezclar, cocinar a fuego suave y enfriar."],
    ["Intermedia", "Lleva yemas cocidas, infusiones o caramelo; requiere atención."],
    ["Tiempos y rendimientos", "Son orientativos: dependen de tu freezer, de la máquina, de la temperatura de tu cocina y de los ingredientes."],
    ["Una porción", "Equivale a unos 125 ml, es decir, dos bochas chicas."]] },
  { t: "tabla", titulo: "Medidas y equivalencias", cabeza: ["Medida", "Equivale"], filas: [
    ["1 taza", "240 ml"], ["1 cucharada (cda)", "15 ml"], ["1 cucharadita (cdita)", "5 ml"], ["1 taza de azúcar", "≈ 200 g"], ["1 taza de leche en polvo", "≈ 110 g"],
    ["1 cda de maicena", "≈ 10 g"], ["1 cda de cacao", "≈ 7 g"], ["1 lata de leche condensada", "≈ 395 g"], ["1 sobre de gelatina", "≈ 7 g"], ["1 taza de azúcar impalpable", "≈ 120 g"]],
    boton: ["Abrir el conversor de medidas", "/calculadora/medidas"] },
  { t: "tabla", titulo: "Así le decimos en cada país", cabeza: ["En el libro", "También se dice"], filas: [
    ["Crema de leche", "nata, crema para batir"], ["Frutilla", "fresa"], ["Durazno", "melocotón"], ["Ananá", "piña"], ["Banana", "plátano, guineo"], ["Maní", "cacahuate, cacahuete"],
    ["Dulce de leche", "arequipe, cajeta, manjar"], ["Maicena", "fécula o almidón de maíz"], ["Galletitas", "galletas"], ["Pasta de maní", "mantequilla de maní"],
    ["Chocolate para taza", "chocolate de mesa"], ["Heladera", "refrigerador, nevera"], ["Freezer", "congelador"]] },
  { t: "pasos", id: "batido", titulo: "Ejercicio guiado: el método del batido (sin máquina)", intro: "Las recetas de los módulos 1, 2 y 3 se pueden hacer sin máquina. El resultado es un poco menos aireado, pero igual de rico. Seguilo con tu próxima base: los temporizadores siguen corriendo aunque cambies de sección.", items: [
    { titulo: "Base bien fría", txt: "Prepará la base de la receta y dejala reposar en la heladera hasta que esté bien fría." },
    { titulo: "Recipiente frío", txt: "Volcala en un recipiente metálico o de vidrio, ancho y poco profundo, enfriado de antemano." },
    { titulo: "Primer freezer: 45 minutos", txt: "Llevá al freezer 45 minutos, hasta que los bordes empiecen a congelarse.", timer: 45 },
    { titulo: "Batí", txt: "Batí con batidor de mano, tenedor o batidora eléctrica, mezclando los bordes congelados con el centro. La idea es romper los cristales de hielo mientras se forman, para que queden muy pequeños." },
    { titulo: "Repetí tres o cuatro veces", txt: "Repetí cada 30 a 40 minutos, tres o cuatro veces, hasta que tenga consistencia de helado blando. Usá el temporizador en cada vuelta.", timer: 35, vueltas: 4 },
    { titulo: "Trozos y vetas", txt: "En la última vuelta, sumá los trozos o las vetas que indique la receta." },
    { titulo: "Reposo final", txt: "Tapá con film en contacto y dejá en el freezer 2 a 3 horas más antes de servir.", timer: 150 }] },
  { t: "tarjetas", titulo: "Si tenés máquina", items: [
    ["Bowl congelado", "Congelá el bowl de la máquina el tiempo que indique el fabricante (en general, de 12 a 24 h)."],
    ["Base bien fría", "La base tiene que entrar bien fría, a la temperatura de la heladera."],
    ["Hasta dos tercios", "Llenala solo hasta dos tercios: el helado aumenta de volumen al batirse."],
    ["Textura soft", "Apagala cuando tenga textura de helado soft y terminá de endurecerlo en el freezer."],
    ["Ojo con la capacidad", "Si tu máquina es de 1 litro y la receta rinde 1,4 litros, procesá en dos tandas y guardá la segunda mitad de la base en la heladera mientras tanto. La calculadora de porciones te dice cuántas tandas hacer."],
    ["Para los sorbetes", "En los helados al agua el batido es todavía más importante: sin él se forma un bloque de hielo. Si igual se te endurece, raspalo con un tenedor y servilo como granizado."],
    ["El atajo de las cubeteras", "Congelá la base en cubeteras. Al servir, procesá los cubos en la procesadora, raspando las paredes, hasta que quede cremoso. Ideal para sorbetes."]] },
  { t: "cita", txt: "La mejor inversión: una balanza digital de cocina. Las tazas varían mucho de una casa a otra; los gramos, nunca." },
  { t: "dato", titulo: "Antes de cada receta", txt: "Leela completa y pesá todos los ingredientes antes de encender el fuego. Prepará un bowl con agua y hielo, y hacé lugar en el freezer." }] },

{ id: "utensilios", corto: "Utensilios", kicker: "Capítulo 3", titulo: "Utensilios básicos",
  bajada: "No necesitás comprar todo hoy: con lo esencial ya podés hacer la mitad de este libro. Marcá lo que ya tenés.",
  bloques: [
  { t: "checklist", id: "ut-imp", titulo: "Imprescindibles", items: [
    ["Balanza digital", "Para pesar con precisión. En helados, unos gramos de más o de menos cambian la textura."],
    ["Jarra y cucharas medidoras", "Para líquidos y cantidades chicas: esencias, sal, gelatina, glucosa."],
    ["Bowls de acero o vidrio", "Al menos tres, y uno grande para armar el baño de agua con hielo."],
    ["Cacerola de fondo grueso", "Reparte el calor de forma pareja y evita que la leche o las yemas se peguen."],
    ["Batidor de mano", "Para disolver azúcar, cacao y maicena sin grumos."],
    ["Espátula de silicona", "Para revolver la crema, raspar la cacerola e incorporar con movimientos envolventes."],
    ["Licuadora o mixer", "Para hacer purés de fruta y dejar las bases perfectamente lisas."],
    ["Colador fino", "Para retirar semillas, fibras, cáscaras e infusiones."],
    ["Recipientes para freezer", "Con tapa hermética. Los metálicos enfrían más rápido; los de plástico grueso son prácticos."],
    ["Film y bochero", "El film en contacto evita la escarcha; el bochero (cuchara para helado) da bochas prolijas."]] },
  { t: "checklist", id: "ut-rec", titulo: "Muy recomendables (para ir sumando de a poco)", items: [
    ["Batidora eléctrica", "Fundamental para los helados sin máquina: bate la crema en minutos."],
    ["Procesadora", "Para pastas de frutos secos, galletitas molidas y el helado de banana."],
    ["Termómetro de cocina", "Te dice cuándo la crema con yemas llegó a 82 °C, sin adivinar."],
    ["Máquina de helados", "Opcional. Da más cremosidad y ahorra el batido manual."],
    ["Budinera o molde", "Para los semifríos que se cortan en rodajas, forrada con film."],
    ["Biberón o manga", "Para hacer vetas prolijas de dulce de leche o salsas."]] },
  { t: "checklist", id: "ut-venta", titulo: "Si vas a vender", items: [
    ["Freezer exclusivo", "Solo para tus helados: más espacio, menos olores y temperatura estable."],
    ["Termómetro de freezer", "Para controlar que se mantenga a −18 °C o menos."],
    ["Conservadora y geles", "Para que los pedidos lleguen firmes a destino."],
    ["Etiquetas y marcador", "Para rotular sabor, fecha y alérgenos en cada pote."]] },
  { t: "cita", txt: "No hace falta tener todo desde el primer día. Sumá cada utensilio cuando una receta o un pedido te lo pida, y reinvertí parte de lo que vendés." },
  { t: "dato", titulo: "Cuidá tus herramientas", txt: "Lavá el bowl de la máquina a mano, sin esponjas abrasivas, y secalo bien antes de congelarlo. Guardá los utensilios de helados separados de los de cocina salada." },
  { t: "reflexion", id: "ut-proximo", pregunta: "¿Qué utensilio vas a sumar primero y para qué receta?", ayuda: "Anotalo con su precio aproximado: así lo incluís en tu plan de reinversión." }] },

{ id: "ingredientes", corto: "Ingredientes", kicker: "Capítulo 4", titulo: "Ingredientes y sus funciones",
  bajada: "Cada ingrediente cumple una tarea. Entenderla es lo que te va a permitir crear tus propios sabores.",
  bloques: [
  { t: "tarjetas", titulo: "Los lácteos", items: [
    ["Leche entera", "Es la base líquida de casi todos los helados de crema. Aporta proteínas y algo de grasa. Usá siempre entera: la descremada da helados más duros y con más cristales."],
    ["Crema de leche", "Su grasa es la responsable de la cremosidad y de que el sabor dure en la boca. Para batir, elegí una con alrededor de 35 % de materia grasa o más (crema para batir o nata)."],
    ["Leche en polvo", "El truco profesional más barato. Aporta sólidos lácteos sin agregar agua: menos cristales, más cuerpo y más sabor a leche."],
    ["Leche condensada", "Es leche concentrada con mucho azúcar. Endulza y aporta sólidos a la vez: por eso es la base de los helados sin máquina."],
    ["Yogur", "Suma acidez y frescura. El entero o el griego dan mejor textura que el descremado."]] },
  { t: "tarjetas", titulo: "Los endulzantes", items: [
    ["Azúcar", "No solo endulza: baja el punto de congelación. Gracias a ella el helado queda blando y se puede bochear. Si la reducís mucho, el helado se vuelve una piedra."],
    ["Glucosa o miel", "La glucosa (jarabe de maíz) evita que el azúcar cristalice y le da elasticidad al helado. Con una cucharada alcanza. Se consigue en casas de repostería; la miel suave es una buena alternativa."],
    ["Dulce de leche", "Endulza, da sabor y aporta sólidos. El repostero es el mejor para vetear."]] },
  { t: "tarjetas", titulo: "Los que dan estructura", items: [
    ["Yemas de huevo", "Son emulsionantes naturales: unen el agua con la grasa y dan una textura sedosa. En este libro siempre se cocinan hasta 82 °C, nunca se usan crudas."],
    ["Maicena", "Un estabilizante económico: retiene el agua y retrasa la formación de cristales. Es la base de los helados del módulo 3."],
    ["Gelatina sin sabor", "Le da cuerpo a los sorbetes y los hace más rendidores. No es apta para veganos."]] },
  { t: "tarjetas", titulo: "Los que dan sabor", items: [
    ["Cacao amargo", "Sabor intenso a bajo costo. Siempre mezclalo antes con el azúcar y hacelo hervir: así se hidrata y pierde el gusto a polvo."],
    ["Chocolate", "Semiamargo (de 50 a 70 % de cacao) para sabores profundos; con leche para sabores suaves; blanco para bases dulces. El chocolate para taza es la opción económica."],
    ["Frutas", "Siempre maduras y, en lo posible, de estación: tienen más sabor y cuestan menos. Las congeladas son una gran alternativa. Las ácidas, como el limón, se agregan con la base fría."],
    ["Esencias y extractos", "El extracto natural tiene un sabor más fino; la esencia es más económica. La vainilla blanca no colorea las bases claras."],
    ["Frutos secos y maní", "Tostalos siempre: el calor multiplica su sabor. Recordá que son alérgenos importantes."],
    ["Sal", "Una pizca no se nota como sabor salado: realza el chocolate, el dulce de leche y el maní."]] },
  { t: "cita", txt: "Un helado es, básicamente, agua + grasa + azúcar + sólidos. Mucha agua forma cristales; mucho azúcar impide que congele; mucha grasa deja sensación grasosa.", autor: "La fórmula del equilibrio" },
  { t: "quiz", id: "ing-quiz", titulo: "¿Qué ingrediente usarías?", intro: "Elegí el ingrediente que resuelve cada situación.", preguntas: [
    ["Querés más cuerpo y sabor a leche sin agregar agua.", 1, "La leche en polvo aporta sólidos lácteos sin agua: menos cristales y más cuerpo.", ["Más leche", "Leche en polvo", "Agua"]],
    ["Querés que el helado quede blando y se pueda bochear.", 0, "El azúcar baja el punto de congelación. Si la reducís mucho, el helado se vuelve una piedra.", ["Azúcar", "Gelatina", "Leche descremada"]],
    ["Querés evitar que el azúcar cristalice y darle elasticidad.", 2, "Con una cucharada de glucosa alcanza. La miel suave es una buena alternativa.", ["Sal", "Cacao", "Glucosa"]],
    ["Necesitás un estabilizante económico para un helado rendidor.", 1, "La maicena retiene el agua y retrasa los cristales. Es la base del módulo 3.", ["Crema", "Maicena", "Yemas crudas"]],
    ["Buscás un emulsionante natural que una el agua con la grasa.", 0, "Las yemas dan textura sedosa. En el libro siempre se cocinan hasta 82 °C.", ["Yemas de huevo", "Esencia", "Agua"]],
    ["Querés realzar el chocolate, el dulce de leche y el maní.", 2, "Una pizca no se nota como sabor salado, pero realza los sabores.", ["Más azúcar", "Limón", "Una pizca de sal"]]],
    resultados: [[0, "Repasá las tarjetas", "Volvé a leer las funciones: entenderlas te va a permitir crear tus propios sabores."], [4, "¡Bien!", "Ya entendés para qué sirve cada ingrediente."], [6, "¡Perfecto!", "Sabés qué hace cada ingrediente. Estás lista para crear sabores propios."]] },
  { t: "dato", titulo: "Cómo elegir la fruta", txt: "Olela: si no tiene perfume en crudo, el helado tampoco lo va a tener. Para helados, la fruta un poco pasada para comer suele ser perfecta." },
  { t: "dato", titulo: "Alergias", txt: "Leche, huevo, maní, frutos secos y gluten son alérgenos frecuentes. Si cocinás para otras personas, preguntá siempre y rotulá cada pote." }] },

{ id: "secretos", corto: "Secretos de cremosidad", kicker: "Capítulo 5", titulo: "Secretos para helados cremosos",
  bajada: "La diferencia entre un helado casero y uno de heladería está en estos detalles.",
  bloques: [
  { t: "carrusel", titulo: "Los 8 secretos de heladería", numerado: true, items: [
    ["Enfriá rápido y dejá madurar", "Apenas termines de cocinar una base, enfriala sobre un bowl con agua y hielo. Después dejala reposar en la heladera al menos 4 horas: las proteínas se hidratan y la grasa se acomoda. El resultado es notablemente más cremoso."],
    ["Todo tiene que estar frío", "La base, el bowl de la máquina y el recipiente donde vas a guardar el helado. Cuanto más rápido se congela, más chicos son los cristales."],
    ["Respetá el azúcar", "Bajar el azúcar parece más sano, pero en helado cambia la textura: queda duro y lleno de hielo. Si querés menos dulzor, elegí recetas menos dulces en lugar de modificar las cantidades."],
    ["Sumá sólidos, no agua", "La leche en polvo, la fruta cocida o reducida y el dulce de leche aportan sabor sin agregar agua. Menos agua libre, menos cristales."],
    ["Batí lo justo", "En la máquina, hasta lograr textura de helado soft. En los helados sin máquina, la crema se bate a medio punto: si la llevás a punto firme, el helado queda arenoso."],
    ["Film en contacto", "Apoyá el film directamente sobre la superficie del helado antes de tapar. Así evitás la escarcha y que tome olores del freezer."],
    ["Freezer frío y cerrado", "Cada vez que abrís el freezer, el helado se ablanda un poco y se vuelve a congelar. Esos ciclos agrandan los cristales."],
    ["Dale unos minutos antes de servir", "Sacalo del freezer entre 5 y 10 minutos antes. Las heladerías lo sirven a unos −12 °C: más blando, más cremoso y con más sabor."]] },
  { t: "tarjetas", titulo: "Las técnicas que vas a usar", items: [
    ["Mezclar en seco", "El cacao, la leche en polvo y la maicena forman grumos al tocar el líquido. Mezclalos primero con el azúcar y sumá la leche de a poco, batiendo."],
    ["Temperar las yemas", "Nunca vuelques las yemas directo a la leche caliente: se cocinan en grumos. Primero agregá un poco de leche caliente sobre las yemas batiendo, y recién después uní todo."],
    ["Infusionar", "Calentá la leche con el ingrediente (menta, canela, café, ralladura), apagá el fuego, tapá y esperá el tiempo indicado. Después colá."],
    ["Movimientos envolventes", "Con una espátula, cortá la mezcla por el centro, llevá hacia el borde y girá el bowl. Así no se pierde el aire de la crema batida."],
    ["Vetas y trozos", "Siempre al final del batido y bien fríos: si los sumás antes, se hunden o se deshacen."]] },
  { t: "selector", titulo: "¿Qué le pasó a tu helado?", intro: "Elegí el problema y te digo por qué pasa y cómo lo solucionás.", opciones: [
    ["Duro como una piedra", "Poco azúcar o demasiada agua.", "Respetá las cantidades y sumá 1 cda de glucosa."],
    ["Cristales de hielo", "Enfriado lento o freezer que se abre mucho.", "Base bien fría, film en contacto, no recongelar."],
    ["Textura arenosa", "Crema batida de más o exceso de leche en polvo.", "Crema a medio punto y medidas exactas."],
    ["Se derrite enseguida", "Exceso de azúcar o de alcohol.", "No agregues de más y guardalo en la zona más fría."],
    ["Sabor apagado", "El frío adormece el gusto.", "Probá la base: tiene que ser un poco más intensa."],
    ["Gusto a freezer", "Recipiente mal tapado.", "Usá recipientes herméticos y film en contacto."]] },
  { t: "dato", titulo: "El truco de la cuchara", txt: "Para saber si una crema con yemas está lista, mojá una cuchara de madera y pasá el dedo por el dorso. Si la marca queda limpia y no se cierra, la crema “napa”: está a punto." },
  { t: "dato", titulo: "Nunca recongeles", txt: "Un helado que se derritió no vuelve a quedar igual: pierde textura y, sobre todo, puede no ser seguro. Si se derritió, se descarta." },
  { t: "cita", txt: "Cada helado que no sale perfecto te enseña algo que una receta sola no puede explicar." },
  { t: "reflexion", id: "sec-aprendi", pregunta: "¿Qué te salió distinto la última vez y qué vas a cambiar en la próxima tanda?", ayuda: "Tu propio cuaderno de pruebas: así cada tanda sale mejor." }] },

{ id: "higiene", corto: "Higiene y seguridad", kicker: "Capítulo 6", titulo: "Higiene y manipulación segura",
  bajada: "El helado es un alimento delicado: se elabora con lácteos y no se cocina antes de comerse. La higiene no es un detalle, es la base.",
  bloques: [
  { t: "checklist", id: "hig-vos", titulo: "Antes de empezar: vos", reset: "Empezar un día nuevo", items: [
    ["Me lavé las manos con agua y jabón al menos 20 segundos", "Antes de empezar y cada vez que toque algo que no sea un ingrediente (el celular, la basura, la cara)."],
    ["Pelo recogido o cofia", ""], ["Sin anillos, pulseras ni reloj", ""], ["Delantal limpio", ""], ["Uñas cortas y limpias", ""],
    ["Heridas cubiertas con curita y guante", ""],
    ["Estoy sana", "No elabores alimentos si tenés diarrea, vómitos o fiebre."],
    ["Cuchara limpia para cada prueba", ""]] },
  { t: "checklist", id: "hig-sup", titulo: "Superficies y utensilios", reset: "Empezar un día nuevo", items: [
    ["Mesadas lavadas, enjuagadas y desinfectadas", "Antes y después de cocinar, con productos aptos para superficies en contacto con alimentos, respetando la dilución del envase."],
    ["Secado con papel descartable o al aire", ""], ["Repasadores limpios (se cambian todos los días)", ""],
    ["Bowl de la máquina, paletas y recipientes lavados y secos", ""],
    ["Ingredientes revisados", "Leche y crema pasteurizadas y en fecha; huevos limpios y sin rajaduras; frutas bien lavadas. Si algo tiene olor, color o textura extraños, se descarta."]] },
  { t: "tarjetas", titulo: "Temperaturas seguras y contaminación cruzada", items: [
    ["Heladera: 5 °C o menos", "Un termómetro te saca la duda."],
    ["Freezer: −18 °C o menos", "Medilo con un termómetro de freezer, sobre todo en verano."],
    ["Bases cocidas", "Se enfrían rápido, en baño de agua con hielo, y van a la heladera. No las dejes a temperatura ambiente más de 2 horas."],
    ["No se recongela", "Un helado que se descongeló no se vuelve a congelar."],
    ["Utensilios separados", "Usá tablas, cuchillos y utensilios distintos para ingredientes crudos y preparaciones listas."],
    ["Primero sin alérgenos", "Elaborá primero los sabores sin alérgenos y al final los que llevan maní, frutos secos o galletitas. Lavá todo entre tanda y tanda."]] },
  { t: "alergenos", titulo: "Alérgenos en el recetario" },
  { t: "checklist", id: "hig-etiq", titulo: "Qué tiene que decir tu etiqueta", items: [
    ["Nombre del producto", ""], ["Ingredientes en orden de cantidad", ""], ["Alérgenos destacados", ""], ["Peso o volumen", ""], ["Fecha de elaboración", ""],
    ["“Conservar a −18 °C. No volver a congelar una vez descongelado”", ""], ["Tus datos de contacto", ""]] },
  { t: "cita", txt: "Ante la duda, descartá. Ningún helado vale el riesgo de enfermar a alguien ni la reputación de tu emprendimiento.", autor: "Una regla de oro" },
  { t: "dato", titulo: "Formate", txt: "Si vas a vender, hacé un curso de manipulación de alimentos. En muchos lugares es obligatorio y, además, te da tranquilidad y confianza frente a tus clientes. Los requisitos legales cambian según el país y la ciudad: consultá en la oficina de bromatología de tu municipio." },
  { t: "dato", titulo: "Sambayón y alcohol", txt: "El sambayón lleva vino: rotulalo con la leyenda “contiene alcohol” y no lo ofrezcas a chicos. Tenés una versión sin alcohol en la misma receta." }] },

{ id: "conservacion", corto: "Conservación y packaging", kicker: "Para hacer y para vender", titulo: "Conservación, presentación y packaging",
  bajada: "Un helado bien hecho y mal guardado pierde en días lo que te llevó horas lograr. Y la gente compra primero con los ojos.",
  bloques: [
  { t: "tarjetas", titulo: "Conservación y almacenamiento", items: [
    ["La cadena de frío", "Es mantener el helado congelado en todo momento, desde tu cocina hasta tu cliente. Cada vez que se ablanda y se vuelve a congelar, crecen los cristales. Para los envíos, usá una conservadora con geles refrigerantes, no dejes los potes en el auto y entregá lo antes posible."],
    ["Recipientes y orden", "Usá recipientes herméticos, aptos para freezer, y llenalos casi hasta el borde: menos aire, menos escarcha. Apoyá film en contacto antes de tapar. Rotulá sabor y fecha. Aplicá “primero que entra, primero que sale”. No sobrecargues el freezer: el aire frío tiene que circular."],
    ["Para servir", "Sacá el helado 5 a 10 minutos antes. Sumergí el bochero en agua tibia limpia entre bocha y bocha, y cambiá esa agua seguido."],
    ["¿Cuánto dura un helado casero?", "No hay una fecha universal: depende de la receta, de los ingredientes, de la higiene y de tu freezer. Como referencia de calidad, se disfrutan mejor dentro de la primera o segunda semana. Los que llevan fruta fresca, galletitas o frutos secos pierden calidad antes. Si vas a vender, la fecha de vencimiento debe ajustarse a la normativa de tu localidad."]] },
  { t: "tabla", titulo: "Cuidados según el tipo de helado", cabeza: ["Tipo", "Qué tener en cuenta"], filas: [
    ["Cremas (módulos 1 y 3)", "Se mantienen cremosas más tiempo. Sacalas 5 minutos antes de servir."],
    ["Al agua (módulo 2)", "Endurecen más: sacalos 10 a 15 minutos antes o raspalos."],
    ["Sin máquina (módulo 4)", "Quedan blandos y se cortan bien. Guardalos en la zona más fría."]] },
  { t: "carrusel", titulo: "Envases que funcionan", items: [
    ["Potes térmicos de ¼, ½ y 1 kg", "De poliestireno expandido: los clásicos de heladería. Aíslan muy bien el frío."],
    ["Potes de cartón o papel", "Con tapa: más ecológicos y fáciles de personalizar con un sticker."],
    ["Vasitos de 120 a 200 ml", "Con tapa y cucharita: ideales para porciones individuales, ferias y colegios."],
    ["Frascos de vidrio", "Aptos para freezer: perfectos para regalos y ediciones especiales."]] },
  { t: "checklist", id: "pack-valor", titulo: "Toques que suman valor", items: [
    ["Etiqueta con tu logo, tu Instagram y un detalle propio", "Una frase, un color, un dibujo. Si todos tus potes se ven iguales y prolijos, tu marca se reconoce en una foto."],
    ["Cucharita de madera atada con un hilo", ""], ["Sticker de cierre", "Asegura que el pote no se abrió."],
    ["Tarjetita de agradecimiento", "Con un descuento para la próxima compra."], ["Para eventos: copas, salsas y toppings", "Para armar una mesa de helados."]] },
  { t: "checklist", id: "pack-fotos", titulo: "Fotos que venden", items: [
    ["Luz natural, cerca de una ventana y sin flash", ""], ["Fondo neutro", ""],
    ["Helado recién sacado del freezer", "Las bochas con bordes definidos se ven más apetitosas."], ["Elementos del sabor", "Frutillas, granos de café, una rama de canela."]] },
  { t: "cita", txt: "La gente compra primero con los ojos. Un buen envase protege tu helado y cuenta quién sos." },
  { t: "dato", titulo: "No te olvides", txt: "El envase, la etiqueta, la cucharita y la bolsa también son costos. Incluilos siempre en tu cálculo de precios (en la calculadora van en “Packaging por unidad”).", boton: ["Ir a la calculadora", "/calculadora"] },
  { t: "dato", titulo: "Idea de combo", txt: "“Caja degustación”: cuatro vasitos de sabores distintos en una caja con tu logo. Es un regalo fácil de vender y de mostrar en redes." }] },

{ id: "emprender", corto: "Cómo emprender", kicker: "Para emprender", titulo: "Cómo empezar tu emprendimiento",
  bajada: "No hace falta tenerlo todo resuelto para arrancar. Hace falta dar el primer paso con orden.",
  bloques: [
  { t: "pasos", id: "emp-pasos", titulo: "Ejercicio guiado: tus primeros 7 pasos", intro: "Completá cada paso con tus propias respuestas. Se guarda solo.", items: [
    { titulo: "Empezá con pocos sabores", txt: "Elegí tres o cuatro: un chocolate, un clásico (dulce de leche o vainilla), una crema especial y un frutal. Es mejor tener pocos sabores impecables que muchos regulares.", campo: "¿Cuáles son tus 3 o 4 sabores?" },
    { titulo: "Probá y ajustá", txt: "Hacé una degustación con familia, amigas y vecinas. Pediles opiniones honestas: ¿qué les gustó?, ¿cuál comprarían?, ¿cuánto pagarían? Anotá todo.", campo: "¿Qué te dijeron en la degustación?" },
    { titulo: "Ponete en regla", txt: "Consultá en tu municipio o en la oficina de bromatología qué necesitás para elaborar y vender alimentos desde tu casa: carnet de manipulación de alimentos, habilitaciones, registros y rotulado. Informate también sobre la inscripción impositiva más simple de tu país (por ejemplo, el monotributo en Argentina).", campo: "¿Qué te pidieron y qué te falta?" },
    { titulo: "Armá tu equipamiento mínimo", txt: "Un freezer exclusivo para tus helados, recipientes, balanza, termómetro y una conservadora para las entregas. Lo demás lo vas sumando a medida que vendés.", campo: "¿Qué tenés y qué te falta comprar?" },
    { titulo: "Definí tu propuesta", txt: "¿Qué te hace distinta? Puede ser un sabor regional, una línea sin lácteos con los sorbetes, postres helados para cumpleaños o un packaging que enamora. Elegí un nombre, unos colores y una forma de hablarle a tus clientes.", campo: "Tu nombre, tus colores y lo que te hace distinta" },
    { titulo: "Arrancá con preventa", txt: "Publicá los sabores de la semana, tomá pedidos hasta un día fijo y recién ahí producí. Así no invertís de más ni te queda helado sin vender.", campo: "¿Qué día cerrás los pedidos y qué día entregás?" },
    { titulo: "Escuchá a tus clientas", txt: "Preguntá qué les gustó, qué sabor extrañan y cómo prefieren recibir sus pedidos. Las mejores ideas para crecer suelen venir de quienes ya te compran.", campo: "¿Qué te gustaría preguntarles?" }] },
  { t: "tarjetas", titulo: "Modalidades de venta", items: [
    ["Por encargo", "Pedidos por WhatsApp con día fijo de entrega. No tenés stock parado y producís lo justo."],
    ["Barrio y oficinas", "Vecinos, edificios y lugares de trabajo: un pedido semanal con sabores rotativos."],
    ["Ferias y eventos", "Vasitos individuales y conservadora. Ideales para darte a conocer."],
    ["Cumpleaños y mesas dulces", "Tortas heladas, semifríos y copas para armar. Se venden con anticipación."],
    ["Cafeterías y restaurantes", "Ofrecé dos o tres sabores como postre de la casa, con precio mayorista."],
    ["Fechas especiales", "Día de la Madre, Día del Niño, fiestas de fin de año: ediciones limitadas."]] },
  { t: "tabla", titulo: "Una semana de ejemplo", cabeza: ["Día", "Tarea"], filas: [
    ["Lunes", "Cerrás los pedidos de la semana y hacés las compras."], ["Martes", "Preparás las bases y las dejás madurar en la heladera."],
    ["Miércoles", "Batís, envasás, rotulás y llevás al freezer."], ["Jueves a sábado", "Entregas, ventas y fotos para redes."], ["Domingo", "Descanso y repaso de números de la semana."]] },
  { t: "checklist", id: "emp-lista", titulo: "Lista para tu primera venta", items: [
    ["Tres o cuatro sabores probados y aprobados", ""], ["Costos calculados y precios definidos", "Usá la calculadora de esta app."], ["Potes, etiquetas y conservadora listos", ""],
    ["Requisitos de tu municipio consultados", ""], ["Instagram y WhatsApp con fotos, precios y forma de pedir", ""]] },
  { t: "test", id: "emp-test", titulo: "Test: ¿qué tan lista estás para vender?", intro: "Respondé con sinceridad. El resultado te dice por dónde seguir.", preguntas: [
    ["¿Tenés tus sabores definidos y probados?", [["Todavía no elegí", 0], ["Los elegí, me falta probarlos", 1], ["Sí, probados y aprobados", 2]]],
    ["¿Sabés cuánto te cuesta cada pote o vasito?", [["No tengo idea", 0], ["Más o menos", 1], ["Sí, lo calculé", 2]]],
    ["¿Consultaste los requisitos de tu municipio?", [["No", 0], ["Empecé a averiguar", 1], ["Sí, ya sé qué necesito", 2]]],
    ["¿Tenés freezer, envases y conservadora para entregar?", [["Me falta casi todo", 0], ["Tengo parte", 1], ["Sí, todo listo", 2]]],
    ["¿Tenés una forma clara de tomar pedidos?", [["No", 0], ["Por WhatsApp, sin un día fijo", 1], ["Sí, con preventa y día fijo", 2]]]],
    resultados: [[0, "Estás en la etapa de preparación", "Empezá por elegir tus 3 o 4 sabores y hacé tu primera degustación. Paso a paso: no necesitás ver toda la escalera."],
      [5, "Estás muy cerca", "Calculá tus costos en la calculadora, consultá en tu municipio y armá tu preventa. Tu primera venta puede ser este mes."],
      [9, "¡Estás lista para vender!", "Publicá tus sabores de la semana y abrí la preventa. Usá el generador de mensajes del capítulo de promoción."]] },
  { t: "cita", txt: "No necesitás ver toda la escalera. Solo necesitás subir el primer escalón." },
  { t: "dato", titulo: "Separá tu plata", txt: "Lo que entra por ventas no es todo ganancia. Separá lo que necesitás para reponer ingredientes antes de usar el resto. En “Pedidos → Resumen” la app te dice cuánto separar." },
  { t: "dato", titulo: "Empezá por casa", txt: "Tus primeras clientas probablemente sean conocidas. Tratalas como clientas: precio claro, entrega puntual y un envase prolijo. Así nace la recomendación." }] },

{ id: "costos", corto: "Costos y precios", kicker: "Para emprender", titulo: "Costos, precios y ganancias",
  bajada: "Vender sin calcular es trabajar gratis sin darte cuenta. Hagamos la cuenta juntas, paso a paso.",
  bloques: [
  { t: "cita", txt: "Vender sin calcular es trabajar gratis sin darte cuenta." },
  { t: "tarjetas", titulo: "Qué entra en tu costo", items: [
    ["Ingredientes", "Lo que usás de cada envase, no el envase entero. La cuenta: precio del envase ÷ cantidad del envase × cantidad que usás."],
    ["Packaging", "Pote o vasito, tapa, cucharita, etiqueta."],
    ["Costos indirectos", "Gas, luz (el freezer consume todo el día), agua y limpieza. Una forma simple de estimarlos es sumar entre un 10 y un 15 % al costo de los ingredientes."],
    ["Tu trabajo", "El precio tiene que dejarte una ganancia que pague tus horas."]] },
  { t: "carrusel", titulo: "El ejemplo del libro: Vainilla económico (receta 36)", numerado: true, items: [
    ["Ingredientes de la tanda", "Leche $1.500 · leche en polvo $675 · azúcar $216 · maicena $126 · esencia $150 · glucosa $120. Total: $2.787. (Los precios son inventados para que veas la cuenta.)"],
    ["Sumá los indirectos", "Gas, luz y limpieza (15 %): $418. Costo de la tanda (≈ 1,3 litros): $3.205."],
    ["Contá la merma", "Siempre se pierde algo. Aunque la tanda rinda unos 1,3 litros, se calculan 10 vasitos de 125 ml (1,25 litros) y no más."],
    ["Costo por vasito", "Helado: $3.205 ÷ 10 = $320. Packaging (vasito, tapa, cucharita, etiqueta): $180. Costo total por vasito: $500."],
    ["Precio de venta", "Costo × 2,8 = $1.400. Un método simple es multiplicar el costo total por un número entre 2,5 y 3."],
    ["Tu ganancia", "Ganancia bruta por vasito: $900. Ganancia bruta de la tanda (10 vasitos): $9.000."]] },
  { t: "boton", txt: "Abrir la calculadora con este ejemplo", accion: "ejemplo-libro" },
  { t: "tarjetas", titulo: "El precio final se decide con tres preguntas", items: [
    ["¿Cubre mis costos y me deja ganancia?", "Si no, no es un precio: es una pérdida."],
    ["¿Cuánto cobran otros en mi zona?", "Mirá heladerías y emprendimientos parecidos. No hace falta ser la más barata."],
    ["¿Qué valor percibe mi cliente?", "Un packaging lindo, un sabor especial o la entrega a domicilio justifican un precio mayor."]] },
  { t: "dato", titulo: "¿Cuántos necesito vender?", txt: "Sumá tus costos fijos del mes (por ejemplo, el aumento en la factura de luz por el freezer, publicidad e impuestos) y dividilo por tu ganancia por unidad. Si tus fijos son $36.000 y ganás $900 por vasito, necesitás vender 40 vasitos al mes para cubrirlos. A partir del 41, empezás a ganar.", boton: ["Calcular mi punto de equilibrio", "/calculadora/vender"] },
  { t: "checklist", id: "cos-cuidar", titulo: "Para cuidar tu ganancia", items: [
    ["Compro los ingredientes secos por mayor y la fruta en temporada", ""], ["Uso las bases del módulo 3 para los productos de mayor volumen", ""],
    ["Reviso mis costos todos los meses y actualizo los precios", ""], ["Cobro el envío aparte y planifico las degustaciones", ""]] },
  { t: "dato", titulo: "Error frecuente", txt: "Calcular solo los ingredientes “grandes” y olvidar la esencia, el gas o la cucharita. Todo suma: anotá todo." },
  { t: "dato", titulo: "Tu trabajo vale", txt: "Si una tanda te lleva 3 horas, preguntate: ¿cuánto quiero ganar por hora? Ese número tiene que estar dentro de tu ganancia, no afuera. La calculadora te muestra tu ganancia por hora." }] },

{ id: "promocion", corto: "Promoción y ventas", kicker: "Para vender más", titulo: "Cómo promocionar tus helados",
  bajada: "No alcanza con hacer helados riquísimos: la gente tiene que saber que existen.",
  bloques: [
  { t: "tarjetas", titulo: "Instagram: tu vidriera", items: [
    ["Fotos", "Con luz natural, fondo neutro y el helado recién servido."],
    ["Videos cortos del proceso", "La cuchara entrando en el pote, el dulce de leche cayendo en vetas, el chocolate que se quiebra. Esos videos se comparten muchísimo."],
    ["Historias diarias", "Encuestas (“¿qué sabor querés el viernes?”), detrás de escena, pedidos que salen."],
    ["Historias destacadas fijas", "Con sabores, precios, cómo pedir y opiniones de clientes."]] },
  { t: "tarjetas", titulo: "WhatsApp: donde se cierra la venta", items: [
    ["WhatsApp Business", "Catálogo con fotos y precios, mensaje de bienvenida automático y etiquetas para organizar clientes."],
    ["Lista de difusión", "Con quienes te compraron: avisá una vez por semana los sabores disponibles."],
    ["Estados", "Publicá los días de producción: genera ganas y urgencia."]] },
  { t: "generador", titulo: "Generador: el mensaje de la semana" },
  { t: "checklist", id: "redes-semana", titulo: "Tu semana en redes", reset: "Empezar una semana nueva", items: [
    ["Lunes: el sabor de la semana", "Foto linda y una historia sobre por qué lo elegiste."], ["Martes: detrás de escena", "La base cocinándose, la fruta que compraste."],
    ["Miércoles: video corto", "Del batido o de las vetas."], ["Jueves: recordatorio", "“Últimas horas para hacer tu pedido”."],
    ["Viernes y sábado: entregas", "Clientes felices (con permiso) y combos."], ["Domingo: un tip o una mini receta", "Te posiciona como referente."]] },
  { t: "copiar", titulo: "Frases listas para usar", items: [
    "Hecho en tandas chicas, con ingredientes de verdad.", "¿Plan para el domingo? Un pote de ½ y una buena película.", "Este viernes: sabor sorpresa. ¿Te animás a adivinar cuál es?"] },
  { t: "tarjetas", titulo: "Boca en boca y promociones", items: [
    ["Muestras", "Llevá muestras a tus vecinas, a la escuela o a la oficina."],
    ["Tarjeta de fidelidad", "Con cinco compras, un vasito de regalo. En “Pedidos → Clientas” la app cuenta los sellos por vos."],
    ["Pedí opiniones", "Pedile a cada clienta una foto o un comentario, y preguntale si podés compartirlo. Las opiniones reales valen más que cualquier publicidad."],
    ["Combos", "Un pote de ½ litro con dos sabores y una salsa, a un precio redondo."],
    ["Precio por cantidad", "Un pequeño descuento llevando tres potes o más. Calculá siempre el margen antes: un descuento que no deja ganancia no es una promoción, es una pérdida."]] },
  { t: "boton", txt: "Calcular una promoción", ir: "/calculadora/promociones" },
  { t: "reflexion", id: "fechas", pregunta: "¿Qué fechas especiales vas a aprovechar este año y qué vas a preparar para cada una?", ayuda: "El comienzo del verano, el Día del Niño, el Día de la Madre, el Día del Amigo, las fiestas. Anunciá con una semana de anticipación y tomá pedidos con seña." },
  { t: "reflexion", id: "alianzas", pregunta: "¿Con qué cafetería, pastelería u organizadora de eventos podrías aliarte?", ayuda: "Llevá una caja degustación, tu lista de precios mayoristas y tu forma de entrega. Una sola alianza puede darte pedidos todas las semanas." },
  { t: "dato", titulo: "Ojo con lo que prometés", txt: "No digas “sin azúcar”, “apto celíacos” o “dietético” si no podés garantizarlo. La honestidad es tu mejor marketing." },
  { t: "cita", txt: "Constancia antes que perfección. Es mejor publicar tres veces por semana todas las semanas que todos los días durante un mes y después desaparecer." }] },

{ id: "despedida", corto: "Despedida", kicker: "Despedida", titulo: "No dejes tus ideas guardadas en una receta",
  bajada: "Detrás de cada gran proyecto hay alguien que un día decidió intentarlo.",
  bloques: [
  { t: "texto", parrafos: [
    "Quizás compraste este libro porque amás los helados, porque querés sorprender a tu familia o porque estás buscando una nueva oportunidad para generar ingresos. Sea cual sea tu motivo, queremos recordarte algo: tenés todo el derecho de crear algo propio, crecer y descubrir de lo que sos capaz.",
    "Elegí tu primera receta, preparala, experimentá y disfrutá del proceso. Y si soñás con emprender, animate a dar ese primer paso. No subestimes lo que podés construir comenzando desde tu propia cocina."] },
  { t: "cita", txt: "Un gran proyecto puede empezar con una receta, algunos ingredientes y muchas ganas de progresar." },
  { t: "logros", titulo: "Tu camino hasta acá" },
  { t: "checklist", id: "plan-mes", titulo: "Tu plan para dar el primer paso", items: [
    ["Elegí mi primera receta", "Si es tu primera vez, la Vainilla sin máquina (51)."], ["La preparé, la probé y la disfruté", ""], ["Calculé su costo y su precio", "En la calculadora, con los precios de tu zona."],
    ["Hice mi primera degustación", "Con familia, amigas y vecinas."], ["Publiqué mi primera foto", "Y etiqueté a @somosemprendedulce."], ["Tomé mi primer pedido", "Cada emprendimiento grande empezó con una primera venta."]] },
  { t: "reflexion", id: "objetivo", pregunta: "¿Cuál es tu objetivo para este mes?", ayuda: "Una receta nueva, tu primera venta, tus primeras diez clientas… escribilo y volvé a mirarlo." },
  { t: "dato", titulo: "Mostranos tus helados", txt: "Etiquetanos en Instagram con tu primera receta: @somosemprendedulce. ¡Nos encanta ver lo que creás!" },
  { t: "cita", txt: "La magia no está solamente en los helados. También está en todo lo que podés lograr cuando confiás en vos. ¡Que tus sueños nunca se derritan!" }] }
];

export const capitulo = (id: string) => CAPITULOS.find((c) => c.id === id);

/** Lo mínimo para el menú, el avance y los enlaces (sin el contenido) */
export const indiceCapitulos = (): CapIndice[] => CAPITULOS.map(({ id, corto, kicker, titulo, bajada }) => ({ id, corto, kicker, titulo, bajada }));
