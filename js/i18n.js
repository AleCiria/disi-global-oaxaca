(function () {
  'use strict';

  var translations = {
    'DISI Global Oaxaca | Diverse Intelligences Summer Institute': 'DISI Global Oaxaca | Instituto de Verano sobre Inteligencias Diversas',
    'About the Event | DISI Global Oaxaca': 'Sobre el evento | DISI Global Oaxaca',
    'Program | DISI Global Oaxaca': 'Programa | DISI Global Oaxaca',
    'Organizing Team | DISI Global Oaxaca': 'Equipo organizador | DISI Global Oaxaca',
    'Venue & Accommodation | DISI Global Oaxaca': 'Sede y alojamiento | DISI Global Oaxaca',
    'Apply | DISI Global Oaxaca': 'Convocatoria | DISI Global Oaxaca',
    'Participants | DISI Global Oaxaca': 'Participantes | DISI Global Oaxaca',
    'Art | DISI Global Oaxaca': 'Arte | DISI Global Oaxaca',
    'Feb to Mar 2027': 'Feb to Mar 2027',
    '15 to 26 Feb 2027': '15 al 26 feb 2027',
    'Home': 'Inicio',
    'About the Event': 'Sobre el evento',
    'Program': 'Programa',
    'Schedule of activities': 'Programa de actividades',
    'Organizing Team': 'Equipo organizador',
    'Art': 'Arte',
    'Venue & Stay': 'Sede y estancia',
    'Participants': 'Participantes',
    'Apply': 'Convocatoria',
    'DISI Global · Oaxaca, Mexico': 'DISI Global · Oaxaca, México',
    'Diverse Intelligences': 'Inteligencias Diversas',
    'Summer Institute': 'Instituto de Verano',
    'Collectively exploring the origins, nature, and future of intelligences through the ecological and cultural diversity of Oaxaca, Mexico.': 'Exploramos colectivamente los orígenes, la naturaleza y el futuro de las inteligencias a través de la diversidad ecológica y cultural de Oaxaca, México.',
    'February to March 2027': 'Febrero a marzo de 2027',
    'February 15 to 26, 2027': '15 al 26 de febrero de 2027',
    '(exact dates TBA)': '(fechas exactas por anunciar)',
    'Organized by DISI fellows from IIMAS, UNAM': 'Organizado por fellows de DISI del IIMAS, UNAM',
    'Apply to DISI Global Oaxaca': 'Participa en DISI Global Oaxaca',
    'Explore the concept': 'Conoce el concepto',
    'Why Oaxaca': 'Por qué Oaxaca',
    'Situating DISI in a new ecological and cultural context': 'Situar a DISI en un nuevo contexto ecológico y cultural',
    'We aim to recreate the experience of DISI fellows and faculty by bringing it to Oaxaca, a region of extraordinary biological and cultural diversity in Mexico, situating the DISI Global experience in a local context that differs greatly from Scotland, while sharing the same values and practices that define the DISI community.': 'Buscamos recrear la experiencia de fellows y faculty de DISI al traerla a Oaxaca, una región de extraordinaria diversidad biológica y cultural en México. Así, situamos la experiencia DISI Global en un contexto local muy distinto al de Escocia, pero con los mismos valores y prácticas que definen a la comunidad DISI.',
    'Grounded in the long-standing ecological practices of Oaxacan communities, participants will examine how community organization, collective action, linguistic diversity, and agroecological knowledge give rise to embodied, adaptive forms of ecological and situated intelligence, and how these insights can inform context-sensitive, culturally responsive artificial systems and policy frameworks.': 'A partir de las prácticas ecológicas de larga tradición de las comunidades oaxaqueñas, las personas participantes examinarán cómo la organización comunitaria, la acción colectiva, la diversidad lingüística y el conocimiento agroecológico dan lugar a formas corporizadas y adaptativas de inteligencia ecológica y situada, y cómo estas ideas pueden orientar sistemas artificiales y marcos de política sensibles al contexto y a la cultura.',
    'Read the full conceptual framework': 'Lee el marco conceptual completo',
    'Find your way in': 'Encuentra tu forma de participar',
    'Explore the event': 'Explora el evento',
    'Purpose, objectives, and what makes this DISI Global Oaxaca gathering distinct.': 'Propósito, objetivos y aquello que distingue a este encuentro DISI Global Oaxaca.',
    'A first look at the opening day, the rest of the program takes shape with the community.': 'Un primer vistazo al día inaugural; el resto del programa tomará forma con la comunidad.',
    'Meet the organizers and the DISI Global Oaxaca host institution.': 'Conoce al equipo organizador y a la institución anfitriona de DISI Global Oaxaca.',
    "Where we'll gather, and what to know about getting to and staying in Oaxaca.": 'Dónde nos reuniremos y qué necesitas saber para llegar y alojarte en Oaxaca.',
    'Who can apply, what to submit, and how contributions are shaped collectively.': 'Quiénes pueden participar, qué deben enviar y cómo se construirán colectivamente las contribuciones.',
    'Meet the community, and learn about the lifelong DISI alumni network.': 'Conoce a la comunidad y la red permanente de exalumnos de DISI.',
    'Join a collaborative contemporary art process shaped by diverse intelligences and the ecological and cultural context of Oaxaca.': 'Participa en un proceso colaborativo de arte contemporáneo inspirado por las inteligencias diversas y el contexto ecológico y cultural de Oaxaca.',
    'Dates': 'Fechas',
    'Location': 'Lugar',
    'Host': 'Institución anfitriona',
    'Network': 'Red',
    'A community, not an audience': 'Una comunidad, no una audiencia',
    'Built collectively, from the first invitation': 'Construido colectivamente desde la primera invitación',
    'There is one scientific project and one artistic project, both developed collectively by all participants. Everyone takes part in organizing DISI, in its talks and events, and in whatever is built together.': 'Habrá un proyecto científico y un proyecto artístico, ambos desarrollados colectivamente por todas las personas participantes. Cada integrante participa en la organización de DISI, en sus charlas y actividades, y en todo lo que construimos en conjunto.',
    'Applicants are asked not only to share their interests, but what they can contribute: a talk, a reflection, a discussion table, a guided activity, a workshop or any format that supports collective, conceptual, methodological, technical, or creative exploration.': 'Pedimos a las personas postulantes que compartan no solo sus intereses, sino también lo que pueden aportar: una charla, una reflexión, una mesa de discusión, una actividad guiada, un taller o cualquier formato que favorezca la exploración colectiva, conceptual, metodológica, técnica o creativa.',
    '"How does an intelligent relationship between communities and their environment emerge and evolve within specific ecological and cultural contexts?"': '«¿Cómo emerge y evoluciona una relación inteligente entre las comunidades y su entorno dentro de contextos ecológicos y culturales específicos?»',

    'About the event': 'Sobre el evento',
    'Ecological and situated intelligence: an exploration in community': 'Inteligencia ecológica y situada: una exploración en comunidad',
    'Introduction': 'Introducción',
    'DISI Global Oaxaca aims to bring the DISI experience to Oaxaca, in southeastern Mexico, a region with a rich biological and cultural diversity. In doing so, we aim to situate the DISI experience in a local setting to explore in community ecological and situated intelligence.': 'DISI Global Oaxaca busca llevar la experiencia DISI a Oaxaca, en el sureste de México, una región de gran diversidad biológica y cultural. Con ello queremos situar la experiencia DISI en un entorno local para explorar en comunidad la inteligencia ecológica y situada.',
    'Purpose and objectives': 'Propósito y objetivos',
    'A central question': 'Una pregunta central',
    'How does an intelligent relationship between communities and their environment emerge and evolve within specific ecological and cultural contexts?': '¿Cómo emerge y evoluciona una relación inteligente entre las comunidades y su entorno dentro de contextos ecológicos y culturales específicos?',
    'The cultural and biological diversity in Oaxaca, as well as the relationships local communities have developed with their environment, provide a powerful setting for exploring this question. This DISI Global event will explore the collective dimension of ecological and situated intelligence across biological, social, and artificial systems, creating an immersive DISI experience that highlights diversity and collective action as central to intelligent relationships between communities and their environment.': 'La diversidad cultural y biológica de Oaxaca, así como las relaciones que las comunidades locales han desarrollado con su entorno, ofrecen un escenario privilegiado para explorar esta pregunta. Este evento DISI Global abordará la dimensión colectiva de la inteligencia ecológica y situada en sistemas biológicos, sociales y artificiales, mediante una experiencia inmersiva que reconoce la diversidad y la acción colectiva como elementos centrales de las relaciones inteligentes entre las comunidades y su entorno.',
    'Grounded in the long-standing ecological practices of Oaxacan communities, participants will examine how community organization, collective action, linguistic diversity, and agroecological knowledge give rise to embodied, adaptive forms of ecological and situated intelligence that have sustained collective, adaptive relationships with the local environment, and how these insights can inform the design of context-sensitive and culturally responsive artificial systems and related policy frameworks.': 'A partir de las prácticas ecológicas de larga tradición de las comunidades oaxaqueñas, las personas participantes examinarán cómo la organización comunitaria, la acción colectiva, la diversidad lingüística y el conocimiento agroecológico dan lugar a formas corporizadas y adaptativas de inteligencia ecológica y situada que han sostenido relaciones colectivas y adaptativas con el entorno local. También explorarán cómo estos conocimientos pueden orientar el diseño de sistemas artificiales y marcos de política sensibles al contexto y a la cultura.',
    'Bringing together early-career scholars, senior faculty, activists, and storytellers from biology, anthropology, linguistics, ethnobiology, computer science, agroecology, psychology, the arts, and beyond, the program will be designed to create a DISI community committed to dialogue, experimentation, and intellectual risk-taking.': 'El programa reunirá a investigadores en etapas iniciales de su carrera, faculty, activistas y narradores de la biología, la antropología, la lingüística, la etnobiología, las ciencias de la computación, la agroecología, la psicología, las artes y otras áreas. Su propósito será crear una comunidad DISI comprometida con el diálogo, la experimentación y el riesgo intelectual.',
    'The main aim of this DISI Global event is to co-develop new conceptual and practical frameworks for understanding ecological and situated intelligence, while critically reflecting on their broader societal implications, including the potential for collective, adaptive relationships with local environments, and the replicability of these strategies in other regions of the world with different social and ecological conditions.': 'El objetivo principal de este evento DISI Global es desarrollar conjuntamente nuevos marcos conceptuales y prácticos para comprender la inteligencia ecológica y situada, y reflexionar críticamente sobre sus implicaciones sociales más amplias. Esto incluye el potencial de las relaciones colectivas y adaptativas con los entornos locales y la posibilidad de reproducir estas estrategias en otras regiones del mundo con condiciones sociales y ecológicas distintas.',
    'What makes this DISI special': 'Qué hace especial a este DISI',
    'Five commitments that shape the experience': 'Cinco compromisos que dan forma a la experiencia',
    'Collective intelligence in practice': 'La inteligencia colectiva en la práctica',
    'Collective and situated intelligence will be reflected in every aspect of the event, where learning, creating and proposing will be done as a community of inter-dependent individuals, not as an audience.': 'La inteligencia colectiva y situada se reflejará en todos los aspectos del evento. Aprenderemos, crearemos y propondremos como una comunidad de personas interdependientes, no como una audiencia.',
    'Space for uncertainty': 'Espacio para la incertidumbre',
    'The event offers a space to share and embrace uncertainty, and to explore, together, possible ways of navigating it.': 'El evento ofrece un espacio para compartir y acoger la incertidumbre, y para explorar conjuntamente posibles formas de navegarla.',
    'Situated, together and apart': 'Situados, juntos y a la distancia',
    "We reflect on what it means to be situated in a shared physical context, while recognizing that distance doesn't mean we stop being situated. Rather, we are situated within a broader context. That makes room for different perspectives on the same problem, on things that matter to all of us, and helps us develop a shared understanding.": 'Reflexionamos sobre lo que significa estar situados en un contexto físico compartido, reconociendo que la distancia no implica dejar de estar situados. Más bien, formamos parte de un contexto más amplio. Esto abre espacio a distintas perspectivas sobre un mismo problema, sobre asuntos que nos importan a todas y todos, y nos ayuda a construir una comprensión compartida.',
    'Maintaining the spirit of the DISI community': 'Mantener el espíritu de la comunidad DISI',
    'Building bonds, identities, and meanings; breaking down the barrier of the unfamiliar.': 'Construir vínculos, identidades y significados; derribar la barrera de lo desconocido.',
    'Aligned interests, generously shared': 'Intereses comunes, compartidos con generosidad',
    'We look for strategies to identify shared interests. Local communities hold a clarity that comes from lived experience. Their territories, their lives, their appreciation of life, and their persistence depend on such clarity and an encoded acknowledgement of uncertainty which can generate a disposition to listen, to forage for possibilities, opening space for the exchange of ideas and the identification of aligned interests.': 'Buscamos estrategias para identificar intereses compartidos. Las comunidades locales poseen una claridad que surge de la experiencia vivida. Sus territorios, sus vidas, su aprecio por la vida y su persistencia dependen de esa claridad y de un reconocimiento incorporado de la incertidumbre. Esto puede generar una disposición a escuchar y a buscar posibilidades, abriendo espacio para el intercambio de ideas y la identificación de intereses comunes.',
    'Creation and organization': 'Creación y organización',
    'Built by everyone who participates': 'Construido por todas las personas que participan',
    'There will be a single scientific project and a single artistic project. Both will be developed collectively, involving all participants.': 'Habrá un solo proyecto científico y un solo proyecto artístico. Ambos se desarrollarán colectivamente con la participación de todas las personas.',
    'Everyone takes part in creating the DISI experience, the talks and events that take place, as well as the development of the project and whatever is built together as storytellers.': 'Todas las personas participan en la creación de la experiencia DISI: en las charlas y actividades, en el desarrollo del proyecto y en aquello que construimos en conjunto como narradores.',
    'In their application, applicants should not only state their interests and project ideas, but also describe what they can contribute to DISI. This contribution need not be a talk, it can be a reflection, a discussion table, a guided activity, a workshop, or any format that contributes to collective exploration: conceptual, methodological, technical, or creative.': 'En su solicitud, las personas postulantes deberán expresar sus intereses e ideas de proyecto y describir lo que pueden aportar a DISI. La contribución no tiene que ser una charla: puede ser una reflexión, una mesa de discusión, una actividad guiada, un taller o cualquier formato que contribuya a la exploración colectiva, ya sea conceptual, metodológica, técnica o creativa.',
    'Personalized invitations will be extended to people who could take part as speakers or storytellers, indicating what we believe they could contribute to the collective creation, while allowing for the possibility of proposing something different.': 'Se enviarán invitaciones personalizadas a personas que puedan participar como ponentes o narradores. En ellas indicaremos lo que creemos que podrían aportar a la creación colectiva, manteniendo abierta la posibilidad de proponer algo diferente.',
    'Local community members are warmly invited to be part of DISI Global Oaxaca through specific activities, conversations, and collaborative work that match their interests, availability, and desired level of involvement.': 'Las y los integrantes de comunidades locales están cordialmente invitados a formar parte de DISI Global Oaxaca mediante actividades específicas, conversaciones y trabajo colaborativo acordes con sus intereses, disponibilidad y nivel de participación deseado.',
    'Ready to be part of it?': '¿Quieres formar parte?',
    'Applications are open to early-career scholars, senior faculty, activists, and storytellers across disciplines.': 'La convocatoria está abierta a investigadores en etapas iniciales de su carrera, faculty, activistas y narradores de distintas disciplinas.',
    'See how to apply': 'Consulta cómo participar',

    'A program built with the community': 'Un programa construido con la comunidad',
    "In keeping with DISI's collective spirit, the program will be further grounded once participants and their proposed contributions are defined. Below is the general program for the opening day. The rest of the program will be co-designed and announced as it develops.": 'De acuerdo con el espíritu colectivo de DISI, el programa se concretará una vez que se definan las personas participantes y sus contribuciones propuestas. A continuación se presenta el programa general del día inaugural. El resto se diseñará colectivamente y se anunciará conforme tome forma.',
    'Day 1': 'Día 1',
    'Arrival & Welcome': 'Llegada y bienvenida',
    'Morning': 'Mañana',
    'Registration & welcome gathering': 'Registro y encuentro de bienvenida',
    'Arrival, registration, and an informal welcome breakfast featuring local Oaxacan food, giving everyone a first chance to meet.': 'Llegada, registro y desayuno informal de bienvenida con comida local oaxaqueña, una primera oportunidad para conocernos.',
    'Mid-morning': 'Media mañana',
    'Opening ceremony': 'Ceremonia inaugural',
    'Welcome remarks from the organizing team and from representatives of local Oaxacan communities, framing the place and context we are gathering in.': 'Palabras de bienvenida del equipo organizador y de representantes de comunidades locales de Oaxaca, para enmarcar el lugar y el contexto de nuestro encuentro.',
    'Late morning': 'Final de la mañana',
    'Keynote: What is DISI Global?': 'Conferencia inaugural: ¿qué es DISI Global?',
    'An introductory talk by the organizers on the DISI network, and on the guiding question of this Oaxaca edition: how does an intelligent relationship between communities and their environment emerge and evolve within specific ecological and cultural contexts?': 'Una charla introductoria del equipo organizador sobre la red DISI y la pregunta que guía esta edición en Oaxaca: ¿cómo emerge y evoluciona una relación inteligente entre las comunidades y su entorno dentro de contextos ecológicos y culturales específicos?',
    'Afternoon': 'Tarde',
    'Community-building activity': 'Actividad para construir comunidad',
    'A guided icebreaker grounded in the DISI pillars, generating bonds, identities, and shared meaning, and breaking down the barrier of the unfamiliar.': 'Una actividad guiada para romper el hielo, basada en los pilares de DISI, que permitirá generar vínculos, identidades y significados compartidos, y derribar la barrera de lo desconocido.',
    'Late afternoon': 'Final de la tarde',
    'Orientation to the collective projects': 'Introducción a los proyectos colectivos',
    "Introduction to the scientific project and the artistic project, and to how each participant's proposed contribution fits in.": 'Presentación del proyecto científico, del proyecto artístico y de la forma en que se integrará la contribución propuesta por cada participante.',
    'Evening': 'Noche',
    'Welcome dinner': 'Cena de bienvenida',
    'A shared meal celebrating Oaxacan cuisine, music, and hospitality, the first of many informal spaces for dialogue.': 'Una comida compartida para celebrar la cocina, la música y la hospitalidad oaxaqueñas, el primero de muchos espacios informales para dialogar.',
    'Days 2 onward': 'Del día 2 en adelante',
    'To be announced': 'Por anunciar',
    'Day 2': 'Día 2',
    'Day 3': 'Día 3',
    'Day 4': 'Día 4',
    'Closing days': 'Días de cierre',
    'Program to be developed collectively and announced closer to the event.': 'El programa se desarrollará colectivamente y se anunciará al acercarse el evento.',
    'Why so open?': '¿Por qué es tan abierto?',
    'As a hallmark of DISI Global Oaxaca, contributions from participants, talks, workshops, discussion tables, and guided activities, will shape most of the program. The schedule will become more concrete once participants and their proposed activities are defined.': 'Como rasgo distintivo de DISI Global Oaxaca, las contribuciones de las personas participantes, charlas, talleres, mesas de discusión y actividades guiadas darán forma a la mayor parte del programa. El calendario se concretará una vez que se definan las personas participantes y sus actividades propuestas.',

    'Organizing team': 'Equipo organizador',
    'Organizers': 'Organizadores',
    'DISI Global Oaxaca is organized by DISI Fellows and Faculty from the Research Institute in Applied Mathematics and Systems (IIMAS), UNAM.': 'DISI Global Oaxaca es organizado por DISI Fellows y DISI Faculty del Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas (IIMAS) de la UNAM.',
    'Senior Researcher · DISI Fellow and DISI Faculty': 'Investigador titular · DISI Fellow y DISI Faculty',
    "Gabriel Ramos-Fernández is a full-time Researcher in the Department of Mathematical Modeling of Social Systems at the IIMAS, UNAM. He holds a B.Sc. in Basic Biomedical Research and a Ph.D. in Biology from the University of Pennsylvania, and has held research stays at UNAM's Institute of Physics, the Ecotono Laboratory at the University of Comahue, and the Global Research Centre for Diverse Intelligences at the University of St Andrews. His research focuses on the emergence of global properties in biological and social systems, especially collective information processing, using tools such as social interaction observation, network analysis, mathematical modeling, and simulations. He is also interested in socio-ecological systems and biodiversity conservation.": 'Gabriel Ramos-Fernández es investigador de tiempo completo en el Departamento de Modelación Matemática de Sistemas Sociales del IIMAS, UNAM. Es licenciado en Investigación Biomédica Básica y doctor en Biología por la Universidad de Pennsylvania. Ha realizado estancias de investigación en el Instituto de Física de la UNAM, el Laboratorio Ecotono de la Universidad del Comahue y el Global Research Centre for Diverse Intelligences de la Universidad de St Andrews. Su investigación se centra en la emergencia de propiedades globales en sistemas biológicos y sociales, en particular en el procesamiento colectivo de información, mediante la observación de interacciones sociales, el análisis de redes, la modelación matemática y las simulaciones. También estudia los sistemas socioecológicos y la conservación de la biodiversidad.',
    'Website': 'Sitio web',
    'Email': 'Correo',
    'Postdoctoral Researcher · DISI Fellow': 'Investigadora posdoctoral · DISI Fellow',
    'Sandra Elizabeth Smith Aguilar is a postdoctoral researcher in the Department of Mathematical Modeling of Social Systems at the IIMAS, UNAM. Sandra, is a biologist trained at UNAM, where she also earned a master\'s degree in Marine Sciences and Limnology. She holds a Ph.D. in Conservation and Use of Natural Resources from CIIDIR Oaxaca, Instituto Politécnico Nacional. Her research focuses on animal behavior, including humpback whale song and the social behavior of spider monkeys. Since 2013, she has integrated complex systems approaches and social network analysis into her work. She is a DISI Fellow, and coordinates the Oaxaca activities of the Sociedad de Científicos Anónimos.': 'Sandra Elizabeth Smith Aguilar es investigadora posdoctoral en el Departamento de Modelación Matemática de Sistemas Sociales del IIMAS, UNAM. Estudió Biología en la UNAM, donde también cursó la Maestría en Ciencias del Mar y Limnología. Es doctora en Conservación y Aprovechamiento de Recursos Naturales por el CIIDIR Oaxaca del Instituto Politécnico Nacional. Su investigación se enfoca en la conducta animal, incluido el canto de las ballenas jorobadas y la conducta social de los monos araña. Desde 2013 integra en su trabajo el enfoque de sistemas complejos y el análisis de redes sociales. Es DISI Fellow y coordina las actividades en Oaxaca de la Sociedad de Científicos Anónimos.',
    'Researcher · DISI Fellow': 'Investigadora · DISI Fellow',
    'Alejandra Ciria is a full-time researcher in the Department of Computer Science at the IIMAS, UNAM. She holds a B.Sc. in Psychology, a master\'s degree in Cognitive Sciences, and a Ph.D. in Experimental Psychology. Head of the Embodied Cognition Lab (Laboratorio de Cognición Corporizada, LabCoCo), originally based at the School of Psychology, UNAM, where she was a full-time professor in Cognitive and Behavioral Sciences from 2020 to 2025. The lab integrates multidisciplinary approaches to study how the body and situated action cycles, grounded in the physical properties of the environment, shape cognitive processes in biological and artificial agents. Her research focuses on embodied cognition + artificial intelligence, and the computational modeling of cognitive processes in biological and artificial systems.': 'Alejandra Ciria es investigadora de tiempo completo en el Departamento de Ciencias de la Computación del IIMAS, UNAM. Es licenciada en Psicología, maestra en Ciencias Cognitivas y doctora en Psicología Experimental. Dirige el Laboratorio de Cognición Corporizada (LabCoCo), creado originalmente en la Facultad de Psicología de la UNAM, donde fue profesora de tiempo completo en Ciencias Cognitivas y del Comportamiento de 2020 a 2025. El laboratorio integra enfoques multidisciplinarios para estudiar cómo el cuerpo y los ciclos de acción situada, anclados en las propiedades físicas del entorno, dan forma a los procesos cognitivos en agentes biológicos y artificiales. Su investigación se centra en la cognición corporizada, la inteligencia artificial y el modelado computacional de procesos cognitivos.',
    'Visual Artist': 'Artista visual',
    "Mariana Gullco is an Argentine-Mexican visual artist who lives and works in Mexico City. She studied at UNAM's National School of Visual Arts and Faculty of Philosophy and Letters, and earned a degree in Visual Arts from the University of Guadalajara. Her installations, sculptures, and images use domestic and discarded materials to examine everyday consumption and our relationship with the environment. Her long-term research explores post-industrial nature and the intersections of art, design, and science. She has presented projects in Mexico and internationally and was a member of Mexico's National System of Art Creators from 2010 to 2013 and from 2019 to 2022.": 'Mariana Gullco es una artista visual argentino-mexicana que vive y trabaja en la Ciudad de México. Estudió en la Escuela Nacional de Artes Plásticas y en la Facultad de Filosofía y Letras de la UNAM, y obtuvo la licenciatura en Artes Plásticas y Visuales por la Universidad de Guadalajara. Sus instalaciones, esculturas e imágenes emplean materiales domésticos y desechados para reflexionar sobre el consumo cotidiano y nuestra relación con el ambiente. Su trabajo explora la naturaleza postindustrial y los cruces entre arte, diseño y ciencia. Ha presentado proyectos en México y otros países, y formó parte del Sistema Nacional de Creadores de Arte de 2010 a 2013 y de 2019 a 2022.',
    'Host institution': 'Institución anfitriona',
    'To be announced.': 'Por anunciar.',
    'DISI Global Oaxaca, Mexico.': 'DISI Global Oaxaca, México.',
    'ENES Unidad Oaxaca, UNAM': 'ENES Unidad Oaxaca, UNAM',
    'DISI Global Oaxaca will be hosted at the University Extension Unit of the National School of Higher Studies, Oaxaca Unit.': 'DISI Global Oaxaca tendrá como sede la Unidad de Extensión Universitaria de la Escuela Nacional de Estudios Superiores, Unidad Oaxaca.',
    'About DISI': 'Sobre DISI',
    'The Diverse Intelligences Summer Institute': 'El Instituto de Verano sobre Inteligencias Diversas',
    'DISI is a community-building initiative exploring "the origins, nature, and future of intelligences", diverse manifestations of mind and cognition, of agency and awareness, across species and systems. It brings together early-career scholars and storytellers, deliberately breaking down traditional disciplinary boundaries through transdisciplinary lectures, seminars, projects, meals, and salons.': 'DISI es una iniciativa para construir comunidad que explora «los orígenes, la naturaleza y el futuro de las inteligencias»: distintas manifestaciones de la mente y la cognición, de la agencia y la conciencia, entre especies y sistemas. Reúne a investigadores en etapas iniciales de su carrera y narradores, y rompe deliberadamente las fronteras disciplinarias tradicionales mediante conferencias, seminarios, proyectos, comidas y tertulias transdisciplinarias.',
    "DISI is held annually at the University of St Andrews, Scotland. In 2026, DISI was also held for the first time in the United States, at Hobart and William Smith Colleges in New York's beautiful Finger Lakes region. DISI has also grown a global network of DISI Global events that carry its community-first ethos into new ecological and cultural contexts around the world, of which this Oaxaca edition is one.": 'DISI se celebra anualmente en la Universidad de St Andrews, Escocia. En 2026 se realizó por primera vez en Estados Unidos, en Hobart and William Smith Colleges, en la región de Finger Lakes de Nueva York. DISI también ha creado una red mundial de eventos DISI Global que llevan su espíritu centrado en la comunidad a nuevos contextos ecológicos y culturales; esta edición en Oaxaca forma parte de esa red.',
    'Funders': 'Financiadores',
    'Supporting the DISI network': 'Apoyo a la red DISI',
    "DISI's global programming has been supported by two major funders:": 'El programa global de DISI ha contado con el apoyo de dos financiadores principales:',
    '(since 2024)': '(desde 2024)',
    'Funding and sponsorship arrangements specific to DISI Global Oaxaca will be confirmed and updated on this page as the event is organized. Additional sponsorships and partnerships will be added as they are confirmed.': 'Los acuerdos de financiamiento y patrocinio específicos para DISI Global Oaxaca se confirmarán y actualizarán en esta página conforme avance la organización del evento. Se agregarán nuevos patrocinios y colaboraciones a medida que se confirmen.',

    'Venue & accommodation': 'Sede y alojamiento',
    'Gathering in Oaxaca de Juárez': 'Un encuentro en Oaxaca de Juárez',
    'A city of extraordinary biological and cultural diversity in southeastern Mexico, and the setting for this DISI Global event.': 'Una ciudad de extraordinaria diversidad biológica y cultural en el sureste de México, sede de este evento DISI Global.',
    'February 15 to 26, 2027.': 'Del 15 al 26 de febrero de 2027.',
    'City': 'Ciudad',
    'Oaxaca de Juárez is the capital of the state of Oaxaca. Its historic center is a UNESCO World Heritage Site, close to the archaeological site of Monte Albán.': 'Oaxaca de Juárez, capital del estado de Oaxaca. Su centro histórico es Patrimonio Mundial de la UNESCO y se encuentra cerca de la zona arqueológica de Monte Albán.',
    'Getting there': 'Cómo llegar',
    'The nearest airport is Xoxocotlán International Airport (OAX), a short drive from the historic center.': 'El aeropuerto más cercano es el Aeropuerto Internacional de Xoxocotlán (OAX), a poca distancia en automóvil del centro histórico.',
    'Venue': 'Sede',
    'Talks, workshops, and collective sessions will take place at the University Extension Unit of the National School of Higher Studies, Oaxaca Unit. Maps, schedules, and detailed access information will be added as event logistics are finalized.': 'Las charlas, talleres y sesiones colectivas se realizarán en la Unidad de Extensión Universitaria de la Escuela Nacional de Estudios Superiores, Unidad Oaxaca. Los mapas, horarios y detalles de acceso se agregarán conforme se concrete la logística del evento.',
    'Accommodation': 'Alojamiento',
    'Recommended accommodation, within walking distance of the historic center where possible, will be shared with accepted participants and posted here as arrangements are confirmed.': 'Las opciones de alojamiento recomendadas, de ser posible a poca distancia a pie del centro histórico, se compartirán con las personas aceptadas y se publicarán aquí conforme se confirmen los acuerdos.',
    'A region of rich diversity': 'Una región de gran diversidad',
    "Oaxaca's biological and cultural diversity, and the relationships its communities have developed with their environment over generations, are central to this DISI Global event. Participants can expect an experience shaped by local ecological knowledge, community organization, linguistic diversity, and agroecological practice, alongside the more conventional elements of an academic gathering.": 'La diversidad biológica y cultural de Oaxaca, junto con las relaciones que sus comunidades han desarrollado con el entorno durante generaciones, es central para este evento DISI Global. Las personas participantes vivirán una experiencia marcada por el conocimiento ecológico local, la organización comunitaria, la diversidad lingüística y la práctica agroecológica, además de los elementos más convencionales de un encuentro académico.',
    'Stay tuned:': 'Mantente al tanto:',
    'accommodation partners, transportation, detailed access, and accessibility information will be updated on this page as the event is organized. Accepted participants will also receive details directly by email.': 'la información sobre opciones de alojamiento, transporte, acceso detallado y accesibilidad se actualizará en esta página conforme avance la organización. Las personas aceptadas también recibirán los detalles directamente por correo electrónico.',

    'DISI Global Oaxaca Fellow Application': 'Convocatoria para DISI Global Oaxaca Fellows',
    'Diverse Intelligences Summer Institute, Global Edition, Oaxaca, México': 'Instituto de Verano sobre Inteligencias Diversas, edición global, Oaxaca, México',
    'DISI Global Oaxaca is seeking researchers and graduate students in fields including, but not limited to, biology, anthropology, linguistics, ethnobiology, computer science, agroecology, psychology, philosophy, sociology, the arts, and activism, who are interested in pursuing interdisciplinary, collaborative research on diverse intelligences, broadly construed, to join us in Oaxaca, México, as DISI Global Fellows from February 15 to 26, 2027.': 'DISI Global Oaxaca convoca a investigadores y estudiantes de posgrado de áreas que incluyen, entre otras, biología, antropología, lingüística, etnobiología, ciencias de la computación, agroecología, psicología, filosofía, sociología, artes y activismo. Buscamos personas interesadas en realizar investigación interdisciplinaria y colaborativa sobre inteligencias diversas, entendidas en un sentido amplio, para acompañarnos en Oaxaca, México, como DISI Global Fellows del 15 al 26 de febrero de 2027.',
    'DISI Global Oaxaca will be hosted by the organizing team in Oaxaca, with institutional support from the Research Institute in Applied Mathematics and Systems (IIMAS), UNAM, for an immersive two-week program. Fellows will take part in a program shaped collectively by the community, including talks, workshops, discussion tables, guided activities, and a scientific project and an artistic project developed collaboratively.': 'DISI Global Oaxaca será organizado por el equipo coordinador en Oaxaca, con el apoyo institucional del Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas (IIMAS) de la UNAM, como un programa inmersivo de dos semanas. Las y los fellows participarán en un programa construido colectivamente por la comunidad, con charlas, talleres, mesas de discusión, actividades guiadas, un proyecto científico y un proyecto artístico.',
    'In addition to participating as fellows, many participants will be invited to serve as presenters, facilitators, or instructors for sessions and activities, so that the DISI Global Oaxaca community can learn from the expertise and perspectives they bring.': 'Además de participar como fellows, muchas personas serán invitadas a presentar, facilitar o impartir sesiones y actividades, para que la comunidad DISI Global Oaxaca pueda aprender de la experiencia y las perspectivas que aportan.',
    'Mentorship': 'Mentoría',
    'Mentors & hosts': 'Mentores y anfitriones',
    'All DISI Global Fellows will be assigned a mentor (for graduate students, postdocs, and early-career researchers) or a host (for senior faculty), ensuring every participant has a primary point of contact. Junior fellows will have the opportunity for explicit mentorship, organized around one or more goals established in conversation with their mentor.': 'A cada DISI Global Fellow se le asignará un mentor, en el caso de estudiantes de posgrado, posdoctorantes e investigadores en etapas iniciales, o un anfitrión, en el caso de faculty con mayor trayectoria. Así, cada participante tendrá un punto de contacto principal. Las y los fellows junior contarán con una mentoría explícita organizada en torno a una o más metas acordadas con su mentor.',
    'Funding': 'Financiamiento',
    'Travel support': 'Apoyo para viajes',
    'Limited funds are available to help cover travel and participation costs for DISI Global Fellows. Details will be shared with accepted applicants.': 'Se dispone de fondos limitados para contribuir a los gastos de viaje y participación de DISI Global Fellows. Los detalles se compartirán con las personas aceptadas.',
    'Eligibility': 'Elegibilidad',
    'Who can apply': 'Quiénes pueden postularse',
    'Graduate students': 'Estudiantes de posgrado',
    'With interest in fields including biology, anthropology, linguistics, ethnobiology, computer science, agroecology, psychology, philosophy, sociology, the arts, or related areas.': 'Con interés en áreas como biología, antropología, lingüística, etnobiología, ciencias de la computación, agroecología, psicología, filosofía, sociología, artes u otros campos afines.',
    'Early-career researchers': 'Investigadores en etapas iniciales',
    'Pursuing interdisciplinary and collaborative research on diverse intelligences, broadly construed.': 'Que desarrollen investigación interdisciplinaria y colaborativa sobre inteligencias diversas, entendidas en un sentido amplio.',
    'Faculty': 'Personal académico',
    'Senior scholars whose work connects to diverse intelligences, ecological and situated intelligence, or interdisciplinary approaches to biological, social, cultural, or artificial systems.': 'Investigadores con trayectoria cuyo trabajo se relacione con las inteligencias diversas, la inteligencia ecológica y situada, o los enfoques interdisciplinarios de sistemas biológicos, sociales, culturales o artificiales.',
    'Practitioners': 'Profesionales',
    'Professionals and community-based practitioners whose experience can contribute to collaborative research, facilitation, conservation, education, or public engagement.': 'Profesionales y personas con experiencia de trabajo comunitario que puedan contribuir a la investigación colaborativa, la facilitación, la conservación, la educación o la vinculación pública.',
    'Activists': 'Activistas',
    'Activists interested in contributing political, ecological, community-centered, or territorial perspectives to the DISI Global Oaxaca experience.': 'Activistas interesados en aportar perspectivas políticas, ecológicas, comunitarias o territoriales a la experiencia DISI Global Oaxaca.',
    'Artists & storytellers': 'Artistas y narradores',
    'Artists and storytellers interested in creative practices that support collective exploration, public engagement, and shared ways of making sense.': 'Artistas y narradores interesados en prácticas creativas que favorezcan la exploración colectiva, la vinculación pública y las formas compartidas de construir sentido.',
    'To apply': 'Para postularte',
    'Submit the following documentation': 'Envía la siguiente documentación',
    'A current curriculum vitae.': 'Un currículum vitae actualizado.',
    'Letter of interest': 'Carta de interés',
    'A short bio, together with your perspective on collaboration-oriented interests and ideas. Please address:': 'Una semblanza breve junto con tu perspectiva sobre intereses e ideas orientados a la colaboración. Incluye lo siguiente:',
    'What are you most looking forward to at DISI Global Oaxaca?': '¿Qué es lo que más esperas de DISI Global Oaxaca?',
    'What is your expertise? What could you contribute to a collaborative project?': '¿Cuál es tu área de experiencia? ¿Qué podrías aportar a un proyecto colaborativo?',
    'What are you most interested in learning during the event?': '¿Qué te interesa más aprender durante el evento?',
    'Describe one possible collaborative idea or project you would be excited to explore, including its basic objectives and what it would seek to achieve.': 'Describe una posible idea o proyecto colaborativo que te entusiasme explorar, incluidos sus objetivos básicos y lo que buscaría lograr.',
    'Explain how this idea connects with the logic of DISI Global Oaxaca, including ecological and situated intelligence, collective work, and the local context.': 'Explica cómo se relaciona esta idea con la lógica de DISI Global Oaxaca, incluida la inteligencia ecológica y situada, el trabajo colectivo y el contexto local.',
    'Program activities and contributions': 'Actividades y contribuciones al programa',
    "Because the program will be built from participants' proposed activities, describe one or more possible program activities you would like to participate in. Please address:": 'Como el programa se construirá a partir de las actividades propuestas por las personas participantes, describe una o más actividades en las que te gustaría participar. Incluye lo siguiente:',
    'Explain the relevance for DISI Global Oaxaca.': 'Explica su relevancia para DISI Global Oaxaca.',
    "Provide the name of the activity, duration, and materials needed. For example, you might describe a workshop of 4 hours you'd like to lead or participate in.": 'Indica el nombre de la actividad, su duración y los materiales necesarios. Por ejemplo, puedes describir un taller de cuatro horas que te gustaría coordinar o en el que quisieras participar.',
    'Provide complementary information about your proposed contributions, such as relevant references, links, or other supporting materials.': 'Incluye información complementaria sobre tus contribuciones propuestas, como referencias, enlaces u otros materiales de apoyo pertinentes.',
    'Explain how the activity could contribute to co-develop new conceptual and practical frameworks for understanding ecological and situated intelligence.': 'Explica cómo podría contribuir la actividad al desarrollo conjunto de nuevos marcos conceptuales y prácticos para comprender la inteligencia ecológica y situada.',
    'Apply here': 'Postúlate aquí',
    'Application portal link to be added.': 'El enlace al portal de solicitudes se agregará próximamente.',
    'Questions': 'Preguntas',
    'Get in touch': 'Contáctanos',
    'If you have any questions, please reach out to': 'Si tienes alguna pregunta, escríbenos a',

    'The DISI Global Oaxaca community': 'La comunidad DISI Global Oaxaca',
    'Early-career scholars, senior faculty, activists, and storytellers from biology, anthropology, linguistics, ethnobiology, computer science, agroecology, psychology, the arts, and beyond.': 'Investigadores en etapas iniciales, faculty, activistas y narradores de la biología, la antropología, la lingüística, la etnobiología, las ciencias de la computación, la agroecología, la psicología, las artes y otras áreas.',
    'Participant profiles will be published here once applications are reviewed and the DISI Global Oaxaca community is confirmed.': 'Los perfiles de participantes se publicarán aquí una vez revisadas las solicitudes y confirmada la comunidad DISI Global Oaxaca.',
    'Apply to join': 'Postúlate para participar',
    'Beyond the week': 'Más allá del encuentro',
    'The DISI alumni network': 'La red de exalumnos de DISI',
    "Being part of DISI doesn't end when the event does. DISI fosters a lifelong, worldwide network of fellows and faculty members who continue to collaborate, share opportunities, and stay in dialogue well beyond their time together, through year-round programming and community connections.": 'Formar parte de DISI no termina cuando concluye el evento. DISI impulsa una red mundial y permanente de fellows y faculty que continúan colaborando, compartiendo oportunidades y dialogando mucho después del encuentro, mediante actividades a lo largo del año y conexiones comunitarias.',
    'DISI Global Oaxaca fellows will join this broader DISI alumni community, alongside participants from around the world.': 'Las y los fellows de DISI Global Oaxaca se integrarán a esta comunidad más amplia de exalumnos de DISI, junto con participantes de todo el mundo.',
    'Local participation, on your own terms.': 'Participación local según tus intereses.',
    'Members of Oaxacan communities are warmly invited to take part in DISI Global Oaxaca, with no obligation to remain involved beyond what feels meaningful to them. Participation is always a choice.': 'Las y los integrantes de comunidades oaxaqueñas están cordialmente invitados a participar en DISI Global Oaxaca, sin obligación de mantener su participación más allá de lo que les resulte significativo. Participar siempre será una elección.',

    'Art at DISI': 'Arte en DISI',
    'Contemporary art created in collaboration': 'Arte contemporáneo creado en colaboración',
    'We invite artists to bring creative practices into conversation with diverse intelligences, collective inquiry, and the ecological and cultural context of Oaxaca.': 'Invitamos a artistas a poner sus prácticas creativas en diálogo con las inteligencias diversas, la investigación colectiva y el contexto ecológico y cultural de Oaxaca.',
    'Call for artists': 'Convocatoria para artistas',
    'Create, experiment, and think with the DISI community': 'Crear, experimentar y pensar con la comunidad DISI',
    'DISI Global Oaxaca invites artists from different disciplines and stages of their careers to participate in an immersive gathering from February 15 to 26, 2027, at ENES Unidad Oaxaca, UNAM. Artists will work alongside researchers, students, activists, practitioners, and storytellers to explore ecological and situated intelligence through contemporary artistic practice.': 'DISI Global Oaxaca invita a artistas de distintas disciplinas y etapas de trayectoria a participar en un encuentro inmersivo del 15 al 26 de febrero de 2027 en la ENES Unidad Oaxaca, UNAM. Las y los artistas trabajarán junto con investigadores, estudiantes, activistas, profesionales y narradores para explorar la inteligencia ecológica y situada desde la práctica artística contemporánea.',
    'Rather than arriving with a predetermined final product, participants will be encouraged to develop ideas through exchange, experimentation, and collaboration. Artistic processes may respond to the questions that emerge during DISI, to the local context, or to the relationships between biological, social, cultural, and artificial systems.': 'En lugar de llegar con un producto final predeterminado, se invitará a las personas participantes a desarrollar ideas mediante el intercambio, la experimentación y la colaboración. Los procesos artísticos podrán responder a las preguntas que surjan durante DISI, al contexto local o a las relaciones entre sistemas biológicos, sociales, culturales y artificiales.',
    'Ways of participating': 'Formas de participar',
    'Practices that can meet and transform one another': 'Prácticas que pueden encontrarse y transformarse',
    'Collective creation': 'Creación colectiva',
    'Develop work with other participants, allowing different forms of knowledge and practice to shape both the process and its outcomes.': 'Desarrolla obra con otras personas, permitiendo que distintas formas de conocimiento y práctica den forma tanto al proceso como a sus resultados.',
    'Situated practice': 'Práctica situada',
    "Engage carefully with Oaxaca's ecological, social, and cultural context, recognizing that place is not a backdrop but part of the inquiry.": 'Relaciona tu práctica de manera cuidadosa con el contexto ecológico, social y cultural de Oaxaca, reconociendo que el lugar no es un fondo, sino parte de la investigación.',
    'Art, science, and other knowledges': 'Arte, ciencia y otros saberes',
    'Create exchanges across artistic research, science, technology, community knowledge, and forms of lived experience.': 'Propicia intercambios entre la investigación artística, la ciencia, la tecnología, los saberes comunitarios y las distintas formas de experiencia vivida.',
    'Open formats': 'Formatos abiertos',
    'Propose installations, performances, sound or moving-image work, participatory actions, workshops, visual narratives, or other contemporary forms.': 'Propón instalaciones, performance, obra sonora o audiovisual, acciones participativas, talleres, narrativas visuales u otras formas contemporáneas.',
    'What to propose': 'Qué proponer',
    'An idea with room to change': 'Una idea con espacio para transformarse',
    'Applications should describe a question, process, or initial artistic idea that could grow through collaboration during DISI Global Oaxaca. Proposals should explain how the practice connects with ecological or situated intelligence, collective creation, and the context of the gathering.': 'Las solicitudes deberán describir una pregunta, un proceso o una idea artística inicial que pueda crecer mediante la colaboración durante DISI Global Oaxaca. Las propuestas deberán explicar cómo se relaciona la práctica con la inteligencia ecológica o situada, la creación colectiva y el contexto del encuentro.',
    'Please also indicate the format, approximate duration, materials, spatial or technical needs, and possible ways for other participants to become involved.': 'Indica también el formato, la duración aproximada, los materiales, las necesidades espaciales o técnicas y las posibles formas de involucrar a otras personas participantes.',
    'Collaboration is central.': 'La colaboración es central.',
    'The proposal does not need to define a finished artwork. We are interested in practices that remain open to listening, experimentation, shared authorship, and the possibility of becoming something different through the encounter.': 'La propuesta no necesita definir una obra terminada. Nos interesan las prácticas abiertas a la escucha, la experimentación, la autoría compartida y la posibilidad de convertirse en algo diferente a partir del encuentro.',
    'Join the community': 'Únete a la comunidad',
    'Bring your artistic practice to DISI Global Oaxaca': 'Trae tu práctica artística a DISI Global Oaxaca',
    'Artists can apply through the general DISI Global Oaxaca application and describe their proposed contribution in the program activities section.': 'Las y los artistas pueden postularse mediante la convocatoria general de DISI Global Oaxaca y describir su contribución propuesta en la sección de actividades del programa.',

    'February 15 to 26, 2027 · Oaxaca de Juárez, México': '15 al 26 de febrero de 2027 · Oaxaca de Juárez, México',
    'Organized by DISI fellows from the Research Institute on Applied Mathematics and Systems (': 'Organizado por DISI fellows del Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas (',
    'Organized by DISI fellows and faculty from the Research Institute in Applied Mathematics and Systems (': 'Organizado por DISI fellows y faculty del Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas (',
    '), National Autonomous University of Mexico (UNAM).': '), Universidad Nacional Autónoma de México (UNAM).',
    '), UNAM.': '), UNAM.',
    'Contact': 'Contacto',
    'Organizing team: Alejandra Ciria, Gabriel Ramos-Fernández, Mariana Gullco & Sandra E. Smith Aguilar': 'Equipo organizador: Alejandra Ciria, Gabriel Ramos-Fernández, Mariana Gullco y Sandra E. Smith Aguilar',
    'Part of the DISI Network': 'Parte de la red DISI',
    'DISI Global Oaxaca is funded by the': 'DISI Global Oaxaca recibe financiamiento del',
    ', supported by the John Templeton Foundation and Templeton World Charity Foundation.': ', con el apoyo de la John Templeton Foundation y la Templeton World Charity Foundation.',
    'DISI Global Oaxaca is inspired by the': 'DISI Global Oaxaca se inspira en el',
    ', held annually in St Andrews, Scotland, and supported by the John Templeton Foundation and Templeton World Charity Foundation.': ', celebrado anualmente en St Andrews, Escocia, con el apoyo de la John Templeton Foundation y la Templeton World Charity Foundation.',
    ', held annually at the University of St Andrews, Scotland, and supported by the John Templeton Foundation and Templeton World Charity Foundation.': ', celebrado anualmente en la Universidad de St Andrews, Escocia, con el apoyo de la John Templeton Foundation y la Templeton World Charity Foundation.'
  };

  var descriptions = {
    'DISI Global Oaxaca (February 15 to 26, 2027) explores ecological and situated intelligence across biological, social, and artificial systems, grounded in the cultural and biological diversity of Oaxaca, Mexico.': 'DISI Global Oaxaca (15 al 26 de febrero de 2027) explora la inteligencia ecológica y situada en sistemas biológicos, sociales y artificiales desde la diversidad cultural y biológica de Oaxaca, México.',
    'The conceptual framework behind DISI Global Oaxaca: purpose, objectives, and what makes this DISI Global event distinct.': 'El marco conceptual de DISI Global Oaxaca: propósito, objetivos y aquello que distingue a este evento DISI Global.',
    'A first look at the DISI Global Oaxaca program, opening day activities, with the rest of the program to be designed with the community.': 'Un primer vistazo al programa de DISI Global Oaxaca y a las actividades del día inaugural; el resto se diseñará junto con la comunidad.',
    'Meet the organizing team of DISI Global Oaxaca and learn about the DISI network.': 'Conoce al equipo organizador de DISI Global Oaxaca y descubre la red DISI.',
    'Venue, dates, accommodation, and travel information for DISI Global Oaxaca, February 15 to 26, 2027.': 'Sede, fechas, alojamiento e información de viaje para DISI Global Oaxaca, del 15 al 26 de febrero de 2027.',
    'How to apply to become a DISI Global Oaxaca Fellow, eligibility, mentorship, application materials, and deadlines.': 'Cómo postularte para ser DISI Global Oaxaca Fellow: elegibilidad, mentoría, documentos y fechas límite.',
    'DISI Global Oaxaca participants, to be announced. Learn about the lifelong DISI alumni network.': 'Participantes de DISI Global Oaxaca, próximamente. Conoce la red permanente de exalumnos de DISI.',
    'An invitation to artists to create contemporary art collaboratively within DISI Global Oaxaca, February 15 to 26, 2027.': 'Una invitación para crear arte contemporáneo en colaboración en el marco de DISI Global Oaxaca, del 15 al 26 de febrero de 2027.'
  };

  Object.assign(translations, {
  "How is an intelligent relationship with the environment built collectively?": "¿Cómo se construye colectivamente una relación inteligente con el entorno?",
  "DISI Global Oaxaca seeks to bring the Diverse Intelligences Summer Institute (DISI) experience to Oaxaca, a region of rich biological and cultural diversity in southeastern Mexico. The gathering places the DISI experience in a local context to explore ecological and situated intelligence as a community.": "DISI Global Oaxaca busca llevar la experiencia del Diverse Intelligences Summer Institute (DISI) a Oaxaca, en el sureste de México, una región con una rica diversidad biológica y cultural. El encuentro sitúa la experiencia DISI en un contexto local para explorar en comunidad la inteligencia ecológica y situada.",
  "Oaxaca's cultural and biological diversity, together with the relationships local communities have developed with their surroundings, offers a valuable setting for exploring this question. At DISI Global Oaxaca, we will explore how human and nonhuman communities process information, make decisions, adapt, and build collective relationships with their environments. We will also ask how technologies can be designed to respond more sensitively to social, cultural, and environmental contexts.": "La diversidad cultural y biológica de Oaxaca, así como las relaciones que las comunidades locales han desarrollado con su entorno, ofrecen un escenario privilegiado para abordar esta pregunta. En DISI Global Oaxaca se explorará cómo las comunidades humanas y no humanas procesan información, toman decisiones, se adaptan y construyen relaciones colectivas con sus entornos. También nos preguntaremos cómo diseñar tecnologías más sensibles a los contextos sociales, culturales y ambientales.",
  "DISI Global Oaxaca will address the collective dimension of ecological and situated intelligence through an immersive experience that recognizes diversity and collective action as central to intelligent relationships between communities and their environment. Drawing on the longstanding ecological practices of Oaxacan communities, participants will examine how community organization, collective action, linguistic diversity, and agroecological knowledge give rise to embodied and adaptive forms of ecological and situated intelligence. These forms of intelligence have sustained the collective relationships between communities and their local environments. Participants will also explore how this knowledge can inform the design of artificial systems and public policy frameworks that are sensitive to context and culture.": "DISI Global Oaxaca abordará la dimensión colectiva de la inteligencia ecológica y situada mediante una experiencia inmersiva que reconoce la diversidad y la acción colectiva como elementos centrales de las relaciones inteligentes entre las comunidades y su entorno. A partir de las prácticas ecológicas de larga tradición de las comunidades oaxaqueñas, las personas participantes examinarán cómo la organización comunitaria, la acción colectiva, la diversidad lingüística y el conocimiento agroecológico dan lugar a formas corporizadas y adaptativas de inteligencia ecológica y situada. Estas formas de inteligencia han sostenido las relaciones colectivas de las comunidades con su entorno local. Las personas participantes también explorarán cómo estos conocimientos pueden orientar el diseño de sistemas artificiales y marcos de política pública sensibles al contexto y a la cultura.",
  "DISI Global Oaxaca is an interdisciplinary event bringing together artists and researchers from fields including biology, anthropology, linguistics, ethnobiology, computer science, agroecology, and psychology. Its purpose is to create a DISI community committed to dialogue, experimentation, and intellectual risk taking. The community will consist of 20 to 30 participants who will develop two projects together: one scientific project and one artistic project. Both projects will be tangible outcomes of what participants explore during the event, expressing a shared vision of new conceptual, practical, and sensory frameworks for understanding and experiencing ecological and situated intelligence. The program will include workshops, conversations, collaborative activities, and talks with people from different fields. Some activities will be open to the university community and the interested public.": "DISI Global Oaxaca es un evento interdisciplinario que reunirá a artistas y personas investigadoras de diversas disciplinas, como la biología, la antropología, la lingüística, la etnobiología, las ciencias de la computación, la agroecología y la psicología, entre otras. Su propósito será crear una comunidad DISI comprometida con el diálogo, la experimentación y el riesgo intelectual. Esta comunidad estará conformada por un grupo de 20 a 30 personas participantes que desarrollará colectivamente dos proyectos: un proyecto científico y un proyecto artístico. Estos proyectos serán el resultado concreto de las exploraciones que las personas participantes realicen durante el evento y plasmarán una visión colectiva de nuevos marcos conceptuales, prácticos y sensoriales para comprender y aprehender la inteligencia ecológica y situada. El programa incluirá talleres, conversaciones, actividades colaborativas y charlas con personas de diferentes ámbitos. Algunas de estas actividades estarán abiertas a la comunidad universitaria y al público interesado.",
  "The main objective of DISI Global Oaxaca is to collectively develop new conceptual and practical frameworks for understanding ecological and situated intelligence and to reflect critically on their social implications, including the potential to establish collective and adaptive relationships with local environments and the possibility of replicating these strategies in regions with different social and ecological conditions.": "El objetivo principal de DISI Global Oaxaca es desarrollar colectivamente nuevos marcos conceptuales y prácticos para comprender la inteligencia ecológica y situada, y reflexionar críticamente sobre sus implicaciones sociales, incluido el potencial de establecer relaciones colectivas y adaptativas con los entornos locales y la posibilidad de reproducir estas estrategias en otras regiones del mundo con condiciones sociales y ecológicas distintas.",
  "DISI Global Oaxaca will be shaped collectively by participants' contributions. Their proposed activities will form part of the program. Proposals may take the form of a talk, a conversation, a workshop, a panel discussion, a practical activity, an artistic intervention, or another relevant format. Topics that may help advance this objective include:": "DISI Global Oaxaca se construirá colectivamente a partir de las aportaciones de las personas participantes. Las actividades que propongan formarán parte del programa. Cada propuesta podrá adoptar la forma de una conferencia, un conversatorio, un taller, una mesa de discusión, una actividad práctica, una intervención artística u otro formato que se considere pertinente. Algunos temas que se podrán abordar para alcanzar el objetivo son:",
  "Collective intelligence and community organization.": "Inteligencia colectiva y organización comunitaria.",
  "Relationships among communities, territories, and socioecological systems.": "Relaciones entre comunidades, territorios y sistemas socioecológicos.",
  "Local knowledge, agroecology, and adaptation to the environment.": "Conocimientos locales, agroecología y adaptación al medio ambiente.",
  "Situated, embodied, and distributed intelligence.": "Inteligencia situada, corporizada y distribuida.",
  "Collective action, uncertainty, and decision making.": "Acción colectiva, incertidumbre y toma de decisiones.",
  "Self organization and dynamic systems in problem solving.": "Autoorganización y sistemas dinámicos en la resolución de problemas.",
  "Artificial intelligence that responds to cultural and ecological contexts.": "Inteligencia artificial sensible a los contextos culturales y ecológicos.",
  "Collective interaction and learning in biological and social systems as a basis for designing artificial intelligence tools.": "Interacción colectiva y aprendizaje en sistemas biológicos y sociales para el diseño de herramientas de inteligencia artificial.",
  "Contemporary art as a form of research and collective knowledge production.": "Arte contemporáneo como forma de investigación y de producción colectiva del conocimiento.",
  "Principles that shape the experience": "Principios que dan forma a la experiencia",
  "Diverse and collective intelligence": "Inteligencia diversa y colectiva",
  "Collective and situated intelligence will be reflected in every aspect of the gathering. Participants will learn, create, and make proposals together, bringing diverse opinions, interests, and perspectives into the process.": "La inteligencia colectiva y situada se reflejará en todos los aspectos del encuentro. Las personas participantes aprenderán, crearán y harán propuestas de manera colectiva, integrando opiniones, intereses y perspectivas diversas.",
  "Space for uncertainty": "Espacio para la incertidumbre",
  "The gathering will offer a space to share and acknowledge uncertainty and to explore ways of facing it together. Through this exploration, participants can develop new perspectives and express them in the collective projects.": "El encuentro ofrecerá un espacio para compartir y reconocer la incertidumbre y para explorar colectivamente distintas maneras de afrontarla. A partir de esa exploración, las personas participantes podrán desarrollar nuevas perspectivas y plasmarlas en los proyectos colectivos.",
  "Maintaining the spirit of the interdisciplinary DISI community": "Mantener el espíritu de la comunidad interdisciplinaria DISI",
  "We will seek to build shared bonds, identities, and meanings, break down barriers that arise from the unknown or unfamiliar, and identify common interests. Local communities have a clarity that comes from lived experience. Their territories, ways of life, appreciation of life, and continuity depend on both that clarity and an acknowledgment of uncertainty rooted in their practices. Such acknowledgment can encourage listening and exploring possibilities, making room for the exchange of ideas and the identification of shared interests.": "Buscaremos construir vínculos, identidades y significados compartidos, derribar las barreras que surgen ante lo desconocido o poco familiar e identificar intereses comunes. Las comunidades locales poseen una claridad que nace de la experiencia vivida. Sus territorios, sus formas de vida, su aprecio por la vida y su continuidad dependen tanto de esa claridad como de un reconocimiento de la incertidumbre arraigado en sus prácticas. Ese reconocimiento puede favorecer la disposición a escuchar y explorar posibilidades, abriendo espacio para el intercambio de ideas y la identificación de intereses afines.",
  "Program and organization": "Programa y organización",
  "Two projects will be developed: one scientific project and one artistic project. Both will be developed collectively by all participants.": "Se desarrollarán dos proyectos: un proyecto científico y un proyecto artístico. Ambos serán desarrollados colectivamente por todas las personas participantes.",
  "Over two weeks, all participants will help create the DISI experience through a talk, a conversation, a workshop, a panel discussion, a practical activity, an artistic intervention, or another format that contributes to collective exploration, whether conceptual, methodological, technical, or creative.": "Todas las personas participantes contribuirán durante dos semanas a la creación de la experiencia DISI mediante una conferencia, un conversatorio, un taller, una mesa de discusión, una actividad práctica, una intervención artística u otro formato que contribuya a la exploración colectiva, ya sea en el plano conceptual, metodológico, técnico o creativo.",
  "Invited guests will join the gathering for one or more days to give a talk, facilitate a workshop, or lead another scheduled activity.": "Se contará con personas invitadas que asistirán uno o varios días al encuentro para impartir una conferencia, facilitar un taller o realizar otra actividad programada.",
  "Members of local communities are warmly invited to join DISI Global Oaxaca through specific activities, conversations, and collaborative work, according to their interests, availability, and desired level of participation.": "Las personas integrantes de las comunidades locales están cordialmente invitadas a formar parte de DISI Global Oaxaca mediante actividades específicas, conversaciones y trabajo colaborativo, de acuerdo con sus intereses, su disponibilidad y el grado de participación que deseen.",
  "Projects": "Proyectos",
  "Projects | DISI Global Oaxaca": "Proyectos | DISI Global Oaxaca",
  "Venue": "Sede",
  "Venue | DISI Global Oaxaca": "Sede | DISI Global Oaxaca",
  "Two collective projects": "Dos proyectos colectivos",
  "One scientific project and one artistic project, both developed collectively.": "Un proyecto científico y un proyecto artístico, ambos desarrollados colectivamente.",
  "Scientific project": "Proyecto científico",
  "All participants will develop a shared scientific project around ecological and situated intelligence. The group will define a question and choose approaches together, drawing on local knowledge and perspectives from biology, anthropology, linguistics, ethnobiology, agroecology, psychology, and computer science. The project may bring together field observations, conversations, and computational models to explore how communities, territories, and technologies interact.": "Todas las personas participantes desarrollarán un proyecto científico sobre inteligencia ecológica y situada. El grupo definirá una pregunta y elegirá cómo abordarla, reuniendo saberes locales y perspectivas de la biología, la antropología, la lingüística, la etnobiología, la agroecología, la psicología y las ciencias de la computación. El proyecto podrá combinar observaciones de campo, conversaciones y modelos computacionales para explorar cómo interactúan las comunidades, los territorios y las tecnologías.",
  "Artistic project": "Proyecto artístico",
  "All participants will create a shared artistic project. Artists, researchers, and people from other fields will bring together contemporary art, storytelling, science, technology, and community knowledge to explore and share what emerges during the gathering.": "Todas las personas participantes desarrollarán un proyecto artístico en común. Artistas, personas investigadoras y personas de otros ámbitos reunirán prácticas de arte contemporáneo, narración, ciencia, tecnología y saberes comunitarios para explorar y compartir lo que surja durante el encuentro.",
  "Both projects will take shape through listening, experimentation, and shared authorship. The artistic project does not require a predefined work. Its form will emerge from the exchange between participants and their engagement with the local context.": "Ambos proyectos tomarán forma mediante la escucha, la experimentación y la autoría compartida. El proyecto artístico no requiere una obra definida de antemano. Su forma surgirá del intercambio entre las personas participantes y de su relación con el contexto local.",
  "The scientific project and the artistic project at DISI Global Oaxaca.": "El proyecto científico y el proyecto artístico de DISI Global Oaxaca.",
  "DISI Global Oaxaca, México.": "DISI Global Oaxaca, México"
});
  descriptions["The scientific project and the artistic project at DISI Global Oaxaca."] = "El proyecto científico y el proyecto artístico de DISI Global Oaxaca.";

  Object.assign(translations, {
  "Over two weeks, DISI Global Oaxaca will bring people from different disciplines and practices together to explore how communities build intelligent relationships with their environments. All participants will develop two projects collaboratively: one scientific project and one artistic project.": "Durante dos semanas, DISI Global Oaxaca reunirá a personas de distintas disciplinas y prácticas para explorar cómo las comunidades construyen relaciones inteligentes con sus entornos. Todas las personas participantes desarrollarán de forma colaborativa dos proyectos: un proyecto científico y un proyecto artístico.",
  "All participants will develop a shared scientific project on ecological and situated intelligence, with the aim of writing a scientific article together. The group will define a question and choose approaches together, drawing on local knowledge and perspectives from biology, anthropology, linguistics, ethnobiology, agroecology, psychology, and computer science. The project may bring together field observations, conversations, and computational models to explore how communities, territories, and technologies interact.": "Todas las personas participantes desarrollarán un proyecto científico sobre inteligencia ecológica y situada con el objetivo de escribir conjuntamente un artículo científico. El grupo definirá una pregunta y elegirá cómo abordarla, reuniendo saberes locales y perspectivas de la biología, la antropología, la lingüística, la etnobiología, la agroecología, la psicología y las ciencias de la computación. El proyecto podrá combinar observaciones de campo, conversaciones y modelos computacionales para explorar cómo interactúan las comunidades, los territorios y las tecnologías.",
  "Rather than arriving with a predetermined final product, participants will be encouraged to develop ideas through exchange, experimentation, and collaboration. Artistic processes may respond to the questions that emerge during DISI Global Oaxaca, to the local context, or to the relationships between biological, social, cultural, and artificial systems.": "En lugar de llegar con un producto final predeterminado, se invitará a las personas participantes a desarrollar ideas mediante el intercambio, la experimentación y la colaboración. Los procesos artísticos podrán responder a las preguntas que surjan durante DISI Global Oaxaca, al contexto local o a las relaciones entre sistemas biológicos, sociales, culturales y artificiales.",
  "Contributing to both projects": "Cómo contribuir a ambos proyectos",
  "In the scientific project, help frame questions, gather evidence, interpret findings, or write the article. In the artistic project, help develop narratives, experiment with materials, or create work with others.": "En el proyecto científico, contribuye a formular preguntas, reunir evidencia, interpretar los resultados o redactar el artículo. En el proyecto artístico, contribuye a elaborar relatos, experimentar con materiales o crear obras en colaboración.",
  "In both projects, engage carefully with Oaxaca's ecological, social, and cultural context. Local practices and perspectives can guide both research questions and creative decisions.": "En ambos proyectos, toma en cuenta el contexto ecológico, social y cultural de Oaxaca. Las prácticas y perspectivas locales pueden orientar tanto las preguntas de investigación como las decisiones creativas.",
  "For the scientific project, propose field observations, interviews, modeling, or analysis workshops. For the artistic project, propose installations, performances, sound or moving image work, participatory activities, or visual narratives.": "Para el proyecto científico, propón observaciones de campo, entrevistas, modelación o talleres de análisis. Para el proyecto artístico, propón instalaciones, acciones performáticas, obras sonoras o audiovisuales, actividades participativas o narrativas visuales.",
  "(2018 to 2023)": "(de 2018 a 2023)",
  "Organized by DISI fellows from IIMAS, UNAM": "Organizado por participantes de DISI del IIMAS, UNAM",
  "We aim to recreate the experience of DISI fellows and faculty by bringing it to Oaxaca, a region of extraordinary biological and cultural diversity in Mexico, situating the DISI Global experience in a local context that differs greatly from Scotland, while sharing the same values and practices that define the DISI community.": "Buscamos recrear la experiencia de participantes y personal docente de DISI al traerla a Oaxaca, una región de extraordinaria diversidad biológica y cultural en México. Así, situamos la experiencia DISI Global en un contexto local muy distinto al de Escocia, pero con los mismos valores y prácticas que definen a la comunidad DISI.",
  "Bringing together early-career scholars, senior faculty, activists, and storytellers from biology, anthropology, linguistics, ethnobiology, computer science, agroecology, psychology, the arts, and beyond, the program will be designed to create a DISI community committed to dialogue, experimentation, and intellectual risk-taking.": "El programa reunirá a investigadores en etapas iniciales de su carrera, personal docente, activistas y narradores de la biología, la antropología, la lingüística, la etnobiología, las ciencias de la computación, la agroecología, la psicología, las artes y otras áreas. Su propósito será crear una comunidad DISI comprometida con el diálogo, la experimentación y el riesgo intelectual.",
  "Applications are open to early-career scholars, senior faculty, activists, and storytellers across disciplines.": "La convocatoria está abierta a investigadores en etapas iniciales de su carrera, personal docente, activistas y narradores de distintas disciplinas.",
  "DISI Global Oaxaca is organized by DISI Fellows and Faculty from the Research Institute in Applied Mathematics and Systems (IIMAS), UNAM.": "DISI Global Oaxaca es organizado por participantes y personal docente de DISI del Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas (IIMAS) de la UNAM.",
  "Senior Researcher · DISI Fellow and DISI Faculty": "Investigador titular · participante de DISI y docente de DISI",
  "Postdoctoral Researcher · DISI Fellow": "Investigadora posdoctoral · participante de DISI",
  "Sandra Elizabeth Smith Aguilar is a postdoctoral researcher in the Department of Mathematical Modeling of Social Systems at the IIMAS, UNAM. Sandra, is a biologist trained at UNAM, where she also earned a master's degree in Marine Sciences and Limnology. She holds a Ph.D. in Conservation and Use of Natural Resources from CIIDIR Oaxaca, Instituto Politécnico Nacional. Her research focuses on animal behavior, including humpback whale song and the social behavior of spider monkeys. Since 2013, she has integrated complex systems approaches and social network analysis into her work. She is a DISI Fellow, and coordinates the Oaxaca activities of the Sociedad de Científicos Anónimos.": "Sandra Elizabeth Smith Aguilar es investigadora posdoctoral en el Departamento de Modelación Matemática de Sistemas Sociales del IIMAS, UNAM. Estudió Biología en la UNAM, donde también cursó la Maestría en Ciencias del Mar y Limnología. Es doctora en Conservación y Aprovechamiento de Recursos Naturales por el CIIDIR Oaxaca del Instituto Politécnico Nacional. Su investigación se enfoca en la conducta animal, incluido el canto de las ballenas jorobadas y la conducta social de los monos araña. Desde 2013 integra en su trabajo el enfoque de sistemas complejos y el análisis de redes sociales. Es participante de DISI y coordina las actividades en Oaxaca de la Sociedad de Científicos Anónimos.",
  "Researcher · DISI Fellow": "Investigadora · participante de DISI",
  "DISI Global Oaxaca Fellow Application": "Convocatoria para DISI Global Oaxaca participantes",
  "DISI Global Oaxaca is seeking researchers and graduate students in fields including, but not limited to, biology, anthropology, linguistics, ethnobiology, computer science, agroecology, psychology, philosophy, sociology, the arts, and activism, who are interested in pursuing interdisciplinary, collaborative research on diverse intelligences, broadly construed, to join us in Oaxaca, México, as DISI Global Fellows from February 15 to 26, 2027.": "DISI Global Oaxaca convoca a investigadores y estudiantes de posgrado de áreas que incluyen, entre otras, biología, antropología, lingüística, etnobiología, ciencias de la computación, agroecología, psicología, filosofía, sociología, artes y activismo. Buscamos personas interesadas en realizar investigación interdisciplinaria y colaborativa sobre inteligencias diversas, entendidas en un sentido amplio, para acompañarnos en Oaxaca, México, para participar en DISI Global Oaxaca del 15 al 26 de febrero de 2027.",
  "DISI Global Oaxaca will be hosted by the organizing team in Oaxaca, with institutional support from the Research Institute in Applied Mathematics and Systems (IIMAS), UNAM, for an immersive two-week program. Fellows will take part in a program shaped collectively by the community, including talks, workshops, discussion tables, guided activities, and a scientific project and an artistic project developed collaboratively.": "DISI Global Oaxaca será organizado por el equipo coordinador en Oaxaca, con el apoyo institucional del Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas (IIMAS) de la UNAM, como un programa inmersivo de dos semanas. La comunidad diseñará en conjunto un programa que incluirá charlas, talleres, mesas de discusión, actividades guiadas, un proyecto científico y un proyecto artístico.",
  "In addition to participating as fellows, many participants will be invited to serve as presenters, facilitators, or instructors for sessions and activities, so that the DISI Global Oaxaca community can learn from the expertise and perspectives they bring.": "Además de participar como participantes, muchas personas serán invitadas a presentar, facilitar o impartir sesiones y actividades, para que la comunidad DISI Global Oaxaca pueda aprender de la experiencia y las perspectivas que aportan.",
  "All DISI Global Fellows will be assigned a mentor (for graduate students, postdocs, and early-career researchers) or a host (for senior faculty), ensuring every participant has a primary point of contact. Junior fellows will have the opportunity for explicit mentorship, organized around one or more goals established in conversation with their mentor.": "A cada participante de DISI Global Oaxaca se le asignará un mentor, en el caso de estudiantes de posgrado, posdoctorantes e investigadores en etapas iniciales, o un anfitrión, en el caso de personal docente con mayor trayectoria. Así, cada participante tendrá una persona de contacto. Las personas de reciente incorporación contarán con una mentoría explícita organizada en torno a una o más metas acordadas con su mentor.",
  "Limited funds are available to help cover travel and participation costs for DISI Global Fellows. Details will be shared with accepted applicants.": "Se dispone de fondos limitados para contribuir a los gastos de viaje y participación de las personas participantes de DISI Global Oaxaca. Los detalles se compartirán con las personas aceptadas.",
  "Early-career scholars, senior faculty, activists, and storytellers from biology, anthropology, linguistics, ethnobiology, computer science, agroecology, psychology, the arts, and beyond.": "Investigadores en etapas iniciales, personal docente, activistas y narradores de la biología, la antropología, la lingüística, la etnobiología, las ciencias de la computación, la agroecología, la psicología, las artes y otras áreas.",
  "Being part of DISI doesn't end when the event does. DISI fosters a lifelong, worldwide network of fellows and faculty members who continue to collaborate, share opportunities, and stay in dialogue well beyond their time together, through year-round programming and community connections.": "Formar parte de la comunidad DISI no termina cuando concluye el evento. DISI impulsa una red mundial y permanente de participantes y personal docente que continúan colaborando, compartiendo oportunidades y dialogando mucho después del encuentro, mediante actividades a lo largo del año y conexiones comunitarias.",
  "DISI Global Oaxaca fellows will join this broader DISI alumni community, alongside participants from around the world.": "Las personas participantes de DISI Global Oaxaca se integrarán a esta comunidad más amplia de exalumnos de DISI, junto con participantes de todo el mundo.",
  "Organized by DISI fellows from the Research Institute on Applied Mathematics and Systems (": "Organizado por participantes de DISI del Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas (",
  "Organized by DISI fellows and faculty from the Research Institute in Applied Mathematics and Systems (": "Organizado por DISI participantes y personal docente del Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas (",
  "Apply | DISI Global Oaxaca": "Convocatoria | DISI Global Oaxaca"
});
  descriptions["How to apply to become a DISI Global Oaxaca Fellow, eligibility, mentorship, application materials, and deadlines."] = "Cómo postularte para participar en DISI Global Oaxaca: requisitos, mentoría, documentos y fechas límite.";

  Object.assign(translations, {
    "DISI Global Oaxaca is an interdisciplinary event bringing together artists and researchers from fields including biology, anthropology, linguistics, ethnobiology, computer science, agroecology, and psychology. Its purpose is to create a DISI community committed to dialogue, experimentation, and intellectual risk taking. The community will consist of 20 to 30 participants who will develop two": "DISI Global Oaxaca es un evento interdisciplinario que reunirá a artistas y personas investigadoras de diversas disciplinas, como la biología, la antropología, la lingüística, la etnobiología, las ciencias de la computación, la agroecología y la psicología, entre otras. Su propósito será crear una comunidad DISI comprometida con el diálogo, la experimentación y el riesgo intelectual. Esta comunidad estará conformada por un grupo de 20 a 30 personas participantes que desarrollará colectivamente dos",
    "projects": "proyectos",
    ": one scientific project and one artistic project. The": ": un proyecto científico y un proyecto artístico. El",
    "program": "programa",
    "will include workshops, conversations, collaborative activities, and talks with people from different fields. Some activities will be open to the university community and the interested public.": "incluirá talleres, conversaciones, actividades colaborativas y charlas con personas de diferentes ámbitos. Algunas de estas actividades estarán abiertas a la comunidad universitaria y al público interesado.",
    "The main objective of DISI Global Oaxaca is to collectively develop new conceptual and practical frameworks for understanding ecological and situated intelligence and to reflect critically on their social implications, including the potential to establish collective and adaptive relationships with local environments and the possibility of replicating these strategies in regions with different social and ecological conditions. DISI Global Oaxaca will be shaped collectively by participants' contributions. Their proposed activities will form part of the program. Proposals may take the form of a talk, a conversation, a workshop, a panel discussion, a practical activity, an artistic intervention, or another relevant format. Some topics relevant to this objective are presented on the": "El objetivo principal de DISI Global Oaxaca es desarrollar colectivamente nuevos marcos conceptuales y prácticos para comprender la inteligencia ecológica y situada, y reflexionar críticamente sobre sus implicaciones sociales, incluido el potencial de establecer relaciones colectivas y adaptativas con los entornos locales y la posibilidad de reproducir estas estrategias en otras regiones del mundo con condiciones sociales y ecológicas distintas. DISI Global Oaxaca se construirá colectivamente a partir de las aportaciones de las personas participantes. Las actividades que propongan formarán parte del programa. Cada propuesta podrá adoptar la forma de una conferencia, un conversatorio, un taller, una mesa de discusión, una actividad práctica, una intervención artística u otro formato que se considere pertinente. Algunos de los temas que se podrán abordar para alcanzar este objetivo se presentan en la página de",
    "Projects": "Proyectos",
    " page.": ".",
    "General structure of DISI Global Oaxaca": "Estructura general de DISI Global Oaxaca",
    "Learn more about DISI Global Oaxaca": "Conoce más sobre DISI Global Oaxaca",
    "At the start of 2026, an exciting opportunity was announced to bring the experience of the": "Al inicio de 2026, se anunció una emocionante oportunidad para acercar la experiencia del",
    "Diverse Intelligences Summer Institute (DISI)": "Diverse Intelligences Summer Institute (DISI)",
    "to more people around the world. DISI began in 2018 at the University of St Andrews in Scotland (United Kingdom), which hosted its first editions. In 2026, the institute moved to Hobart and William Smith Colleges in the Finger Lakes region of New York (United States). The Templeton World Charity Foundation funded two DISI Global gatherings, and this proposal was selected as one of them. After reviewing the submissions and noting the creativity, initiative, and excellence of the proposals from the DISI community, the DISI administrative team selected DISI Global Oaxaca for funding. As members of the": "a más personas alrededor del mundo. DISI se ha llevado a cabo en la Universidad de St Andrews, en Escocia (Reino Unido), sede donde inició en 2018 y donde se realizó durante sus primeras ediciones. Más recientemente, en su edición de 2026, el instituto trasladó su sede a los Hobart and William Smith Colleges, ubicados en la región de Finger Lakes, en el estado de Nueva York (Estados Unidos). La Templeton World Charity Foundation brindó financiamiento para realizar dos encuentros de DISI Global, uno de los cuales fue otorgado a esta propuesta. Tras concluir la revisión de las postulaciones recibidas, destacando la creatividad, el impulso y la excelencia de las iniciativas presentadas por la comunidad DISI, el equipo administrativo de DISI seleccionó este proyecto, DISI Global Oaxaca, para recibir dicho financiamiento. Las personas que integramos el",
    "organizing team": "equipo organizador",
    " , we are excited to bring the DISI experience to Oaxaca, Mexico.": " estamos muy entusiasmadas y esperamos recrear la experiencia DISI situada en Oaxaca, México.",
    "Read the full conceptual framework": "Lee el marco conceptual completo",
    "Over the two weeks of DISI Global Oaxaca, artists and researchers from different disciplines will collaborate on two interdisciplinary projects: one scientific project and one artistic project. These projects will be tangible outcomes of what participants explore during the event and will express a collective vision of new conceptual, practical, and sensory frameworks for understanding and experiencing ecological and situated intelligence.": "Durante las dos semanas de DISI Global Oaxaca, artistas e investigadores de distintas disciplinas desarrollarán mediante una colaboración interdisciplinaria dos proyectos: un proyecto científico y un proyecto artístico. Estos proyectos serán el resultado concreto de las exploraciones que las personas participantes realicen durante el evento y plasmarán una visión colectiva de nuevos marcos conceptuales, prácticos y sensoriales para comprender y aprehender la inteligencia ecológica y situada.",
    "Possible themes for the projects:": "Áreas temáticas que se podrán contemplar en los proyectos:",
    "Scientific project": "Proyecto científico",
    "All participants will develop an interdisciplinary scientific project with the aim of jointly writing a scientific article from a theoretical perspective, an empirical perspective, or both. The group will define a question and decide how to approach it, drawing on artistic perspectives and those of different disciplines.": "Todas las personas participantes desarrollarán un proyecto científico interdisciplinario con el objetivo de escribir conjuntamente un artículo científico con una perspectiva teórica y/o empírica. El grupo definirá una pregunta y elegirá cómo abordarla, reuniendo perspectivas artísticas y de diversas disciplinas.",
    "Artistic project": "Proyecto artístico",
    "All participants will work together on an artistic project. Artists, researchers, and people from other fields will develop ideas through exchange, experimentation, and collaboration, with the aim of making an original and genuinely interdisciplinary contribution to contemporary art.": "Todas las personas participantes desarrollarán un proyecto artístico de forma colaborativa. Artistas, personas investigadoras y personas de otros ámbitos desarrollarán ideas mediante el intercambio, la experimentación y la colaboración con el objetivo de crear un proyecto que aporte al arte contemporáneo de una manera novedosa y genuinamente interdisciplinaria.",
    "The DISI Global Oaxaca program will be built collectively around four components:": "El programa de DISI Global Oaxaca se construirá colectivamente y se organizará en torno a cuatro componentes:",
    "Contributions from participants over the two weeks of the gathering.": "Las contribuciones de las personas participantes durante las dos semanas del encuentro.",
    "Working time for the artistic project.": "El tiempo de trabajo dedicado al proyecto artístico.",
    "Working time for the scientific project.": "El tiempo de trabajo dedicado al proyecto científico.",
    "Contributions from invited guests.": "Las contribuciones de las personas invitadas.",
    "Contributions may take the form of a talk, a conversation, a workshop, a panel discussion, a practical activity, an artistic intervention, or another format participants consider appropriate.": "Las contribuciones podrán adoptar la forma de una conferencia, un conversatorio, un taller, una mesa de discusión, una actividad práctica, una intervención artística u otro formato que las personas participantes consideren pertinente.",
    "The DISI Global Oaxaca organizing team will review all proposals to put together a coherent, feasible program that takes into account the time, materials, and spaces available. In the spirit of collective work at DISI Global Oaxaca, we suggest using the themes in the": "Las personas que integramos el equipo organizador de DISI Global Oaxaca revisaremos todas las propuestas para integrar un programa coherente y viable, teniendo en cuenta el tiempo, los materiales y los espacios disponibles. En el espíritu del trabajo colectivo que busca promover DISI Global Oaxaca, sugerimos considerar los temas de la sección",
    " section when preparing contributions.": " al preparar las contribuciones.",
    "The program will be published on this page as soon as it is ready.": "En cuanto el programa esté listo, se publicará en esta página.",
    "Venue": "Sede",
    "The": "La",
    "ENES": "ENES",
    "Oaxaca Unit is part of UNAM and supports the comprehensive education of professionals. Through high quality teaching, relevant research, and collaboration with local and regional communities, it contributes to the University's core mission, educational development, and sustainable development in Oaxaca.": "Unidad Oaxaca, es un espacio académico de la UNAM que promueve la formación integral de profesionales. Mediante la docencia de calidad, la generación de conocimiento pertinente y la colaboración con comunidades locales y regionales, contribuye a las funciones sustantivas de la Universidad, al desarrollo educativo y al desarrollo sostenible de Oaxaca.",
    "Accommodation": "Alojamiento",
    "We thank ENES Unidad Oaxaca for providing the venue and actively contributing to the development of DISI Global Oaxaca.": "Agradecemos a la ENES Unidad Oaxaca por proporcionar el espacio para el encuentro y contribuir activamente al desarrollo de DISI Global Oaxaca.",
    "Complex systems, ecology, and agroecology": "Sistemas complejos, ecología y agroecología",
    "Autonomous robotics, embodied intelligence, and intuitive physics for robots": "Robótica autónoma, inteligencia corporizada y física intuitiva aplicada a robots",
    "Cognitive robotics, embodied cognition, and AI": "Robótica cognitiva, cognición corporizada e IA",
    "Computational neuroscience, group decision making, learning, and generalization": "Neurociencia computacional, toma de decisiones de grupos, aprendizaje y generalización",
    "Machine learning, networks, and AI in the humanities": "Aprendizaje automático, redes e IA en humanidades",
    "Social anthropology and biocultural heritage": "Antropología social y patrimonio biocultural",
    "Biology, linguistics, and biocultural studies": "Biología, lingüística y bioculturalidad",
    "Conservation and community participation": "Conservación y participación comunitaria",
    "Visual art and ecology": "Arte visual y ecología",
    "Artists and academics": "Artistas y académicos",
    "Music and sound art": "Música, arte sonoro",
    "Visual art": "Arte visual",
    "Art history and curating": "Historia del arte y curaduría",
    "Art, bodily perception, and cognitive neuroscience": "Arte, percepción corporal y neurociencia cognitiva",
    "Independent": "Independiente",
    "Artist and academic": "Artista y académico",
    "Confirmed participants": "Participantes confirmados",
    "Confirmed invited participants": "Participantes invitados confirmados",
    "Name": "Nombre",
    "Institution": "Institución",
    "Area": "Área",
    "Explore the confirmed participants of DISI Global Oaxaca.": "Conoce a las personas participantes confirmadas de DISI Global Oaxaca.",
    "Meet the confirmed participants and learn about their areas of work.": "Conoce a las personas participantes confirmadas y sus áreas de trabajo.",
    "The DISI Global Oaxaca program will be built from contributions and time for both projects.": "El programa de DISI Global Oaxaca se construirá a partir de las contribuciones y del tiempo de trabajo de ambos proyectos.",
    ", we are excited to bring the DISI experience to Oaxaca, Mexico.": " estamos muy entusiasmadas y esperamos recrear la experiencia DISI situada en Oaxaca, México.",
    "page.": ".",
    "section when preparing contributions.": "al preparar las contribuciones."
});
  descriptions["Explore the confirmed participants of DISI Global Oaxaca."] = translations["Explore the confirmed participants of DISI Global Oaxaca."];
  descriptions["The DISI Global Oaxaca program will be built from contributions and time for both projects."] = translations["The DISI Global Oaxaca program will be built from contributions and time for both projects."];

  Object.assign(translations, {
  "Members of the organizing team": "Integrantes del equipo organizador",
  "What is DISI?": "¿Qué es DISI?",
  "The Diverse Intelligences Summer Institute": "El Instituto de Verano sobre Inteligencias Diversas",
  "is a community building initiative that explores the origins, nature, and future of diverse intelligences: different forms of mind, cognition, agency, and consciousness across species and systems. It brings together researchers and artists and deliberately crosses traditional disciplinary boundaries through lectures, seminars, and interdisciplinary projects.": "es una iniciativa para construir comunidad que explora los orígenes, la naturaleza y el futuro de las inteligencias diversas: distintas manifestaciones de la mente y la cognición, de la agencia y la conciencia, entre especies y sistemas. Reúne a investigadores y artistas, y rompe deliberadamente las fronteras disciplinarias tradicionales mediante conferencias, seminarios y proyectos interdisciplinarios.",
  "Learn more about the event": "Conoce más sobre el evento",
  "Funding information will be updated on this page as new sponsorship agreements and partnerships are confirmed.": "Los acuerdos de financiamiento se actualizarán en esta página a medida que se confirmen nuevos patrocinios y colaboraciones.",
  "At the start of 2026, an exciting opportunity was announced to bring the DISI experience to more people around the world. DISI began in 2018 at the University of St Andrews in Scotland (United Kingdom), which hosted its first editions. In 2026, the institute moved to Hobart and William Smith Colleges in the Finger Lakes region of New York (United States). The Templeton World Charity Foundation funded two DISI Global gatherings, and this proposal was selected as one of them. After reviewing the submissions and noting the creativity, initiative, and excellence of the proposals from the DISI community, the DISI administrative team selected DISI Global Oaxaca for funding. As members of the": "Al inicio de 2026, se anunció una emocionante oportunidad para acercar la experiencia de DISI a más personas alrededor del mundo. DISI se ha llevado a cabo en la Universidad de St Andrews, en Escocia (Reino Unido), sede donde inició en 2018 y donde se realizó durante sus primeras ediciones. Más recientemente, en su edición de 2026, el instituto trasladó su sede a los Hobart and William Smith Colleges, ubicados en la región de Finger Lakes, en el estado de Nueva York (Estados Unidos). La Templeton World Charity Foundation brindó financiamiento para realizar dos encuentros de DISI Global, uno de los cuales fue otorgado a esta propuesta. Tras concluir la revisión de las postulaciones recibidas, destacando la creatividad, el impulso y la excelencia de las iniciativas presentadas por la comunidad DISI, el equipo administrativo de DISI seleccionó este proyecto, DISI Global Oaxaca, para recibir dicho financiamiento. Las personas que integramos el"
});

  descriptions["Meet the organizing team of DISI Global Oaxaca."] = "Conoce al equipo organizador de DISI Global Oaxaca.";

  translations["Diverse Intelligences Summer Institute"] = "Instituto de Verano sobre Inteligencias Diversas";

  translations["The National School of Higher Studies (ENES), Oaxaca Unit, will host DISI Global Oaxaca."] = "La Escuela Nacional de Estudios Superiores (ENES) Unidad Oaxaca será la sede de DISI Global Oaxaca.";
  translations["ENES Unidad Oaxaca address: Al Panteón Jdn. 01-951 518, San Agustín Yatareni, 68288 Oaxaca de Juárez, Oax."] = "Dirección ENES Unidad Oaxaca: Al Panteón Jdn. 01-951 518, San Agustín Yatareni, 68288 Oaxaca de Juárez, Oax.";
  translations["View ENES Unidad Oaxaca in Google Maps"] = "Ver ENES Unidad Oaxaca en Google Maps";

  Object.assign(translations, {
  "The National School of Higher Studies (ENES), Oaxaca Unit, will host DISI Global Oaxaca. The": "La Escuela Nacional de Estudios Superiores (ENES) Unidad Oaxaca será la sede de DISI Global Oaxaca. La",
  ", Oaxaca Unit, will host DISI Global Oaxaca. ENES Oaxaca Unit is part of UNAM and supports the comprehensive education of professionals. Through high quality teaching, relevant research, and collaboration with local and regional communities, it contributes to the University's core mission, educational development, and sustainable development in Oaxaca. Talks, workshops, and collective sessions will take place at the University Extension Unit of the National School of Higher Studies, Oaxaca Unit. Maps, schedules, and detailed access information will be added as event logistics are finalized.": "Unidad Oaxaca será la sede de DISI Global Oaxaca. La ENES Unidad Oaxaca es un espacio académico de la UNAM que promueve la formación integral de profesionales. Mediante la docencia de calidad, la generación de conocimiento pertinente y la colaboración con comunidades locales y regionales, contribuye a las funciones sustantivas de la Universidad, al desarrollo educativo y al desarrollo sostenible de Oaxaca. Las charlas, talleres y sesiones colectivas se realizarán en la Unidad de Extensión Universitaria de la Escuela Nacional de Estudios Superiores, Unidad Oaxaca. Los mapas, horarios y detalles de acceso se agregarán conforme se concrete la logística del evento.",
  "National School of Higher Studies (ENES)": "Escuela Nacional de Estudios Superiores (ENES)",
  "DISI Global Oaxaca will be hosted at the University Extension Unit of the National School of Higher Studies, Oaxaca Unit. We thank ENES Unidad Oaxaca for providing the venue and actively contributing to the development of DISI Global Oaxaca.": "DISI Global Oaxaca tendrá como sede la Unidad de Extensión Universitaria de la Escuela Nacional de Estudios Superiores, Unidad Oaxaca. Agradecemos a la ENES Unidad Oaxaca por proporcionar el espacio para el encuentro y contribuir activamente al desarrollo de DISI Global Oaxaca."
});

  translations["* The members of the organizing team are listed in alphabetical order."] = "* Las personas del equipo organizador están ordenadas alfabéticamente.";
  translations["* Participants are listed in alphabetical order."] = "* Las personas participantes están ordenadas alfabéticamente.";

  translations["DISI Global Oaxaca is organized by an independent visual artist and by researchers from UNAM’s Research Institute in Applied Mathematics and Systems (IIMAS) who participated in previous editions of DISI (2020–2024)."] = "DISI Global Oaxaca es organizado por una artista visual independiente y por participantes de versiones previas de DISI (2020-2024) e investigadores del Instituto de Investigaciones en Matemáticas Aplicadas y en Sistemas (IIMAS) de la UNAM.";
  translations["Researcher · DISI participant (2021)"] = "Investigadora · Participante de DISI (2021)";
  translations["Senior Researcher · DISI participant (2023) and DISI faculty (2025)"] = "Investigador titular · Participante de DISI (2023) y docente de DISI (2025)";
  translations["Postdoctoral Researcher · DISI participant (2024)"] = "Investigadora posdoctoral · Participante de DISI (2024)";

  var originals = new WeakMap();
  var attrOriginals = new WeakMap();
  var originalTitle = document.title;

  function rememberText(node) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    return originals.get(node);
  }

  function localizePlaceNames(text, language) {
    return language === 'en' ? text.replace(/\bMéxico\b/g, 'Mexico') : text;
  }

  function translateTextNode(node, language) {
    var original = rememberText(node);
    var trimmed = original.trim();
    if (!trimmed || !translations[trimmed]) {
      node.nodeValue = localizePlaceNames(original, language);
      return;
    }
    var leading = language === 'es' && trimmed === 'page.' ? '' : original.match(/^\s*/)[0];
    var trailing = original.match(/\s*$/)[0];
    node.nodeValue = language === 'es' ? leading + translations[trimmed] + trailing : localizePlaceNames(original, language);
  }

  function translateAttributes(language) {
    document.querySelectorAll('[aria-label], [alt]').forEach(function (element) {
      if (!attrOriginals.has(element)) {
        attrOriginals.set(element, {
          ariaLabel: element.getAttribute('aria-label'),
          alt: element.getAttribute('alt')
        });
      }
      var original = attrOriginals.get(element);
      if (original.ariaLabel !== null) {
        if (original.ariaLabel === 'Confirmed participants') {
          element.setAttribute('aria-label', language === 'es' ? 'Participantes confirmados' : original.ariaLabel);
        } else if (original.ariaLabel === 'Toggle menu') {
          element.setAttribute('aria-label', language === 'es' ? 'Abrir o cerrar menú' : original.ariaLabel);
        } else {
          element.setAttribute('aria-label', original.ariaLabel);
        }
      }
      if (original.alt === 'IIMAS UNAM 50 aniversario') {
        element.setAttribute('alt', language === 'es' ? original.alt : 'IIMAS UNAM 50th anniversary');
      } else if (original.alt !== null) {
        element.setAttribute('alt', original.alt);
      }
    });
  }

  function applyLanguage(language) {
    document.querySelectorAll('body *:not(script):not(style)').forEach(function (element) {
      Array.prototype.forEach.call(element.childNodes, function (node) {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node, language);
      });
    });

    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      var originalDescription = meta.getAttribute('data-original-content') || meta.getAttribute('content');
      meta.setAttribute('data-original-content', originalDescription);
      meta.setAttribute('content', language === 'es' && descriptions[originalDescription] ? descriptions[originalDescription] : originalDescription);
    }

    document.title = language === 'es' && translations[originalTitle] ? translations[originalTitle] : originalTitle;

    translateAttributes(language);
    document.documentElement.lang = language;
    document.documentElement.setAttribute('data-language', language);
    document.querySelectorAll('.language-switch').forEach(function (button) {
      button.setAttribute('aria-label', language === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish');
      button.setAttribute('title', language === 'es' ? 'Cambiar a inglés' : 'Cambiar a español');
      button.querySelector('[data-lang="en"]').classList.toggle('is-active', language === 'en');
      button.querySelector('[data-lang="es"]').classList.toggle('is-active', language === 'es');
    });
  }

  function createLanguageSwitch() {
    var header = document.querySelector('.header-inner');
    var navToggle = document.querySelector('.nav-toggle');
    if (!header || !navToggle) return;

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'language-switch';
    button.innerHTML = '<span data-lang="en">ENG</span><span class="language-divider" aria-hidden="true">/</span><span data-lang="es">ESP</span>';
    button.addEventListener('click', function () {
      var nextLanguage = document.documentElement.lang === 'es' ? 'en' : 'es';
      localStorage.setItem('disi-language', nextLanguage);
      applyLanguage(nextLanguage);
    });
    header.insertBefore(button, navToggle);
  }

  createLanguageSwitch();
  applyLanguage(localStorage.getItem('disi-language') === 'en' ? 'en' : 'es');
})();
