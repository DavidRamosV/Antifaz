/* ==========================================================================
   Antifaz · Banco de categorías y palabras
   --------------------------------------------------------------------------
   Para agregar una categoría nueva basta con añadir un objeto a la lista:
     { id: 'unico', name: 'Nombre visible', icon: '🙂', words: ['...', ...] }
   Todas las categorías sirven para ambos modos de juego.
   ========================================================================== */
window.CATEGORIES = [
  {
    id: 'animales', name: 'Animales', icon: '🐾',
    words: ['Perro', 'Gato', 'León', 'Tigre', 'Elefante', 'Jirafa', 'Cebra', 'Canguro', 'Koala', 'Panda',
      'Pingüino', 'Delfín', 'Tiburón', 'Ballena', 'Pulpo', 'Águila', 'Búho', 'Loro', 'Flamenco', 'Cocodrilo',
      'Serpiente', 'Tortuga', 'Camaleón', 'Rana', 'Mariposa', 'Abeja', 'Hormiga', 'Araña', 'Caballo', 'Vaca',
      'Cerdo', 'Oveja', 'Gallina', 'Conejo', 'Ardilla', 'Murciélago', 'Lobo', 'Oso polar', 'Mono', 'Hipopótamo',
      'Rinoceronte', 'Camello', 'Ajolote', 'Mapache', 'Zorrillo', 'Pavo real', 'Caracol', 'Medusa']
  },
  {
    id: 'comida', name: 'Comida', icon: '🌮',
    words: ['Pizza', 'Hamburguesa', 'Tacos', 'Sushi', 'Hot dog', 'Enchiladas', 'Pozole', 'Tamales', 'Ceviche',
      'Empanadas', 'Paella', 'Lasaña', 'Espagueti', 'Ensalada', 'Quesadilla', 'Burrito', 'Nachos', 'Arepa',
      'Chilaquiles', 'Huevos rancheros', 'Hot cakes', 'Waffles', 'Helado', 'Pastel', 'Donas', 'Churros',
      'Palomitas', 'Papas fritas', 'Alitas', 'Pollo asado', 'Ramen', 'Pan de muerto', 'Flan', 'Gelatina',
      'Sándwich', 'Mole', 'Guacamole', 'Elote', 'Torta ahogada', 'Brownie', 'Fondue', 'Croissant']
  },
  {
    id: 'frutas', name: 'Frutas y verduras', icon: '🍉',
    words: ['Manzana', 'Plátano', 'Fresa', 'Uva', 'Sandía', 'Melón', 'Piña', 'Mango', 'Papaya', 'Kiwi',
      'Cereza', 'Durazno', 'Pera', 'Limón', 'Naranja', 'Coco', 'Aguacate', 'Tomate', 'Zanahoria', 'Brócoli',
      'Lechuga', 'Pepino', 'Cebolla', 'Ajo', 'Chile', 'Papa', 'Calabaza', 'Berenjena', 'Espinaca', 'Champiñón',
      'Frambuesa', 'Arándano', 'Granada', 'Guayaba', 'Maracuyá', 'Pitaya', 'Tamarindo', 'Nopal', 'Jícama', 'Rábano']
  },
  {
    id: 'lugares', name: 'Lugares', icon: '📍',
    words: ['Playa', 'Hospital', 'Escuela', 'Aeropuerto', 'Cine', 'Supermercado', 'Gimnasio', 'Biblioteca',
      'Museo', 'Zoológico', 'Parque de diversiones', 'Iglesia', 'Estadio', 'Restaurante', 'Hotel', 'Banco',
      'Cárcel', 'Farmacia', 'Panadería', 'Peluquería', 'Circo', 'Granja', 'Castillo', 'Mercado', 'Gasolinera',
      'Estación de tren', 'Oficina', 'Discoteca', 'Spa', 'Acuario', 'Laboratorio', 'Cementerio', 'Casino',
      'Crucero', 'Fábrica', 'Lavandería', 'Feria', 'Puerto', 'Centro comercial', 'Estación espacial']
  },
  {
    id: 'profesiones', name: 'Profesiones', icon: '💼',
    words: ['Doctor', 'Enfermero', 'Maestro', 'Bombero', 'Policía', 'Chef', 'Piloto', 'Astronauta', 'Abogado',
      'Arquitecto', 'Ingeniero', 'Dentista', 'Veterinario', 'Carpintero', 'Plomero', 'Electricista', 'Mecánico',
      'Periodista', 'Fotógrafo', 'Actor', 'Payaso', 'Mago', 'Detective', 'Juez', 'Científico', 'Programador',
      'Diseñador', 'Panadero', 'Peluquero', 'Taxista', 'Cartero', 'Jardinero', 'Agricultor', 'Pescador',
      'Salvavidas', 'Youtuber', 'DJ', 'Psicólogo', 'Espía', 'Guardia de seguridad']
  },
  {
    id: 'deportes', name: 'Deportes', icon: '⚽',
    words: ['Fútbol', 'Básquetbol', 'Béisbol', 'Tenis', 'Voleibol', 'Natación', 'Boxeo', 'Golf', 'Ciclismo',
      'Atletismo', 'Gimnasia', 'Esgrima', 'Surf', 'Patinaje', 'Esquí', 'Snowboard', 'Karate', 'Judo',
      'Lucha libre', 'Rugby', 'Fútbol americano', 'Hockey', 'Ping pong', 'Bádminton', 'Escalada', 'Remo',
      'Clavados', 'Equitación', 'Pádel', 'Boliche', 'Billar', 'Ajedrez', 'Maratón', 'Skateboarding',
      'Paracaidismo', 'Tiro con arco', 'Waterpolo', 'Fórmula 1', 'Crossfit', 'Yoga']
  },
  {
    id: 'casa', name: 'Cosas de casa', icon: '🛋️',
    words: ['Sillón', 'Cama', 'Refrigerador', 'Microondas', 'Licuadora', 'Lavadora', 'Televisión', 'Lámpara',
      'Espejo', 'Almohada', 'Cobija', 'Escoba', 'Trapeador', 'Plancha', 'Tostadora', 'Cafetera', 'Ventilador',
      'Cortina', 'Alfombra', 'Reloj de pared', 'Tenedor', 'Cuchara', 'Sartén', 'Olla', 'Regadera', 'Toalla',
      'Cepillo de dientes', 'Inodoro', 'Control remoto', 'Mesa', 'Silla', 'Ropero', 'Florero', 'Llave',
      'Timbre', 'Estufa', 'Horno', 'Bote de basura', 'Perchero', 'Hamaca']
  },
  {
    id: 'tecnologia', name: 'Tecnología', icon: '📱',
    words: ['Celular', 'Computadora', 'Tablet', 'Audífonos', 'Bocina', 'Cámara', 'Reloj inteligente', 'Consola',
      'Control de videojuegos', 'Impresora', 'Router', 'Cargador', 'Memoria USB', 'Teclado', 'Mouse', 'Dron',
      'Robot', 'Realidad virtual', 'GPS', 'Inteligencia artificial', 'Internet', 'Wi-Fi', 'Bluetooth', 'Emoji',
      'Selfie', 'Meme', 'Hashtag', 'Contraseña', 'Correo electrónico', 'Videollamada', 'Podcast', 'Pantalla táctil',
      'Batería', 'Satélite', 'Calculadora', 'Walkman', 'Máquina de escribir', 'Fax', 'Tamagotchi', 'Código QR']
  },
  {
    id: 'transportes', name: 'Transportes', icon: '🚗',
    words: ['Coche', 'Bicicleta', 'Motocicleta', 'Autobús', 'Tren', 'Metro', 'Avión', 'Helicóptero', 'Barco',
      'Submarino', 'Yate', 'Velero', 'Canoa', 'Taxi', 'Ambulancia', 'Patrulla', 'Camión de bomberos', 'Tractor',
      'Grúa', 'Patineta', 'Scooter eléctrico', 'Globo aerostático', 'Cohete', 'Teleférico', 'Tranvía', 'Carruaje',
      'Limusina', 'Moto acuática', 'Trineo', 'Paracaídas', 'Ovni', 'Bicitaxi', 'Camioneta', 'Tráiler',
      'Camión de helados', 'Monociclo']
  },
  {
    id: 'ropa', name: 'Ropa y accesorios', icon: '👕',
    words: ['Camiseta', 'Pantalón', 'Falda', 'Vestido', 'Chamarra', 'Suéter', 'Calcetines', 'Zapatos', 'Tenis',
      'Botas', 'Sandalias', 'Gorra', 'Sombrero', 'Bufanda', 'Guantes', 'Corbata', 'Moño', 'Cinturón',
      'Lentes de sol', 'Collar', 'Aretes', 'Anillo', 'Pulsera', 'Mochila', 'Bolsa', 'Pijama', 'Traje de baño',
      'Esmoquin', 'Overol', 'Sudadera', 'Impermeable', 'Pantuflas', 'Tacones', 'Shorts', 'Bata', 'Diadema',
      'Peluca', 'Uniforme', 'Poncho', 'Corona']
  },
  {
    id: 'bebidas', name: 'Bebidas', icon: '🥤',
    words: ['Agua', 'Café', 'Té', 'Chocolate caliente', 'Leche', 'Jugo de naranja', 'Limonada', 'Refresco',
      'Horchata', 'Agua de jamaica', 'Licuado', 'Malteada', 'Smoothie', 'Cerveza', 'Vino', 'Tequila', 'Mezcal',
      'Margarita', 'Piña colada', 'Mojito', 'Champaña', 'Sidra', 'Kombucha', 'Bebida energética', 'Atole',
      'Champurrado', 'Tejuino', 'Mate', 'Café helado', 'Capuchino', 'Matcha', 'Agua de coco', 'Sangría',
      'Ponche', 'Tepache', 'Chicha', 'Pulque', 'Michelada']
  },
  {
    id: 'instrumentos', name: 'Instrumentos', icon: '🎸',
    words: ['Guitarra', 'Piano', 'Batería', 'Violín', 'Trompeta', 'Saxofón', 'Flauta', 'Arpa', 'Acordeón', 'Bajo',
      'Ukulele', 'Maracas', 'Pandero', 'Xilófono', 'Violonchelo', 'Clarinete', 'Trombón', 'Tuba', 'Armónica',
      'Gaita', 'Bongós', 'Marimba', 'Triángulo', 'Teclado', 'Sintetizador', 'Banjo', 'Contrabajo', 'Órgano',
      'Platillos', 'Cajón peruano', 'Charango', 'Guitarrón', 'Oboe', 'Corno francés', 'Castañuelas', 'Tambor']
  },
  {
    id: 'naturaleza', name: 'Naturaleza', icon: '🌋',
    words: ['Volcán', 'Cascada', 'Río', 'Lago', 'Océano', 'Arcoíris', 'Tormenta', 'Rayo', 'Tornado', 'Huracán',
      'Terremoto', 'Nieve', 'Glaciar', 'Arrecife', 'Bosque', 'Selva', 'Desierto', 'Duna', 'Cañón', 'Cueva',
      'Isla', 'Montaña', 'Pantano', 'Géiser', 'Aurora boreal', 'Eclipse', 'Luna', 'Sol', 'Estrella fugaz',
      'Cometa', 'Nube', 'Niebla', 'Granizo', 'Ola', 'Cactus', 'Girasol', 'Rosa', 'Palmera', 'Roble', 'Iceberg']
  },
  {
    id: 'paises', name: 'Países', icon: '🌎',
    words: ['México', 'Argentina', 'Brasil', 'Colombia', 'Chile', 'Perú', 'España', 'Francia', 'Italia',
      'Alemania', 'Japón', 'China', 'India', 'Egipto', 'Australia', 'Canadá', 'Estados Unidos', 'Rusia', 'Grecia',
      'Turquía', 'Marruecos', 'Sudáfrica', 'Corea del Sur', 'Tailandia', 'Cuba', 'Jamaica', 'Irlanda', 'Noruega',
      'Suiza', 'Países Bajos', 'Portugal', 'Inglaterra', 'Nueva Zelanda', 'Kenia', 'Islandia', 'Vaticano',
      'Uruguay', 'Venezuela', 'Costa Rica', 'Filipinas']
  },
  {
    id: 'mundo', name: 'Lugares del mundo', icon: '🗽',
    words: ['Torre Eiffel', 'Estatua de la Libertad', 'Coliseo romano', 'Machu Picchu', 'Chichén Itzá',
      'Gran Muralla China', 'Pirámides de Egipto', 'Taj Mahal', 'Big Ben', 'Cristo Redentor', 'Torre de Pisa',
      'Sagrada Familia', 'Ópera de Sídney', 'Times Square', 'Las Vegas', 'Hollywood', 'Monte Everest',
      'Cataratas del Niágara', 'Gran Cañón', 'Amazonas', 'Polo Norte', 'Sahara', 'Venecia', 'Santorini', 'Cancún',
      'Teotihuacán', 'Stonehenge', 'Petra', 'Acrópolis', 'Kremlin', 'Burj Khalifa', 'Central Park',
      'Puente Golden Gate', 'Islas Galápagos', 'Bora Bora', 'Tokio', 'París', 'Nueva York', 'Ciudad de México',
      'Buenos Aires', 'Río de Janeiro', 'Hawái', 'Área 51', 'Atlántida', 'Triángulo de las Bermudas']
  },
  {
    id: 'ficcion', name: 'Personajes de ficción', icon: '🧙',
    words: ['Harry Potter', 'Darth Vader', 'Sherlock Holmes', 'Drácula', 'Frankenstein', 'Pinocho', 'Cenicienta',
      'Blancanieves', 'Caperucita Roja', 'Peter Pan', 'Campanita', 'Shrek', 'Jack Sparrow', 'Indiana Jones',
      'James Bond', 'Rocky Balboa', 'Gollum', 'Gandalf', 'Yoda', 'Chewbacca', 'Barbie', 'Woody',
      'Buzz Lightyear', 'Elsa', 'Simba', 'Nemo', 'Rayo McQueen', 'Minions', 'Stitch', 'Willy Wonka', 'El Grinch',
      'Santa Claus', 'Ratón Pérez', 'Cupido', 'Dumbo', 'Tarzán', 'Aladdín', 'Genio de la lámpara', 'Hermione',
      'Voldemort', 'Merlina Addams', 'King Kong', 'Godzilla', 'Chucky', 'Pennywise', 'Mario Bros', 'Sonic']
  },
  {
    id: 'heroes', name: 'Superhéroes y villanos', icon: '🦸',
    words: ['Superman', 'Batman', 'Mujer Maravilla', 'Spider-Man', 'Iron Man', 'Capitán América', 'Thor', 'Hulk',
      'Viuda Negra', 'Pantera Negra', 'Flash', 'Aquaman', 'Wolverine', 'Deadpool', 'Doctor Strange',
      'Capitana Marvel', 'Linterna Verde', 'Guasón', 'Thanos', 'Loki', 'Harley Quinn', 'Gatúbela', 'Venom',
      'Magneto', 'Duende Verde', 'Lex Luthor', 'Bane', 'Ant-Man', 'Groot', 'Daredevil', 'Robin', 'Batichica',
      'Tormenta', 'Mujer Invisible', 'Silver Surfer', 'Chapulín Colorado']
  },
  {
    id: 'caricaturas', name: 'Caricaturas', icon: '📺',
    words: ['Bob Esponja', 'Los Simpson', 'Scooby-Doo', 'Tom y Jerry', 'Bugs Bunny', 'Pato Donald', 'Mickey Mouse',
      'Pikachu', 'Goku', 'Naruto', 'Las Chicas Superpoderosas', 'El laboratorio de Dexter', 'Ben 10',
      'Phineas y Ferb', 'Hora de Aventura', 'Peppa Pig', 'Bluey', 'Dora la exploradora', 'Los Picapiedra',
      'Los Supersónicos', 'La Pantera Rosa', 'El Pájaro Loco', 'Garfield', 'Snoopy', 'Popeye', 'Pocoyó',
      'Doraemon', 'Sailor Moon', 'Rick y Morty', 'Gravity Falls', 'Shin Chan', 'Hello Kitty', 'Pinky y Cerebro',
      'Johnny Bravo', 'Coraje, el perro cobarde', 'Futurama', 'Padre de familia', 'Los Padrinos Mágicos']
  },
  {
    id: 'peliculas', name: 'Películas', icon: '🎬',
    words: ['Titanic', 'Avatar', 'Toy Story', 'El Rey León', 'Shrek', 'Coco', 'Frozen', 'Star Wars',
      'Jurassic Park', 'Matrix', 'Volver al futuro', 'Tiburón', 'E.T.', 'Rocky', 'El Padrino', 'Los Vengadores',
      'Buscando a Nemo', 'Intensa-Mente', 'Up', 'Ratatouille', 'Los Increíbles', 'Mi villano favorito',
      'Piratas del Caribe', 'El señor de los anillos', 'Rápidos y furiosos', 'Barbie', 'Oppenheimer', 'Mamma Mia',
      'La La Land', 'Encanto', 'Moana', 'Cars', 'Madagascar', 'Kung Fu Panda', 'Interestelar', 'Gladiador',
      'Forrest Gump', 'Hombres de negro', 'Los Cazafantasmas', 'Mi pobre angelito', 'El Exorcista', 'Pulp Fiction']
  },
  {
    id: 'videojuegos', name: 'Videojuegos', icon: '🎮',
    words: ['Minecraft', 'Fortnite', 'Tetris', 'Pac-Man', 'Super Mario Bros', 'The Legend of Zelda', 'Pokémon',
      'Call of Duty', 'GTA', 'Among Us', 'Roblox', 'Street Fighter', 'Mortal Kombat', 'Halo', 'God of War',
      'Animal Crossing', 'Los Sims', 'Candy Crush', 'Angry Birds', 'Free Fire', 'League of Legends', 'Overwatch',
      'Mario Kart', 'Donkey Kong', 'Space Invaders', 'Resident Evil', 'Crash Bandicoot', 'Fall Guys',
      'Clash Royale', 'Subway Surfers', 'Just Dance', 'Guitar Hero', 'The Last of Us', "Assassin's Creed",
      'Red Dead Redemption', 'Flappy Bird', 'Pong', 'Rocket League']
  },
  {
    id: 'famosos', name: 'Celebridades', icon: '⭐',
    words: ['Shakira', 'Bad Bunny', 'Lionel Messi', 'Cristiano Ronaldo', 'Taylor Swift', 'Beyoncé',
      'Michael Jackson', 'Elvis Presley', 'Lady Gaga', 'Rihanna', 'Karol G', 'Peso Pluma', 'Luis Miguel',
      'Juan Gabriel', 'Selena Quintanilla', 'Salma Hayek', 'Guillermo del Toro', 'Leonardo DiCaprio', 'Brad Pitt',
      'Johnny Depp', 'Will Smith', 'La Roca', 'Jennifer Lopez', 'Kim Kardashian', 'Elon Musk', 'MrBeast',
      'Chespirito', 'Eugenio Derbez', 'Diego Luna', 'Canelo Álvarez', 'Checo Pérez', 'Usain Bolt',
      'Michael Jordan', 'LeBron James', 'Serena Williams', 'Ariana Grande', 'Billie Eilish', 'Ed Sheeran',
      'Dua Lipa', 'Harry Styles', 'Thalía', 'Ricky Martin', 'Daddy Yankee', 'Paulina Rubio']
  },
  {
    id: 'historicos', name: 'Personajes históricos', icon: '📜',
    words: ['Cristóbal Colón', 'Napoleón', 'Cleopatra', 'Julio César', 'Albert Einstein', 'Isaac Newton',
      'Leonardo da Vinci', 'Miguel Ángel', 'Galileo Galilei', 'Marie Curie', 'Abraham Lincoln', 'Benito Juárez',
      'Miguel Hidalgo', 'Emiliano Zapata', 'Pancho Villa', 'Simón Bolívar', 'José de San Martín', 'Che Guevara',
      'Gandhi', 'Martin Luther King', 'Nelson Mandela', 'Juana de Arco', 'Alejandro Magno', 'Shakespeare',
      'Cervantes', 'Mozart', 'Beethoven', 'Picasso', 'Van Gogh', 'Frida Kahlo', 'Charles Darwin', 'Nikola Tesla',
      'Thomas Edison', 'Moctezuma', 'Sor Juana Inés de la Cruz', 'Neil Armstrong', 'Steve Jobs', 'Walt Disney',
      'Charles Chaplin', 'Gengis Kan', 'Marco Polo', 'Sócrates', 'Reina Isabel II']
  },
  {
    id: 'grupos', name: 'Bandas y grupos', icon: '🎤',
    words: ['The Beatles', 'Queen', 'The Rolling Stones', 'Coldplay', 'Maná', 'Soda Stereo', 'Café Tacvba', 'BTS',
      'BLACKPINK', 'Backstreet Boys', 'Spice Girls', 'RBD', 'Jonas Brothers', 'Metallica', 'AC/DC', 'Nirvana',
      "Guns N' Roses", 'ABBA', 'Imagine Dragons', 'Maroon 5', 'Linkin Park', 'Red Hot Chili Peppers', 'Daft Punk',
      'One Direction', 'Los Tigres del Norte', 'Grupo Firme', 'Los Bukis', 'Calle 13', 'Aventura', 'Molotov',
      'Caifanes', 'Zoé', 'Enanitos Verdes', 'Los Fabulosos Cadillacs', 'Green Day', 'Pink Floyd', 'U2',
      'Arctic Monkeys', 'Gorillaz', 'Kiss', 'Bee Gees', 'Mecano', 'Jesse & Joy', 'Los Ángeles Azules']
  },
  {
    id: 'eventos', name: 'Fiestas y eventos', icon: '🎉',
    words: ['Navidad', 'Año Nuevo', 'Halloween', 'Día de Muertos', 'Cumpleaños', 'Boda', 'Graduación',
      'Baby shower', 'Carnaval', 'San Valentín', 'Día de Reyes', 'Pascua', 'Quinceañera', 'Despedida de soltero',
      'Posada navideña', 'Grito de Independencia', 'Día de las Madres', 'Oktoberfest', 'Año Nuevo Chino',
      'Fiesta de disfraces', 'Pijamada', 'Carne asada', 'Karaoke', 'Super Bowl', 'Mundial de fútbol',
      'Juegos Olímpicos', 'Fiesta sorpresa', 'Black Friday', 'Premios Óscar', 'Llegada a la Luna',
      'Caída del Muro de Berlín', 'Hundimiento del Titanic', 'Descubrimiento de América', 'Revolución Mexicana',
      'Extinción de los dinosaurios', 'Woodstock', 'Eclipse solar', 'Fin del mundo']
  }
];
