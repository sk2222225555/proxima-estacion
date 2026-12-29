/* Course content for "Próxima estación": 20 micro lessons, one topic each, from easy to difficult.
   The order follows a college plan for Beginner 1 and Beginner 2.
   Item ids are positions in these lists (ar.f3 = station "ar", gap 3), and saved
   progress uses them: add new items at the end of a list, do not reorder.

   notes : h title, p text, t table rows, v verb table [tense, verb], ex examples,
           pic [the line, the stop]: a small picture of the imperfect and the preterite
   pick  : [English sentence, answer, reason]; the options are in ask
   vocab : [Spanish, English], 12 for each station
   fill  : [sentence with ___, answer, wrong options, English, reason]
   build : [English, Spanish (the tiles), extra tiles, other correct orders]
   listen: [audio, question, answer, wrong options]
   check : like fill. 0 = level check, 1 and 2 = final test
   sprint: tenses and verbs for the verb sprint                                 */

const UNITS = ['First words', 'Verbs', 'Ser and estar', 'Everyday life', 'The past'];
const COURSE = [
{
  id: 'hola', name: 'Las Rosas', u: 0, topic: 'Hello and goodbye',
  notes: [
    { h: 'Say hello', p: 'Hola is always good. The other greetings depend on the time of day.', t: [['Buenos días', 'until lunch'], ['Buenas tardes', 'from lunch until it is dark'], ['Buenas noches', 'at night']] },
    { h: 'Say who you are', p: 'Use me llamo for your name. In Spain, vale means "OK". You will hear it all day.', ex: [['Hola, me llamo Alex.', 'Hi, my name is Alex.'], ['¿Cómo te llamas?', 'What is your name?'], ['Vale, hasta luego.', 'OK, see you later.']] }
  ],
  vocab: [['hola', 'hello'], ['adiós', 'goodbye'], ['buenos días', 'good morning'], ['buenas noches', 'good night'], ['gracias', 'thank you'], ['por favor', 'please'], ['de nada', 'you are welcome'], ['perdona', 'excuse me'], ['hasta luego', 'see you later'], ['¿qué tal?', 'how are you?'], ['vale', 'OK'], ['mucho gusto', 'nice to meet you']],
  fill: [
    ['¡___, Lucía! Son las nueve de la mañana.', 'Buenos días', ['Buenas noches', 'Buenas tardes', 'Adiós'], 'Good morning, Lucía! It is nine in the morning.', 'Use buenos días until lunch.'],
    ['Un café, por ___.', 'favor', ['gracias', 'nada', 'gusto'], 'A coffee, please.', 'Por favor = please.'],
    ['—Gracias. —De ___.', 'nada', ['gracias', 'favor', 'vale'], '"Thank you." "You are welcome."', 'De nada = you are welcome.'],
    ['—¿Qué ___? —Muy bien, gracias.', 'tal', ['tan', 'mal', 'hola'], '"How are you?" "Very well, thanks."', '¿Qué tal? = how are you?'],
    ['Hola, me ___ Alex.', 'llamo', ['llama', 'llamas', 'soy'], 'Hi, my name is Alex.', 'Me llamo = my name is.'],
    ['¿Cómo te ___?', 'llamas', ['llamo', 'llama', 'eres'], 'What is your name?', 'Te llamas goes with tú.'],
    ['—¿Un café? —___, gracias.', 'Vale', ['Adiós', 'De nada', 'Perdona'], '"A coffee?" "OK, thank you."', 'Vale = OK. People in Spain use it all the time.'],
    ['___, ¿dónde está el metro?', 'Perdona', ['De nada', 'Adiós', 'Mucho gusto'], 'Excuse me, where is the metro?', 'Use perdona when you stop a person in the street.']
  ],
  build: [
    ['Hi, my name is Lucía.', 'Hola, me llamo Lucía.', ['te', 'llama']],
    ['Good morning, how are you?', 'Buenos días, ¿qué tal?', ['noches', 'gracias']],
    ['Thank you, see you later.', 'Gracias, hasta luego.', ['nada', 'por'], ['Hasta luego, gracias.']]
  ],
  listen: [
    ['Buenas tardes. Me llamo Pablo. ¿Y tú?', 'What does Pablo want to know?', 'Your name', ['Your age', 'The time']],
    ['Vale, gracias. ¡Hasta luego!', 'What does this person do?', 'Says goodbye', ['Says hello', 'Asks for help']]
  ],
  check: [
    ['Hola, me ___ Marta.', 'llamo', ['llama', 'soy', 'llamas'], 'Hi, my name is Marta.'],
    ['—Muchas gracias. —___.', 'De nada', ['Por favor', 'Mucho gusto', 'Buenas noches'], '"Thank you very much." "You are welcome."'],
    ['¡Buenas ___! Me voy a la cama.', 'noches', ['días', 'tardes', 'gracias'], 'Good night! I am going to bed.']
  ]
},
{
  id: 'nums', name: 'Avenida de Guadalajara', u: 0, topic: 'Numbers and time',
  notes: [
    { h: 'Numbers', p: 'From 16 to 29, a number is one word. From 31, use y.', t: [['11 to 15', 'once, doce, trece, catorce, quince'], ['16, 20, 22', 'dieciséis, veinte, veintidós'], ['30, 31, 45', 'treinta, treinta y uno, cuarenta y cinco'], ['100, 200', 'cien, doscientos']] },
    { h: 'The time', p: 'Use es la for one o\'clock. Use son las for all the other hours.', ex: [['Es la una.', 'It is one o\'clock.'], ['Son las dos y media.', 'It is half past two.'], ['La clase es a las ocho.', 'The class is at eight.']] }
  ],
  vocab: [['uno', 'one'], ['cinco', 'five'], ['diez', 'ten'], ['quince', 'fifteen'], ['veinte', 'twenty'], ['cincuenta', 'fifty'], ['cien', 'one hundred'], ['la hora', 'the hour, the time'], ['hoy', 'today'], ['mañana', 'tomorrow'], ['la semana', 'the week'], ['el año', 'the year']],
  fill: [
    ['Tengo ___ euros. (15)', 'quince', ['cinco', 'cincuenta', 'catorce'], 'I have fifteen euros.', 'Cinco is 5. Quince is 15. Cincuenta is 50.'],
    ['Un año tiene ___ meses. (12)', 'doce', ['dos', 'diez', 'veinte'], 'A year has twelve months.', 'Dos is 2. Doce is 12.'],
    ['El autobús es el ___. (22)', 'veintidós', ['doce', 'veinte y dos', 'treinta y dos'], 'The bus is number 22.', 'From 16 to 29, a number is one word.'],
    ['El café cuesta dos ___.', 'euros', ['euro', 'horas', 'años'], 'The coffee costs two euros.', 'For two or more, add -s.'],
    ['___ las tres de la tarde.', 'Son', ['Es', 'Está', 'Hay'], 'It is three in the afternoon.', 'Use son las for all hours, but not for la una.'],
    ['___ la una y media.', 'Es', ['Son', 'Está', 'A'], 'It is half past one.', 'La una is only one hour, so use es.'],
    ['La clase es a ___ ocho.', 'las', ['la', 'los', 'el'], 'The class is at eight.', 'A las ocho = at eight.'],
    ['Hoy es lunes. ___ es martes.', 'Mañana', ['Semana', 'Noche', 'Hora'], 'Today is Monday. Tomorrow is Tuesday.', 'Mañana = tomorrow. La mañana = the morning.']
  ],
  build: [
    ['It is ten o\'clock.', 'Son las diez.', ['es', 'la']],
    ['The class is at nine.', 'La clase es a las nueve.', ['son', 'en'], ['A las nueve es la clase.']],
    ['I have twenty euros.', 'Tengo veinte euros.', ['soy', 'euro']]
  ],
  listen: [
    ['Son diecinueve euros, por favor.', 'How much do you pay?', '€19', ['€90', '€12']],
    ['El tren sale a las siete y cuarto.', 'When does the train leave?', '7:15', ['7:45', '6:15']]
  ],
  check: [
    ['___ las ocho de la mañana.', 'Son', ['Es', 'Está', 'Hay'], 'It is eight in the morning.'],
    ['El libro cuesta ___ euros. (50)', 'cincuenta', ['quince', 'cinco', 'quinientos'], 'The book costs fifty euros.'],
    ['El museo abre a ___ diez.', 'las', ['la', 'los', 'el'], 'The museum opens at ten.']
  ]
},
{
  id: 'cosas', name: 'Alsacia', u: 0, topic: 'The and a: el, la, un, una',
  notes: [
    { h: 'Every thing is el or la', p: 'Most words with -o use el. Most words with -a use la.', t: [['the', 'el libro', 'la mesa'], ['the (many)', 'los libros', 'las mesas'], ['a, an', 'un libro', 'una mesa']] },
    { h: 'The other words must agree', p: 'The describing word gets the same ending. Some words surprise you: learn them with el or la.', ex: [['la casa blanca, los pisos nuevos', 'the white house, the new apartments'], ['el día, el mapa, el problema', 'the day, the map, the problem'], ['la mano, la foto', 'the hand, the photo']] }
  ],
  vocab: [['el piso', 'the apartment'], ['la casa', 'the house'], ['la mesa', 'the table'], ['la silla', 'the chair'], ['la cama', 'the bed'], ['la puerta', 'the door'], ['la llave', 'the key'], ['el libro', 'the book'], ['el móvil', 'the cell phone'], ['la calle', 'the street'], ['la tienda', 'the store'], ['la cocina', 'the kitchen']],
  fill: [
    ['¿Dónde está ___ llave?', 'la', ['el', 'los', 'un'], 'Where is the key?', 'Llave is feminine: la llave.'],
    ['Vivo en ___ piso pequeño.', 'un', ['una', 'la', 'unas'], 'I live in a small apartment.', 'Piso ends in -o: un piso.'],
    ['___ calles son bonitas.', 'Las', ['Los', 'La', 'El'], 'The streets are pretty.', 'La calle, las calles.'],
    ['Hay dos ___ en la cocina.', 'sillas', ['silla', 'sillos', 'mesa'], 'There are two chairs in the kitchen.', 'For two or more, add -s.'],
    ['La mesa es ___.', 'blanca', ['blanco', 'blancas', 'blancos'], 'The table is white.', 'La mesa is feminine: blanca.'],
    ['Los libros son ___.', 'nuevos', ['nuevo', 'nuevas', 'nueva'], 'The books are new.', 'Los libros is masculine and plural: nuevos.'],
    ['Hoy es ___ día perfecto.', 'un', ['una', 'la', 'uno'], 'Today is a perfect day.', 'Día ends in -a, but it is masculine.'],
    ['Tengo ___ problema con el móvil.', 'un', ['una', 'la', 'unos'], 'I have a problem with my phone.', 'Problema ends in -a, but it is masculine.']
  ],
  build: [
    ['The door is white.', 'La puerta es blanca.', ['blanco', 'el']],
    ['I have a new phone.', 'Tengo un móvil nuevo.', ['una', 'nueva'], ['Tengo un nuevo móvil.']],
    ['I live on a quiet street.', 'Vivo en una calle tranquila.', ['un', 'tranquilo']]
  ],
  listen: [
    ['La tienda nueva está en esta calle.', 'What is new?', 'The store', ['The street', 'The house']],
    ['El piso tiene dos camas y una mesa.', 'How many beds are there?', 'Two', ['One', 'Twelve']]
  ],
  check: [
    ['Es ___ foto muy bonita.', 'una', ['un', 'el', 'unos'], 'It is a very pretty photo.'],
    ['___ mapa está en la mesa.', 'El', ['La', 'Las', 'Una'], 'The map is on the table.'],
    ['Las habitaciones son ___.', 'pequeñas', ['pequeños', 'pequeña', 'pequeño'], 'The bedrooms are small.']
  ]
},
{
  id: 'ar', name: 'La Almudena', u: 1, topic: 'Verbs with -ar',
  fact: 'La Almudena is the patron saint of Madrid. Her day, November 9, is a holiday in the city.',
  sprint: { t: ['pres'], v: ['hablar', 'trabajar', 'estudiar', 'llegar', 'comprar', 'buscar', 'llevar', 'necesitar', 'tomar', 'ayudar', 'mirar', 'esperar'] },
  notes: [
    { h: 'Take off -ar, add the ending', p: 'Most Spanish verbs end in -ar. The ending shows who does it, so you can leave out yo and tú.', v: [['pres', 'hablar']] },
    { h: 'Vosotros is for Spain', p: 'With friends, "you all" is vosotros. Its ending is -áis.', ex: [['¿Habláis inglés?', 'Do you all speak English?'], ['Estudio en Madrid.', 'I study in Madrid.'], ['Ana trabaja mucho.', 'Ana works a lot.']] }
  ],
  vocab: [['hablar', 'to speak'], ['trabajar', 'to work'], ['estudiar', 'to study'], ['llegar', 'to arrive'], ['comprar', 'to buy'], ['buscar', 'to look for'], ['llevar', 'to wear, to carry'], ['necesitar', 'to need'], ['tomar', 'to take, to drink'], ['ayudar', 'to help'], ['mirar', 'to look at'], ['esperar', 'to wait for']],
  fill: [
    ['Yo ___ español en clase.', 'hablo', ['habla', 'hablas', 'hablar'], 'I speak Spanish in class.', 'Yo = -o.'],
    ['¿Tú ___ los fines de semana?', 'trabajas', ['trabajo', 'trabaja', 'trabajan'], 'Do you work on weekends?', 'Tú = -as.'],
    ['Lucía ___ a casa a las seis.', 'llega', ['llego', 'llegan', 'llegas'], 'Lucía arrives home at six.', 'Llegar = to arrive. Lucía = ella = -a.'],
    ['Mis amigos ___ el autobús.', 'esperan', ['espera', 'esperamos', 'esperáis'], 'My friends wait for the bus.', 'Mis amigos = ellos = -an.'],
    ['Nosotros ___ el pan en esta tienda.', 'compramos', ['compran', 'compráis', 'compro'], 'We buy the bread in this store.', 'Nosotros = -amos.'],
    ['¿Vosotros ___ ayuda?', 'necesitáis', ['necesitan', 'necesitamos', 'necesita'], 'Do you all need help?', 'Vosotros = -áis.'],
    ['Pablo ___ un café por la mañana.', 'toma', ['tomo', 'toman', 'tomas'], 'Pablo has a coffee in the morning.', 'Tomar un café = to have a coffee.'],
    ['Yo ___ mis gafas. ¿Dónde están?', 'busco', ['llevo', 'compro', 'miro'], 'I am looking for my glasses. Where are they?', 'Buscar = to look for. Do not add a word for "for".']
  ],
  build: [
    ['I study Spanish in Madrid.', 'Estudio español en Madrid.', ['estudia', 'a'], ['En Madrid estudio español.']],
    ['We need the keys.', 'Necesitamos las llaves.', ['necesitan', 'los']],
    ['Do you work today? (tú)', '¿Trabajas hoy?', ['trabajo', 'mañana'], ['¿Hoy trabajas?']]
  ],
  listen: [
    ['Trabajo en un hotel y estudio por la noche.', 'When does this person study?', 'At night', ['In the morning', 'On weekends']],
    ['El tren llega a las nueve y media.', 'When does the train arrive?', '9:30', ['9:15', '10:30']]
  ],
  check: [
    ['Mi compañera ___ en un bar.', 'trabaja', ['trabajo', 'trabajas', 'trabajan'], 'My roommate works in a bar.'],
    ['¿A qué hora ___ tú a clase?', 'llegas', ['llega', 'llego', 'llegan'], 'At what time do you get to class?'],
    ['Nosotros ___ un piso en el centro.', 'buscamos', ['buscan', 'busco', 'buscáis'], 'We are looking for an apartment in the center.']
  ]
},
{
  id: 'erir', name: 'La Elipa', u: 1, topic: 'Verbs with -er and -ir',
  sprint: { t: ['pres'], v: ['comer', 'beber', 'leer', 'aprender', 'correr', 'vender', 'vivir', 'escribir', 'abrir', 'subir', 'compartir', 'recibir'] },
  notes: [
    { h: 'Two types, almost the same', p: 'Only nosotros and vosotros are different.', v: [['pres', 'comer'], ['pres', 'vivir']] },
    { h: 'The three types together', p: 'Look at the letter before the -r. It gives you the ending.', t: [['-ar', 'hablar', 'hablamos, habláis'], ['-er', 'comer', 'comemos, coméis'], ['-ir', 'vivir', 'vivimos, vivís']] }
  ],
  vocab: [['comer', 'to eat'], ['beber', 'to drink'], ['leer', 'to read'], ['aprender', 'to learn'], ['correr', 'to run'], ['vender', 'to sell'], ['vivir', 'to live'], ['escribir', 'to write'], ['abrir', 'to open'], ['subir', 'to go up'], ['compartir', 'to share'], ['recibir', 'to receive']],
  fill: [
    ['Yo ___ en un piso pequeño.', 'vivo', ['vive', 'viven', 'vivimos'], 'I live in a small apartment.', 'Yo = -o in all three types.'],
    ['¿Dónde ___ tú?', 'vives', ['vive', 'vivís', 'vivo'], 'Where do you live?', 'Tú = -es.'],
    ['La tienda ___ a las diez.', 'abre', ['abro', 'abren', 'abres'], 'The store opens at ten.', 'La tienda = ella = -e.'],
    ['Mis amigos ___ español en la universidad.', 'aprenden', ['aprende', 'aprendemos', 'aprendéis'], 'My friends learn Spanish at the university.', 'Mis amigos = ellos = -en.'],
    ['Nosotros ___ a las dos.', 'comemos', ['comen', 'coméis', 'como'], 'We eat at two.', '-er verbs with nosotros = -emos.'],
    ['Lucía y yo ___ habitación.', 'compartimos', ['comparten', 'compartemos', 'comparto'], 'Lucía and I share a room.', 'Lucía y yo = nosotros. -ir verbs = -imos.'],
    ['¿Vosotros ___ mucha agua?', 'bebéis', ['bebís', 'beben', 'bebemos'], 'Do you all drink a lot of water?', '-er verbs with vosotros = -éis.'],
    ['Vosotros ___ cerca, ¿no?', 'vivís', ['vivéis', 'viven', 'vivimos'], 'You all live near here, right?', '-ir verbs with vosotros = -ís.']
  ],
  build: [
    ['We live near the metro.', 'Vivimos cerca del metro.', ['viven', 'de']],
    ['I do not drink coffee.', 'No bebo café.', ['bebe', 'un']],
    ['She writes a message.', 'Ella escribe un mensaje.', ['escribo', 'una'], ['Escribe un mensaje.']]
  ],
  listen: [
    ['Vivo en la calle Goya, en el número ocho.', 'What is the number of the house?', '8', ['18', '80']],
    ['Comemos a las tres y después leemos en el parque.', 'What do they do in the park?', 'They read', ['They eat', 'They run']]
  ],
  check: [
    ['¿Qué ___ tú por la noche?', 'lees', ['lee', 'leo', 'leen'], 'What do you read at night?'],
    ['Mis padres ___ en una ciudad pequeña.', 'viven', ['vive', 'vivimos', 'vivo'], 'My parents live in a small city.'],
    ['Nosotros ___ las ventanas por la mañana.', 'abrimos', ['abremos', 'abren', 'abro'], 'We open the windows in the morning.']
  ]
},
{
  id: 'tener', name: 'Ventas', u: 1, topic: 'Tener, ir and hacer',
  fact: 'Las Ventas is the largest bullring in Spain. It also has concerts.',
  sprint: { t: ['pres'], v: ['tener', 'ir', 'hacer', 'salir', 'venir', 'poner'] },
  notes: [
    { h: 'To have and to go', p: 'You need these two verbs every day. Say them aloud.', v: [['pres', 'tener'], ['pres', 'ir']] },
    { h: 'The -go verbs', p: 'With these verbs, the yo form ends in -go.', v: [['pres', 'hacer']], t: [['salir', 'yo salgo, tú sales'], ['poner', 'yo pongo, tú pones'], ['venir', 'yo vengo, tú vienes']] },
    { h: 'More uses', p: 'Spanish "has" hunger and years. For a plan, use ir a + verb.', ex: [['Tengo hambre. Tengo veinte años.', 'I am hungry. I am twenty.'], ['Tengo que estudiar.', 'I have to study.'], ['Voy a comer.', 'I am going to eat.']] }
  ],
  vocab: [['tener', 'to have'], ['ir', 'to go'], ['hacer', 'to do, to make'], ['salir', 'to go out'], ['venir', 'to come'], ['poner', 'to put'], ['el hambre', 'hunger'], ['la sed', 'thirst'], ['el sueño', 'sleepiness'], ['el frío', 'the cold'], ['el calor', 'the heat'], ['los deberes', 'the homework']],
  fill: [
    ['Yo ___ dos hermanos.', 'tengo', ['tiene', 'teno', 'soy'], 'I have two brothers.', 'Tener: tengo, tienes, tiene.'],
    ['Nosotros ___ a clase en metro.', 'vamos', ['van', 'imos', 'somos'], 'We go to class by metro.', 'Ir: voy, vas, va, vamos, vais, van.'],
    ['¿Qué ___ tú los sábados?', 'haces', ['hace', 'hago', 'hacen'], 'What do you do on Saturdays?', 'Hacer: hago, haces, hace.'],
    ['Yo ___ la cama por la mañana.', 'hago', ['haco', 'hace', 'hazo'], 'I make the bed in the morning.', 'The yo form of hacer is hago.'],
    ['¿Cuántos años ___ tú?', 'tienes', ['eres', 'tiene', 'estás'], 'How old are you?', 'Spanish "has" years: use tener.'],
    ['Abre la ventana, por favor. ___ mucho calor.', 'Tengo', ['Soy', 'Estoy', 'Voy'], 'Open the window, please. I am very hot.', 'Use tener with calor, frío, hambre, sed and sueño.'],
    ['Esta noche ___ a cenar con Ana.', 'voy', ['vo', 'soy', 'tengo'], 'Tonight I am going to have dinner with Ana.', 'Ir a + verb = a plan.'],
    ['No puedo salir: ___ que estudiar.', 'tengo', ['soy', 'voy', 'hago'], 'I cannot go out: I have to study.', 'Tener que + verb = to have to.']
  ],
  build: [
    ['I am very hungry.', 'Tengo mucha hambre.', ['soy', 'mucho']],
    ['We are going to the park.', 'Vamos al parque.', ['van', 'a']],
    ['Are you going to go out tonight? (tú)', '¿Vas a salir esta noche?', ['va', 'sales'], ['¿Esta noche vas a salir?']]
  ],
  listen: [
    ['Tengo veintiún años y voy a la universidad.', 'How old is this person?', '21', ['31', '20']],
    ['Hoy hace mucho frío. Voy a hacer una sopa.', 'What is the weather like?', 'Cold', ['Hot', 'Sunny']]
  ],
  check: [
    ['Mi hermana ___ diecinueve años.', 'tiene', ['es', 'está', 'hace'], 'My sister is nineteen.'],
    ['Mañana yo ___ a visitar el Prado.', 'voy', ['va', 'soy', 'tengo'], 'Tomorrow I am going to visit the Prado.'],
    ['¿Qué ___ vosotros esta tarde?', 'hacéis', ['hacen', 'hacemos', 'haces'], 'What are you all doing this afternoon?']
  ]
},
{
  id: 'cambia', name: 'Manuel Becerra', u: 1, topic: 'Verbs that change inside',
  sprint: { t: ['pres'], v: ['querer', 'poder', 'pensar', 'empezar', 'cerrar', 'preferir', 'dormir', 'volver', 'pedir', 'seguir', 'jugar', 'entender'] },
  notes: [
    { h: 'The vowel changes', p: 'In nosotros and vosotros, the vowel stays the same. In all the other forms, it changes.', v: [['pres', 'querer'], ['pres', 'poder']] },
    { h: 'Learn the change', p: 'The endings are normal. Only the middle changes.', t: [['e → ie', 'querer, pensar, empezar, cerrar', 'quiero, pienso'], ['o → ue', 'poder, dormir, volver', 'puedo, duermo'], ['e → i', 'pedir, seguir', 'pido, sigo'], ['u → ue', 'jugar', 'juego']] }
  ],
  vocab: [['querer', 'to want'], ['poder', 'can'], ['pensar', 'to think'], ['empezar', 'to start'], ['cerrar', 'to close'], ['preferir', 'to prefer'], ['dormir', 'to sleep'], ['volver', 'to go back'], ['pedir', 'to order, to ask for'], ['seguir', 'to continue'], ['jugar', 'to play'], ['entender', 'to understand']],
  fill: [
    ['Yo ___ un café con leche.', 'quiero', ['quero', 'quiere', 'queremos'], 'I want a coffee with milk.', 'Querer changes e to ie: quiero.'],
    ['¿Tú ___ hablar más despacio, por favor?', 'puedes', ['podes', 'puede', 'podéis'], 'Can you speak more slowly, please?', 'Poder changes o to ue: puedes.'],
    ['Nosotros no ___ ir hoy.', 'podemos', ['puedemos', 'pueden', 'podéis'], 'We cannot go today.', 'With nosotros, the vowel does not change.'],
    ['La clase ___ a las nueve.', 'empieza', ['empeza', 'empiezan', 'empiezo'], 'The class starts at nine.', 'Empezar changes e to ie: empieza.'],
    ['Las tiendas ___ a las ocho.', 'cierran', ['cerran', 'cierra', 'cerramos'], 'The stores close at eight.', 'Cerrar changes e to ie: cierran.'],
    ['Mi compañero ___ ocho horas.', 'duerme', ['dorme', 'duermo', 'duermen'], 'My roommate sleeps eight hours.', 'Dormir changes o to ue: duerme.'],
    ['Yo siempre ___ una tortilla.', 'pido', ['piedo', 'pide', 'pedimos'], 'I always order an omelette.', 'Pedir changes e to i: pido.'],
    ['¿A qué hora ___ tú a casa?', 'vuelves', ['volves', 'vuelve', 'volvéis'], 'At what time do you go back home?', 'Volver changes o to ue: vuelves.']
  ],
  build: [
    ['I want to see the city.', 'Quiero ver la ciudad.', ['quiere', 'el']],
    ['I do not understand the question.', 'No entiendo la pregunta.', ['entendo', 'el']],
    ['Can we pay by card?', '¿Podemos pagar con tarjeta?', ['puedemos', 'por']]
  ],
  listen: [
    ['El museo cierra a las ocho, pero hoy cierra a las seis.', 'When does the museum close today?', 'At six', ['At eight', 'At seven']],
    ['No puedo salir. Quiero dormir un poco.', 'What does this person want?', 'To sleep', ['To go out', 'To eat']]
  ],
  check: [
    ['Mis amigos ___ ir al cine.', 'quieren', ['queren', 'quiere', 'queremos'], 'My friends want to go to the movies.'],
    ['Yo no ___ dormir con este ruido.', 'puedo', ['podo', 'puede', 'poder'], 'I cannot sleep with this noise.'],
    ['¿A qué hora ___ la película?', 'empieza', ['empeza', 'empiezan', 'empezar'], 'At what time does the movie start?']
  ]
},
{
  id: 'ser', name: 'Goya', u: 2, topic: 'Ser: what it is',
  fact: 'Francisco de Goya painted the kings of Spain. The Prado has more than 100 of his paintings.',
  sprint: { t: ['pres'], v: ['ser'], s: 30 },
  notes: [
    { h: 'Soy, eres, es', p: 'Use ser for what a person or a thing is.', v: [['pres', 'ser']] },
    { h: 'When to use it', p: 'Use it for name, country, job, character and time.', ex: [['Soy de Nueva York.', 'I am from New York.'], ['Lucía es simpática.', 'Lucía is nice.'], ['Hoy es lunes. Son las tres.', 'Today is Monday. It is three o\'clock.']] }
  ],
  vocab: [['alto', 'tall'], ['bajo', 'short'], ['simpático', 'nice, friendly'], ['inteligente', 'smart'], ['divertido', 'fun'], ['aburrido', 'boring'], ['bonito', 'pretty'], ['feo', 'ugly'], ['nuevo', 'new'], ['viejo', 'old'], ['joven', 'young'], ['el estudiante', 'the student']],
  fill: [
    ['Yo ___ de Estados Unidos.', 'soy', ['es', 'tengo', 'eres'], 'I am from the United States.', 'Yo = soy.'],
    ['¿De dónde ___ tú?', 'eres', ['es', 'soy', 'sois'], 'Where are you from?', 'Tú = eres.'],
    ['Pablo ___ muy alto.', 'es', ['son', 'soy', 'eres'], 'Pablo is very tall.', 'Pablo = él = es.'],
    ['Los museos de Madrid ___ grandes.', 'son', ['es', 'somos', 'sois'], 'The museums of Madrid are big.', 'Los museos = ellos = son.'],
    ['Nosotras ___ estudiantes.', 'somos', ['son', 'sois', 'soy'], 'We are students.', 'Nosotras = somos.'],
    ['¿Vosotros ___ hermanos?', 'sois', ['son', 'somos', 'eres'], 'Are you brothers?', 'Vosotros = sois.'],
    ['Mis amigas son ___.', 'simpáticas', ['simpáticos', 'simpática', 'simpático'], 'My friends are nice.', 'Mis amigas is feminine and plural.'],
    ['La película no es aburrida: es ___.', 'divertida', ['divertido', 'fea', 'vieja'], 'The movie is not boring: it is fun.', 'La película is feminine: divertida.']
  ],
  build: [
    ['My roommate is from Sevilla.', 'Mi compañera es de Sevilla.', ['soy', 'son']],
    ['We are exchange students.', 'Somos estudiantes de intercambio.', ['son', 'estudiante']],
    ['The house is old and pretty.', 'La casa es vieja y bonita.', ['viejo', 'bonito'], ['La casa es bonita y vieja.']]
  ],
  listen: [
    ['Mi profesora es de Argentina y es muy simpática.', 'What is the teacher like?', 'Nice', ['Boring', 'Young']],
    ['No, no soy inglés. Soy de Canadá.', 'Where is this person from?', 'Canada', ['England', 'The United States']]
  ],
  check: [
    ['¿Tus padres ___ de aquí?', 'son', ['es', 'están', 'sois'], 'Are your parents from here?'],
    ['Nosotros ___ amigos de Ana.', 'somos', ['son', 'estamos', 'sois'], 'We are friends of Ana.'],
    ['Mi madre ___ profesora.', 'es', ['está', 'hay', 'son'], 'My mother is a teacher.']
  ]
},
{
  id: 'estar', name: 'Príncipe de Vergara', u: 2, topic: 'Estar: where and how',
  fact: 'In Spain, the ground floor is "la planta baja". "La primera planta" is one floor up.',
  sprint: { t: ['pres'], v: ['estar'], s: 30 },
  notes: [
    { h: 'Estoy, estás, está', p: 'Use estar for where something is, and for how it is now.', v: [['pres', 'estar']], ex: [['Estoy en casa.', 'I am at home.'], ['Ana está cansada.', 'Ana is tired.']] },
    { h: 'Hay or está', p: 'Hay says that something exists. Está says where it is.', ex: [['Hay un banco en mi calle.', 'There is a bank on my street.'], ['El banco está allí.', 'The bank is there.'], ['¿Hay un baño? ¿Dónde está?', 'Is there a bathroom? Where is it?']] },
    { h: 'Right now', p: 'For an action that happens now, use estar and -ando or -iendo.', ex: [['Estoy comiendo.', 'I am eating.'], ['Ana está hablando.', 'Ana is talking.']] }
  ],
  vocab: [['aquí', 'here'], ['allí', 'there'], ['cerca', 'near'], ['lejos', 'far'], ['a la derecha', 'on the right'], ['a la izquierda', 'on the left'], ['cansado', 'tired'], ['enfermo', 'sick'], ['contento', 'happy'], ['ocupado', 'busy'], ['abierto', 'open'], ['cerrado', 'closed']],
  fill: [
    ['Yo ___ en casa.', 'estoy', ['soy', 'está', 'hay'], 'I am at home.', 'Where I am: estar. Yo = estoy.'],
    ['¿Dónde ___ el baño?', 'está', ['es', 'hay', 'están'], 'Where is the bathroom?', 'Where it is: estar.'],
    ['Las llaves ___ en la mesa.', 'están', ['son', 'está', 'hay'], 'The keys are on the table.', 'Las llaves = ellas = están.'],
    ['Lucía está ___ porque trabaja mucho.', 'cansada', ['cansado', 'cansadas', 'abierta'], 'Lucía is tired because she works a lot.', 'Lucía is one woman: cansada.'],
    ['En mi calle ___ un supermercado.', 'hay', ['está', 'es', 'son'], 'There is a supermarket on my street.', 'Un supermercado: something exists. Use hay.'],
    ['La farmacia ___ cerrada hoy.', 'está', ['es', 'hay', 'están'], 'The pharmacy is closed today.', 'How it is now: estar.'],
    ['¿Vosotros ___ en el metro?', 'estáis', ['están', 'sois', 'estamos'], 'Are you all in the metro?', 'Vosotros = estáis.'],
    ['Un momento, estoy ___.', 'hablando', ['hablo', 'hablar', 'hablado'], 'One moment, I am talking.', 'For right now, use estar + -ando or -iendo.']
  ],
  build: [
    ['The museum is near here.', 'El museo está cerca de aquí.', ['es', 'lejos']],
    ['We are very happy.', 'Estamos muy contentos.', ['somos', 'contento']],
    ['Is there a bank on this street?', '¿Hay un banco en esta calle?', ['está', 'este'], ['¿En esta calle hay un banco?']]
  ],
  listen: [
    ['El baño está al fondo, a la derecha.', 'Where is the bathroom?', 'At the back, on the right', ['At the back, on the left', 'Near the door']],
    ['Hoy no voy a clase. Estoy enfermo.', 'Why does he not go to class?', 'He is sick', ['He is busy', 'The school is closed']]
  ],
  check: [
    ['¿Dónde ___ tus amigos?', 'están', ['son', 'está', 'hay'], 'Where are your friends?'],
    ['En la plaza ___ muchos bares.', 'hay', ['están', 'son', 'tienen'], 'There are many bars in the square.'],
    ['Hoy yo ___ muy ocupada.', 'estoy', ['soy', 'está', 'tengo'], 'Today I am very busy.']
  ]
},
{
  id: 'cual', name: 'Retiro', u: 2, topic: 'Ser or estar?',
  fact: 'El Retiro was a private garden of the royal family. It opened to everyone in 1868.',
  notes: [
    { h: 'Ask one question', p: 'Is it what the thing is? Use ser. Is it where it is, or how it is now? Use estar.', t: [['ser', 'who, what, from where, time', 'Es mi amiga. Es de Cádiz.'], ['estar', 'where, how, now', 'Está en casa. Está enferma.']] },
    { h: 'Two things to remember', p: 'An event uses ser. And some words change their meaning.', ex: [['La fiesta es en mi casa.', 'The party is at my home.'], ['Es aburrido. / Está aburrido.', 'He is boring. / He is bored.'], ['Es listo. / Está listo.', 'He is clever. / He is ready.']] }
  ],
  ask: ['Which verb do you need?', 'ser', 'estar'],
  pick: [
    ['Lucía *is* from Sevilla.', 'ser', 'Where she is from is part of who she is.'],
    ['Lucía *is* in the kitchen.', 'estar', 'It says where she is now.'],
    ['I *am* tired.', 'estar', 'It says how I am now.'],
    ['It *is* three o\'clock.', 'ser', 'Time always uses ser.']
  ],
  vocab: [['triste', 'sad'], ['nervioso', 'nervous'], ['listo', 'clever, ready'], ['rico', 'rich, delicious'], ['malo', 'bad'], ['sano', 'healthy'], ['limpio', 'clean'], ['sucio', 'dirty'], ['lleno', 'full'], ['vacío', 'empty'], ['el vecino', 'the neighbor'], ['la fiesta', 'the party']],
  fill: [
    ['Marta ___ de Cádiz.', 'es', ['está', 'hay', 'tiene'], 'Marta is from Cádiz.', 'Where she is from: ser.'],
    ['Marta ___ en Cádiz esta semana.', 'está', ['es', 'hay', 'son'], 'Marta is in Cádiz this week.', 'Where she is now: estar.'],
    ['El café ___ frío. No lo quiero.', 'está', ['es', 'hay', 'tiene'], 'The coffee is cold. I do not want it.', 'How it is now: estar.'],
    ['Mi vecino ___ profesor.', 'es', ['está', 'hay', 'son'], 'My neighbor is a teacher.', 'What he is: ser.'],
    ['Ana y Luis ___ nerviosos por el examen.', 'están', ['son', 'está', 'hay'], 'Ana and Luis are nervous because of the exam.', 'A feeling now: estar.'],
    ['La fiesta ___ en mi casa.', 'es', ['está', 'hay', 'son'], 'The party is at my home.', 'An event uses ser.'],
    ['Esta película ___ aburrida. Quiero salir.', 'es', ['está', 'hay', 'son'], 'This movie is boring. I want to leave.', 'Es aburrida = boring. Está aburrida = bored.'],
    ['¿___ lista? El taxi está aquí.', 'Estás', ['Eres', 'Es', 'Hay'], 'Are you ready? The taxi is here.', 'Estar lista = to be ready. Ser lista = to be clever.']
  ],
  build: [
    ['My room is clean.', 'Mi habitación está limpia.', ['es', 'limpio']],
    ['He is my neighbor and he is sick.', 'Es mi vecino y está enfermo.', ['son', 'enferma']],
    ['The bar is empty today.', 'El bar está vacío hoy.', ['es', 'lleno'], ['Hoy el bar está vacío.', 'El bar hoy está vacío.', 'Hoy está vacío el bar.']]
  ],
  listen: [
    ['Mi hermana es alta y simpática, pero hoy está triste.', 'How is the sister today?', 'Sad', ['Nice', 'Tall']],
    ['La paella está muy rica. ¿Es de tu abuela?', 'What does the speaker think of the paella?', 'It is delicious', ['It is cold', 'It is expensive']]
  ],
  check: [
    ['El concierto ___ en el parque.', 'es', ['está', 'hay', 'son'], 'The concert is in the park.'],
    ['El tren ___ lleno.', 'está', ['es', 'hay', 'son'], 'The train is full.'],
    ['¿Tus amigos ___ cansados hoy?', 'están', ['son', 'está', 'hay'], 'Are your friends tired today?']
  ]
},
{
  id: 'gusta', name: 'Banco de España', u: 3, topic: 'Gustar: what you like',
  fact: 'The winter sales, "las rebajas", usually start in January, near the Three Kings holiday on January 6.',
  notes: [
    { h: 'The coffee pleases me', p: 'That is how Spanish says "I like coffee". One thing or an action: gusta. Many things: gustan.', ex: [['Me gusta el café.', 'I like coffee.'], ['Me gusta bailar.', 'I like to dance.'], ['Me gustan los perros.', 'I like dogs.']] },
    { h: 'Who likes it?', p: 'Change only the small word.', t: [['me gusta', 'I like it'], ['te gusta', 'you like it'], ['le gusta', 'he or she likes it'], ['nos gusta', 'we like it'], ['os gusta', 'you all like it'], ['les gusta', 'they like it']] }
  ],
  vocab: [['la música', 'the music'], ['el cine', 'the movies'], ['el perro', 'the dog'], ['el gato', 'the cat'], ['bailar', 'to dance'], ['cocinar', 'to cook'], ['viajar', 'to travel'], ['la playa', 'the beach'], ['el deporte', 'the sport'], ['el queso', 'the cheese'], ['las gambas', 'the shrimp'], ['el fin de semana', 'the weekend']],
  fill: [
    ['Me ___ el café.', 'gusta', ['gusto', 'gustan', 'gustas'], 'I like coffee.', 'El café is one thing: gusta.'],
    ['Me ___ los gatos.', 'gustan', ['gusta', 'gusto', 'gustas'], 'I like cats.', 'Los gatos is many: gustan.'],
    ['¿Te gusta ___?', 'bailar', ['bailas', 'bailo', 'bailando'], 'Do you like to dance?', 'After gusta, use the full verb: bailar, comer, vivir.'],
    ['Me ___ Madrid. ¡Es increíble!', 'encanta', ['encanto', 'encantan', 'encantas'], 'I love Madrid. It is incredible!', 'Encantar = to love a thing. It works like gustar.'],
    ['A Lucía ___ gusta la playa.', 'le', ['la', 'se', 'les'], 'Lucía likes the beach.', 'A Lucía = le.'],
    ['A mis amigos ___ gusta viajar.', 'les', ['le', 'los', 'se'], 'My friends like to travel.', 'A mis amigos = les.'],
    ['¿A vosotros ___ gustan las gambas?', 'os', ['vos', 'les', 'nos'], 'Do you all like shrimp?', 'Vosotros goes with os.'],
    ['—No me gusta el queso. —A mí ___.', 'tampoco', ['también', 'nunca', 'nada'], '"I do not like cheese." "Me neither."', 'Agree with a "no": tampoco. Agree with a "yes": también.']
  ],
  build: [
    ['I like to cook.', 'Me gusta cocinar.', ['gusto', 'cocino']],
    ['We do not like the noise.', 'No nos gusta el ruido.', ['gustan', 'nosotros'], ['El ruido no nos gusta.']],
    ['Do you like dogs? (tú)', '¿Te gustan los perros?', ['gusta', 'tú']]
  ],
  listen: [
    ['A mi hermano le gusta el fútbol, pero a mí me gusta el cine.', 'What does the speaker like?', 'The movies', ['Soccer', 'The beach']],
    ['Me encantan las gambas, pero no me gusta el queso.', 'What does this person not like?', 'Cheese', ['Shrimp', 'Fish']]
  ],
  check: [
    ['A Pablo le ___ los deportes.', 'gustan', ['gusta', 'gusto', 'gustar'], 'Pablo likes sports.'],
    ['¿A ti ___ gusta la música?', 'te', ['tú', 'ti', 'se'], 'Do you like music?'],
    ['A nosotros ___ gusta salir los viernes.', 'nos', ['nosotros', 'os', 'les'], 'We like to go out on Fridays.']
  ]
},
{
  id: 'dia', name: 'Sevilla', u: 3, topic: 'Your day: me levanto',
  fact: '"El menú del día" is a set lunch with two courses, bread and a drink. Look for it from Monday to Friday.',
  sprint: { t: ['pres'], v: ['levantarse', 'ducharse', 'vestirse', 'acostarse'] },
  notes: [
    { h: 'You do it to yourself', p: 'These verbs end in -se. Put the small word before the verb.', v: [['pres', 'levantarse']] },
    { h: 'Put your day in order', p: 'After voy a or tengo que, join the small word to the end of the verb.', ex: [['Primero me ducho y luego desayuno.', 'First I shower and then I have breakfast.'], ['Siempre me levanto tarde.', 'I always get up late.'], ['Voy a acostarme.', 'I am going to go to bed.']] }
  ],
  vocab: [['levantarse', 'to get up'], ['ducharse', 'to shower'], ['vestirse', 'to get dressed'], ['acostarse', 'to go to bed'], ['desayunar', 'to have breakfast'], ['cenar', 'to have dinner'], ['temprano', 'early'], ['tarde', 'late'], ['siempre', 'always'], ['nunca', 'never'], ['primero', 'first'], ['luego', 'then, later']],
  fill: [
    ['Yo ___ levanto a las ocho.', 'me', ['se', 'te', 'mi'], 'I get up at eight.', 'Yo = me.'],
    ['¿A qué hora ___ acuestas?', 'te', ['se', 'tú', 'me'], 'At what time do you go to bed?', 'Tú = te.'],
    ['Lucía se ___ por la noche.', 'ducha', ['duchar', 'ducho', 'duchan'], 'Lucía showers at night.', 'The verb still needs its ending: ella = -a.'],
    ['Nosotros nos ___ temprano.', 'levantamos', ['levantan', 'levantáis', 'levantar'], 'We get up early.', 'Nosotros = nos + -amos.'],
    ['Mis compañeros ___ acuestan tarde.', 'se', ['les', 'nos', 'sus'], 'My roommates go to bed late.', 'Ellos = se.'],
    ['Primero me ducho y ___ desayuno.', 'luego', ['nunca', 'siempre', 'tarde'], 'First I shower and then I have breakfast.', 'Primero ... luego = first ... then.'],
    ['Tengo que ___ ahora.', 'vestirme', ['me visto', 'vestir', 'vestirse'], 'I have to get dressed now.', 'After tengo que, join me to the verb: vestirme.'],
    ['En España la gente ___ a las nueve o a las diez.', 'cena', ['cenan', 'cenar', 'ceno'], 'In Spain, people have dinner at nine or ten.', 'La gente is singular in Spanish.']
  ],
  build: [
    ['I go to bed at twelve.', 'Me acuesto a las doce.', ['acosto', 'la'], ['A las doce me acuesto.']],
    ['She never has breakfast.', 'Ella nunca desayuna.', ['siempre', 'desayunar'], ['Nunca desayuna.', 'Nunca desayuna ella.']],
    ['On Sundays we get up late.', 'Los domingos nos levantamos tarde.', ['se', 'temprano'], ['Nos levantamos tarde los domingos.']]
  ],
  listen: [
    ['Me levanto a las siete, me ducho y salgo de casa a las ocho.', 'When does this person leave home?', 'At eight', ['At seven', 'At nine']],
    ['Los viernes ceno con mis amigos y me acuesto muy tarde.', 'What does this person do on Fridays?', 'Has dinner with friends', ['Goes to bed early', 'Cooks for the family']]
  ],
  check: [
    ['¿A qué hora ___ levantáis vosotros?', 'os', ['se', 'vos', 'nos'], 'At what time do you all get up?'],
    ['Yo siempre me ___ tarde.', 'acuesto', ['acosto', 'acuesta', 'acostar'], 'I always go to bed late.'],
    ['Voy a ___ antes de salir.', 'ducharme', ['ducharse', 'me ducho', 'duchar'], 'I am going to shower before I go out.']
  ]
},
{
  id: 'lola', name: 'Sol', u: 3, topic: 'It and them: lo, la, los, las',
  fact: 'Kilometer zero of the Spanish roads is a plate on the ground at Puerta del Sol.',
  notes: [
    { h: 'Do not repeat the thing', p: 'Use a small word for "it" and "them". Put it before the verb.', t: [['el libro', 'Lo leo.', 'I read it.'], ['la cuenta', 'La pago.', 'I pay it.'], ['los billetes', 'Los compro.', 'I buy them.'], ['las llaves', 'Las tengo.', 'I have them.']] },
    { h: 'To me, to you, to her', p: 'Use me, te, le, nos, os, les for the person who gets the thing.', ex: [['¿Me das la carta?', 'Can you give me the menu?'], ['Le escribo un mensaje.', 'I write her a message.'], ['Quiero probarlo.', 'I want to try it. (Join it to the full verb.)']] }
  ],
  vocab: [['la cuenta', 'the check, the bill'], ['la carta', 'the menu'], ['el billete', 'the ticket'], ['el vaso', 'the glass'], ['el plato', 'the plate'], ['la comida', 'the food'], ['el pan', 'the bread'], ['el pollo', 'the chicken'], ['dar', 'to give'], ['traer', 'to bring'], ['pagar', 'to pay'], ['probar', 'to try']],
  fill: [
    ['¿El pan? ___ compro yo.', 'Lo', ['La', 'Los', 'Le'], 'The bread? I will buy it.', 'El pan = lo.'],
    ['¿La cuenta? ___ pago yo.', 'La', ['Lo', 'Le', 'Las'], 'The check? I will pay it.', 'La cuenta = la.'],
    ['¿Los billetes? ___ tiene Ana.', 'Los', ['Las', 'Les', 'Lo'], 'The tickets? Ana has them.', 'Los billetes = los.'],
    ['¿Las llaves? No ___ tengo.', 'las', ['los', 'les', 'la'], 'The keys? I do not have them.', 'Las llaves = las.'],
    ['¿___ traes un vaso de agua, por favor?', 'Me', ['Yo', 'Mi', 'Lo'], 'Can you bring me a glass of water, please?', 'I get the water: me.'],
    ['___ doy el libro a Pablo.', 'Le', ['Lo', 'La', 'Se'], 'I give the book to Pablo.', 'Pablo gets the book: le.'],
    ['Mi madre ___ llama los domingos.', 'nos', ['os', 'les', 'nosotros'], 'My mother calls us on Sundays.', 'Us = nos.'],
    ['El gazpacho está muy rico. ¿Quieres ___?', 'probarlo', ['lo probar', 'probarla', 'probarle'], 'The gazpacho is very good. Do you want to try it?', 'El gazpacho = lo. Join it to the full verb.']
  ],
  build: [
    ['Can you give me the menu? (tú)', '¿Me das la carta?', ['yo', 'doy']],
    ['The chicken? I do not want it.', '¿El pollo? No lo quiero.', ['la', 'le']],
    ['The tickets? Ana buys them.', '¿Los billetes? Los compra Ana.', ['las', 'les'], ['¿Los billetes? Ana los compra.']]
  ],
  listen: [
    ['¿El café? Lo quiero con leche, por favor.', 'How does this person want the coffee?', 'With milk', ['Without milk', 'With sugar']],
    ['¿Los billetes? Los compro yo. Tú pagas la cena.', 'What does the speaker buy?', 'The tickets', ['The dinner', 'The drinks']]
  ],
  check: [
    ['¿Las tapas? ___ pedimos ahora.', 'Las', ['Los', 'Les', 'La'], 'The tapas? We are ordering them now.'],
    ['Este queso es muy bueno. ¿Quieres ___?', 'probarlo', ['probarla', 'lo probar', 'probarle'], 'This cheese is very good. Do you want to try it?'],
    ['Mañana ___ escribo un mensaje a Ana.', 'le', ['la', 'lo', 'se'], 'Tomorrow I will write a message to Ana.']
  ]
},
{
  id: 'haz', name: 'Ópera', u: 3, topic: 'Commands: ven, mira, sigue',
  fact: 'The Royal Palace, next to Ópera, has more than 3,000 rooms. The king does not live there.',
  sprint: { t: ['imp'], v: ['hablar', 'mirar', 'girar', 'cruzar', 'comer', 'cerrar', 'venir', 'poner', 'salir', 'hacer', 'decir', 'seguir', 'coger'] },
  notes: [
    { h: 'Tell a friend what to do', p: 'Take the él form of the present. That is the command for tú.', ex: [['Sigue todo recto.', 'Go straight ahead.'], ['Gira a la izquierda.', 'Turn left.'], ['¡Mira!', 'Look!']] },
    { h: 'Eight short ones', p: 'These eight are irregular. You hear them every day.', t: [['venir, tener', 'ven, ten'], ['poner, salir', 'pon, sal'], ['hacer, decir', 'haz, di'], ['ir, ser', 've, sé']] }
  ],
  vocab: [['todo recto', 'straight ahead'], ['girar', 'to turn'], ['cruzar', 'to cross'], ['coger', 'to take, to catch'], ['la esquina', 'the corner'], ['el semáforo', 'the traffic light'], ['la parada', 'the stop'], ['la salida', 'the exit'], ['la entrada', 'the entrance'], ['la plaza', 'the square'], ['el plano', 'the city map'], ['perdido', 'lost']],
  fill: [
    ['___ todo recto y gira a la derecha.', 'Sigue', ['Seguir', 'Sigo', 'Siguen'], 'Go straight ahead and turn right.', 'Él sigue. The command is the same: sigue.'],
    ['___ la calle en el semáforo.', 'Cruza', ['Cruzo', 'Cruzar', 'Cruzan'], 'Cross the street at the traffic light.', 'Él cruza. The command is the same: cruza.'],
    ['___ más despacio, por favor.', 'Habla', ['Hablo', 'Hablar', 'Hablan'], 'Speak more slowly, please.', 'Él habla. The command is the same: habla.'],
    ['___ el metro en Ópera.', 'Coge', ['Cojo', 'Coger', 'Cogen'], 'Take the metro at Ópera.', 'In Spain, coger is the normal word: coger el metro.'],
    ['Lucía, ___ aquí, por favor.', 'ven', ['viene', 'venir', 'vengo'], 'Lucía, come here, please.', 'Venir is irregular: ven.'],
    ['___ la mesa, por favor. Vamos a comer.', 'Pon', ['Pone', 'Poner', 'Pongo'], 'Set the table, please. We are going to eat.', 'Poner is irregular: pon.'],
    ['¡___ los deberes ahora!', 'Haz', ['Hace', 'Hacer', 'Hago'], 'Do the homework now!', 'Hacer is irregular: haz.'],
    ['¿La calle? ___ por esa puerta.', 'Sal', ['Sale', 'Salgo', 'Salir'], 'The street? Go out through that door.', 'Salir is irregular: sal.']
  ],
  build: [
    ['Turn left at the corner.', 'Gira a la izquierda en la esquina.', ['derecha', 'giro'], ['En la esquina gira a la izquierda.']],
    ['Look at this photo.', 'Mira esta foto.', ['miro', 'este']],
    ['Come to the party with me.', 'Ven conmigo a la fiesta.', ['viene', 'en'], ['Ven a la fiesta conmigo.']]
  ],
  listen: [
    ['Sigue todo recto y gira a la izquierda en el semáforo.', 'Where do you turn?', 'At the traffic light', ['At the corner', 'At the square']],
    ['Coge la línea dos y baja en Ópera.', 'Where do you get off?', 'At Ópera', ['At Sol', 'At Retiro']]
  ],
  check: [
    ['Pablo, ___ la puerta, por favor.', 'cierra', ['cierro', 'cerrar', 'cierran'], 'Pablo, close the door, please.'],
    ['___ a mi casa a las ocho.', 'Ven', ['Vienen', 'Venir', 'Vengo'], 'Come to my home at eight.'],
    ['Pablo, ___ la verdad.', 'di', ['dice', 'decir', 'digo'], 'Pablo, tell the truth.']
  ]
},
{
  id: 'hoy', name: 'Santo Domingo', u: 4, topic: 'Today: he comido',
  fact: 'Children in Spain get presents from the Three Kings on the night of January 5.',
  sprint: { t: ['perf'], v: ['hablar', 'comer', 'vivir', 'llegar', 'hacer', 'ver', 'escribir', 'decir', 'poner', 'volver'] },
  notes: [
    { h: 'Have + done', p: 'Use he, has, ha and a verb with -ado or -ido. The second word never changes.', v: [['perf', 'hablar'], ['perf', 'comer']] },
    { h: 'In Spain, use it for today', p: 'Use it when the time is not finished: today, this week. Learn these six irregular verbs.', t: [['hacer, decir', 'hecho, dicho'], ['ver, escribir', 'visto, escrito'], ['poner, volver', 'puesto, vuelto']], ex: [['Hoy he comido en casa.', 'Today I ate at home.']] }
  ],
  vocab: [['ya', 'already'], ['todavía no', 'not yet'], ['esta mañana', 'this morning'], ['esta semana', 'this week'], ['alguna vez', 'ever'], ['hecho', 'done, made'], ['visto', 'seen'], ['dicho', 'said'], ['escrito', 'written'], ['puesto', 'put'], ['vuelto', 'returned'], ['roto', 'broken']],
  fill: [
    ['Hoy yo ___ comido con Ana.', 'he', ['ha', 'has', 'tengo'], 'Today I ate with Ana.', 'Yo = he.'],
    ['¿Tú ___ estado en Barcelona?', 'has', ['ha', 'he', 'eres'], 'Have you been to Barcelona?', 'Tú = has.'],
    ['Esta mañana hemos ___ con el profesor.', 'hablado', ['hablando', 'hablar', 'hablados'], 'This morning we talked with the teacher.', '-ar verbs take -ado. It never changes.'],
    ['Lucía ___ salido.', 'ha', ['he', 'es', 'han'], 'Lucía has gone out.', 'Ella = ha.'],
    ['¿Vosotros ___ visto mi móvil?', 'habéis', ['han', 'hemos', 'sois'], 'Have you all seen my phone?', 'Vosotros = habéis.'],
    ['Todavía no he ___ los deberes.', 'hecho', ['hacido', 'haciendo', 'hago'], 'I have not done the homework yet.', 'Hacer is irregular: hecho.'],
    ['Esta semana he ___ dos películas.', 'visto', ['vido', 'veído', 'viendo'], 'This week I have seen two movies.', 'Ver is irregular: visto.'],
    ['¿Quién ha ___ esto?', 'escrito', ['escribido', 'escribiendo', 'escribe'], 'Who has written this?', 'Escribir is irregular: escrito.']
  ],
  build: [
    ['I have already eaten.', 'Ya he comido.', ['comer', 'ha'], ['He comido ya.']],
    ['Today we have seen the Prado.', 'Hoy hemos visto el Prado.', ['vido', 'han'], ['Hemos visto el Prado hoy.', 'Hemos visto hoy el Prado.']],
    ['She has not come back.', 'No ha vuelto.', ['volvido', 'es']]
  ],
  listen: [
    ['Hoy he llegado tarde porque he perdido el autobús.', 'Why was this person late?', 'A missed bus', ['A lost key', 'A bad night']],
    ['¿Ya habéis cenado? Yo todavía no.', 'Who has not had dinner?', 'The speaker', ['The friends', 'Nobody']]
  ],
  check: [
    ['Esta semana nosotros ___ trabajado mucho.', 'hemos', ['han', 'habéis', 'somos'], 'This week we have worked a lot.'],
    ['¿Qué has ___ hoy?', 'hecho', ['hacido', 'hace', 'haciendo'], 'What have you done today?'],
    ['Mis amigos no ___ llegado.', 'han', ['ha', 'hemos', 'son'], 'My friends have not arrived.']
  ]
},
{
  id: 'pasa', name: 'Noviciado', u: 4, topic: 'Preterite 1: -ar verbs',
  fact: 'The old university building, "la Central", is on San Bernardo street, near this station.',
  sprint: { t: ['pret'], v: ['hablar', 'trabajar', 'llegar', 'comprar', 'visitar', 'cenar', 'llamar', 'buscar', 'estudiar', 'pagar'] },
  notes: [
    { h: 'What is the preterite?', p: 'It is the past tense for one action that is finished. Think of a stop on the line: it happened, and it is over.', pic: [null, ['Compré un billete', 'I bought a ticket']], ex: [['Lucía llegó anoche.', 'Lucía arrived last night.']] },
    { h: 'Take off -ar, add these', p: 'The accent is important. Hablo = I speak. Habló = she spoke. Hablamos is the same in the present.', v: [['pret', 'hablar']] },
    { h: 'The yo form can look different', p: 'The sound stays the same, so the letters change. Only yo changes.', t: [['llegar', 'yo llegué', 'g → gu'], ['buscar', 'yo busqué', 'c → qu'], ['empezar', 'yo empecé', 'z → c']] }
  ],
  vocab: [['ayer', 'yesterday'], ['anoche', 'last night'], ['la semana pasada', 'last week'], ['el año pasado', 'last year'], ['hace dos días', 'two days ago'], ['el lunes pasado', 'last Monday'], ['terminar', 'to finish'], ['visitar', 'to visit'], ['entrar', 'to go in'], ['llamar', 'to call'], ['encontrar', 'to find'], ['olvidar', 'to forget']],
  fill: [
    ['Ayer yo ___ con mi madre.', 'hablé', ['habló', 'hablo', 'hablaste'], 'Yesterday I spoke with my mother.', 'Yo = -é. Hablo is the present.'],
    ['Anoche Pablo ___ una pizza.', 'compró', ['compré', 'compra', 'compraron'], 'Last night Pablo bought a pizza.', 'Pablo = él = -ó.'],
    ['¿Tú ___ en un hotel el verano pasado?', 'trabajaste', ['trabajó', 'trabajas', 'trabajasteis'], 'Did you work in a hotel last summer?', 'Tú = -aste.'],
    ['Mis amigos ___ anoche a las doce.', 'llegaron', ['llegó', 'llegan', 'llegamos'], 'My friends arrived at twelve last night.', 'Ellos = -aron.'],
    ['La semana pasada nosotros ___ el Prado.', 'visitamos', ['visitaron', 'visitasteis', 'visité'], 'Last week we visited the Prado.', 'Nosotros = -amos. "Last week" shows that it is the past.'],
    ['¿Vosotros ___ anoche en casa?', 'cenasteis', ['cenaron', 'cenáis', 'cenamos'], 'Did you all have dinner at home last night?', 'Vosotros = -asteis.'],
    ['Ayer yo ___ tarde a clase.', 'llegué', ['llegé', 'llegó', 'llego'], 'Yesterday I arrived late to class.', 'Llegar: yo llegué, with gu.'],
    ['Ayer ___ mis llaves en el bar.', 'olvidé', ['olvido', 'olvidó', 'olvidar'], 'Yesterday I forgot my keys at the bar.', 'Yo = -é.']
  ],
  build: [
    ['Yesterday I bought a ticket.', 'Ayer compré un billete.', ['compró', 'una'], ['Compré un billete ayer.', 'Compré ayer un billete.']],
    ['She called me last night.', 'Me llamó anoche.', ['llamé', 'llama'], ['Anoche me llamó.']],
    ['We arrived two days ago.', 'Llegamos hace dos días.', ['llegan', 'por'], ['Hace dos días llegamos.']]
  ],
  listen: [
    ['Trabajé en una tienda el año pasado. Ahora estudio.', 'When did this person work in a store?', 'Last year', ['Last week', 'Now']],
    ['Ayer visitamos el palacio y después cenamos en un bar.', 'What did they do after the palace?', 'They had dinner', ['They went home', 'They saw a movie']]
  ],
  check: [
    ['Ayer yo ___ a las diez.', 'llegué', ['llegó', 'llego', 'llegé'], 'Yesterday I arrived at ten.'],
    ['El sábado pasado Marta ___ a su abuela.', 'visitó', ['visité', 'visita', 'visitaron'], 'Last Saturday Marta visited her grandmother.'],
    ['¿Qué ___ tú ayer en la tienda?', 'compraste', ['compró', 'compras', 'comprasteis'], 'What did you buy at the store yesterday?']
  ]
},
{
  id: 'paser', name: 'San Bernardo', u: 4, topic: 'Preterite 2: -er and -ir verbs',
  fact: 'In an emergency in Spain, call 112. A pharmacy with a green cross that is lit is open.',
  sprint: { t: ['pret'], v: ['comer', 'vivir', 'escribir', 'salir', 'perder', 'conocer', 'beber', 'dormir', 'pedir', 'leer'] },
  notes: [
    { h: 'One set of endings', p: '-er and -ir verbs use the same endings. Think of -í and -ió.', v: [['pret', 'comer'], ['pret', 'vivir']] },
    { h: 'Who did it?', p: 'The last letters tell you. Compare the two groups.', t: [['I', 'hablé', 'comí'], ['you (tú)', 'hablaste', 'comiste'], ['he, she', 'habló', 'comió'], ['they', 'hablaron', 'comieron']] },
    { h: 'Three small changes', p: 'In these verbs, the forms for él and ellos change.', t: [['dormir', 'durmió, durmieron'], ['pedir', 'pidió, pidieron'], ['leer', 'leyó, leyeron']] }
  ],
  vocab: [['perder', 'to lose, to miss'], ['conocer', 'to meet, to know'], ['decidir', 'to decide'], ['romper', 'to break'], ['el viaje', 'the trip'], ['el retraso', 'the delay'], ['el avión', 'the plane'], ['la maleta', 'the suitcase'], ['la película', 'the movie'], ['la noticia', 'the news'], ['el regalo', 'the present'], ['juntos', 'together']],
  fill: [
    ['Ayer yo ___ paella.', 'comí', ['comió', 'como', 'comiste'], 'Yesterday I ate paella.', 'Yo = -í.'],
    ['Lucía ___ un mensaje anoche.', 'escribió', ['escribí', 'escribe', 'escribieron'], 'Lucía wrote a message last night.', 'Lucía = ella = -ió.'],
    ['¿Tú ___ el tren ayer?', 'perdiste', ['perdió', 'pierdes', 'perdisteis'], 'Did you miss the train yesterday?', 'Tú = -iste. Perder el tren = to miss the train.'],
    ['Mis padres ___ diez años en Texas.', 'vivieron', ['vivió', 'viven', 'vivimos'], 'My parents lived in Texas for ten years.', 'Ellos = -ieron. The ten years are finished.'],
    ['Anoche nosotros ___ a las once.', 'salimos', ['salieron', 'salisteis', 'salí'], 'Last night we went out at eleven.', 'Nosotros = -imos.'],
    ['Anoche yo ___ muy mal.', 'dormí', ['durmí', 'durmió', 'duermo'], 'Last night I slept very badly.', 'With yo, dormir is regular: dormí.'],
    ['Ana ___ anoche ocho horas.', 'durmió', ['dormió', 'dormí', 'durmieron'], 'Ana slept eight hours last night.', 'With él and ella, o changes to u: durmió.'],
    ['¿Vosotros ___ a Pablo en la fiesta?', 'conocisteis', ['conocieron', 'conocéis', 'conocimos'], 'Did you all meet Pablo at the party?', 'In the preterite, conocer = to meet for the first time.']
  ],
  build: [
    ['I lost my suitcase.', 'Perdí mi maleta.', ['perdió', 'me']],
    ['Yesterday they ate at home.', 'Ayer comieron en casa.', ['comió', 'a'], ['Comieron en casa ayer.', 'Comieron ayer en casa.', 'Ayer en casa comieron.']],
    ['Did you understand the question? (tú)', '¿Entendiste la pregunta?', ['entendió', 'el']]
  ],
  listen: [
    ['Salí de casa a las siete, pero perdí el avión.', 'What happened?', 'The speaker missed the plane', ['The speaker lost a suitcase', 'The plane was late']],
    ['Conocimos a Marta en un bar y después comimos juntos.', 'Where did they meet Marta?', 'In a bar', ['At the university', 'On a plane']]
  ],
  check: [
    ['Ayer el tren ___ a las cinco.', 'salió', ['salí', 'sale', 'salieron'], 'Yesterday the train left at five.'],
    ['Ayer yo no ___ la pregunta.', 'entendí', ['entendió', 'entiendí', 'entiendo'], 'Yesterday I did not understand the question.'],
    ['¿Qué ___ tú anoche en el restaurante?', 'pediste', ['pidiste', 'pidió', 'pides'], 'What did you order at the restaurant last night?']
  ]
},
{
  id: 'fui', name: 'Quevedo', u: 4, topic: 'Preterite 3: fui, hice, tuve',
  fact: 'Francisco de Quevedo was a famous Spanish poet of the 17th century.',
  sprint: { t: ['pret'], v: ['ir', 'hacer', 'tener', 'estar', 'poder', 'venir', 'decir', 'ver', 'dar', 'poner'] },
  notes: [
    { h: 'Ir and ser are the same', p: 'Fui means "I went" and also "I was". The sentence shows which one.', v: [['pret', 'ir']], ex: [['Fui al cine.', 'I went to the movies.'], ['Fue un día perfecto.', 'It was a perfect day.']] },
    { h: 'New middle, same endings', p: 'Learn the first part. The endings have no accents: -e, -iste, -o, -imos, -isteis, -ieron.', t: [['hacer', 'hice, hiciste, hizo'], ['tener', 'tuve, tuviste, tuvo'], ['estar', 'estuve, estuviste, estuvo'], ['poder', 'pude, pudiste, pudo'], ['venir', 'vine, viniste, vino'], ['decir', 'dije, dijiste, dijo, ellos dijeron']] },
    { h: 'Two short ones', p: 'Dar and ver are short. They have no accents.', v: [['pret', 'dar'], ['pret', 'ver']] }
  ],
  vocab: [['fui', 'I went, I was'], ['hice', 'I did, I made'], ['tuve', 'I had'], ['estuve', 'I was (in a place)'], ['pude', 'I could'], ['vine', 'I came'], ['dije', 'I said'], ['vi', 'I saw'], ['di', 'I gave'], ['puse', 'I put'], ['traje', 'I brought'], ['quise', 'I wanted']],
  fill: [
    ['El sábado pasado yo ___ a Toledo.', 'fui', ['fue', 'voy', 'fuiste'], 'Last Saturday I went to Toledo.', 'Ir: yo fui, él fue.'],
    ['¿Qué ___ tú ayer?', 'hiciste', ['hizo', 'haces', 'haciste'], 'What did you do yesterday?', 'Hacer: hice, hiciste, hizo.'],
    ['Ana no ___ venir ayer.', 'pudo', ['pude', 'podió', 'puede'], 'Ana could not come yesterday.', 'Poder: yo pude, ella pudo.'],
    ['Ayer nosotros ___ mucha suerte.', 'tuvimos', ['tenimos', 'tuvieron', 'tenemos'], 'Yesterday we were very lucky.', 'Tener: tuve, tuvimos. Tener suerte = to be lucky.'],
    ['Anoche mis amigos ___ a mi casa.', 'vinieron', ['venieron', 'vino', 'vienen'], 'Last night my friends came to my home.', 'Venir: vine, vino, vinieron.'],
    ['Ayer Pablo me ___ la verdad.', 'dijo', ['decí', 'dije', 'dició'], 'Yesterday Pablo told me the truth.', 'Decir: yo dije, él dijo.'],
    ['Ayer ___ una película muy buena.', 'vi', ['vio', 'vimos', 'veo'], 'Yesterday I saw a very good movie.', 'Ver: yo vi, él vio.'],
    ['La fiesta de ayer ___ muy divertida.', 'fue', ['fui', 'es', 'hizo'], 'The party yesterday was a lot of fun.', 'Ser has the same forms as ir: fue.']
  ],
  build: [
    ['We went to the beach.', 'Fuimos a la playa.', ['fueron', 'en']],
    ['I had to work.', 'Tuve que trabajar.', ['tuvo', 'a']],
    ['What did they say?', '¿Qué dijeron?', ['decieron', 'dijo']]
  ],
  listen: [
    ['El domingo estuve en casa. No hice nada.', 'What did this person do on Sunday?', 'Stayed at home', ['Went to the beach', 'Worked']],
    ['Fuimos al restaurante, pero no pudimos entrar.', 'What was the problem?', 'They could not go in', ['They had no money', 'The food was cold']]
  ],
  check: [
    ['Anoche nosotros ___ en un concierto.', 'estuvimos', ['estuvieron', 'estamos', 'estuve'], 'Last night we were at a concert.'],
    ['Anoche yo no ___ dormir.', 'pude', ['pudo', 'podí', 'puedo'], 'Last night I could not sleep.'],
    ['¿Quién ___ la cena ayer?', 'hizo', ['hice', 'hació', 'hacen'], 'Who made the dinner yesterday?']
  ]
},
{
  id: 'era', name: 'Canal', u: 4, topic: 'The imperfect: used to, was -ing',
  fact: 'This station has its name from Canal de Isabel II, the water company of Madrid.',
  sprint: { t: ['impf'], v: ['hablar', 'trabajar', 'jugar', 'comer', 'vivir', 'tener', 'ser', 'ir', 'ver', 'hacer'] },
  notes: [
    { h: 'What is the imperfect?', p: 'It is the past tense for things that went on. Think of the line, not of a stop. In English: "used to" or "was -ing".', pic: [['Vivía en Texas', 'I used to live in Texas'], null], ex: [['Llovía mucho.', 'It was raining a lot.']] },
    { h: 'The easiest endings', p: '-ar verbs take -aba. -er and -ir verbs take -ía. Yo and él are the same.', v: [['impf', 'hablar'], ['impf', 'comer']] },
    { h: 'Only three are irregular', p: 'All the other verbs are regular. Ver keeps its e: yo veía, tú veías, ella veía.', v: [['impf', 'ser'], ['impf', 'ir']] }
  ],
  vocab: [['de niño, de niña', 'as a child'], ['antes', 'before'], ['todos los días', 'every day'], ['a menudo', 'often'], ['a veces', 'sometimes'], ['mientras', 'while'], ['el pueblo', 'the small town'], ['el abuelo', 'the grandfather'], ['la abuela', 'the grandmother'], ['la infancia', 'childhood'], ['el recuerdo', 'the memory'], ['llover', 'to rain']],
  fill: [
    ['De niño, yo ___ en un pueblo.', 'vivía', ['vivías', 'vivo', 'vivíamos'], 'As a child, I used to live in a small town.', '-ir verbs take -ía.'],
    ['Mi abuela ___ muy bien.', 'cocinaba', ['cocinabas', 'cocina', 'cocinaban'], 'My grandmother used to cook very well.', '-ar verbs take -aba.'],
    ['De niños, nosotros ___ al fútbol todos los días.', 'jugábamos', ['jugaban', 'jugamos', 'jugaba'], 'As children, we used to play soccer every day.', 'Nosotros = -ábamos, with an accent.'],
    ['¿Tú ___ muchos amigos en el colegio?', 'tenías', ['tenía', 'tienes', 'teníais'], 'Did you have many friends at school?', 'Tú = -ías.'],
    ['Antes mis padres ___ a la playa en verano.', 'iban', ['iba', 'van', 'íbamos'], 'My parents used to go to the beach in summer.', 'Ir: iba, ibas, iba, íbamos, ibais, iban.'],
    ['La casa ___ pequeña, pero bonita.', 'era', ['eran', 'eras', 'es'], 'The house was small, but pretty.', 'A description: imperfect of ser.'],
    ['Ayer a las ocho yo ___ la tele.', 'veía', ['veías', 'veo', 'veían'], 'Yesterday at eight I was watching TV.', '"Was watching" = imperfect.'],
    ['Cuando mi madre ___ joven, no había móviles.', 'era', ['estaba', 'eran', 'es'], 'When my mother was young, there were no cell phones.', 'Había = there was, there were.']
  ],
  build: [
    ['Before, I used to work in a bar.', 'Antes trabajaba en un bar.', ['trabajé', 'una'], ['Trabajaba en un bar antes.', 'Trabajaba antes en un bar.']],
    ['It was raining a lot.', 'Llovía mucho.', ['llueve', 'muy']],
    ['My grandfather had a dog.', 'Mi abuelo tenía un perro.', ['tenías', 'una']]
  ],
  listen: [
    ['De niña vivía cerca de la playa y nadaba todos los días.', 'What did she do every day?', 'She swam', ['She ran', 'She worked']],
    ['Antes mi barrio era muy tranquilo, pero ahora hay muchos bares.', 'What was the neighborhood like before?', 'Quiet', ['Full of bars', 'Dangerous']]
  ],
  check: [
    ['De niños, mis primos y yo ___ en el río.', 'nadábamos', ['nadaban', 'nadaba', 'nadamos'], 'As children, my cousins and I used to swim in the river.'],
    ['Antes yo ___ carne, pero ahora no.', 'comía', ['comías', 'como', 'comían'], 'I used to eat meat, but now I do not.'],
    ['Mi primer colegio ___ muy pequeño.', 'era', ['eran', 'eras', 'es'], 'My first school was very small.']
  ]
},
{
  id: 'dos', name: 'Cuatro Caminos', u: 4, topic: 'Preterite or imperfect?',
  fact: 'The first metro line in Madrid opened in 1919. It went from Sol to Cuatro Caminos.',
  sprint: { t: ['pret', 'impf'], v: ['ir', 'ser', 'hacer', 'tener', 'estar', 'comer', 'hablar', 'vivir', 'llegar'] },
  notes: [
    { h: 'The line and the stop', p: 'The imperfect is the line: it goes on. The preterite is a stop: it happens one time.', pic: [['Yo dormía', 'I was asleep'], ['sonó el teléfono', 'the phone rang']], ex: [['Dormía cuando sonó el teléfono.', 'I was asleep when the phone rang.']] },
    { h: 'Look for these words', p: 'They show you if it is a stop or the line.', t: [['a stop', 'ayer, anoche, una vez, de repente'], ['the line', 'siempre, antes, cada verano, mientras'], ['the line', 'age, time of day, weather, feelings']] },
    { h: 'The same verb, two ideas', p: 'You choose the tense by the idea, not by the verb.', ex: [['Ayer comí paella.', 'A stop: I ate it one time.'], ['Antes comía paella.', 'The line: I used to eat it.'], ['Comía cuando llegaste.', 'The line: I was eating when you arrived.']] }
  ],
  ask: ['Which past tense do you need?', 'Preterite', 'Imperfect'],
  pick: [
    ['Last night I *watched* a movie.', 'Preterite', 'A stop: one time, finished.'],
    ['As a child, I *watched* cartoons every day.', 'Imperfect', 'The line: a habit. You can also say "used to watch".'],
    ['It *was raining*.', 'Imperfect', 'The line: "was -ing".'],
    ['The phone *rang*.', 'Preterite', 'A stop: something happens.'],
    ['She *was* ten years old.', 'Imperfect', 'The line: age is always imperfect.'],
    ['We *arrived* at six.', 'Preterite', 'A stop: one action at a clear time.']
  ],
  vocab: [['cuando', 'when'], ['pasar', 'to happen'], ['sonar', 'to ring'], ['de repente', 'suddenly'], ['entonces', 'then, so'], ['por eso', 'that is why'], ['después', 'afterwards'], ['al final', 'in the end'], ['una vez', 'one time'], ['cada verano', 'every summer'], ['la historia', 'the story'], ['el ruido', 'the noise']],
  fill: [
    ['Yo dormía cuando ___ el teléfono.', 'sonó', ['sonaba', 'suena', 'sonar'], 'I was asleep when the phone rang.', 'A stop: it happens one time. Use the preterite.'],
    ['Cada verano nosotros ___ a la playa.', 'íbamos', ['fuimos', 'vamos', 'iban'], 'Every summer we used to go to the beach.', 'The line: a habit. Use the imperfect.'],
    ['El verano pasado nosotros ___ a Italia.', 'fuimos', ['íbamos', 'vamos', 'fueron'], 'Last summer we went to Italy.', 'A stop: one trip, finished. Use the preterite.'],
    ['De repente, alguien ___ a la puerta.', 'llamó', ['llamaba', 'llama', 'llamaron'], 'Suddenly, someone knocked on the door.', 'De repente = suddenly. It is a stop: use the preterite.'],
    ['___ las diez cuando llegamos.', 'Eran', ['Fueron', 'Son', 'Era'], 'It was ten o\'clock when we arrived.', 'The time of day is always the line: use the imperfect.'],
    ['Cuando yo ___ diez años, me rompí el brazo.', 'tenía', ['tuve', 'era', 'tengo'], 'When I was ten, I broke my arm.', 'Age is always the line: use the imperfect.'],
    ['Ayer llovía, así que yo ___ el metro.', 'cogí', ['cogía', 'cojo', 'cogió'], 'Yesterday it was raining, so I took the metro.', 'Llovía is the line. Cogí is a stop.'],
    ['Mientras Ana cocinaba, yo ___ la mesa.', 'ponía', ['puse', 'pongo', 'ponían'], 'While Ana was cooking, I was setting the table.', 'Two actions that went on at the same time: both are the line.']
  ],
  build: [
    ['It was raining when I left.', 'Llovía cuando salí.', ['llovió', 'salía'], ['Cuando salí llovía.']],
    ['I was tired, so I went home.', 'Estaba cansado, así que fui a casa.', ['estuve', 'iba']],
    ['There were many people at the party.', 'Había mucha gente en la fiesta.', ['habían', 'muchas'], ['En la fiesta había mucha gente.']]
  ],
  listen: [
    ['Estábamos en el parque cuando empezó a llover, así que volvimos a casa.', 'Why did they go home?', 'It started to rain', ['It was late', 'They were hungry']],
    ['De niña iba al cine todos los domingos. Ayer fui con mi hija.', 'When did she go with her daughter?', 'Yesterday', ['Every Sunday', 'As a child']]
  ],
  check: [
    ['Cuando yo ___ a casa, mi compañera cocinaba.', 'llegué', ['llegaba', 'llegó', 'llego'], 'When I got home, my roommate was cooking.'],
    ['Antes yo siempre ___ a las dos. Ahora como a las tres.', 'comía', ['comí', 'como', 'comías'], 'I always used to eat at two. Now I eat at three.'],
    ['Ayer, de repente, ___ a nevar.', 'empezó', ['empezaba', 'empecé', 'empieza'], 'Yesterday it suddenly started to snow.']
  ]
}
];
for (const c of COURSE) {
  const gap = ([q, a, o, en, w]) => ({ q, a, o, en, w });
  c.fill = c.fill.map(gap); c.check = c.check.map(gap);
  c.build = c.build.map(([en, es, x, alt]) => ({ en, es, x, alt }));
  c.listen = c.listen.map(([say, q, a, o]) => ({ say, q, a, o }));
}

/* What makes a lesson stay in the memory: one trick for each station, a hook for each difficult word, a story, and one personal question. */
const TRICK = { // [headline, text, picture]
  hola: ['Adiós = a Dios', '"A Dios" means "to God". Goodbye comes from "God be with you". It is the same idea in the two languages.'],
  nums: ['One is alone: es la una', 'Only one o\'clock uses es. All the other hours are in a group: son las dos, son las tres, son las diez.'],
  cosas: ['Meet Mr. Ma: el problema', 'These words end in -ma, but they use el: el problema, el programa, el sistema, el clima.'],
  ar: ['yO takes -O, tú takes -S, we take -MOS', 'yo hablO, tú hablaS, nosotros hablaMOS. You see these three signs in almost all verbs.'],
  erir: ['We keep the letter', 'With nosotros and vosotros, each verb keeps its own letter: comEr, comEmos, coméis. vivIr, vivImos, vivís.'],
  tener: ['With yo, they GO', 'I GO: tenGO, venGO, salGO, ponGO, haGO. Say them aloud one time, fast.'],
  cambia: ['Boot verbs', 'The forms that change make the shape of a boot. Nosotros and vosotros stay outside the boot, so they do not change.', 'boot'],
  ser: ['Ser is a DOCTOR', '', 'doctor'],
  estar: ['How you feel and where you are: always use the verb estar', 'It is a rhyme. Say it aloud two times.'],
  cual: ['Estar = stay and state', 'Where does it STAY? What STATE is it in? Then use estar. For all other things, use ser. A party does not stay. It happens, so it uses ser.'],
  gusta: ['It disgusts me. It gusts me!', 'In "it disgusts me", the thing does something to me. Gustar is the same, but good. One thing gusts me: me gusta. Many things gust me: me gustan.'],
  dia: ['Two signs, one person', 'The small word and the ending must agree: ME levantO, TE levantaS, NOS levantaMOS.'],
  lola: ['LOLA goes first', 'Lo, la, los and las go before the verb. English says "I pay it". Spanish says "it I pay": la pago.'],
  haz: ['Vin Diesel has ten weapons, eh?', 'Say it fast. You hear the eight short commands: ven, di, sal, haz, ten, ve, pon, sé.'],
  hoy: ['Is the box still open?', 'Today, this week and this year are open boxes: hoy he comido. Yesterday is a closed box. It needs a different tense, the preterite.'],
  pasa: ['The beat is at the END, because the action ENDED', 'Say it aloud: habLÉ, habLÓ. In the present, the beat is at the start: HAblo.'],
  paser: ['A boot now, a slipper in the past', 'Present: pido, pides, pide, piden. That is the boot. Preterite: only él and ellos change: pidió, pidieron. That is a slipper.'],
  fui: ['Too strong for an accent', 'Normal verbs need an accent: hablé, comió. These strong verbs do not: fui, hizo, tuvo, dijo.'],
  era: ['ABBA sang: cantABA', 'They sang for years: cantABA, bailABA. That is the imperfect of all -ar verbs. Most other verbs take -ía.'],
  dos: ['What happened? A stop. What was it like? The line.', 'Ask these two questions for each verb. "The phone rang": it happened. "It was raining": that is what it was like.']
};
const HOOK = {
  hola: 'Say OH-la. The h is silent.', 'adiós': 'A Dios = to God. Goodbye = "God be with you".', 'buenos días': 'A bonus is a good thing: bueno.', 'buenas noches': 'Nocturnal animals wake up at night: noche.', gracias: 'You say grace to give thanks.', 'por favor': 'Do it as a favor.', 'de nada': 'It means "of nothing": it was nothing.', perdona: 'Pardon me.', 'hasta luego': 'Hasta = until. Luego = later.', '¿qué tal?': 'What is the TALe? ¿Qué TAL?', vale: 'Valid! = OK.', 'mucho gusto': 'It means "much pleasure".',
  uno: 'In the card game UNO, you have one card left.', cinco: 'Cinco de Mayo is May 5.', diez: 'Decimal = by ten.', quince: 'A quinceañera is a party for a fifteenth birthday.', veinte: 'The same end as in English: veiNTE, tweNTY.', cincuenta: 'Cinco is five. Cincuenta is five tens.', cien: 'A century has one hundred years.', 'la hora': 'The h is silent, as in hour.', hoy: 'Say OY. "Oy! It is today!"', 'mañana': 'It has two meanings: tomorrow and morning.', 'la semana': 'A SEmana has SEven days.', 'el año': 'An annual party comes each year.',
  'el piso': 'Piso is also "floor": one floor, one home.', 'la casa': 'Mi casa es tu casa.', 'la mesa': 'A mesa is also a mountain with a flat top, like a table.', 'la silla': 'A saddle is a silla for a horse.', 'la cama': 'In your CAMa you are CALM.', 'la puerta': 'An airPORT is the door to a country.', 'la llave': 'Say YAH-beh. "Yeah, baby! I found my key."', 'el libro': 'A library is full of libros.', 'el móvil': 'A mobile phone.', 'la calle': 'You CALL a taxi from the CALLe.', 'la tienda': 'Tienda is also "tent". Old markets had tents.', 'la cocina': 'Cuisine comes from the kitchen.',
  hablar: 'Blah, blah, blah: ha-BLAR.', trabajar: 'Travail is an old word for hard work.', llegar: 'Say yeh-GAR. "Yeah, the GARage! We arrived."', comprar: 'First you COMPARe, then you buy.', buscar: 'You look for the BUS or the CAR.', llevar: 'A LEVer helps you to carry a heavy thing.', necesitar: 'A necessity is a thing that you need.', tomar: 'You drink TOMAto juice.', ayudar: 'First AID is help: AyuDar.', mirar: 'You look at yourself in the MIRror.', esperar: 'Also "to hope". A person with no hope is desperate.',
  comer: 'COME! The food is ready.', beber: 'A beverage is a drink.', leer: 'Legible text is easy to read.', aprender: 'An apprentice learns a job.', correr: 'A courier runs with your letter.', vender: 'A vendor sells.', vivir: 'To survive = to continue to live.', escribir: 'A scribe writes.', abrir: 'An aperture is an opening.', subir: 'A SUBmarine goes down, but SUBir goes up!', compartir: 'Com + PART: each person gets a part.', recibir: 'It has the same root as receive.',
  tener: 'A tenant has an apartment.', ir: 'An itinerary shows where you go.', hacer: 'A FACtory makes things. The old f became h.', salir: 'SALIDA is the sign above each exit.', venir: 'A venue is a place where people come.', poner: 'To postPONe = to put for later.', 'el hambre': 'HAMBre? Eat a HAMBurger.', 'la sed': 'S.E.D. = some extra drink.', 'el sueño': 'Insomnia = no sleep.', 'el frío': 'A reFRIgerator is cold.', 'el calor': 'CALORies are units of heat.', 'los deberes': 'Deber = must. Homework is what you must do.',
  querer: 'A query asks for what you want.', poder: 'You have the POwER: you can.', pensar: 'A PENSive person thinks a lot.', empezar: 'You start with the first PIECE: em-PIECE-ar.', cerrar: 'CERRADO is the sign on a closed store.', dormir: 'You sleep in a DORMitory.', volver: 'A reVOLVing door brings you back.', pedir: 'A petition asks for something.', seguir: 'A SEquel continues the story.', jugar: 'To JUGgle is to play with balls.', entender: 'You atTEND to a person, and you understand.',
  alto: 'ALTitude = how high a place is.', bajo: 'Bajo is also the bass guitar: the low notes.', 'simpático': 'Not "sympathetic". A simpático person is nice.', divertido: 'A diversion is fun.', aburrido: 'The same BURRIto each day is aBURRIdo.', bonito: 'Bon = good. Bonito = good to look at.', feo: 'Say FEH-oh. "Feh! Oh, that is ugly!"', nuevo: 'To renovate = to make new again.', viejo: 'A VEteran has many years: VIEjo.', joven: 'Juvenile = young.',
  'aquí': 'Say ah-KEY. "Ah, the KEY is here!"', 'allí': 'Say ah-YEE. It is there, in the ALLey.', cerca: 'Circa 1900 = near the year 1900.', lejos: 'It is LEagues away: far.', 'a la derecha': 'Derecha and direct are one family: the right hand.', 'a la izquierda': 'izQUIErda: for most people, the left hand is the QUIEt hand.', cansado: 'After a CANCAN dance, you are CANsado.', enfermo: 'An infirmary is for sick people.', contento: 'A CONTENT person is happy.', ocupado: 'Occupied = busy.', abierto: 'ABIERTO is the sign on an open store.', cerrado: 'CERRADO is the sign on a closed store.',
  triste: 'TRISTan and Isolde is a sad story.', listo: 'Your LIST is complete: you are ready.', rico: 'RICh food is delicious.', malo: 'MALware is bad software.', sano: 'Not "sane". Think of SANitary: healthy.', limpio: 'A LIMO is always clean: LIMpiO.', sucio: 'SUshi on the floor is SUcio.', lleno: 'Plenty and lleno are one family: full.', 'vacío': 'A VACant room is empty.', 'el vecino': 'The vicinity is the area near you.', 'la fiesta': 'A fiesta has a feast.',
  'el cine': 'It is short for cinema.', 'el perro': 'Make the RR long, like an angry dog: peRRRo.', 'el gato': 'People from Madrid have a nickname: gatos.', bailar: 'You dance at a BALL or in a BALLet.', cocinar: 'Cuisine: somebody must cook it.', viajar: 'A voyage is a long trip.', 'la playa': 'You PLAY on the PLAYa.', 'el deporte': 'dePORTe, sPORT.', 'el queso': 'A QUESadilla is full of cheese.', 'las gambas': 'Gambas al ajillo is a famous tapa with garlic.', 'el fin de semana': 'Fin = the end. The end of the week.',
  levantarse: 'An eLEVator takes you up.', ducharse: 'A DUCt brings the water to your shower.', vestirse: 'You put on a VEST.', acostarse: 'Costa = side, as in coast. You lie on your side.', desayunar: 'Ayunar = to fast. You break the fast: breakfast!', cenar: 'La Última Cena = The Last Supper.', temprano: 'TEMPo = time. TEMPrano = in good time.', tarde: 'A TARDy person is late.', siempre: 'Semper fi = always loyal.', nunca: 'A NUN says NUNca to a wedding.', primero: 'PRIMary = first.', luego: 'Hasta luego = until later.',
  'la cuenta': 'The waiter counts what you ate.', 'la carta': 'À la CARTe = from the menu.', 'el billete': 'It is also a bank note: a dollar BILL.', 'el vaso': 'Not a vase. You drink from it.', 'el plato': 'PLATo ate from a PLATe.', 'la comida': 'Comer = to eat. Comida = what you eat.', 'el pan': 'The bread is in the PANtry.', 'el pollo': 'Poultry = chicken.', dar: 'To donate = to give.', traer: 'A TRActor brings a heavy thing to you.', pagar: 'PAgar, PAy.', probar: 'A PROBe tests. You test the food.',
  'todo recto': 'A RECTangle has straight lines.', girar: 'To gyrate = to turn.', cruzar: 'Cruz = a cross. You cross the street.', coger: 'It is normal in Spain. In Latin America, say tomar.', 'la esquina': 'es-KEY-na: the corner is the KEY on your map.', 'el semáforo': 'Semaphore = signals with flags or lights.', 'la parada': 'The PARADe stops at the PARADa.', 'la salida': 'SALIDA is the sign above each exit.', 'la entrada': 'It is also a ticket for a show.', 'el plano': 'A PLAN of the city.', perdido: 'PERDition = you are lost.',
  ya: 'YA! "Yeah, it is already done!"', 'todavía no': 'TODAy? TODAvía no: not yet.', 'esta mañana': 'Esta = this. Mañana = morning.', 'alguna vez': 'Vez = time. At some time = ever.', hecho: 'A fact is a thing that is done: un hecho.', visto: 'A VISTa is what you see.', dicho: 'A DICtionary tells you what people say.', escrito: 'The script of a movie is written.', puesto: 'A poster is put on a wall.', vuelto: 'A U-turn brings you back: vUelto.', roto: 'A rupture is a break.',
  ayer: 'A YEaR ago feels like yesterday: aYER.', anoche: 'A + noche = last night.', 'la semana pasada': 'The week that PASsed.', 'el año pasado': 'The year that PASsed.', 'hace dos días': 'It means "it makes two days".', 'el lunes pasado': 'Luna = moon. Lunes = the day of the moon, Monday.', terminar: 'The TERMINAl is the end of the line.', llamar: 'The LLAMA calls you on the phone.', encontrar: 'You encounter it: you find it.', olvidar: 'Oblivion = where forgotten things go.',
  perder: 'Perdido = lost. Perder = to lose.', conocer: 'A connoisseur knows.', romper: 'To interrupt = to break into a conversation.', 'el viaje': 'A voyage is a trip.', 'el retraso': 'RETRo = back. The train is behind the time.', 'el avión': 'AVIation = planes.', 'la maleta': 'The word "mail" first meant a bag.', 'la película': 'A pellicle is a thin skin: a film!', 'la noticia': 'You NOTICe the news.', 'el regalo': 'A REGAL gift is a gift for a king.', juntos: 'At a JUNCtion, the lines come together.',
  fui: 'Say FWEE. "Whee! I went!"', hice: 'Say EE-theh in Spain. "EEsy! I did it."', tuve: 'TUve: I had TWO.', estuve: 'Es + tuve = estuve.', pude: 'I could eat all the PUDding: PUDe.', vine: 'Tarzan came on a VINE.', dije: 'The DJ said it: DiJe.', vi: 'I saw the VIdeo.', di: 'I gave a DIme.', puse: 'I PUt it there: PUse.', traje: 'I brought it on a TRAy.', quise: 'Say KEY-seh. "I wanted the KEYS."',
  'de niño, de niña': 'El Niño = the child.', antes: 'ANTE- = before.', 'todos los días': 'TOTal = all. All the days.', 'a menudo': 'You read the MENU often: a MENUdo.', 'a veces': 'Vez = time. A veces = at times.', mientras: 'MIENtras = MEANwhile.', 'el pueblo': 'PEOPLE live in a PUEBLO.', 'la infancia': 'It is the time when you are an infant or a child.', 'el recuerdo': 'A record keeps a memory.', llover: 'The rain falls OVER you: llOVER.',
  pasar: 'What came to PASs? What happened?', sonar: 'SONAR uses sound.', 'de repente': 'A PENT-up sneeze comes suddenly: de rePENTe.', entonces: 'It hides the word ONCE: once, and then...', 'por eso': 'Por = for. Eso = that. For that reason.', 'una vez': 'Vez = time. One time.', 'cada verano': 'VERano is VERy hot: summer.', 'la historia': 'History and story are one word in Spanish.', 'el ruido': 'A RUDe noise: RUiDo.'
};
/* The story runs in order, one episode in each lesson. t = title, set = the scene in English, l = lines [who, Spanish, English], q = [question, answer, wrong answers]. Each episode uses the grammar of its station. */
const TALE = 'La maleta roja';
const STORY = [
  { t: 'El hombre del sombrero', set: 'You are Alex. You are on the metro with your red suitcase. A man with a hat sits next to you. He has a red suitcase too.',
    l: [['Julián', '¡Buenos días! ¿Qué tal?', 'Good morning! How are you?'], ['Alex', 'Muy bien, gracias. ¿Y tú?', 'Very well, thanks. And you?'], ['Julián', 'Bien. Me llamo Julián. ¿Cómo te llamas?', 'Well. My name is Julián. What is your name?'], ['Alex', 'Me llamo Alex. Mucho gusto.', 'My name is Alex. Nice to meet you.'], ['Julián', 'Vale, Alex. ¡Adiós! ¡Hasta luego!', 'OK, Alex. Goodbye! See you later!'], ['Alex', '¡Perdona, Julián! ¡Mi maleta!', 'Excuse me, Julián! My suitcase!']],
    q: ['What is the problem?', 'Julián has your suitcase', ['Julián does not know your name', 'You are on the wrong train']] },
  { t: 'Tres números', set: 'At home. Your roommate Lucía looks at the suitcase. It has a lock with three numbers.',
    l: [['Lucía', '¿Es tu maleta, Alex?', 'Is it your suitcase, Alex?'], ['Alex', 'No. Es la maleta de Julián.', 'No. It is Julián\'s suitcase.'], ['Lucía', 'Tres números. ¿Uno, dos, tres?', 'Three numbers. One, two, three?'], ['Alex', 'No. ¿Cinco, cinco, cinco?', 'No. Five, five, five?'], ['Lucía', 'No. Un momento… Es la línea dos. Tiene veinte estaciones.', 'No. One moment... It is Line 2. It has twenty stations.'], ['Alex', '¡Dos, dos, cero!', 'Two, two, zero!'], ['', '¡Clic!', 'Click!']],
    q: ['Which number opens the suitcase?', '220', ['123', '555']] },
  { t: 'Una foto vieja', set: 'The suitcase is open.',
    l: [['Lucía', '¿Qué hay en la maleta?', 'What is in the suitcase?'], ['Alex', 'Un mapa, una llave y unos zapatos rojos.', 'A map, a key and some red shoes.'], ['Lucía', 'La llave es muy vieja. ¿Y la foto?', 'The key is very old. And the photo?'], ['Alex', 'Es una chica con los zapatos rojos.', 'It is a girl with the red shoes.'], ['Lucía', '¡La puerta! ¡La calle! Alex, ¡es nuestra casa!', 'The door! The street! Alex, it is our house!']],
    q: ['What is special about the photo?', 'It shows your house', ['It shows Julián', 'It is new']] },
  { t: 'El cartel', set: 'The next morning, in the metro.',
    l: [['', 'Busco a Julián en el metro. Espero y miro.', 'I look for Julián in the metro. I wait and I look.'], ['', 'En la pared hay un cartel viejo con la foto de la chica.', 'On the wall there is an old poster with the photo of the girl.'], ['', '«Busco a esta chica. Necesito hablar con ella. Julián».', '"I am looking for this girl. I need to speak with her. Julián."'], ['Lucía', '¡Julián busca a la chica de la foto!', 'Julián is looking for the girl in the photo!'], ['Alex', 'Y nosotros buscamos a Julián. ¿Me ayudas?', 'And we are looking for Julián. Can you help me?']],
    q: ['What does Julián need?', 'To speak with the girl', ['To buy a ticket', 'To find his key']] },
  { t: 'La vecina', set: 'At home, in the evening.',
    l: [['', 'Lucía y yo vivimos en el primer piso. Doña Carmen vive en el segundo.', 'Lucía and I live on the first floor. Doña Carmen lives on the second.'], ['', 'Abrimos la maleta otra vez. Hay un libro pequeño.', 'We open the suitcase again. There is a small book.'], ['', 'Julián escribe: «Subo al metro cada día. Ella no sube».', 'Julián writes: "I get on the metro each day. She does not get on."'], ['Lucía', '¡Qué triste!', 'How sad!'], ['', 'Doña Carmen sube a casa. Ve la maleta roja… ¡y corre a su piso!', 'Doña Carmen comes up to her home. She sees the red suitcase... and she runs to her apartment!']],
    q: ['What does doña Carmen do when she sees the suitcase?', 'She runs to her apartment', ['She opens it', 'She reads the small book']] },
  { t: 'La llave', set: 'The next day, you knock on her door.',
    l: [['Alex', 'Doña Carmen, tenemos una foto. ¿Quién es esta chica?', 'Doña Carmen, we have a photo. Who is this girl?'], ['Carmen', 'No tengo tiempo. Tengo que salir.', 'I do not have time. I have to go out.'], ['', 'Doña Carmen sale de casa y va al metro.', 'Doña Carmen leaves home and goes to the metro.'], ['Lucía', '¿Qué hacemos?', 'What do we do?'], ['Alex', 'Vamos al metro también.', 'We are going to the metro too.'], ['', 'En Ventas, ella tiene una llave en la mano. ¡Es como la llave de la maleta!', 'At Ventas, she has a key in her hand. It is like the key from the suitcase!']],
    q: ['What does doña Carmen have in her hand?', 'A key', ['A photo', 'A ticket']] },
  { t: 'La puerta', set: '',
    l: [['', 'Vuelvo a casa. Pienso en las dos llaves.', 'I go back home. I think about the two keys.'], ['', 'Cierro la puerta de la calle. Quiero probar la llave de la maleta.', 'I close the street door. I want to try the key from the suitcase.'], ['', '¿Puede abrir esta puerta? ¡Sí, puede!', 'Can it open this door? Yes, it can!'], ['Lucía', 'No entiendo. ¿La chica de la foto vive aquí?', 'I do not understand. Does the girl in the photo live here?'], ['', 'A las once empieza la música en el segundo piso. Doña Carmen no duerme.', 'At eleven, music starts on the second floor. Doña Carmen is not asleep.']],
    q: ['What can the old key open?', 'The door of your house', ['The suitcase', 'The door of a store']] },
  { t: '¿Quién es?', set: 'Your friend Pablo looks at the photo.',
    l: [['', 'Pablo es de Cádiz y es muy divertido.', 'Pablo is from Cádiz, and he is a lot of fun.'], ['Pablo', 'La chica es alta y morena. Doña Carmen es alta también.', 'The girl is tall, with dark hair. Doña Carmen is tall too.'], ['Lucía', '¡Y los ojos son iguales!', 'And the eyes are the same!'], ['Alex', 'Doña Carmen, ¿es usted la chica de la foto?', 'Doña Carmen, are you the girl in the photo?'], ['Carmen', 'Sí, soy yo. Soy Carmen, la bailarina.', 'Yes, it is me. I am Carmen, the dancer.']],
    q: ['Who is the girl in the photo?', 'Doña Carmen', ['Lucía\'s mother', 'Julián\'s sister']] },
  { t: '¿Dónde está Julián?', set: '',
    l: [['', 'Doña Carmen está en nuestra cocina. Está muy nerviosa.', 'Doña Carmen is in our kitchen. She is very nervous.'], ['Carmen', '¡Mis zapatos rojos están aquí! ¡Y están perfectos!', 'My red shoes are here! And they are perfect!'], ['Carmen', '¿Y Julián? ¿Dónde está?', 'And Julián? Where is he?'], ['Alex', 'No está en el metro. Pero en su mapa hay una X.', 'He is not in the metro. But there is an X on his map.'], ['Lucía', 'La X está en el Retiro, cerca del lago.', 'The X is in Retiro Park, near the lake.']],
    q: ['Where is the X on the map?', 'In Retiro Park', ['In your kitchen', 'At the airport']] },
  { t: 'El hombre del lago', set: '',
    l: [['', 'El Retiro es un parque muy grande. Hoy está lleno de gente.', 'Retiro is a very big park. Today it is full of people.'], ['Lucía', 'Un hombre con sombrero está cerca del lago. ¿Es Julián?', 'A man with a hat is near the lake. Is it Julián?'], ['Pablo', 'Está muy tranquilo. No está nervioso ni cansado.', 'He is very calm. He is not nervous or tired.'], ['Alex', 'Pablo… ¡es una estatua!', 'Pablo... it is a statue!'], ['', 'Al lado hay una nota: «Cada día estoy a las cinco en el café de Banco de España. Julián».', 'Next to it there is a note: "Each day I am in the café at Banco de España at five. Julián."']],
    q: ['Why is the man so calm?', 'It is a statue', ['He is asleep', 'He is sick']] },
  { t: 'Chocolate con churros', set: 'The café at Banco de España. It is five o\'clock, but Julián is not there.',
    l: [['Camarero', '¿Julián? Le gusta esta mesa. Y le gustan los churros.', 'Julián? He likes this table. And he likes churros.'], ['Carmen', '¿Le gusta bailar?', 'Does he like to dance?'], ['Camarero', 'No, no le gusta. Pero le encanta la música.', 'No, he does not. But he loves music.'], ['Pablo', 'A mí también me gustan los churros. ¡Cuatro, por favor!', 'I like churros too. Four, please!'], ['Camarero', 'Un momento, señora… ¡Usted es la chica del cartel!', 'One moment, madam... You are the girl in the poster!']],
    q: ['What does Julián not like?', 'To dance', ['Churros', 'Music']] },
  { t: 'Un día con Julián', set: 'The waiter knows Julián well.',
    l: [['Camarero', 'Julián se levanta a las seis. Se ducha y se pone el sombrero.', 'Julián gets up at six. He showers and puts on his hat.'], ['Camarero', 'Primero desayuna aquí, y luego viaja en metro hasta la noche.', 'First he has breakfast here, and then he travels by metro until the night.'], ['Carmen', '¿Siempre?', 'Always?'], ['Camarero', 'Siempre. Nunca se acuesta antes de las doce.', 'Always. He never goes to bed before twelve.'], ['Camarero', 'Vive en Sol, encima de la pastelería.', 'He lives at Sol, above the cake shop.']],
    q: ['Where does Julián have breakfast?', 'In this café', ['At home', 'On the metro']] },
  { t: 'La nota', set: 'At Sol, a neighbor of Julián opens the door.',
    l: [['Vecina', '¿Julián? Lo conozco, pero no está en casa.', 'Julián? I know him, but he is not at home.'], ['Vecina', 'Busca su maleta. ¡La busca por todo Madrid!', 'He is looking for his suitcase. He is looking for it all over Madrid!'], ['Alex', '¡La tengo yo! ¿Le puede dar esta nota, por favor?', 'I have it! Can you give him this note, please?'], ['', '«Julián, tengo tu maleta. Te espero en Ópera a las ocho. Alex».', '"Julián, I have your suitcase. I will wait for you at Ópera at eight. Alex."'], ['Carmen', '¿Y mis zapatos? Los necesito esta noche.', 'And my shoes? I need them tonight.']],
    q: ['What is Julián looking for?', 'His suitcase', ['His shoes', 'His hat']] },
  { t: 'En la puerta del teatro', set: 'It is eight o\'clock. Julián calls you.',
    l: [['Julián', 'Sal del metro y cruza la plaza.', 'Come out of the metro and cross the square.'], ['Julián', 'Gira a la derecha y espera en la puerta del teatro.', 'Turn right and wait at the door of the theater.'], ['', 'Julián llega. Mira la maleta… y mira a doña Carmen.', 'Julián arrives. He looks at the suitcase... and he looks at doña Carmen.'], ['Lucía', '¡Julián, di algo!', 'Julián, say something!'], ['', 'Pero Julián no habla. ¡Corre al metro!', 'But Julián does not speak. He runs to the metro!']],
    q: ['What does Julián do when he sees Carmen?', 'He runs to the metro', ['He takes the suitcase', 'He says hello']] },
  { t: 'El sombrero', set: '',
    l: [['Pablo', 'Hoy hemos encontrado a Julián… ¡y lo hemos perdido!', 'Today we have found Julián... and we have lost him!'], ['', 'Doña Carmen no ha dicho nada. Solo ha comido tres churros.', 'Doña Carmen has not said anything. She has only eaten three churros.'], ['Lucía', '¡Mira! He visto su sombrero en un banco.', 'Look! I have seen his hat on a bench.'], ['', 'Dentro, Julián ha escrito: «He vuelto al principio».', 'Inside, Julián has written: "I have gone back to the beginning."'], ['Alex', '¿Al principio? ¿Qué principio?', 'To the beginning? What beginning?']],
    q: ['What has Lucía seen?', 'Julián\'s hat', ['Julián\'s house', 'The red suitcase']] },
  { t: 'El principio', set: '',
    l: [['', 'Ayer hablé con doña Carmen. Ella miró la foto y empezó a hablar.', 'Yesterday I spoke with doña Carmen. She looked at the photo and started to talk.'], ['Carmen', 'Hace cincuenta años trabajé en el teatro.', 'Fifty years ago I worked at the theater.'], ['Carmen', 'Una noche terminé tarde y tomé el metro.', 'One night I finished late, and I took the metro.'], ['Carmen', 'Un chico del metro me ayudó con la maleta. Hablamos veinte minutos.', 'A young man from the metro helped me with the suitcase. We talked for twenty minutes.'], ['Carmen', 'Llegó mi estación, bajé del tren… ¡y olvidé la maleta!', 'My station came, I got off the train... and I forgot the suitcase!']],
    q: ['Who helped Carmen with the suitcase?', 'A young man from the metro', ['A dancer from the theater', 'Her neighbor']] },
  { t: 'Cien carteles', set: '',
    l: [['Carmen', 'Corrí, pero el tren salió sin mí.', 'I ran, but the train left without me.'], ['Carmen', 'Perdí los zapatos, la llave… y al chico del metro.', 'I lost the shoes, the key... and the young man from the metro.'], ['Alex', 'Él escribió cien carteles. ¿No los leyó?', 'He wrote a hundred posters. Did you not read them?'], ['Carmen', 'No. Al día siguiente salí de España. Viví diez años en París.', 'No. The next day I left Spain. I lived in Paris for ten years.'], ['Lucía', '¿Y ahora, doña Carmen?', 'And now, doña Carmen?'], ['Carmen', 'Ahora quiero mis zapatos… y a ese chico.', 'Now I want my shoes... and that young man.']],
    q: ['Why did Carmen not read the posters?', 'She left Spain', ['She lost her glasses', 'She did not like Julián']] },
  { t: 'Flores', set: '',
    l: [['', 'Ayer fuimos a Quevedo con el sombrero de Julián.', 'Yesterday we went to Quevedo with Julián\'s hat.'], ['Mujer', 'Julián estuvo aquí anoche. Trajo flores.', 'Julián was here last night. He brought flowers.'], ['Alex', '¿Qué dijo?', 'What did he say?'], ['Mujer', 'Dijo: «La vi por primera vez en Cuatro Caminos. Allí la espero».', 'He said: "I saw her for the first time in Cuatro Caminos. I am waiting for her there."'], ['', 'Doña Carmen no dijo nada. Se puso los zapatos rojos.', 'Doña Carmen did not say anything. She put on the red shoes.']],
    q: ['Where is Julián waiting for Carmen?', 'In Cuatro Caminos', ['In Quevedo', 'In the theater']] },
  { t: 'Buenas noches', set: '',
    l: [['', 'En el tren, doña Carmen miraba la foto y hablaba.', 'On the train, doña Carmen was looking at the photo and talking.'], ['Carmen', 'Yo era joven. Vivía en la misma casa y bailaba todas las noches.', 'I was young. I lived in the same house, and I danced every night.'], ['Carmen', 'Julián trabajaba en el metro. Siempre llevaba un sombrero.', 'Julián worked in the metro. He always wore a hat.'], ['Carmen', 'Cada noche decía «buenas noches», y yo no contestaba.', 'Every night he said "good night", and I did not answer.'], ['Lucía', '¿Por qué?', 'Why?'], ['Carmen', 'Porque tenía miedo… de perder el tren.', 'Because I was afraid... of missing the train.']],
    q: ['What did Julián say every night?', '"Good night"', ['"See you tomorrow"', '"Excuse me"']] },
  { t: 'El retraso', set: '',
    l: [['', 'Eran las ocho y llovía cuando llegamos a Cuatro Caminos.', 'It was eight and it was raining when we arrived at Cuatro Caminos.'], ['', 'Un hombre sin sombrero esperaba con flores. De repente, vio los zapatos rojos.', 'A man without a hat was waiting with flowers. Suddenly, he saw the red shoes.'], ['Carmen', 'Buenas noches. Olvidé mi maleta en su tren.', 'Good evening. I forgot my suitcase on your train.'], ['Julián', 'Buenas noches. Perdone el retraso… de cincuenta años.', 'Good evening. Sorry for the delay... of fifty years.'], ['', 'Doña Carmen bailó mientras todos miraban.', 'Doña Carmen danced while everyone was watching.'], ['Alex', 'Julián, ¿y mi maleta?', 'Julián, and my suitcase?'], ['Julián', '¡Ay! ¡La olvidé en el metro!', 'Oh no! I forgot it on the metro!']],
    q: ['Where is your suitcase now?', 'On the metro', ['At Julián\'s home', 'In the theater']] }
];
/* One question about your own life for each station: [question, English, example answer, English] */
const YOU = {
  hola: ['¡Hola! ¿Cómo te llamas? ¿Qué tal?', 'Hi! What is your name? How are you?', 'Hola, me llamo Alex. Muy bien, gracias.', 'Hi, my name is Alex. Very well, thanks.'],
  nums: ['¿Qué hora es? ¿A qué hora es tu primera clase?', 'What time is it? At what time is your first class?', 'Son las diez. Mi clase es a las nueve.', 'It is ten. My class is at nine.'],
  cosas: ['¿Qué hay en tu habitación? Di tres cosas.', 'What is in your room? Say three things.', 'Una cama, una mesa y un mapa.', 'A bed, a table and a map.'],
  ar: ['¿Qué estudias? ¿Trabajas también?', 'What do you study? Do you work too?', 'Estudio historia y trabajo en un bar.', 'I study history, and I work in a bar.'],
  erir: ['¿Dónde vives? ¿Qué comes por la mañana?', 'Where do you live? What do you eat in the morning?', 'Vivo en un piso pequeño. Como pan y fruta.', 'I live in a small apartment. I eat bread and fruit.'],
  tener: ['¿Cuántos años tienes? ¿Qué vas a hacer mañana?', 'How old are you? What are you going to do tomorrow?', 'Tengo veinte años. Mañana voy a estudiar.', 'I am twenty. Tomorrow I am going to study.'],
  cambia: ['¿Qué quieres hacer en Madrid?', 'What do you want to do in Madrid?', 'Quiero ver el Prado y comer churros.', 'I want to see the Prado and eat churros.'],
  ser: ['¿De dónde eres? ¿Cómo eres?', 'Where are you from? What are you like?', 'Soy de Chicago. Soy una persona divertida.', 'I am from Chicago. I am a fun person.'],
  estar: ['¿Dónde estás ahora? ¿Cómo estás?', 'Where are you now? How are you?', 'Estoy en casa. Estoy muy bien.', 'I am at home. I am very well.'],
  cual: ['¿Cómo es tu mejor amigo o amiga? ¿Dónde está ahora?', 'What is your best friend like? Where is he or she now?', 'Es alta y simpática. Está en la universidad.', 'She is tall and nice. She is at the university.'],
  gusta: ['¿Qué te gusta hacer el fin de semana?', 'What do you like to do on the weekend?', 'Me gusta cocinar y me encanta bailar.', 'I like to cook, and I love to dance.'],
  dia: ['¿A qué hora te levantas? ¿Y a qué hora te acuestas?', 'At what time do you get up? And at what time do you go to bed?', 'Me levanto a las ocho y me acuesto a las doce.', 'I get up at eight, and I go to bed at twelve.'],
  lola: ['El café, ¿cómo lo quieres? Y la cuenta, ¿la pagas tú?', 'The coffee, how do you want it? And the check, do you pay it?', 'Lo quiero con leche. Sí, la pago yo.', 'I want it with milk. Yes, I pay it.'],
  haz: ['Estoy en tu calle y quiero un café. ¿Qué hago?', 'I am on your street and I want a coffee. What do I do?', 'Sigue todo recto y gira a la derecha.', 'Go straight ahead and turn right.'],
  hoy: ['¿Qué has hecho hoy?', 'What have you done today?', 'Hoy he estudiado español y he comido con un amigo.', 'Today I have studied Spanish, and I have eaten with a friend.'],
  pasa: ['¿Qué cenaste anoche? ¿Con quién hablaste?', 'What did you have for dinner last night? Who did you talk with?', 'Cené una pizza y hablé con mi madre.', 'I had a pizza for dinner, and I talked with my mother.'],
  paser: ['¿Qué comiste ayer? ¿A qué hora saliste de casa?', 'What did you eat yesterday? At what time did you leave home?', 'Comí pollo. Salí de casa a las nueve.', 'I ate chicken. I left home at nine.'],
  fui: ['¿Adónde fuiste el fin de semana pasado? ¿Qué hiciste?', 'Where did you go last weekend? What did you do?', 'Fui al cine con unos amigos. Vi una película muy buena.', 'I went to the movies with some friends. I saw a very good movie.'],
  era: ['En tu infancia, ¿dónde vivías? ¿Qué hacías en verano?', 'In your childhood, where did you live? What did you do in summer?', 'Vivía en una casa con jardín. En verano iba a la playa.', 'I lived in a house with a garden. In summer I used to go to the beach.'],
  dos: ['¿Qué hacías anoche cuando alguien te llamó?', 'What were you doing last night when somebody called you?', 'Cenaba en casa cuando mi hermana me llamó.', 'I was having dinner at home when my sister called me.']
};

/* Verbs. Regular forms are computed; only the irregular ones are listed. */
const VERBS = {
  hablar: 'to speak', trabajar: 'to work', estudiar: 'to study', llegar: 'to arrive', comprar: 'to buy', buscar: 'to look for', llevar: 'to wear, to carry', necesitar: 'to need', tomar: 'to take, to drink', ayudar: 'to help', mirar: 'to look at', esperar: 'to wait for',
  comer: 'to eat', beber: 'to drink', leer: 'to read', aprender: 'to learn', correr: 'to run', vender: 'to sell', vivir: 'to live', escribir: 'to write', abrir: 'to open', subir: 'to go up', compartir: 'to share', recibir: 'to receive',
  tener: 'to have', ir: 'to go', hacer: 'to do, to make', salir: 'to go out', venir: 'to come', poner: 'to put',
  querer: 'to want', poder: 'can', pensar: 'to think', empezar: 'to start', cerrar: 'to close', preferir: 'to prefer', dormir: 'to sleep', volver: 'to go back', pedir: 'to order, to ask for', seguir: 'to continue', jugar: 'to play', entender: 'to understand',
  ser: 'to be', estar: 'to be', levantarse: 'to get up', ducharse: 'to shower', vestirse: 'to get dressed', acostarse: 'to go to bed',
  girar: 'to turn', cruzar: 'to cross', decir: 'to say', coger: 'to take, to catch', ver: 'to see',
  visitar: 'to visit', cenar: 'to have dinner', llamar: 'to call', pagar: 'to pay', perder: 'to lose, to miss', conocer: 'to meet, to know', dar: 'to give'
};
const TENSES = { pres: 'present', pret: 'preterite', impf: 'imperfect', perf: 'present perfect', imp: 'command' };
const PERSONS = ['yo', 'tú', 'ella', 'nosotros', 'vosotros', 'ellos'];

const { conj, slips } = (() => {
  const W = s => s.split(' ');
  const PRES = {
    ser: W('soy eres es somos sois son'), estar: W('estoy estás está estamos estáis están'), ir: W('voy vas va vamos vais van'),
    tener: W('tengo tienes tiene tenemos tenéis tienen'), venir: W('vengo vienes viene venimos venís vienen'), decir: W('digo dices dice decimos decís dicen'),
    ver: W('veo ves ve vemos veis ven'), dar: W('doy das da damos dais dan'), haber: W('he has ha hemos habéis han'),
    seguir: W('sigo sigues sigue seguimos seguís siguen')
  };
  const YO = { hacer: 'hago', salir: 'salgo', poner: 'pongo', conocer: 'conozco', coger: 'cojo' };
  const STEM = { // the vowel changes in yo, tú, ella, ellos
    querer: 'quier', poder: 'pued', pedir: 'pid', acostar: 'acuest', vestir: 'vist', jugar: 'jueg', dormir: 'duerm', empezar: 'empiez', cerrar: 'cierr',
    volver: 'vuelv', pensar: 'piens', preferir: 'prefier', entender: 'entiend', perder: 'pierd'
  };
  const LOW = { dormir: 'durm', pedir: 'pid', vestir: 'vist', preferir: 'prefir', seguir: 'sigu' }; // preterite of ella, ellos
  const STRONG = { tener: 'tuv', estar: 'estuv', poder: 'pud', poner: 'pus', hacer: 'hic', querer: 'quis', venir: 'vin', decir: 'dij' };
  const PART = { hacer: 'hecho', ver: 'visto', escribir: 'escrito', decir: 'dicho', poner: 'puesto', volver: 'vuelto', abrir: 'abierto', leer: 'leído' };
  const IMP = { venir: 'ven', tener: 'ten', poner: 'pon', salir: 'sal', hacer: 'haz', decir: 'di', ir: 've', ser: 'sé' };
  const NOW = { ar: W('o as a amos áis an'), er: W('o es e emos éis en'), ir: W('o es e imos ís en') };
  const PAST = { ar: W('é aste ó amos asteis aron'), er: W('í iste ió imos isteis ieron') };
  const done = v => v.slice(0, -2) + (v.endsWith('ar') ? 'ado' : 'ido');
  const T = {
    pres: v => PRES[v] || NOW[v.slice(-2)].map((x, i) => i === 0 && YO[v] || (STEM[v] && ![3, 4].includes(i) ? STEM[v] : v.slice(0, -2)) + x),
    pret: v => {
      if (v === 'ser' || v === 'ir') return W('fui fuiste fue fuimos fuisteis fueron');
      if (v === 'dar') return W('di diste dio dimos disteis dieron');
      if (v === 'ver') return W('vi viste vio vimos visteis vieron');
      if (v === 'leer') return W('leí leíste leyó leímos leísteis leyeron');
      const S = STRONG[v], r = v.slice(0, -2);
      if (S) return W('e iste o imos isteis ieron').map((x, i) => v === 'hacer' && i === 2 ? 'hizo' : S + (S === 'dij' && i === 5 ? 'eron' : x));
      if (!v.endsWith('ar')) return PAST.er.map((x, i) => (LOW[v] && [2, 5].includes(i) ? LOW[v] : r) + x);
      const yo = r.endsWith('c') ? r.slice(0, -1) + 'qu' : r.endsWith('g') ? r + 'u' : r.endsWith('z') ? r.slice(0, -1) + 'c' : r;
      return PAST.ar.map((x, i) => (i ? r : yo) + x);
    },
    impf: v => v === 'ser' ? W('era eras era éramos erais eran') : v === 'ir' ? W('iba ibas iba íbamos ibais iban') : v === 'ver' ? W('veía veías veía veíamos veíais veían')
      : (v.endsWith('ar') ? W('aba abas aba ábamos abais aban') : W('ía ías ía íamos íais ían')).map(x => v.slice(0, -2) + x),
    perf: v => PRES.haber.map(h => h + ' ' + (PART[v] || done(v))),
    imp: v => [null, IMP[v] || T.pres(v)[2]]
  };
  const both = f => (verb, ...a) => { const re = verb.endsWith('se'), x = f(re ? verb.slice(0, -2) : verb, ...a); return re ? x.map((y, i) => y && ['me', 'te', 'se', 'nos', 'os', 'se'][i] + ' ' + y) : x; };
  return {
    conj: both((v, t) => T[t](v)),
    // the forms that you get if you treat an irregular verb as a regular one: these are the useful wrong answers
    slips: both((v, t) => {
      const r = v.slice(0, -2), k = v.slice(-2);
      if (r.length < 2 || v === 'estar' || v === 'leer') return [];
      return t === 'pres' ? NOW[k].map(x => r + x) : t === 'pret' ? PAST[k === 'ar' ? 'ar' : 'er'].map(x => r + x) : t === 'perf' ? PRES.haber.map(h => h + ' ' + done(v)) : t === 'imp' ? [null, T.pres(v)[2]] : [];
    })
  };
})();

if (typeof module !== 'undefined') module.exports = { UNITS, COURSE, VERBS, TENSES, PERSONS, conj, slips, TRICK, HOOK, TALE, STORY, YOU };
