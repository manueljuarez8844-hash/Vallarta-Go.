const PLACES_DATA = {
    caballito: {
        id: 'caballito',
        name: 'Caballito de Mar',
        label: 'Caballito de mar',
        coords: [20.609397, -105.235533],
        category: 'COMÚN',
        xp: 50,
        icon: '🐴',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Caballito_de_mar%2C_Puerto_Vallarta.jpeg/800px-Caballito_de_mar%2C_Puerto_Vallarta.jpeg',
        description: 'La escultura del Caballito de Mar, oficialmente llamada "El Niño Sobre el Caballo de Mar", es una obra del artista tapatío Rafael Zamarripa Castañeda. La obra original se instaló en Las Pilitas, al final de Playa Los Muertos, en 1968. Tras una tormenta que la dañó, fue reubicada en el Malecón en 1976.',
        importance: 'Se ha convertido en uno de los símbolos más icónicos de Puerto Vallarta. Representa la identidad cultural de la ciudad y es uno de los puntos fotográficos más visitados.',
        facts: [
            'La escultura original fue creada en 1968 para Las Pilitas',
            'Fue reubicada en el Malecón en 1976 tras sufrir daños',
            'Muestra a un niño desnudo montado sobre un caballito de mar',
            'Rafael Zamarripa es un reconocido artista de Jalisco',
            'Es uno de los monumentos más fotografiados de Puerto Vallarta'
        ],
        location: 'Malecón de Puerto Vallarta, Centro'
    },
    
    arcos: {
        id: 'arcos',
        name: 'Los Arcos del Malecón',
        label: 'Los arcos del Malecon',
        coords: [20.60889, -105.23611],
        category: 'COMÚN',
        xp: 50,
        icon: '🏛️',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Los_Arcos_del_Malecon_de_Puerto_Vallarta.jpg/800px-Los_Arcos_del_Malecon_de_Puerto_Vallarta.jpg',
        description: 'Los Arcos son cuatro grandes arcos decorativos de piedra que fueron traídos a Puerto Vallarta desde una antigua hacienda colonial a las afueras de Guadalajara en 1970. Se instalaron con motivo de una cumbre entre los presidentes de México y Estados Unidos.',
        importance: 'Los Arcos funcionan como un teatro al aire libre y punto de encuentro cultural. Frente a ellos, en la Plaza de Armas, se realizan eventos culturales y espectáculos callejeros.',
        facts: [
            'Fueron traídos desde una hacienda de Guadalajara en 1970',
            'Se instalaron para la cumbre presidencial México-EE.UU.',
            'Son cuatro arcos de piedra de estilo colonial',
            'Funcionan como escenario para eventos culturales',
            'Están ubicados frente a la Plaza de Armas'
        ],
        location: 'Malecón de Puerto Vallarta, frente a Plaza de Armas'
    },
    
    parroquia: {
        id: 'parroquia',
        name: 'Parroquia de Nuestra Señora de Guadalupe',
        label: 'Parroquia de nuestra señora de guadalupe',
        coords: [20.6083, -105.235],
        category: 'COMÚN',
        xp: 50,
        icon: '⛪',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Parroquia_de_Nuestra_Se%C3%B1ora_de_Guadalupe%2C_Puerto_Vallarta.jpg/800px-Parroquia_de_Nuestra_Se%C3%B1ora_de_Guadalupe%2C_Puerto_Vallarta.jpg',
        description: 'La construcción de la Parroquia de Nuestra Señora de Guadalupe se inició en 1930. Para 1940 el edificio estaba completamente terminado excepto la torre. La iglesia reemplazó a una capilla anterior del siglo XVIII.',
        importance: 'Es el templo principal de Puerto Vallarta y uno de sus edificios más emblemáticos. Su torre con corona es visible desde gran parte de la ciudad.',
        facts: [
            'La construcción se inició oficialmente en 1930',
            'El edificio principal se terminó en 1940',
            'Reemplazó a una capilla del siglo XVIII',
            'Su torre tiene una corona distintiva en la parte superior',
            'Es el centro religioso más importante de la ciudad'
        ],
        location: 'Centro de Puerto Vallarta, Hidalgo 370'
    },
    
    muelle: {
        id: 'muelle',
        name: 'Muelle de los Muertos',
        label: 'Muelle de Playa de los muertos',
        coords: [20.59863, -105.23931],
        category: 'COMÚN',
        xp: 50,
        icon: '⚓',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Muelle_de_los_Muertos.jpg/800px-Muelle_de_los_Muertos.jpg',
        description: 'El Muelle de Los Muertos fue construido entre 1960 y 1970 por el arquitecto José de Jesús Torres Vega. En 2013 fue reconstruido con un diseño moderno de 335 pies de longitud.',
        importance: 'Es el punto de acceso principal a Playa Los Muertos, una de las playas más populares de la ciudad. Conecta la zona romántica con el mar.',
        facts: [
            'El muelle original data de 1960-1970',
            'Fue diseñado por el arquitecto José de Jesús Torres Vega',
            'El muelle actual fue inaugurado en 2013',
            'Tiene 335 pies (102 metros) de longitud',
            'Su nombre proviene de la Playa Los Muertos'
        ],
        location: 'Playa Los Muertos, Zona Romántica'
    },
    
    isla: {
        id: 'isla',
        name: 'Isla del Río Cuale',
        label: 'Isla del rio cuale',
        coords: [20.60583, -105.23472],
        category: 'COMÚN',
        xp: 50,
        icon: '🏝️',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Isla_Cuale.jpg/800px-Isla_Cuale.jpg',
        description: 'La Isla del Río Cuale es una pequeña isla ubicada en el río que divide a Puerto Vallarta en dos. Es un centro cultural y comercial donde se encuentran tiendas de artesanías, galerías de arte y el Museo Arqueológico.',
        importance: 'La isla es un punto de conexión entre el centro histórico y la Zona Romántica. Alberga manifestaciones culturales y artesanales.',
        facts: [
            'Está ubicada en el río que divide la ciudad',
            'Alberga el Museo Arqueológico El Cuale',
            'Es centro de comercio de artesanías',
            'Conecta el Centro con la Zona Romántica',
            'Se puede acceder por el Puente Río Cuale'
        ],
        location: 'Río Cuale, Centro de Puerto Vallarta'
    },
    
    mirador: {
        id: 'mirador',
        name: 'Mirador del Cerro de la Cruz',
        label: 'Mirador del Cerro de la Cruz',
        coords: [20.6180, -105.2380],
        category: 'COMÚN',
        xp: 50,
        icon: '🏔️',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Puerto_Vallarta_view.jpg/800px-Puerto_Vallarta_view.jpg',
        description: 'El Mirador del Cerro de la Cruz es un punto panorámico natural ubicado a aproximadamente 408 metros de altitud sobre el nivel del mar. Cuenta con una pasarela de rejilla metálica y bancos de madera.',
        importance: 'Es uno de los mejores lugares para obtener vistas panorámicas completas de Puerto Vallarta y su bahía. Es un destino popular para senderistas y fotógrafos.',
        facts: [
            'Se encuentra a 408 metros de altitud sobre el nivel del mar',
            'Ofrece vistas panorámicas de toda la Bahía de Banderas',
            'Cuenta con pasarela de rejilla metálica para mayor seguridad',
            'Es accesible mediante rutas de senderismo',
            'Es un punto favorito para fotografía de paisaje'
        ],
        location: 'Cerro de la Cruz, Puerto Vallarta'
    },
    
    casaKimberly: {
        id: 'casaKimberly',
        name: 'Casa Kimberly',
        label: 'Casa Kimberly',
        coords: [20.6050, -105.2380],
        category: 'COMÚN',
        xp: 50,
        icon: '🏠',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Casa_Kimberly.jpg/800px-Casa_Kimberly.jpg',
        description: 'Casa Kimberly es el antiguo refugio de amor de las estrellas de Hollywood Elizabeth Taylor y Richard Burton desde 1962. Originalmente construida en los primeros años de Puerto Vallarta, fue remodelada por Burton como regalo para Taylor.',
        importance: 'Es un símbolo del romance y la historia de Hollywood en Puerto Vallarta. La presencia de Taylor y Burton puso a Puerto Vallarta en el mapa internacional del turismo.',
        facts: [
            'Fue el refugio de Elizabeth Taylor y Richard Burton desde 1962',
            'Richard Burton la compró y remodeló como regalo para Taylor',
            'Incluye el famoso "Puente del Amor" que conecta dos propiedades',
            'Hoy funciona como hotel boutique de lujo',
            'Su historia ayudó a internacionalizar Puerto Vallarta'
        ],
        location: 'Calle Zaragoza 445, Gringo Gulch, Centro'
    },
    
    mercado: {
        id: 'mercado',
        name: 'Mercado Municipal Río Cuale',
        label: 'Mercado Municipal Río Cuale',
        coords: [20.60634, -105.235],
        category: 'COMÚN',
        xp: 50,
        icon: '🛍️',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Mercado_Municipal_Rio_Cuale.jpg/800px-Mercado_Municipal_Rio_Cuale.jpg',
        description: 'El Mercado Municipal Río Cuale es uno de los dos grandes mercados públicos del Centro de Puerto Vallarta, ubicado a orillas del río Cuale. Es un vibrante centro comercial donde se venden artesanías, souvenirs y comida tradicional.',
        importance: 'Es un punto esencial para experimentar la cultura local y el comercio tradicional de Puerto Vallarta.',
        facts: [
            'Es uno de los dos grandes mercados públicos del Centro',
            'Está ubicado junto al río Cuale',
            'Ofrece artesanías, souvenirs y productos locales',
            'Es un excelente lugar para probar comida tradicional',
            'Se encuentra cerca del Puente de la Iguana'
        ],
        location: 'Centro, junto al Río Cuale'
    },
    
    parqueHidalgo: {
        id: 'parqueHidalgo',
        name: 'Parque Hidalgo',
        label: 'Parque Hidalgo',
        coords: [20.61500, -105.23194],
        category: 'COMÚN',
        xp: 50,
        icon: '🌳',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Plaza_Hidalgo_PV.jpg/800px-Plaza_Hidalgo_PV.jpg',
        description: 'El Parque Hidalgo es una plaza urbana ubicada en el corazón de Puerto Vallarta. Es un espacio verde donde locales y turistas se reúnen para descansar, socializar y disfrutar del ambiente de la ciudad.',
        importance: 'Es uno de los espacios públicos más importantes de la ciudad, sirviendo como punto de reunión comunitaria.',
        facts: [
            'Es una de las plazas urbanas más importantes de Puerto Vallarta',
            'Sirve como punto de reunión para la comunidad local',
            'Está ubicado en el corazón del centro histórico',
            'Alberga eventos culturales y actividades comunitarias',
            'Ofrece un espacio verde en medio de la ciudad'
        ],
        location: 'Centro de Puerto Vallarta'
    },
    
    museoNaval: {
        id: 'museoNaval',
        name: 'Museo Histórico Naval',
        label: 'Museo Histórico Naval',
        coords: [20.6080, -105.2355],
        category: 'COMÚN',
        xp: 50,
        icon: '⚓',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Museo_Naval_PV.jpg/800px-Museo_Naval_PV.jpg',
        description: 'El Museo Histórico Naval de Puerto Vallarta está ubicado en el antiguo edificio de la Capitanía de Puerto. Fue inaugurado el 18 de noviembre de 2006 y cuenta con 14 salas que exhiben la historia naval de México.',
        importance: 'Es un espacio educativo fundamental que preserva y difunde la historia marítima de México. Es operado por la Secretaría de Marina (SEMAR).',
        facts: [
            'Fue inaugurado el 18 de noviembre de 2006',
            'Está ubicado en la antigua Capitanía de Puerto',
            'Cuenta con 14 salas de exhibición',
            'Es operado por la Secretaría de Marina (SEMAR)',
            'Muestra la historia naval desde la época prehispánica'
        ],
        location: 'Calle Zaragoza 4, Centro, junto al Malecón'
    },
    
    plazaArmas: {
        id: 'plazaArmas',
        name: 'Plaza de Armas',
        label: 'Plaza de armas',
        coords: [20.608472, -105.23556],
        category: 'COMÚN',
        xp: 50,
        icon: '🏛️',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Plaza_de_Armas_PV.jpg/800px-Plaza_de_Armas_PV.jpg',
        description: 'La Plaza de Armas es la plaza principal de Puerto Vallarta, ubicada en el corazón del centro histórico. Está situada entre Los Arcos del Malecón, la Presidencia Municipal y la Parroquia de Nuestra Señora de Guadalupe.',
        importance: 'Es el centro cívico y social de Puerto Vallarta, punto de encuentro para locales y turistas.',
        facts: [
            'Es la plaza principal de Puerto Vallarta',
            'Está ubicada entre Los Arcos y la Parroquia',
            'Alberga eventos culturales y ceremonias cívicas',
            'Es punto de encuentro para la comunidad',
            'Está rodeada de edificios históricos importantes'
        ],
        location: 'Centro de Puerto Vallarta, junto al Malecón'
    },
    
    faro: {
        id: 'faro',
        name: 'Faro de Matamoros',
        label: 'Faro de matamoros',
        coords: [20.6090, -105.2336],
        category: 'COMÚN',
        xp: 50,
        icon: '🗼',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Matamoros_Lighthouse.jpg/800px-Matamoros_Lighthouse.jpg',
        description: 'El Faro de Matamoros es un antiguo faro ubicado en la calle Matamoros, en el Centro de Puerto Vallarta. Tiene una altura de 12 metros y fue convertido en mirador entre 2004 y 2006.',
        importance: 'Es un testimonio de la historia marítima de Puerto Vallarta y su transformación de pueblo pesquero a destino turístico.',
        facts: [
            'Tiene 12 metros de altura',
            'Fue convertido en mirador entre 2004 y 2006',
            'Ya no funciona como faro activo',
            'Ofrece vistas panorámicas del puerto',
            'Está ubicado en la calle Matamoros del Centro'
        ],
        location: 'Calle Matamoros, Centro de Puerto Vallarta'
    }
};

const CATEGORIES = {
    'COMÚN': {
        id: 'COMÚN',
        name: 'Común',
        class: 'category-common',
        color: '#95A5A6',
        xpBase: 50,
        unlocked: true,
        description: 'Lugares emblemáticos y fácilmente accesibles de Puerto Vallarta'
    },
    'POCO COMÚN': {
        id: 'POCO COMÚN',
        name: 'Poco Común',
        class: 'category-uncommon',
        color: '#3498DB',
        xpBase: 100,
        unlocked: false,
        unlockRequirement: 5,
        description: 'Sitios con historia interesante que requieren exploración adicional'
    },
    'RARO': {
        id: 'RARO',
        name: 'Raro',
        class: 'category-rare',
        color: '#9B59B6',
        xpBase: 200,
        unlocked: false,
        unlockRequirement: 15,
        description: 'Lugares especiales con importancia cultural excepcional'
    },
    'LEGENDARIO': {
        id: 'LEGENDARIO',
        name: 'Legendario',
        class: 'category-legendary',
        color: '#F1C40F',
        xpBase: 500,
        unlocked: false,
        unlockRequirement: 30,
        description: 'Los tesoros más preciados del patrimonio vallartense'
    }
};

const GAME_CONFIG = {
    xpPerLevel: 100,
    confidenceThreshold: 0.75,
    confirmationsRequired: 3,
    modelURL: 'https://teachablemachine.withgoogle.com/models/oVxWifmoR/',
    mapCenter: [20.6083, -105.235],
    mapZoom: 15
};
