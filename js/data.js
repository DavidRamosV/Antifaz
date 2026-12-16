/* ==========================================================================
   Antifaz · Banco de categorías y palabras
   --------------------------------------------------------------------------
   Enfoque: referencias de México y cultura general (nada de nicho).
   Para agregar una categoría nueva basta con añadir un objeto a la lista:
     { id: 'unico', name: 'Nombre visible', icon: '🙂', words: ['...', ...] }
   Todas las categorías sirven para ambos modos de juego. Las que llevan
   `season` sólo aparecen en su temporada (ver NAVIDAD en js/app.js).
   ========================================================================== */
window.CATEGORIES = [
  {
    // De temporada: sólo aparece mientras NAVIDAD esté activo en js/app.js.
    id: 'navidad', name: 'Navidad', icon: '🎄', season: 'navidad',
    words: ['Árbol de Navidad', 'Esfera navideña', 'Flor de Nochebuena', 'Nacimiento', 'Niño Dios', 'Villancicos',
      'Calcetín navideño', 'Muérdago', 'Bastón de caramelo', 'Reno', 'Rodolfo el reno', 'Trineo', 'Muñeco de nieve',
      'Intercambio de regalos', 'Cena de Nochebuena', 'Romeritos', 'Bacalao a la vizcaína', 'Pavo navideño',
      'Pierna al horno', 'Ensalada de manzana', 'Galletas de jengibre', 'Luces de colores', 'Estrella de Belén',
      'Aguinaldo', 'Pastores', 'Luces de bengala', 'Chimenea', 'Corona navideña', 'Elfo', 'Carta a Santa', 'Nieve',
      'Campanas', 'Papel de regalo', 'Misa de gallo', 'Suéter navideño', 'Cascanueces', 'Las 12 uvas', 'Recalentado',
      'Brindis', 'Sidra', 'Pino', 'Heno y musgo', 'Mamá Noel', 'El tamborilero', 'Gorro de Santa',
      'Noche de paz']
  },
  {
    id: 'comida', name: 'Comida mexicana', icon: '🌮',
    words: ['Tacos al pastor', 'Pozole', 'Tamales', 'Enchiladas', 'Chilaquiles', 'Mole', 'Quesadillas', 'Sopes',
      'Gorditas', 'Tostadas', 'Flautas', 'Tlayudas', 'Tlacoyos', 'Pambazo', 'Torta ahogada',
      'Cochinita pibil', 'Birria', 'Barbacoa', 'Carnitas', 'Chiles en nogada', 'Chile relleno', 'Menudo', 'Elote',
      'Esquites', 'Guacamole', 'Frijoles charros', 'Huevos rancheros', 'Huevos a la mexicana', 'Molletes',
      'Tacos de canasta', 'Tacos dorados', 'Burritos', 'Enfrijoladas', 'Caldo de res', 'Sopa de fideo',
      'Arroz rojo', 'Aguachile', 'Coctel de camarón', 'Chicharrón en salsa verde', 'Tortas', 'Gringas']
  },
  {
    id: 'antojos', name: 'Antojos y comida rápida', icon: '🍔',
    words: ['Pizza', 'Hamburguesa', 'Hot dog', 'Sushi', 'Papas a la francesa', 'Alitas', 'Boneless', 'Nuggets',
      'Pollo frito', 'Pollo rostizado', 'Sándwich', 'Sincronizadas', 'Banderilla', 'Dorilocos', 'Tostilocos',
      'Maruchan', 'Hot cakes', 'Waffles', 'Crepas', 'Espagueti', 'Lasaña', 'Ramen', 'Ensalada César', 'Nachos',
      'Costillas BBQ', 'Cuernito', 'Club sándwich', 'Huevos con jamón', 'Cereal con leche', 'Palomitas',
      'Chicharrones de harina', 'Fruta con chile', 'Coctel de frutas', 'Elote asado']
  },
  {
    id: 'dulces', name: 'Dulces y botanas', icon: '🍬',
    words: ['Pan de muerto', 'Rosca de Reyes', 'Concha', 'Churros', 'Flan', 'Gelatina', 'Arroz con leche',
      'Buñuelos', 'Pay de queso', 'Pastel de tres leches', 'Fresas con crema', 'Cajeta', 'Alegría', 'Palanqueta',
      'Mazapán', 'Obleas', 'Pulparindo', 'Duvalín', 'Gansito', 'Chocorroles', 'Panditas', 'Paleta Payaso',
      'Rockaleta', 'Bubulubu', 'Pelón Pelo Rico', 'Chamoy', 'Paleta de hielo', 'Raspado', 'Helado',
      'Algodón de azúcar', 'Takis', 'Sabritas', 'Cheetos', 'Doritos', 'Cacahuates japoneses', 'Mangonada',
      'Galletas Marías', 'Carlota de limón', 'Donas', 'Pastel de chocolate']
  },
  {
    id: 'bebidas', name: 'Bebidas', icon: '🥤',
    words: ['Agua de horchata', 'Agua de jamaica', 'Agua de tamarindo', 'Limonada', 'Café de olla', 'Atole',
      'Champurrado', 'Chocolate caliente', 'Tequila', 'Mezcal', 'Pulque', 'Michelada', 'Cerveza', 'Margarita',
      'Piña colada', 'Tepache', 'Tejuino', 'Refresco', 'Jarritos', 'Boing', 'Licuado de plátano', 'Malteada',
      'Jugo de naranja', 'Agua mineral', 'Café', 'Té de manzanilla', 'Leche con chocolate', 'Frappé', 'Vino tinto',
      'Rompope', 'Ponche navideño', 'Bebida energética', 'Agua de coco', 'Clamato preparado', 'Suero',
      'Carajillo']
  },
  {
    id: 'frutas', name: 'Frutas y verduras', icon: '🍉',
    words: ['Plátano', 'Mango', 'Papaya', 'Sandía', 'Melón', 'Piña', 'Guayaba', 'Mamey', 'Tuna', 'Pitaya',
      'Tamarindo', 'Jícama', 'Nopal', 'Chile jalapeño', 'Chile habanero', 'Jitomate', 'Tomate verde', 'Aguacate',
      'Limón', 'Naranja', 'Mandarina', 'Calabaza', 'Chayote', 'Ejote', 'Cebolla', 'Ajo', 'Zanahoria', 'Papa',
      'Pepino', 'Lechuga', 'Brócoli', 'Fresa', 'Uva', 'Manzana', 'Pera', 'Durazno', 'Cereza', 'Kiwi',
      'Rábano', 'Champiñón', 'Cilantro', 'Betabel', 'Granada', 'Zarzamora']
  },
  {
    id: 'mexico', name: 'Lugares de México', icon: '🌵',
    words: ['Cancún', 'Acapulco', 'Puerto Vallarta', 'Los Cabos', 'Chichén Itzá', 'Teotihuacán', 'Tulum',
      'Playa del Carmen', 'Cozumel', 'Bacalar', 'Mazatlán', 'Veracruz', 'Oaxaca', 'Guanajuato',
      'San Miguel de Allende', 'Monterrey', 'Guadalajara', 'Tijuana', 'Mérida', 'Puebla', 'Taxco', 'Tepoztlán',
      'Zócalo', 'Palacio de Bellas Artes', 'Ángel de la Independencia', 'Castillo de Chapultepec', 'Xochimilco',
      'Basílica de Guadalupe', 'Estadio Azteca', 'Arena México', 'Popocatépetl', 'Pico de Orizaba',
      'Cerro de la Silla', 'Barrancas del Cobre', 'Cañón del Sumidero', 'Monte Albán', 'Isla Mujeres',
      'Huasteca Potosina']
  },
  {
    id: 'lugares', name: 'Lugares de todos los días', icon: '📍',
    words: ['Tianguis', 'Mercado', 'OXXO', 'Tiendita de la esquina', 'Fonda', 'Taquería', 'Panadería',
      'Tortillería', 'Farmacia', 'Escuela', 'Hospital', 'Iglesia', 'Plaza del pueblo', 'Parque', 'Cine', 'Estadio',
      'Arena de lucha libre', 'Feria', 'Salón de fiestas', 'Gimnasio', 'Banco', 'Gasolinera',
      'Central de autobuses', 'Aeropuerto', 'Estación del metro', 'Playa', 'Alberca', 'Balneario', 'Supermercado',
      'Plaza comercial', 'Oficina', 'Cárcel', 'Panteón', 'Museo', 'Zoológico', 'Biblioteca', 'Estética',
      'Lavandería', 'Cantina', 'Antro', 'Consultorio', 'Papelería', 'Ferretería', 'Carnicería', 'Autolavado',
      'Vulcanizadora']
  },
  {
    id: 'famosos-mx', name: 'Famosos de México', icon: '⭐',
    words: ['Luis Miguel', 'Juan Gabriel', 'Vicente Fernández', 'Alejandro Fernández', 'Pedro Infante',
      'Jorge Negrete', 'Cantinflas', 'Chespirito', 'María Félix', 'Salma Hayek', 'Thalía', 'Paulina Rubio',
      'Gloria Trevi', 'Lucero', 'Yuri', 'Alejandra Guzmán', 'Peso Pluma', 'Christian Nodal', 'Ángela Aguilar',
      'Belinda', 'Danna Paola', 'Natalia Lafourcade', 'Carlos Rivera', 'Ana Gabriel', 'Selena Quintanilla',
      'Paquita la del Barrio', 'Eugenio Derbez', 'Diego Luna', 'Gael García Bernal', 'Guillermo del Toro',
      'Alfonso Cuarón', 'Canelo Álvarez', 'Checo Pérez', 'Julio César Chávez', 'Hugo Sánchez', 'Memo Ochoa',
      'Chicharito', 'El Santo', 'Chabelo', 'Luisito Comunica', 'Yuya', 'Galilea Montijo', 'Adal Ramones',
      'Omar Chaparro', 'Franco Escamilla']
  },
  {
    id: 'tele', name: 'Tele y caricaturas', icon: '📺',
    words: ['El Chavo del 8', 'Don Ramón', 'Doña Florinda', 'Quico', 'La Chilindrina', 'El Profesor Jirafales',
      'El Señor Barriga', 'La Bruja del 71', 'Ñoño', 'El Chapulín Colorado', 'La Familia P. Luche',
      'María la del Barrio', 'Soraya Montenegro', 'Rebelde', 'La Rosa de Guadalupe', 'Como dice el dicho',
      '100 Mexicanos Dijeron', 'La Academia', 'Betty la fea', 'Los Simpson', 'Homero Simpson', 'Bob Esponja',
      'Patricio Estrella', 'Scooby-Doo', 'Tom y Jerry', 'Bugs Bunny', 'Mickey Mouse', 'Pikachu', 'Goku',
      'La Pantera Rosa', 'El Pájaro Loco', 'Don Gato', 'Los Picapiedra', 'Peppa Pig', 'Topo Gigio', 'Garfield',
      'Popeye', 'Las Chicas Superpoderosas', 'Dora la exploradora', 'Los Pitufos', 'Plaza Sésamo', 'Barney',
      'Power Rangers', 'Ben 10']
  },
  {
    id: 'fiestas', name: 'Fiestas y tradiciones', icon: '🎉',
    words: ['Día de Muertos', 'Navidad', 'Año Nuevo', 'Posadas', 'Día de Reyes', 'Día de la Candelaria',
      'Grito de Independencia', 'Desfile del 16 de septiembre', 'Día de la Virgen de Guadalupe', 'Semana Santa',
      'Carnaval', 'Guelaguetza', 'Día de las Madres', 'Día del Padre', 'Día del Niño', 'Día del Maestro',
      'San Valentín', 'Halloween', 'Cumpleaños', 'Boda', 'XV años', 'Bautizo', 'Primera Comunión', 'Graduación',
      'Baby shower', 'Despedida de soltera', 'Carne asada', 'Kermés', 'Piñata', 'Pastorela', 'Altar de muertos',
      'Peregrinación', 'Pijamada', 'Karaoke', 'Fiesta sorpresa', 'Super Bowl', 'Buen Fin', 'Cinco de Mayo',
      'Día de la Revolución', 'Lunada']
  },
  {
    id: 'futbol', name: 'Fútbol', icon: '⚽',
    words: ['América', 'Chivas', 'Pumas', 'Cruz Azul', 'Tigres', 'Rayados', 'Toluca', 'Santos', 'Club León', 'Atlas',
      'Pachuca', 'Selección Mexicana', 'Real Madrid', 'Barcelona', 'Manchester United', 'Gol', 'Penal',
      'Tarjeta roja', 'Fuera de lugar', 'Portero', 'Árbitro', 'Tiro libre', 'Tiro de esquina', 'Chilena',
      'La ola', 'Mundial', 'Clásico', 'Liguilla', 'Final', 'Balón', 'Cancha', 'Porra', 'Medio tiempo', 'VAR',
      'Autogol', 'Cascarita', 'El quinto partido']
  },
  {
    id: 'deportes', name: 'Deportes', icon: '🏅',
    words: ['Lucha libre', 'Box', 'Béisbol', 'Básquetbol', 'Fútbol americano', 'Charrería', 'Clavados', 'Tenis',
      'Voleibol', 'Natación', 'Atletismo', 'Ciclismo', 'Golf', 'Fórmula 1', 'Ping pong', 'Frontón', 'Pádel',
      'Karate', 'Taekwondo', 'Gimnasia', 'Patinaje', 'Surf', 'Skateboarding', 'Boliche', 'Billar', 'Maratón',
      'Esquí', 'Equitación', 'Escalada', 'Crossfit', 'Yoga', 'Zumba', 'Tiro con arco', 'Juego de pelota maya',
      'Pesca', 'Paracaidismo']
  },
  {
    id: 'animales', name: 'Animales', icon: '🐾',
    words: ['Perro', 'Gato', 'Ajolote', 'Xoloitzcuintle', 'Jaguar', 'Águila', 'Coyote', 'Tlacuache', 'Iguana',
      'Alacrán', 'Chapulín', 'Guajolote', 'Burro', 'Caballo', 'Vaca', 'Cerdo', 'Gallina', 'Gallo', 'Borrego',
      'Chivo', 'Conejo', 'Ardilla', 'Paloma', 'Zopilote', 'Colibrí', 'Mariposa monarca', 'Tortuga', 'Cocodrilo',
      'Serpiente', 'Rana', 'Abeja', 'Hormiga', 'Araña', 'Cucaracha', 'Mosquito', 'León', 'Tigre', 'Elefante',
      'Jirafa', 'Cebra', 'Mono', 'Oso', 'Lobo', 'Pingüino', 'Delfín', 'Ballena', 'Tiburón', 'Pulpo', 'Panda',
      'Perico']
  },
  {
    id: 'profesiones', name: 'Oficios y profesiones', icon: '💼',
    words: ['Taquero', 'Mariachi', 'Albañil', 'Viene viene', 'Bolero', 'Tamalero', 'Elotero',
      'Paletero', 'Repartidor', 'Barrendero', 'Cerrajero', 'Doctor', 'Enfermera', 'Maestra', 'Bombero', 'Policía',
      'Agente de tránsito', 'Chef', 'Piloto', 'Astronauta', 'Abogado', 'Arquitecto', 'Ingeniero', 'Dentista',
      'Veterinario', 'Carpintero', 'Plomero', 'Electricista', 'Mecánico', 'Periodista', 'Fotógrafo', 'Actor',
      'Payaso', 'Mago', 'Detective', 'Científico', 'Programador', 'Panadero', 'Estilista', 'Taxista', 'Microbusero',
      'Jardinero', 'Campesino', 'Pescador', 'Salvavidas', 'Youtuber', 'DJ', 'Luchador', 'Cajero', 'Mesero',
      'Velador']
  },
  {
    id: 'casa', name: 'Cosas de la casa', icon: '🏠',
    words: ['Refri', 'Licuadora', 'Comal', 'Molcajete', 'Tortillero', 'Olla de barro', 'Hamaca', 'Garrafón de agua',
      'Tinaco', 'Boiler', 'Lavadero', 'Tendedero', 'Escoba', 'Trapeador', 'Cubeta', 'Plancha', 'Ventilador',
      'Microondas', 'Estufa', 'Sillón', 'Cama', 'Almohada', 'Cobija', 'Espejo', 'Control de la tele', 'Televisión',
      'Lámpara', 'Cortina', 'Tapete', 'Reloj de pared', 'Sartén', 'Cuchara', 'Tenedor', 'Taza', 'Toalla',
      'Cepillo de dientes', 'Regadera', 'Excusado', 'Bote de basura', 'Clóset', 'Buró', 'Timbre',
      'Bolsa de bolsas', 'Tupper', 'Lata de galletas con hilos', 'Bolsa del mandado', 'Matamoscas', 'Mecedora']
  },
  {
    id: 'transportes', name: 'Transportes', icon: '🚌',
    words: ['Microbús', 'Combi', 'Camión', 'Metro', 'Metrobús', 'Trajinera', 'Taxi', 'Uber', 'Bicitaxi',
      'Mototaxi', 'Bicicleta', 'Motocicleta', 'Coche', 'Vochito', 'Camioneta', 'Tráiler', 'Patrulla', 'Ambulancia',
      'Camión de bomberos', 'Grúa', 'Tractor', 'Avión', 'Avioneta', 'Helicóptero', 'Barco', 'Lancha', 'Crucero',
      'Submarino', 'Globo aerostático', 'Cohete', 'Teleférico', 'Tren', 'Tranvía', 'Patineta', 'Scooter eléctrico',
      'Carreta', 'Camión de la basura', 'Camión del gas', 'Carrito del súper', 'Ovni']
  },
  {
    id: 'ropa', name: 'Ropa y accesorios', icon: '👕',
    words: ['Rebozo', 'Sarape', 'Huipil', 'Sombrero de charro', 'Huaraches', 'Guayabera', 'Traje de charro',
      'Paliacate', 'Chamarra', 'Sudadera', 'Playera', 'Pantalón de mezclilla', 'Falda', 'Vestido', 'Calcetines',
      'Botas vaqueras', 'Sandalias', 'Chanclas', 'Gorra', 'Bufanda', 'Guantes', 'Corbata', 'Moño',
      'Cinturón', 'Lentes de sol', 'Collar', 'Aretes', 'Anillo', 'Pulsera', 'Mochila', 'Bolsa', 'Pijama',
      'Traje de baño', 'Uniforme escolar', 'Impermeable', 'Pantuflas', 'Tacones', 'Shorts', 'Mandil', 'Calzones',
      'Bata', 'Peluca', 'Disfraz']
  },
  {
    id: 'peliculas', name: 'Películas', icon: '🎬',
    words: ['Coco', 'Nosotros los Nobles', 'No se aceptan devoluciones', 'Como agua para chocolate',
      'Y tu mamá también', 'Amores perros', 'El libro de la vida', 'Una película de huevos',
      'Nosotros los pobres', 'La dictadura perfecta', 'El infierno', 'Titanic', 'Toy Story', 'El Rey León', 'Shrek',
      'Frozen', 'Star Wars', 'Jurassic Park', 'Matrix', 'Volver al futuro', 'E.T.', 'Rocky', 'Los Vengadores',
      'Buscando a Nemo', 'Intensa-Mente', 'Mi villano favorito', 'Piratas del Caribe', 'Rápido y furioso',
      'Encanto', 'Cars', 'Madagascar', 'Kung Fu Panda', 'Mi pobre angelito', 'Los Increíbles', 'Up', 'Avatar',
      'El Exorcista', 'El Padrino', 'Forrest Gump']
  },
  {
    id: 'juegos', name: 'Juegos y juguetes', icon: '🪀',
    words: ['Lotería', 'Trompo', 'Balero', 'Yoyo', 'Canicas', 'Matatena', 'Serpientes y escaleras', 'Dominó',
      'Memorama', 'Turista', 'Jenga', 'UNO', 'Pirinola', 'Tazos', 'Papalote', 'Escondidillas', 'Las traes', 'Stop',
      'Avioncito', 'Resorte', 'Saltar la cuerda', 'Futbolito', 'Maquinitas', 'Muñeca Lele', 'Hot Wheels', 'Lego',
      'Cubo Rubik', 'Damas chinas', 'Baraja', 'Piedra, papel o tijera', 'Quemados', 'Encantados', 'Super Mario Bros',
      'Pac-Man', 'Tetris', 'Minecraft', 'Fortnite', 'Free Fire', 'FIFA', 'Pokémon', 'Among Us', 'Roblox',
      'Candy Crush', 'Mario Kart', 'Just Dance']
  },
  {
    id: 'marcas', name: 'Marcas y tiendas', icon: '🛒',
    words: ['Bimbo', 'Coca-Cola', 'Corona', 'Telcel', 'Elektra', 'Coppel', 'Liverpool', 'Soriana',
      'Walmart', 'Bodega Aurrera', 'Costco', 'Chedraui', 'Lala', 'Herdez', 'La Costeña', 'Gamesa', 'Marinela',
      'Pemex', 'CFE', 'Aeroméxico', "McDonald's", 'Burger King', 'Starbucks', 'KFC', "Domino's", 'Little Caesars',
      'Nike', 'Adidas', 'Apple', 'Samsung', 'Netflix', 'Spotify', 'WhatsApp', 'TikTok', 'Facebook', 'Instagram',
      'YouTube', 'Google', 'Mercado Libre', 'Amazon', 'Disney', 'Nintendo', 'PlayStation']
  },
  {
    id: 'famosos', name: 'Famosos del mundo', icon: '🌟',
    words: ['Shakira', 'Bad Bunny', 'Lionel Messi', 'Cristiano Ronaldo', 'Taylor Swift', 'Michael Jackson',
      'Elvis Presley', 'Madonna', 'Beyoncé', 'Lady Gaga', 'Rihanna', 'Karol G', 'Ricky Martin', 'Daddy Yankee',
      'J Balvin', 'Maluma', 'Leonardo DiCaprio', 'Brad Pitt', 'Johnny Depp', 'Will Smith', 'La Roca',
      'Jennifer Lopez', 'Tom Cruise', 'Jackie Chan', 'Mr. Bean', 'Elon Musk', 'Bill Gates', 'Michael Jordan',
      'LeBron James', 'Usain Bolt', 'Serena Williams', 'Ariana Grande', 'Billie Eilish', 'Justin Bieber',
      'Selena Gomez', 'Kim Kardashian', 'Freddie Mercury', 'Bob Marley', 'Neymar', 'Ronaldinho', 'Mike Tyson',
      'MrBeast']
  },
  {
    id: 'ficcion', name: 'Personajes y leyendas', icon: '🧙',
    words: ['La Llorona', 'El Chupacabras', 'El Nahual', 'El Charro Negro', 'La Catrina', 'El Coco', 'Santa Claus',
      'Los Reyes Magos', 'El Ratón Pérez', 'Cupido', 'El Grinch', 'Drácula', 'Frankenstein', 'La Momia',
      'El Hombre Lobo', 'Pinocho', 'Cenicienta', 'Blancanieves', 'Caperucita Roja', 'Peter Pan', 'La Sirenita',
      'Jack Sparrow', 'Harry Potter', 'Darth Vader', 'Woody', 'Buzz Lightyear', 'Elsa', 'Simba', 'Nemo',
      'Rayo McQueen', 'Los Minions', 'Stitch', 'Tarzán', 'Aladdín', 'El Genio de la lámpara', 'King Kong',
      'Godzilla', 'Chucky', 'Gasparín', 'Pie Grande', 'Don Quijote', 'Barbie', 'Sonic']
  },
  {
    id: 'heroes', name: 'Superhéroes y villanos', icon: '🦸',
    words: ['Superman', 'Batman', 'Mujer Maravilla', 'Spider-Man', 'Iron Man', 'Capitán América', 'Thor', 'Hulk',
      'Viuda Negra', 'Pantera Negra', 'Flash', 'Aquaman', 'Wolverine', 'Deadpool', 'Doctor Strange',
      'Capitana Marvel', 'Linterna Verde', 'Robin', 'Batichica', 'Guasón', 'Thanos', 'Loki', 'Harley Quinn',
      'Gatúbela', 'Venom', 'Magneto', 'Duende Verde', 'Lex Luthor', 'Ant-Man', 'Groot', 'Las Tortugas Ninja',
      'Kalimán']
  },
  {
    id: 'historia', name: 'Personajes históricos', icon: '📜',
    words: ['Miguel Hidalgo', 'José María Morelos', 'Benito Juárez', 'Emiliano Zapata', 'Pancho Villa',
      'Porfirio Díaz', 'La Corregidora', 'Ignacio Allende', 'Vicente Guerrero', 'Agustín de Iturbide',
      'Lázaro Cárdenas', 'Francisco I. Madero', 'Santa Anna', 'Moctezuma', 'Cuauhtémoc', 'Hernán Cortés',
      'La Malinche', 'Sor Juana Inés de la Cruz', 'Frida Kahlo', 'Diego Rivera', 'Los Niños Héroes', 'El Pípila',
      'Leona Vicario', 'Cristóbal Colón', 'Napoleón', 'Cleopatra', 'Julio César', 'Albert Einstein',
      'Isaac Newton', 'Leonardo da Vinci', 'Gandhi', 'Nelson Mandela', 'Abraham Lincoln', 'Martin Luther King',
      'Simón Bolívar', 'Neil Armstrong', 'Mozart', 'Beethoven', 'Picasso', 'Van Gogh', 'Thomas Edison',
      'Steve Jobs', 'Walt Disney', 'Charles Chaplin']
  },
  {
    id: 'grupos', name: 'Grupos y bandas', icon: '🎤',
    words: ['Maná', 'Café Tacvba', 'RBD', 'Los Bukis', 'Los Tigres del Norte', 'Grupo Firme', 'Banda MS',
      'Los Ángeles Azules', 'Molotov', 'Caifanes', 'Zoé', 'Jesse & Joy', 'Ha*Ash', 'Sonora Santanera', 'Bronco',
      'Intocable', 'Los Temerarios', 'Timbiriche', 'Reik', 'Camila', 'Sin Bandera', 'Fuerza Regida', 'Matute',
      'Panteón Rococó', 'El Tri', 'Mariachi Vargas', 'Enanitos Verdes', 'Soda Stereo', 'Aventura', 'The Beatles',
      'Queen', 'Coldplay', 'BTS', 'Backstreet Boys', 'Metallica', 'AC/DC', 'ABBA', 'The Rolling Stones',
      "Guns N' Roses", 'Nirvana', 'Linkin Park', 'Black Eyed Peas', 'Imagine Dragons', 'One Direction',
      'Jonas Brothers', 'Spice Girls', 'Maroon 5', 'KISS']
  },
  {
    id: 'mundo', name: 'Lugares del mundo', icon: '🗽',
    words: ['Torre Eiffel', 'Estatua de la Libertad', 'Pirámides de Egipto', 'Gran Muralla China', 'Coliseo romano',
      'Machu Picchu', 'Cristo Redentor', 'Torre de Pisa', 'Big Ben', 'Taj Mahal', 'Disneylandia', 'Las Vegas',
      'Hollywood', 'Nueva York', 'París', 'Londres', 'Roma', 'Madrid', 'Tokio', 'Polo Norte', 'Antártida',
      'Monte Everest', 'Cataratas del Niágara', 'Gran Cañón', 'Amazonas', 'Desierto del Sahara', 'Venecia', 'Hawái',
      'Times Square', 'Área 51', 'Triángulo de las Bermudas', 'Estados Unidos', 'Canadá', 'España', 'Italia',
      'Francia', 'Japón', 'China', 'Brasil', 'Argentina', 'Colombia', 'Egipto', 'Australia', 'Rusia', 'Alemania',
      'Cuba']
  }
];
