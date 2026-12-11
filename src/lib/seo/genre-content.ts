// src/lib/seo/genre-content.ts
// Texto propio de cada página /genero/[genero]: H1, meta description y una introducción.
// Cada género necesita contenido distinto para que Google no trate las 40 páginas como duplicadas.

export type GenreContent = {
    /** H1 y título de la página, pensado para la búsqueda habitual ("anime shoujo", "anime de terror"). */
    h1: string;
    /** Meta description (≈150 caracteres). */
    lead: string;
    /** Introducción visible bajo el H1. */
    body: string;
};

export const GENRE_CONTENT: Record<string, GenreContent> = {
    accion: {
        h1: "Anime de acción",
        lead: "Anime de acción: combates, persecuciones y batallas épicas. Series, películas y OVAs del género acción con fichas, episodios y géneros relacionados.",
        body: "El anime de acción gira en torno al combate y al ritmo: peleas coreografiadas, rivales cada vez más fuertes y protagonistas que se superan arco tras arco. Es el género más amplio del anime y se mezcla a menudo con el shounen, la fantasía o la ciencia ficción.",
    },
    "artes-marciales": {
        h1: "Anime de artes marciales",
        lead: "Anime de artes marciales: kung fu, karate, torneos y maestros legendarios. Explora series y películas centradas en el combate cuerpo a cuerpo.",
        body: "Las historias de artes marciales se centran en el entrenamiento, la disciplina y los torneos. Escuelas rivales, técnicas secretas y maestros excéntricos son habituales en un género que bebe del cine de kung fu y del manga de lucha.",
    },
    aventura: {
        h1: "Anime de aventura",
        lead: "Anime de aventura: viajes, mapas, tesoros y mundos por descubrir. Series y películas de aventuras con su ficha, episodios y recomendaciones.",
        body: "El anime de aventura sigue a sus protagonistas en un viaje: explorar islas desconocidas, cruzar continentes o perseguir un tesoro. Lo importante es el camino, los compañeros que se unen al grupo y los lugares que van descubriendo.",
    },
    carreras: {
        h1: "Anime de carreras",
        lead: "Anime de carreras: coches, motos y competición a toda velocidad. Descubre series y películas de carreras y deportes de motor.",
        body: "El anime de carreras combina la técnica de pilotaje con la rivalidad entre corredores. Derrapes en puertos de montaña, campeonatos de fórmula y duelos en circuitos urbanos son los escenarios más frecuentes del género.",
    },
    "ciencia-ficcion": {
        h1: "Anime de ciencia ficción",
        lead: "Anime de ciencia ficción: futuros distópicos, inteligencia artificial, viajes en el tiempo y el espacio. Series y películas sci-fi con ficha completa.",
        body: "La ciencia ficción es uno de los terrenos donde el anime más ha influido: ciberpunk, androides, viajes temporales y sociedades del futuro. Muchas de estas obras plantean preguntas sobre la tecnología, la identidad y lo que significa ser humano.",
    },
    comedia: {
        h1: "Anime de comedia",
        lead: "Anime de comedia: humor absurdo, parodias y situaciones disparatadas. Series y películas cómicas para reírse, con su ficha y episodios.",
        body: "El anime de comedia va del humor absurdo y los gags rápidos a la comedia romántica o de situaciones cotidianas. Es un género que se combina con casi todos los demás y suele ser la puerta de entrada al anime para mucha gente.",
    },
    demencia: {
        h1: "Anime de demencia",
        lead: "Anime de demencia: historias surrealistas, experimentales y difíciles de clasificar. Descubre las series y películas más extrañas del anime.",
        body: "Bajo la etiqueta de demencia se agrupan las obras más surrealistas y experimentales: narrativas que rompen la lógica, estilos visuales arriesgados y humor o terror fuera de lo común. Son animes que no se parecen a ningún otro.",
    },
    demonios: {
        h1: "Anime de demonios",
        lead: "Anime de demonios: cazadores, pactos, criaturas sobrenaturales y mundos infernales. Series y películas con demonios como protagonistas o enemigos.",
        body: "Los demonios aparecen en el anime como enemigos a los que cazar, aliados con los que se firma un pacto o incluso como protagonistas. El género mezcla acción, fantasía oscura y folclore japonés con criaturas de todo tipo.",
    },
    deportes: {
        h1: "Anime de deportes",
        lead: "Anime de deportes: fútbol, baloncesto, voleibol, béisbol y más. Series y películas deportivas sobre equipos, rivales y campeonatos.",
        body: "El anime deportivo convierte cada partido en un enfrentamiento épico. Sigue a equipos de instituto o profesionales en su camino hacia el campeonato, con mucho trabajo en equipo, entrenamientos duros y rivales que obligan a mejorar.",
    },
    drama: {
        h1: "Anime de drama",
        lead: "Anime de drama: historias emotivas sobre pérdidas, relaciones y crecimiento personal. Series y películas dramáticas con ficha y episodios.",
        body: "El drama apuesta por las emociones: relaciones familiares, pérdidas, enfermedades o decisiones difíciles. Son historias pensadas para conmover, a menudo con personajes muy trabajados y finales que se quedan en la memoria.",
    },
    ecchi: {
        h1: "Anime ecchi",
        lead: "Anime ecchi: comedia y fanservice con situaciones picantes. Listado de series y OVAs del género ecchi para público adulto.",
        body: "El ecchi es un género orientado al fanservice y al humor subido de tono, sin llegar a ser contenido explícito. Suele combinarse con la comedia romántica, el harem o la fantasía, y está dirigido a un público adulto.",
    },
    escolares: {
        h1: "Anime escolar",
        lead: "Anime escolar: institutos, clubes, festivales y vida de estudiante en Japón. Series y películas ambientadas en la escuela.",
        body: "La escuela es el escenario más habitual del anime: clubes, festivales culturales, exámenes y el primer amor. El género escolar puede ser comedia, romance, misterio o incluso acción, pero siempre con la vida de instituto como telón de fondo.",
    },
    espacial: {
        h1: "Anime espacial",
        lead: "Anime espacial: naves, batallas estelares, colonias y exploración del universo. Series y películas ambientadas en el espacio.",
        body: "El anime espacial lleva la acción más allá de la Tierra: guerras entre flotas, tripulaciones de cazarrecompensas, colonias lejanas y viajes interestelares. Es un clásico del anime desde los años setenta que sigue dando grandes obras.",
    },
    fantasia: {
        h1: "Anime de fantasía",
        lead: "Anime de fantasía: magia, dragones, reinos y mundos isekai. Series y películas de fantasía con su ficha, géneros y episodios.",
        body: "La fantasía es uno de los géneros más populares del anime actual, impulsado por el isekai: personajes que despiertan en otro mundo con espadas, magia y gremios de aventureros. También abarca la fantasía clásica, la oscura y los cuentos con criaturas mágicas.",
    },
    harem: {
        h1: "Anime harem",
        lead: "Anime harem: un protagonista rodeado de pretendientes. Comedias románticas y series harem con su ficha y episodios.",
        body: "En el anime harem, un protagonista convive con varios personajes que se sienten atraídos por él (o por ella, en el harem inverso). Es un género cercano a la comedia romántica, con muchos malentendidos y rivalidades amorosas.",
    },
    historico: {
        h1: "Anime histórico",
        lead: "Anime histórico: Japón feudal, guerras, samuráis y grandes épocas de la historia. Series y películas ambientadas en el pasado.",
        body: "El anime histórico recrea épocas reales, sobre todo del Japón feudal, la era Meiji o las guerras del siglo XX, aunque también viaja a Europa o a China. Algunas obras son rigurosas y otras toman la historia como punto de partida para la ficción.",
    },
    infantil: {
        h1: "Anime infantil",
        lead: "Anime infantil: series y películas para niños y para ver en familia. Aventuras, mascotas y humor para todas las edades.",
        body: "El anime infantil reúne series y películas pensadas para los más pequeños y para ver en familia: aventuras con mascotas, historias con valores y mucho humor. Muchos de los animes más recordados por varias generaciones pertenecen a este género.",
    },
    josei: {
        h1: "Anime josei",
        lead: "Anime josei: historias para mujeres adultas sobre trabajo, relaciones y vida cotidiana. Series josei con su ficha y episodios.",
        body: "El josei es la demografía del anime dirigida a mujeres adultas. Frente al shoujo, trata temas más maduros: el trabajo, las relaciones de pareja realistas, la maternidad o la búsqueda de un lugar en la vida, con un tono más sobrio.",
    },
    juegos: {
        h1: "Anime de juegos",
        lead: "Anime de juegos: videojuegos, juegos de mesa, cartas y mundos virtuales. Series y películas donde jugar lo es todo.",
        body: "En el anime de juegos la partida es el centro de la historia: torneos de cartas, shogi, apuestas o mundos de realidad virtual de los que no se puede salir. Muchas obras convierten una simple partida en un duelo de estrategia lleno de tensión.",
    },
    magia: {
        h1: "Anime de magia",
        lead: "Anime de magia: hechiceros, academias mágicas, chicas mágicas y conjuros. Series y películas con la magia como protagonista.",
        body: "La magia aparece en el anime de muchas formas: academias de hechicería, sistemas de magia con reglas propias o el subgénero de las chicas mágicas. Suele mezclarse con la fantasía, la acción y la aventura.",
    },
    mecha: {
        h1: "Anime mecha",
        lead: "Anime mecha: robots gigantes, pilotos y guerras futuristas. Series y películas mecha con ficha, episodios y recomendaciones.",
        body: "El mecha es un género nacido en Japón: robots gigantes pilotados por humanos, normalmente en guerras futuristas. Va desde el «real robot», con máquinas militares realistas, hasta el «super robot», con robots casi invencibles y combates espectaculares.",
    },
    militar: {
        h1: "Anime militar",
        lead: "Anime militar: ejércitos, estrategia, guerras y soldados. Series y películas bélicas con su ficha y episodios.",
        body: "El anime militar se centra en ejércitos, tácticas y la vida de los soldados, ya sea en guerras reales, futuras o en mundos de fantasía. Muchas obras exploran el coste humano de la guerra además de las batallas.",
    },
    misterio: {
        h1: "Anime de misterio",
        lead: "Anime de misterio: detectives, crímenes, enigmas y giros inesperados. Series y películas de misterio para resolver casos.",
        body: "El anime de misterio plantea una pregunta y obliga al espectador a seguir las pistas: asesinatos, desapariciones, conspiraciones o fenómenos inexplicables. Detectives brillantes y giros de guion son la seña de identidad del género.",
    },
    musica: {
        h1: "Anime musical",
        lead: "Anime de música: bandas, idols, orquestas y conciertos. Series y películas sobre música con su ficha y episodios.",
        body: "En el anime musical la música mueve la historia: bandas de instituto, grupos idol, pianistas o músicos que luchan por triunfar. Las bandas sonoras de estas obras suelen hacerse muy populares fuera de la propia serie.",
    },
    parodia: {
        h1: "Anime de parodia",
        lead: "Anime de parodia: series que se ríen de los clichés del anime, la cultura pop y otros géneros. Humor y referencias a montones.",
        body: "La parodia se ríe de los tópicos del propio anime y de la cultura pop: protagonistas demasiado fuertes, transformaciones eternas o tramas de isekai. Para disfrutarla del todo ayuda conocer las obras a las que hace referencia.",
    },
    policia: {
        h1: "Anime policíaco",
        lead: "Anime policíaco: detectives, investigaciones, unidades especiales y crimen organizado. Series y películas de policías.",
        body: "El anime policíaco sigue a detectives, unidades especiales o agentes en sus investigaciones. Puede ser realista, de ciencia ficción o de acción, pero siempre gira en torno a resolver crímenes y enfrentarse a la delincuencia.",
    },
    psicologico: {
        h1: "Anime psicológico",
        lead: "Anime psicológico: juegos mentales, dilemas morales y personajes al límite. Series y películas psicológicas que hacen pensar.",
        body: "El anime psicológico se centra en la mente de sus personajes: obsesiones, traumas, manipulaciones y dilemas morales. Son obras que juegan con la percepción del espectador y suelen tener varias lecturas.",
    },
    "recuentos-de-la-vida": {
        h1: "Anime de recuentos de la vida",
        lead: "Anime slice of life (recuentos de la vida): historias cotidianas, tranquilas y cercanas. Series y películas para desconectar.",
        body: "Los recuentos de la vida, o slice of life, cuentan el día a día de sus personajes sin grandes conflictos: amistad, trabajo, comida, viajes o aficiones. Son series tranquilas y reconfortantes, ideales para desconectar.",
    },
    romance: {
        h1: "Anime de romance",
        lead: "Anime de romance: historias de amor, comedias románticas y relaciones. Series y películas románticas con su ficha y episodios.",
        body: "El romance abarca desde la comedia romántica de instituto hasta historias de amor adultas y dramáticas. Confesiones, malentendidos y triángulos amorosos son habituales en uno de los géneros más vistos del anime.",
    },
    samurai: {
        h1: "Anime de samuráis",
        lead: "Anime de samuráis: espadas, honor, ronin y el Japón feudal. Series y películas de samuráis con su ficha y episodios.",
        body: "Los samuráis protagonizan algunas de las obras más emblemáticas del anime: espadachines errantes, duelos a katana y el código de honor del bushido. Muchas historias mezclan la ambientación histórica con la acción y la fantasía.",
    },
    seinen: {
        h1: "Anime seinen",
        lead: "Anime seinen: historias para público adulto con temas maduros, violencia y tramas complejas. Series y películas seinen.",
        body: "El seinen es la demografía dirigida a hombres adultos. Sus historias son más complejas y crudas que las del shounen: violencia explícita, dilemas morales, política o terror psicológico. Aquí están muchas de las obras más aclamadas del anime.",
    },
    shoujo: {
        h1: "Anime shoujo",
        lead: "Anime shoujo: romance, amistad y emociones para un público joven. Lista de series y películas shoujo con su ficha y episodios.",
        body: "El shoujo es la demografía del anime y el manga dirigida a chicas jóvenes. Sus historias se centran en las relaciones y las emociones: primeros amores, amistades, vida escolar y crecimiento personal, a menudo con toques de comedia, fantasía o chicas mágicas.",
    },
    shounen: {
        h1: "Anime shounen",
        lead: "Anime shounen: acción, aventura, amistad y protagonistas que nunca se rinden. Series y películas shounen con su ficha y episodios.",
        body: "El shounen es la demografía dirigida a chicos jóvenes y la más popular del anime. Protagonistas que entrenan para ser los más fuertes, amistades a prueba de todo y combates cada vez más grandes definen a un género que llena las listas de lo más visto.",
    },
    sobrenatural: {
        h1: "Anime sobrenatural",
        lead: "Anime sobrenatural: fantasmas, espíritus, yokai y poderes inexplicables. Series y películas con elementos sobrenaturales.",
        body: "El anime sobrenatural introduce lo inexplicable en el mundo real: fantasmas, espíritus, yokai del folclore japonés o personas con poderes ocultos. Puede tener un tono de terror, de acción o incluso de comedia.",
    },
    superpoderes: {
        h1: "Anime de superpoderes",
        lead: "Anime de superpoderes: héroes, villanos, habilidades especiales y academias de héroes. Series y películas de superpoderes.",
        body: "En el anime de superpoderes los personajes tienen habilidades fuera de lo común y deben decidir cómo usarlas. Academias de héroes, organizaciones secretas y villanos con poderes igual de grandes son el núcleo del género.",
    },
    suspenso: {
        h1: "Anime de suspenso",
        lead: "Anime de suspenso: tensión, juegos de supervivencia, conspiraciones y giros inesperados. Series y películas de suspense.",
        body: "El suspense mantiene al espectador en tensión de principio a fin: juegos de supervivencia, persecuciones, conspiraciones y personajes en los que no se puede confiar. Los finales de episodio en alto son marca de la casa.",
    },
    terror: {
        h1: "Anime de terror",
        lead: "Anime de terror: horror, monstruos, gore y leyendas urbanas japonesas. Series y películas de miedo con su ficha y episodios.",
        body: "El anime de terror va del horror psicológico y las leyendas urbanas japonesas al gore y los monstruos. Atmósferas inquietantes, maldiciones y criaturas imposibles hacen de él un género ideal para quien busca pasar miedo.",
    },
    vampiros: {
        h1: "Anime de vampiros",
        lead: "Anime de vampiros: cazadores, nobles de la noche, sangre y criaturas inmortales. Series y películas de vampiros.",
        body: "Los vampiros del anime pueden ser monstruos a los que cazar, aristócratas inmortales o protagonistas atrapados entre dos mundos. El género mezcla acción, terror gótico y, a menudo, romance.",
    },
    yaoi: {
        h1: "Anime yaoi",
        lead: "Anime yaoi y boys' love (BL): historias de amor entre hombres. Series y OVAs del género yaoi con su ficha y episodios.",
        body: "El yaoi, también llamado boys' love o BL, narra relaciones románticas entre hombres. Abarca desde historias suaves y escolares hasta relatos adultos, y tiene una gran comunidad de seguidores dentro y fuera de Japón.",
    },
    yuri: {
        h1: "Anime yuri",
        lead: "Anime yuri y girls' love (GL): historias de amor entre mujeres. Series y películas yuri con su ficha y episodios.",
        body: "El yuri, o girls' love, cuenta relaciones románticas o muy cercanas entre mujeres. Va desde historias escolares y delicadas hasta dramas adultos, y ha ganado mucha presencia en el anime de los últimos años.",
    },
};

export function genreContent(key: string, label: string): GenreContent {
    return (
        GENRE_CONTENT[key] ?? {
            h1: `Anime de ${label.toLowerCase()}`,
            lead: `Anime de ${label.toLowerCase()}: series, películas y OVAs del género con su ficha y episodios.`,
            body: `Listado de animes del género ${label.toLowerCase()}.`,
        }
    );
}
