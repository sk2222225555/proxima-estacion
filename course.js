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

/* The lessons. Each lesson is a list of screens, in this order:
   scene: two people talk. class: the lecture of the professor. Then you try it:
   parts: take a sentence apart. dial: change one thing and look. ask: a person asks. sum: say the reasons.
   People: T = the professor, A = you, V = Emma from your class, L = Lucía, P = Pablo, W = the waiter, C = Carmen.
   *x* marks Spanish in English text, and the important letters in Spanish text. _x_ is a strong English word. ~x~ is a hidden word on the board. */
const HOURS = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
const SETS = [['A'], ['P'], ['V'], ['A', 'P'], ['P', 'L'], ['V', 'W']]; // the people for I, you, she, we, you all, they
const en6 = (i, base, s = base, set) => (i === 2 ? set?.[0] === 'W' ? 'he ' : 'she ' : ['I ', 'you ', '', 'we ', 'you all ', 'they '][i]) + (i === 2 ? s : base);
const Up = t => t.replace(/[a-záéíóúñ]/i, c => c.toUpperCase());
const red = (form, root) => form.startsWith(root) ? root + '*' + form.slice(root.length) + '*' : '*' + form + '*'; // the ending in color
const WHY = {
  hola: [
    { scene: [['T', '¡Buenos días! Me llamo Elena.', 'Good morning! My name is Elena.', 'yes'], ['A', 'Hola. Me llamo Alex.', 'Hello. My name is Alex.'], ['T', 'Mucho gusto, Alex.', 'Nice to meet you, Alex.', 'yes'], ['A', '', 'Why *buenos días*, but *buenas tardes*? And why *me llamo*?', 'ask']] },
    { class: [
      ['T!', 'Welcome to class! You can call me *profe*. We start with the first words of each day. Look at the sun. In the morning we say *buenos días*.', [['sky', 0], 'Buenos días. | Good morning.']],
      ['T', 'Now, one word at a time. *Buenos* is "good". *Días* is "days". So we really say "good days".', ['*Buenos días.*', 'buenos → good', 'días → days']],
      ['V?', 'Good days? Why so many days? It is only one morning.'],
      ['T!', 'Good question! It is an old wish. People said: "God give you good days". Today we say only the start of it. But the wish is still for many good days.', ['Buenos días ~os dé Dios~. | God give you good days.']],
      ['T', 'Now it is the afternoon. We say *buenas tardes*. Look at the first word. It changed: *buenos, buenas*.', [['sky', 1], 'Buen*as* tardes. | Good afternoon.']],
      ['A?', 'Why does it change? The idea is the same: good.'],
      ['T', 'Because each Spanish noun has a gender. It is a type of word, not a man or a woman. *Día* is masculine. *Tarde* and *noche* are feminine. The word for "good" must copy its noun.', ['el día → buen*os* días', 'la tarde → buen*as* tardes', 'la noche → buen*as* noches']],
      ['T?', 'Try it. *Suerte* means "luck", and it is feminine: *la suerte*. How do you wish a friend good luck?', undefined, [
        ['*¡Buena suerte!*', 'Yes! *Suerte* is feminine, so "good" copies it: *buena*. You made that sentence alone.'],
        ['*¡Bueno suerte!*', 'Look at the noun: *la suerte*. It is feminine. Does "good" copy it?']], ['+', 'la suerte → buen*a* suerte']],
      ['T', 'Next, your name. *Me llamo Alex.* The verb *llamar* is "to call". So you really say: "I call myself Alex".', ['Me llam*o* Alex. | I call myself Alex.', 'me → myself', 'llam*o* → I call']],
      ['V?', 'And where is the word "I"?'],
      ['T!', 'It hides in the last letter! The *-o* of *llamo* says "I". The *-as* of *llamas* says "you". So Spanish does not need a word for "I". The ending does the work.', ['me llam*o* → I', 'te llam*as* → you', 'se llam*a* → he, she']],
      ['T?', 'You meet a new person. You want to know the name. What do you ask?', undefined, [
        ['*¿Cómo te llamas?*', 'Correct. "How do you call yourself?" *Te* and *-as* are two signs for the same person: you.'],
        ['*¿Cómo me llamo?*', 'That asks "What is _my_ name?" The other person will look at you strangely!']]],
      ['T', 'Last, two small answers. *De nada* means "of nothing": your thanks are for nothing big. And *hasta luego* means "until later": we stop now, until the next time.', ['de nada → of nothing', 'hasta luego → until later']],
      ['T!', 'Write this down. "Good" copies its noun. And the end of the verb shows the person. Now it is your turn.', ['# Write this down', 'día → buen*os* días', 'tarde, noche → buen*as*', 'I → me llam*o*', 'you → te llam*as*']]
    ] },
    { dial: [['It is', ['morning', 'afternoon', 'night']]], at: [0],
      show: a => [['Buen*os* días.', 'Buen*as* tardes.', 'Buen*as* noches.'][a], ['Good morning.', 'Good afternoon.', 'Good evening. Good night.'][a], ['sky', a]],
      goals: [
        ['It is three in the afternoon. Say hello.', [1], '*Tarde* is feminine, so "good" copies it: *buenas*.', 'Watch the last letters of "good".'],
        ['Now it is eleven at night.', [2], '*Noche* is feminine too: *buenas*. This is a hello and also a goodbye.', 'Does *buenas* change now?'],
        ['The next day, at nine. You see Carmen.', [0], '*Día* ends in *-a*, but it is masculine. So: *buenos días*.', 'Go back to the sun.']
      ] },
    { ask: 'It is ten at night. You meet me on the street. What do you say?', who: 'L', o: [
      ['*¡Buenas noches!*', 'In English, "good night" is only a goodbye. In Spanish, it is also a hello.', '¡Buenas noches!'],
      ['*¡Buenos noches!*', '*Noche* is feminine. "Good" must copy it: *buenas*.'],
      ['*¡Buenas tardes!*', 'That is good until it is dark. Now it is night.']] },
    { dial: [['Who?', ['I', 'you', 'she']]], at: [1],
      show: a => [['*Me* llam*o* Alex.', '¿Cómo *te* llam*as*?', '*Se* llam*a* Lucía.'][a], ['My name is Alex.', 'What is your name?', 'Her name is Lucía.'][a], ['people', [['A', 'P', 'L'][a], 'yes']]],
      goals: [
        ['Say your own name.', [0], 'Two signs for "I": *me* at the start, and *-o* at the end. They always go together.', 'Look for two red signs.'],
        ['Now tell me the name of your roommate.', [2], 'Two signs for "she": *se* and *-a*. You call yourself, and she calls herself.', 'Which two signs change?']
      ] },
    { ask: 'Thank you for the coffee! *¡Gracias!*', who: 'P', o: [
      ['*De nada.*', '"Of nothing". It was no problem for you.', 'De nada.'],
      ['*Por favor.*', 'That is "please". You say it when you want something.'],
      ['*Vale, adiós.*', 'That is "OK, goodbye". Pablo only said "thank you"!']] },
    { sum: [
      ['Why *buenos días*, but *buenas noches*?', '*Día* is masculine, and *noche* is feminine. "Good" copies the noun.'],
      ['Why "days", and not "day"?', 'It is an old wish: many good days for you.'],
      ['Where is the "I" in *me llamo*?', 'In the *-o*. The end of the verb shows the person.'],
      ['What does *hasta luego* really say?', '"Until later". *Hasta* is "until".']] }
  ],

  nums: [
    { scene: [['L', '¿Qué hora es?', 'What time is it?', 'ask'], ['A', 'Es la una.', 'It is one o’clock.'], ['L', '¡No! Son las dos y media.', 'No! It is half past two.', 'wow'], ['A', '', 'First *es la*, then *son las*? And why *media*?', 'ask']] },
    { class: [
      ['T', 'Good morning, class. Today we learn to tell the time. Look at the clock. It is eight o’clock. We say *son las ocho*.', [['clock', 8, 0], 'Son las ocho. | It is eight o’clock.']],
      ['T', 'Now, one word at a time. *Son* means "they are". *Las* means "the". *Ocho* is "eight". So we really say "they are the eight".', ['*Son las ocho.*', 'son → they are', 'las → the', 'ocho → eight']],
      ['V?', 'They are the eight? The eight what?'],
      ['T!', 'Very good question. The eight hours! The word *horas* is hidden. We do not say it, but it controls the full sentence.', ['Son las ocho ~horas~. | They are the eight hours.']],
      ['T', 'Look. Eight hours are many, so the verb is *son*. And *hora* is a feminine word. So "the" is *las*, and not *los*.', ['+', 'many → *son*', 'many, feminine → *las*']],
      ['T?', 'Now think. At one o’clock, there is only one hour. What do we say?', undefined, [
        ['*Es la una.*', 'Correct. One hour is one thing. So all the words change to one: *es la una*.'],
        ['*Son las una.*', 'Not quite. *Son* means "they are". Is one hour a "they"?']], [['clock', 1, 0], '*Es la* una ~hora~. | It is the one hour.']],
      ['T', 'Now the minutes. Spanish adds them with *y*, "and". Half past eight is "eight and a half": *las ocho y media*.', [['clock', 8, 30], 'Son las ocho *y media*. | eight and a half']],
      ['A?', 'But why *media*? Why not *medio*?'],
      ['T', 'Because *media* describes the hidden word. It is half of an *hora*. *Hora* is feminine, so the word that describes it is feminine too.', ['media ~hora~ | half of an hour', 'hor*a* → medi*a*']],
      ['V?', 'Then why is a quarter *cuarto*, with an *o*?'],
      ['T', '*Cuarto* does not describe a word. It is a noun: *un cuarto*, a quarter. It is a thing, like a quarter of a pizza. A noun has its own gender, and it never copies.', ['Son las ocho *y cuarto*. | eight and a quarter', 'media → describes, so it copies', 'cuarto → a noun, so it stays']],
      ['T?', 'One more. The clock shows 2:45. Spanish looks at the next hour, three. Then it takes a quarter away. What do we say?', [['clock', 2, 45]], [
        ['*Son las tres menos cuarto.*', 'Yes! Three hours minus a quarter. *Menos* means "minus".'],
        ['*Son las dos y cuarto.*', 'That is 2:15: two and a quarter. We need a quarter _before_ three.']], ['+', 'Son las tres *menos cuarto*. | three minus a quarter']],
      ['T!', 'Write this down. The word *horas* is hidden. *Media* copies it. *Cuarto* never changes. Now it is your turn.', ['# Write this down', '1 hour → *es la*', '2 or more → *son las*', 'half → *media*', 'a quarter → *cuarto*']]
    ] },
    { dial: [['Hour', ['1', '2', '8']], ['Minutes', ['0', '+ 15', '+ 30', '− 15']]], at: [2, 0],
      show: (a, b) => { const h = [1, 2, 8][a], n = ['one', 'two', 'eight'][a]; return [`${h === 1 ? '*Es la*' : '*Son las*'} ${HOURS[h]}${['', ' y *cuarto*', ' y *media*', ' *menos cuarto*'][b]}.`, `It is ${[`${n} o’clock`, `quarter past ${n}`, `half past ${n}`, `quarter to ${n}`][b]}.`, ['clock', b === 3 ? h - 1 : h, [0, 15, 30, 45][b]]]; },
      goals: [
        ['Set the clock to one o’clock.', [0, 0], 'One hour is only one. So all the words change to one: *es la una*.', 'What happens to *son las*?'],
        ['Now make it half past one.', [0, 2], '*Media* is half of an *hora*. *Hora* is feminine, so *media* ends in *-a*.', 'Watch the last letter.'],
        ['Change it to a quarter past one.', [0, 1], '*Cuarto* is a noun, a quarter. It does not copy *hora*.', 'Does it end in *-a* now?'],
        ['Make it a quarter to two.', [1, 3], '*Menos* is "minus". Two hours minus a quarter. So the clock shows 1:45.', 'Think: two, minus a quarter.']
      ] },
    { ask: 'My watch shows 1:15. How do I say it?', who: 'L', o: [
      ['*Es la una y cuarto.*', 'One hour: *es la*. And *cuarto* never changes.', 'Es la una y cuarto.'],
      ['*Es la una y cuarta.*', '*Cuarta* means "fourth". Here you need the noun, a quarter: *cuarto*.'],
      ['*Son las una y cuarto.*', 'One hour is alone. *Son las* is for two hours or more.']] },
    { ask: 'So why is it *media*, but *cuarto*?', who: 'P', o: [
      ['*Media* describes *hora*. *Cuarto* is a noun.', 'A word that describes must copy the gender: *media hora*. A noun has its own gender: *un cuarto*.'],
      ['*Cuarto* is for men.', 'Gender is about words, not about people. An hour is not a woman.'],
      ['A half is more than a quarter.', 'The size is not important. Look for the hidden word: *hora*.']] },
    { dial: [['Tens', ['20', '30', '40']], ['Units', ['1', '2', '5']]], at: [1, 0],
      show: (a, b) => { const n = [20, 30, 40][a] + [1, 2, 5][b]; return [a ? `${['', 'treinta', 'cuarenta'][a]} *y* ${['uno', 'dos', 'cinco'][b]}` : `veint*i*${['uno', 'dós', 'cinco'][b]}`, `${['twenty', 'thirty', 'forty'][a]}-${['one', 'two', 'five'][b]}`, ['big', n]]; },
      goals: [
        ['Make the number 42.', [2, 1], 'Forty and two. Spanish adds the parts with *y*.', 'Look for the small word in the middle.'],
        ['Now make 22.', [0, 1], 'It was *veinte y dos*. People said it fast, and it became one word: *veintidós*. From 16 to 29, all the numbers are one word.', 'Where is the *y* now?']
      ] },
    { ask: 'The class is at one. What do I say?', who: 'V', o: [
      ['*La clase es a la una.*', '*A* means "at". The rest is the same: one hour, so *la una*. And for eight: *a las ocho*.', 'La clase es a la una.'],
      ['*La clase es a las una.*', '*Las* is for many hours. One o’clock is one hour.'],
      ['*La clase es la una.*', 'That says "The class is one o’clock". You need "at": *a*.']] },
    { sum: [
      ['Why *son las ocho*, but *es la una*?', 'The word *horas* is hidden. Eight hours are many: *son las*. One hour is one: *es la*.'],
      ['Why *media*, with *-a*?', 'It describes *hora*, and *hora* is feminine.'],
      ['Why *cuarto*, with *-o*?', 'It is a noun: *un cuarto*. A noun does not copy other words.'],
      ['Why *treinta y uno*, but *veintiuno*?', 'It is the same sum. People said *veinte y uno* fast, and it became one word.']] }
  ],

  cosas: [
    { scene: [['L', '¿Dónde está la llave?', 'Where is the key?', 'ask'], ['A', 'Está en la mesa, con el móvil.', 'It is on the table, with the phone.'], ['L', '¡No! Es una llave vieja.', 'No! That is an old key.', 'no'], ['A', '', 'Why is a key *la*, but a phone *el*? And why *vieja*, with *-a*?', 'ask']] },
    { class: [
      ['T', 'Look at two things: a book and a table. In English, both are "the". In Spanish, we say *el libro*, but *la mesa*.', [['row', 'book', 'table'], '*el* libro, *la* mesa']],
      ['A?', 'Is a table a woman? Why is it *la*?'],
      ['T!', 'No! Do not think of men and women. Think of two families of words. Each Spanish noun lives in the *el* family or in the *la* family.', ['el libro ; la mesa', 'el piso ; la casa', 'el móvil ; la calle']],
      ['V?', 'But why do we need two families?'],
      ['T', 'Because the family holds the sentence together. All the words that belong to the noun wear the same colors, like a team. So you always hear which words go together.', ['*la* mes*a* blanc*a* | the white table', '*el* libr*o* blanc*o* | the white book']],
      ['T?', 'Now there are many tables. The full team changes again. How do you say "the white tables"?', undefined, [
        ['*las mesas blancas*', 'Yes. The idea is "more than one", and each word shows it with an *s*.'],
        ['*la mesas blanca*', 'The team must agree. *Mesas* is plural. So the other words need an *s* too.']], ['+', 'la*s* mesa*s* blanca*s* | the white tables']],
      ['T', 'And *el*? In the plural, it becomes *los*: *los libros blancos*. *Un* and *una* are "a", and they follow the same families.', ['*el* libro ; *los* libros', '*la* mesa ; *las* mesas', '*un* libro ; *una* mesa']],
      ['A?', 'How do I know the family of a new word?'],
      ['T', 'Look at the last letter. Most words with *-o* are *el*. Most words with *-a* are *la*. With other letters, you cannot see it. So learn each new word with its *el* or *la*.', ['-o → *el* piso', '-a → *la* casa', 'other → *la* llave, *el* móvil']],
      ['T?', 'Careful, here is a trap. *Problema* ends in *-a*. Which one is correct?', ['problem*a*'], [
        ['*el problema*', 'Yes! Many words with *-ma* come from Greek, and they stay in the *el* family: *el problema, el programa*.'],
        ['*la problema*', 'It looks like that, but no. *Problema* is a Greek word. These *-ma* words use *el*.']], ['- la problema', '*el* problema', '*el* programa']],
      ['V?', 'And *la foto*? It ends in *-o*!'],
      ['T!', 'Because *foto* is short. The full word is *fotografía*, and that ends in *-a*. When you cut a word, its family does not change.', ['la foto~grafía~', 'la moto~cicleta~']],
      ['T!', 'Write this down. The noun is the boss. It decides "the", "a", and the describing words. So learn each noun with *el* or *la*. Now it is your turn.', ['# Write this down', '*el* libr*o* blanc*o*', '*la* mes*a* blanc*a*', '*el* problema, *la* foto | two surprises']]
    ] },
    { dial: [['Thing', ['book', 'table', 'key']], ['How many?', ['1', '2']]], at: [0, 0],
      show: (a, b) => { const f = a > 0, s = b ? 's' : ''; return [`${b ? f ? '*las*' : '*los*' : f ? '*la*' : '*el*'} ${['libro', 'mesa', 'llave'][a]}${s ? '*s*' : ''} nuev*${(f ? 'a' : 'o') + s}*`, `the new ${['book', 'table', 'key'][a] + s}`, ['things', ['book', 'table', 'key'][a], b + 1]]; },
      goals: [
        ['Make "the new table".', [1, 0], '*Mesa* is in the *la* family. So the other two words copy it: *la, nueva*.', 'The noun changes. Do the other words change too?'],
        ['Now make "the new keys".', [2, 1], '*Llave* ends in *-e*, so you cannot see its family. But *las* and *nuevas* show it to you.', 'How many red letters do you see?'],
        ['Now make "the new books".', [0, 1], 'In the plural, *el* becomes *los*. And the describing word ends in *-os*.', 'Change the family again.']
      ] },
    { parts: [['l*as*', 'the', 'This word copies *llaves*: feminine, and more than one.'], ['llav*es*', 'keys', 'This is the noun. It is the boss: it decides the other words.', 'yes'], ['vieja*s*', 'old', 'This word copies *llaves* too. Describing words usually stand _after_ the noun.']], en: 'the old keys', all: 'One boss, and two words that copy it.' },
    { ask: 'I want to buy a red chair. *Silla* is "chair". What do I say?', who: 'P', o: [
      ['*una silla roja*', '*Silla* is feminine. The other two words copy it.', 'una silla roja'],
      ['*una silla rojo*', 'The chair has one family. All its words must show it.'],
      ['*un silla roja*', 'Look at the noun: *silla*. Is it an *el* word or a *la* word?']] },
    { ask: 'Why is it *un problema*, and not *una problema*?', who: 'V', o: [
      ['It is a Greek word with *-ma*.', 'These words are masculine: *el problema, el programa, el sistema*.', 'un problema'],
      ['Problems are for men.', 'Gender is about words, not about people.'],
      ['It is an error in Spanish.', 'No, it is history. The word came from Greek.']] },
    { ask: 'What is the best way to learn a new noun?', who: 'L', o: [
      ['Learn it with *el* or *la*.', 'Say *la llave*, not only *llave*. Then your ear knows the family.', 'la llave'],
      ['Look only at the last letter.', 'That is good most of the time. But think of *la mano* and *el día*!'],
      ['Always say *el*.', 'Then the other words of the team are wrong too.']] },
    { sum: [
      ['Why is a table *la mesa*? Is it a woman?', 'No. Nouns live in two families. For things, it is only grammar.'],
      ['Why *la casa blanca*, and not *blanco*?', 'The noun is the boss. The other words copy its family and its number.'],
      ['Why *el problema*?', 'It is a Greek word with *-ma*. These words use *el*.'],
      ['Why *la foto*?', 'It is short for *la fotografía*.']] }
  ],

  ar: [
    { scene: [['P', '¿Hablas español?', 'Do you speak Spanish?', 'ask'], ['A', 'Sí, hablo un poco.', 'Yes, I speak a little.', 'yes'], ['P', '¡Muy bien! Mis amigos hablan inglés.', 'Very good! My friends speak English.', 'yes'], ['A', '', '*Hablas, hablo, hablan.* It is one verb with three forms. Why?', 'ask']] },
    { class: [
      ['T', 'Today we open a verb and look inside. This is *hablar*, "to speak". It has two parts. The start is the action. The end can change.', ['habl*ar* | to speak', 'habl → the action', '*ar* → the end']],
      ['T', 'Take the end off. Now the verb has an open place. In this place, Spanish puts the person. For "I", we put an *o*: *hablo*.', ['habl~ar~', 'habl*o* | I speak']],
      ['V?', 'English verbs do not do that. I speak, you speak, we speak. It is always "speak".'],
      ['T', 'Correct. So English must say the person first: I, you, we. Spanish says the person last. It is the same information, but in a different place.', ['= *we* speak', 'habl*amos*']],
      ['T', 'Here is the full set. Listen to the end of each word: *hablo, hablas, habla, hablamos, habláis, hablan*.', ['yo → habl*o*', 'tú → habl*as*', 'ella → habl*a*', 'nosotros → habl*amos*', 'vosotros → habl*áis*', 'ellos → habl*an*']],
      ['T?', 'You get a message: *Llego a las ocho.* The verb *llegar* is "to arrive". Who arrives at eight?', ['Lleg*o* a las ocho.'], [
        ['The person who writes', 'Yes. The *o* says "I". That is why Spanish people do not say *yo* all the time.'],
        ['A different woman', 'For "she", you need an *a*: *llega*. Look at the last letter again.']], ['+', 'lleg*o* → I arrive']],
      ['A?', 'So do I never say *yo*?'],
      ['T', 'You say it when it is important. "_I_ speak Spanish, but _he_ speaks English": *Yo hablo español, pero él habla inglés*. In a normal sentence, the ending is enough.', ['Hablo español. | normal', '*Yo* hablo, *él* no. | I do, he does not.']],
      ['V?', 'And *vosotros*? My old teacher never used it.'],
      ['T', 'In Spain, a group of friends is *vosotros*. It is two old words: *vos*, "you", and *otros*, "others". You will hear *habláis* each day in Madrid.', ['vos + otros → you + others', '¿Habl*áis* inglés? | Do you all speak English?']],
      ['T?', 'Now a small trap. "I look for my keys." The verb *buscar* is "to look for". What do you say?', ['busc*ar* | to look for'], [
        ['*Busco mis llaves.*', 'Yes. The "for" is already inside the verb. You do not add a word.'],
        ['*Busco por mis llaves.*', 'English needs the word "for". Spanish has it inside the verb already.']], ['+', 'Busc*o* mis llaves. | I look for my keys.']],
      ['T!', 'And here is the best part. These signs work in almost all verbs. An *s* at the end is "you". *Mos* is "we". An *n* is "they". Learn them one time, and use them always.', ['-s → you', '-mos → we', '-n → they']],
      ['T!', 'Write this down. The start is the action, and the end is the person. Take off the old end, and put the person there. Now you try it.', ['# Write this down', 'habl + *o* → I speak', 'habl + *as* → you speak', 'habl + *amos* → we speak']]
    ] },
    { dial: [['Verb', ['hablar', 'trabajar']], 'who'], at: [0, 0],
      show: (a, b, set) => { const v = ['hablar', 'trabajar'][a]; return [red(conj(v, 'pres')[b], v.slice(0, -2)), en6(b, ['speak', 'work'][a], ['speaks', 'works'][a], set)]; },
      goals: [
        ['Make "we speak".', [0, 3], 'You are in the group. So it is "we": *-amos*.', 'Tap a second person. You stay in the group.'],
        ['Now make "they work".', [1, 5], 'You are not in the group. So it is "they": *-an*.', 'Tap yourself, and leave the group.'],
        ['Now "you all work". You speak to Pablo and Lucía.', [1, 4], 'You speak to two friends. In Spain, that is *vosotros*: *-áis*.', 'Who is in the group now? Only Pablo and Lucía.']
      ] },
    { parts: [['Compr', 'buy', 'This is the action. It comes from *comprar*.'], ['*amos*', 'we', 'This is the person. So the word *nosotros* is not necessary.', 'yes'], ['pan', 'bread', 'This is the thing. It is "some bread", so there is no *el* here.']], en: 'We buy bread.', all: 'Two parts make the verb: the action and the person.' },
    { ask: 'I ask you and Emma. What do you answer?', es: '¿Habl*áis* inglés?', who: 'P', o: [
      ['*Sí, hablamos inglés.*', 'He asks "you all": *-áis*. You answer with "we": *-amos*.', 'Sí, hablamos inglés.'],
      ['*Sí, habláis inglés.*', 'That says "Yes, _you all_ speak English". But he asks about you.'],
      ['*Sí, hablan inglés.*', 'That is "they". But you are in the group.']] },
    { ask: 'My message says *Compro el pan.* Who buys the bread?', who: 'L', o: [
      ['Lucía', 'The *o* says "I". She writes it, so she buys it.'],
      ['You', 'For "you", the end is *-as*: *compras*.'],
      ['We do not know', 'Look at the last letter. The person is there.']] },
    { ask: 'I wait for the bus each morning. How do I say it?', who: 'V', o: [
      ['*Espero el autobús.*', '*Esperar* is "to wait for". The "for" is inside the verb.', 'Espero el autobús.'],
      ['*Espero por el autobús.*', 'You do not need "for". It is inside *esperar* already.'],
      ['*Espera el autobús.*', 'The *a* is "he" or "she". Emma speaks about herself.']] },
    { sum: [
      ['Why can you leave out *yo*?', 'The *-o* already says "I".'],
      ['Where does Spanish put the person?', 'At the end of the verb. English puts it at the start.'],
      ['What does an *-n* at the end tell you?', '"They" do it: *hablan, compran, llegan*.'],
      ['Why is there no "for" after *buscar*?', 'It is inside the verb: *buscar* is "to look for".']] }
  ],

  erir: [
    { scene: [['L', '¿Dónde vives?', 'Where do you live?', 'ask'], ['A', 'Vivo cerca. ¿Y vosotros?', 'I live near here. And you all?'], ['L', 'Vivimos en la calle Goya. Comemos a las tres.', 'We live on Goya street. We eat at three.', 'yes'], ['A', '', '*Vivimos*, but *comemos*? Why not the same ending?', 'ask']] },
    { class: [
      ['T', 'Last time, we took off the end and added the person. Today there are two new families: *-er*, like *comer*, and *-ir*, like *vivir*. Good news: the system is the same.', ['habl*ar* | to speak', 'com*er* | to eat', 'viv*ir* | to live']],
      ['T', 'We start with *comer*. Listen to the ends: *como, comes, come, comemos, coméis, comen*. Do you hear the old signs?', ['yo → com*o*', 'tú → com*es*', 'ella → com*e*', 'nosotros → com*emos*', 'vosotros → com*éis*', 'ellos → com*en*']],
      ['V?', 'The *s*, the *mos* and the *n* are the same. Only the letter before them is different.'],
      ['T!', 'You see it! Each family has its own letter. The first family likes the *a*: *hablas, hablan*. This family likes the *e*: *comes, comen*.', ['habl*a*s ; com*e*s', 'habl*a*n ; com*e*n', 'habl*a*mos ; com*e*mos']],
      ['T?', 'Now *vivir*. "You live" is *vives*. "They live" is *viven*. They look like *comer*. But "we live"? Think of the family letter.', ['tú → viv*e*s', 'ellos → viv*e*n', 'nosotros → *?*'], [
        ['*vivimos*', 'Yes! With "we", the verb shows its own letter again: *vivir, vivimos*.'],
        ['*vivemos*', 'Good idea. But the family letter of *vivir* is an *i*. With "we", it comes back.']], ['tú → viv*e*s', 'ellos → viv*e*n', 'nosotros → viv*i*mos']],
      ['A?', 'Why does it come back only with "we" and "you all"?'],
      ['T', 'Listen to the beat, the strong part. In *vives*, the start is strong. The end is weak, so the *i* became an *e*. In *vivimos*, the *i* is strong. So it stays.', [['beat', 'vives'], ['beat', 'vivimos']]],
      ['T', 'Remember one rule: a strong voice keeps the letter. That is *comemos* and *vivimos*. In all the other forms, the two families are twins.', ['com*e*mos ; viv*i*mos', 'com*é*is ; viv*í*s', '= all the other forms: twins']],
      ['T?', 'Try a new verb: *escribir*, "to write". How do you say "we write"?', ['escrib*ir* | to write'], [
        ['*escribimos*', 'Yes. The verb ends in *-ir*, so the *i* stays. You made this form alone!'],
        ['*escribemos*', 'That is for the *-er* family. Look at the end of *escribir*.']], ['+', 'escrib*i*mos | we write']],
      ['V?', 'Why is *vivís* so short? Why not *vivíis*, with two letters?'],
      ['T', 'Say it fast. Two *i* sounds together become one. So people write only one: *vivís*. And the accent shows where your voice is strong.', ['- vivíis', 'viv*ís* | you all live']],
      ['T?', 'Last question. *Abrir* is "to open". You read *Abren a las diez.* Who opens at ten?', ['Abre*n* a las diez.'], [
        ['The stores', 'Yes. The *n* is "they", so there is more than one store.'],
        ['The store', 'For one store, the form is *abre*. The *n* shows more than one.']]],
      ['T!', 'Write this down. Three families, three letters: *a*, *e*, *i*. A strong voice keeps the letter. Now you try it.', ['# Write this down', 'com*er* → com*e*mos', 'viv*ir* → viv*i*mos', '= the other forms: twins']]
    ] },
    { dial: [['Verb', ['hablar', 'comer', 'vivir']], 'who'], at: [1, 0],
      show: (a, b, set) => { const v = ['hablar', 'comer', 'vivir'][a], f = conj(v, 'pres')[b]; return [red(f, v.slice(0, -2)), en6(b, ['speak', 'eat', 'live'][a], ['speaks', 'eats', 'lives'][a], set), ['beat', f]]; },
      goals: [
        ['Make "we live".', [2, 3], 'The beat is on the *i*. So the family letter stays: *vivimos*.', 'Look at the big red part. It is the beat.'],
        ['Now change only the verb: "we eat".', [1, 3], 'The same sign, *mos*, but the letter of this family is *e*.', 'Which letter comes before *mos*?'],
        ['Now "they live".', [2, 5], 'The beat is at the start. The end is weak, so it has an *e*: *viven*.', 'Where is the beat now?'],
        ['And "you all live".', [2, 4], 'The beat is at the end again. So the *i* is back: *vivís*.', 'You speak to Pablo and Lucía.']
      ] },
    { ask: 'I ask you and Emma.', es: '¿Beb*éis* café?', who: 'L', o: [
      ['*Sí, bebemos café.*', 'She asks "you all", so you answer "we". The verb is *beber*, so the letter is *e*.', 'Sí, bebemos café.'],
      ['*Sí, bebimos café.*', 'That is a past form! For now, *beber* shows its own letter: *e*.'],
      ['*Sí, bebéis café.*', 'That is "you all drink". You speak about your own group.']] },
    { ask: 'Lucía and I share an apartment. How do I say "we share"? The verb is *compartir*.', who: 'P', o: [
      ['*Compartimos piso.*', 'An *-ir* verb keeps its *i* with "we".', 'Compartimos piso.'],
      ['*Compartemos piso.*', 'That is the letter of *comer*. Look at the end of *compartir*.'],
      ['*Comparten piso.*', 'That is "they share". Pablo is in the group.']] },
    { ask: 'Why is it *ella vive*, and not *ella vivi*?', who: 'V', o: [
      ['The end is weak, so the *i* became *e*.', 'The beat is at the start: VI-ve. Only a strong *i* stays an *i*.', 'ella vive'],
      ['*Vivir* is an *-er* verb.', 'No, look at *vivimos*. It is an *-ir* verb.'],
      ['The *i* is only for men.', 'The end shows the person, not man or woman.']] },
    { sum: [
      ['Why *comemos*, but *vivimos*?', 'Each family keeps its own letter when the voice is strong on it.'],
      ['Why *vives* and *viven*, with *e*?', 'The end is weak there. A weak *i* became an *e*.'],
      ['What is the same in all three families?', 'The signs of the person: *-o, -s, -mos, -n*.'],
      ['Why is there an accent on *vivís*?', 'It shows where the voice is strong: at the end.']] }
  ]
};
Object.assign(WHY, {
  tener: [
    { scene: [['C', '¿Tienes hambre, Alex?', 'Are you hungry, Alex?', 'ask'], ['A', 'Sí, tengo mucha hambre.', 'Yes, I am very hungry.', 'yes'], ['C', 'Pues vamos a comer.', 'Then we are going to eat.', 'yes'], ['A', '', 'I _am_ hungry. So why does Spanish say *tengo*, "I have"?', 'ask']] },
    { class: [
      ['T', 'Today we meet three small verbs that you need each day. *Tener* is "to have". *Ir* is "to go". *Hacer* is "to do" or "to make". They look strange, but they have their own logic.', ['tener → to have', 'ir → to go', 'hacer → to do, to make']],
      ['T', 'We start with your stomach. In English, you _are_ hungry. In Spanish, you _have_ hunger: *tengo hambre*. Hunger is a thing, a noun. You carry it with you, like a bag.', ['Tengo *hambre*. | I have hunger.', '- Soy hambre.']],
      ['V?', 'What other things do I "have"?'],
      ['T', 'You have thirst, sleep, heat and cold: *sed, sueño, calor, frío*. And you have years! *Tengo veinte años.* Each birthday gives you one more. You collect them.', ['Tengo *sed*. | I am thirsty.', 'Tengo *frío*. | I am cold.', 'Tengo *veinte años*. | I am twenty.']],
      ['T?', 'So think. You are _very_ hungry. *Muy* is "very", and *mucha* is "much". Which word goes with a thing?', undefined, [
        ['*Tengo mucha hambre.*', 'Yes. Hunger is a thing, so you have "much hunger".'],
        ['*Tengo muy hambre.*', 'You can be "very tall", but you cannot have "very hunger". A thing needs "much".']], ['Tengo *mucha* hambre. | much hunger', '- Tengo muy hambre.']],
      ['T', 'Now the forms. Listen: *tengo, tienes, tiene, tenemos, tenéis, tienen*. Look at the first one. A *g* came in.', ['yo → ten*go*', 'tú → tienes', 'ella → tiene', 'nosotros → tenemos', 'vosotros → tenéis', 'ellos → tienen']],
      ['A?', 'Where does the *g* come from?'],
      ['T', 'It is an old habit of a small group, and only with "I": *tengo, vengo, salgo, pongo, hago*. All of them end in "go". So the trick is easy: I _go_.', ['tener → ten*go*', 'venir → ven*go*', 'salir → sal*go*', 'poner → pon*go*', 'hacer → ha*go*']],
      ['T', '*Ir* is even shorter: *voy, vas, va, vamos, vais, van*. Nothing of *ir* is left! These forms come from a different old verb. But the signs at the end are your old friends.', ['yo → voy', 'tú → va*s*', 'ella → va', 'nosotros → va*mos*', 'vosotros → va*is*', 'ellos → va*n*']],
      ['T', 'And *ir* opens the future for you. "I am going to eat" is *voy a comer*. It is the same picture as in English: you walk to an action.', ['Voy *a* comer. | I am going to eat.']],
      ['T?', 'Look at the small *a* in the middle. How do you say "we are going to study"?', undefined, [
        ['*Vamos a estudiar.*', 'Yes. The *a* is the "to". You go _to_ the action.'],
        ['*Vamos estudiar.*', 'You need the small bridge between the two verbs: *a*.']], ['+', 'Vamos *a* estudiar. | We are going to study.']],
      ['T', 'One more pair: *tener que*. "I have to study" is *tengo que estudiar*. Again it is like English. The work is a thing that you have.', ['Tengo *que* estudiar. | I have to study.']],
      ['T!', 'Write this down. You have hunger, cold and years. You go to an action. And with "I", the small group says "go". Now it is your turn.', ['# Write this down', 'Tengo hambre. | I have hunger.', 'Voy *a* comer. | a plan', 'Tengo *que* comer. | I must']]
    ] },
    { dial: [['Verb', ['tener', 'ir', 'hacer']], 'who'], at: [0, 1],
      show: (a, b, set) => { const v = ['tener', 'ir', 'hacer'][a], f = conj(v, 'pres')[b]; return [b === 0 && a !== 1 ? f.replace('go', '*go*') : a === 1 ? red(f, 'v') : red(f, a ? 'hac' : b === 3 || b === 4 ? 'ten' : 'tien'), en6(b, ['have', 'go', 'do'][a], ['has', 'goes', 'does'][a], set)]; },
      goals: [
        ['Make "I have".', [0, 0], 'With "I", the small group ends in *-go*: *tengo*.', 'Tap yourself. Then leave Pablo at home.'],
        ['Now make "I do".', [2, 0], 'The same *-go* again: *hago*.', 'Change only the verb.'],
        ['Now make "we go".', [1, 3], '*Vamos*. People also shout it: "Let’s go!"', 'Take a friend with you.']
      ] },
    { dial: [['Idea', ['a plan', 'a must']], ['Action', ['eat', 'study', 'sleep']]], at: [0, 0],
      show: (a, b) => [`${a ? 'Tengo *que*' : 'Voy *a*'} ${['comer', 'estudiar', 'dormir'][b]}.`, `I ${a ? 'have to' : 'am going to'} ${['eat', 'study', 'sleep'][b]}.`],
      goals: [
        ['You are tired. Say your plan: "I am going to sleep".', [0, 2], 'The second verb stays full: *dormir*. Only the first verb shows the person.', 'Which verb changes, and which one stays full?'],
        ['The exam is tomorrow. Say "I have to study".', [1, 1], '*Tengo que* and a full verb. Two small bridges: *a* and *que*.', 'Change the idea. Then change the action.']
      ] },
    { ask: 'How many years do you have?', es: '¿Cuántos años *tienes*?', who: 'C', o: [
      ['*Tengo veinte años.*', 'In Spanish, you have your years.', 'Tengo veinte años.'],
      ['*Soy veinte años.*', 'You are not twenty years. You have them.'],
      ['*Estoy veinte años.*', 'No form of "to be" works here. A year is a thing that you have.']] },
    { ask: 'It is 40 degrees today! What do I say?', who: 'P', o: [
      ['*Tengo mucho calor.*', 'Heat is a thing. So you have "much heat".', 'Tengo mucho calor.'],
      ['*Soy calor.*', 'That says "I am heat". You _have_ heat.'],
      ['*Tengo muy calor.*', '*Muy* does not go with a thing. Use *mucho*.']] },
    { ask: 'The list says *el hambre*. So why do we say *mucha hambre*?', who: 'V', o: [
      ['The word is feminine. The *el* is only for the ear.', '*La hambre* has two strong *a* sounds together. That is hard to say. So *la* becomes *el*, but the word stays feminine.', 'el hambre, mucha hambre'],
      ['*Hambre* has two genders.', 'It has only one: feminine. The *el* is there for a different reason. Say *la hambre* aloud.'],
      ['*Mucha* is the plural.', 'No, the plural is *muchas*. Listen to the sound of *la hambre*.']] },
    { sum: [
      ['Why *tengo hambre*, and not *soy hambre*?', 'Hunger is a thing. You have it.'],
      ['Why *mucha hambre*, and not *muy hambre*?', 'A thing needs "much", not "very".'],
      ['What is the *a* in *voy a comer*?', 'It is the "to". You go to an action.'],
      ['Which forms end in *-go*?', 'Only the "I" forms of a small group: *tengo, vengo, salgo, pongo, hago*.']] }
  ],

  cambia: [
    { scene: [['L', '¿Quieres un café?', 'Do you want a coffee?', 'ask'], ['A', 'Sí, quiero uno.', 'Yes, I want one.', 'yes'], ['L', '¡Queremos dos cafés, por favor!', 'We want two coffees, please!', 'yes'], ['A', '', 'Why *quiero*, with *ie*, but *queremos*, with only *e*?', 'ask']] },
    { class: [
      ['T', 'Today we solve a mystery. *Querer* is "to want". "I want" is *quiero*, but "we want" is *queremos*. Look at the middle. What happened to the *e*?', ['I want → qu*ie*ro', 'we want → qu*e*remos']],
      ['T', 'The answer is not for your eyes. It is for your ears. Each Spanish word has one strong part: the beat. Say it aloud, and clap: *quiero*. The beat is on the first part.', [['beat', 'quiero']]],
      ['T', 'Now say *queremos*. Did you hear it? The beat moved to the middle. The first part is weak now.', [['beat', 'quiero'], ['beat', 'queremos']]],
      ['T?', 'So when does the *e* become *ie*?', undefined, [
        ['When the beat is on it', 'Exactly. The beat hits the vowel, and the vowel breaks into two sounds.'],
        ['When the beat is far from it', 'Clap again: *quiero*. Your hands meet on the first part. That is where it breaks.']], ['beat on it → qu*ie*ro', 'no beat → qu*e*remos']],
      ['A?', 'Does this happen to other vowels too?'],
      ['T', 'Yes. The *o* breaks into *ue*. *Poder* is "can": *puedo*, but *podemos*. *Dormir* is "to sleep": *duermo*, but *dormimos*. It is the same idea.', ['p*ue*do ; p*o*demos', 'd*ue*rmo ; d*o*rmimos']],
      ['T', 'Here are the six forms. The beat hits the first part in four of them. With *nosotros* and *vosotros*, the beat is on the end. So these two stay calm.', ['yo → qu*ie*ro', 'tú → qu*ie*res', 'ella → qu*ie*re', 'nosotros → queremos', 'vosotros → queréis', 'ellos → qu*ie*ren']],
      ['T?', 'Use it. *Pensar* is "to think": *yo pienso*. How do you say "we think"?', ['p*ie*nso | I think'], [
        ['*pensamos*', 'Yes. The beat is on *sa*. So the *e* rests.'],
        ['*piensamos*', 'Say it, and clap. Your hands meet on *sa*. So the *e* does not break.']], ['+', 'p*e*nsamos | we think']],
      ['V?', 'And *pido*? The verb is *pedir*, but I hear only an *i*, not *ie*.'],
      ['T', 'Good ears! A small group with *-ir* makes a smaller change: *e* becomes *i*. *Pedir* is "to order": *pido*. *Seguir* is "to continue": *sigo*. The place is the same: under the beat.', ['ped*ir* → p*i*do, pedimos', 'segu*ir* → s*i*go, seguimos']],
      ['A?', 'How do I know which verbs change?'],
      ['T', 'You cannot see it in the full verb. *Comer* never changes. So learn two forms together: *querer, quiero*. *Dormir, duermo*. The "I" form tells you the rest.', ['querer, qu*ie*ro', 'dormir, d*ue*rmo', 'comer, como']],
      ['T!', 'And now you understand the numbers too! Seven is *siete*, but seventy is *setenta*. Nine is *nueve*, but ninety is *noventa*. The beat moved, so the vowel rests.', ['7 s*ie*te ; 70 s*e*tenta', '9 n*ue*ve ; 90 n*o*venta']],
      ['T!', 'Write this down. A vowel under the beat breaks. A vowel without the beat rests. So "we" and "you all" are always calm. Now you try it.', ['# Write this down', 'e → *ie*', 'o → *ue*', 'e → *i*', 'nosotros, vosotros → no change']]
    ] },
    { dial: [['Verb', ['querer', 'poder', 'pedir']], 'who'], at: [0, 3],
      show: (a, b, set) => { const f = conj(['querer', 'poder', 'pedir'][a], 'pres')[b], hot = ![3, 4].includes(b); return [hot ? f.replace(['ie', 'ue', 'pi'][a], ['*ie*', '*ue*', 'p*i*'][a]) : f, en6(b, ['want', 'can', 'order'][a], ['wants', 'can', 'orders'][a], set), ['beat', f]]; },
      goals: [
        ['Make "she wants". Tap Emma only.', [0, 2], 'The beat is on the *e*. So it breaks: *quiere*.', 'Look at the big red part. It is the beat.'],
        ['Now make "we can".', [1, 3], 'The beat is on *de*. So the *o* rests: *podemos*.', 'Change the verb. Then take a friend.'],
        ['Now "they can".', [1, 5], 'The beat is back on the *o*. It breaks into *ue*: *pueden*.', 'Leave the group. Where does the beat go?'],
        ['Now "you order". You speak to Pablo.', [2, 1], 'The small change of *pedir*: *e* becomes *i*.', 'Is it *ie*, or only *i*?']
      ] },
    { ask: 'I ask you and Lucía.', es: '¿Qué qu*e*réis?', who: 'W', o: [
      ['*Queremos dos cafés.*', 'Clap: que-RE-mos. The first *e* has no beat, so it rests.', 'Queremos dos cafés.'],
      ['*Quieremos dos cafés.*', 'Clap it. Your hands meet on *re*. So the first *e* does not break.'],
      ['*Quieren dos cafés.*', 'That is "they want". You are in the group.']] },
    { ask: '*Volver* is "to come back". I say *vuelvo*. How do we say "we come back"?', who: 'P', o: [
      ['*volvemos*', 'The beat is on *ve*. The *o* rests.', 'volvemos'],
      ['*vuelvemos*', 'Where do you clap? On *ve*. So the *o* is calm.'],
      ['*vuelven*', 'That is "they come back".']] },
    { ask: 'Seven is *siete*. So why is seventy not *sietenta*?', who: 'V', o: [
      ['The beat moved, so the *e* rests.', 'SIE-te, but se-TEN-ta. The logic is the same for numbers and for verbs.', 'siete, setenta'],
      ['Seventy is irregular.', 'It follows the rule! Clap the two words.'],
      ['It is too long.', 'Long words are fine. Listen to the beat.']] },
    { sum: [
      ['Why *quiero*, but *queremos*?', 'In *quiero*, the beat is on the *e*, so it breaks. In *queremos*, the beat moves away.'],
      ['Which two forms are always calm?', '*Nosotros* and *vosotros*. Their beat is on the end.'],
      ['What are the three changes?', '*e* to *ie*, *o* to *ue*, and *e* to *i* in some *-ir* verbs.'],
      ['How do you learn such a verb?', 'With its "I" form: *dormir, duermo*.']] }
  ],

  ser: [
    { scene: [['V', '¿De dónde eres?', 'Where are you from?', 'ask'], ['A', 'Soy de Estados Unidos. ¿Y tú?', 'I am from the United States. And you?'], ['V', 'Soy de Londres. ¡Somos estudiantes!', 'I am from London. We are students!', 'yes'], ['A', '', '*Eres, soy, somos.* They do not look like *ser* at all. Why?', 'ask']] },
    { class: [
      ['T', 'Today: the most used verb in Spanish, *ser*, "to be". Think of it as an equals sign. On the left, there is a person. On the right, you say what this person is.', ['yo *=* estudiante', '*Soy* estudiante. | I am a student.']],
      ['V?', 'But where is *ser* in *soy* and *eres*? The forms are all different.'],
      ['T', 'Look at English: I am, you are, he is. Where is the word "be"? You cannot see it! The most used verbs are very old, and people kept the old forms. It is the same story.', ['be → am, are, is', 'ser → soy, eres, es']],
      ['T', 'Here is the set: *soy, eres, es, somos, sois, son*. Look at the ends. You know these signs from the other verbs.', ['yo → soy', 'tú → ere*s*', 'ella → es', 'nosotros → so*mos*', 'vosotros → so*is*', 'ellos → so*n*']],
      ['T', 'When do we use it? When you say what something is: the name, the job, the character, and where it comes from. Try to put an equals sign there. If it works, you need *ser*.', ['Soy *Alex*. | name', 'Soy *de Texas*. | from where', 'Soy *estudiante*. | job', 'Soy *inteligente*. | character']],
      ['A?', 'In English, I am _a_ student. Where is the "a"?'],
      ['T', 'Good eyes. In Spanish, a job is like a color. It only describes you, so it needs no *un*. When you add more information, the *un* comes back: *soy un buen estudiante*.', ['Soy estudiante. | I am a student.', 'Soy *un buen* estudiante. | I am a good student.']],
      ['T?', 'Now a group. Ana is nice: *Ana es simpática*. Ana and Eva are both nice. What do we say?', ['Ana *es* simpátic*a*.'], [
        ['*Son simpáticas.*', 'Yes. The two sides of an equals sign must be equal. Two women, so *simpáticas*.'],
        ['*Son simpática.*', 'On the left, there are two women. On the right, there is only one. Make the two sides equal.']], ['+', 'Ana y Eva *son* simpátic*as*.']],
      ['T', 'The same equals sign works for the time and the date. *Hoy es lunes*: today equals Monday. And you know this one: *son las ocho*.', ['Hoy *es* lunes. | Today is Monday.', '*Son* las ocho. | It is eight o’clock.']],
      ['V?', 'And where is the word "it"? In English, "_it_ is late".'],
      ['T', 'Spanish does not need "it". The verb *es* already says "he is", "she is", or "it is". So you start with the verb: *Es tarde*.', ['= *It* is late.', '*Es* tarde.']],
      ['T?', 'So what is the best way to say "It is Monday"?', undefined, [
        ['*Es lunes.*', 'Yes. The verb alone is enough.'],
        ['*Lo es lunes.*', 'You looked for a word for "it". But Spanish does not say it here. The verb is enough.']], ['+', '*Es* lunes. | It is Monday.']],
      ['T!', 'Write this down. *Ser* is the equals sign: it says what something is. The two sides must agree. There is a second "to be", but that is for our next lecture. Now you try it.', ['# Write this down', '*ser* → what it is', 'name, job, character', 'from where, day, time']]
    ] },
    { dial: ['who', ['Word', ['estudiante', 'joven', 'inteligente']]], at: [0, 0],
      show: (a, b, set) => { const s = a > 2; return [`*${Up(conj('ser', 'pres')[a])}* ${s ? ['estudiante*s*', 'jóven*es*', 'inteligente*s*'][b] : ['estudiante', 'joven', 'inteligente'][b]}.`, `${Up(en6(a, a === 0 ? 'am' : 'are', 'is', set))} ${b ? ['', 'young', 'intelligent'][b] : s ? 'students' : 'a student'}.`]; },
      goals: [
        ['Make "we are students".', [3, 0], '*Somos* is "we are". And the right side gets an *s*, because the two sides must be equal.', 'Take a friend. Look at both red parts.'],
        ['Now make "they are young".', [5, 1], '*Son* is "they are". One is *joven*, two are *jóvenes*.', 'Leave the group. Then change the word.'],
        ['Now "you are intelligent". You speak to Pablo.', [1, 2], '*Eres* is for one friend.', 'Only Pablo is there.']
      ] },
    { ask: 'Hi! I am new here.', es: '¿De dónde *eres*?', who: 'L', o: [
      ['*Soy de Texas.*', '*Soy* is "I am", and *de* is "from".', 'Soy de Texas.'],
      ['*Eres de Texas.*', '*Eres* is "you are". She asks about you. So you answer with "I".'],
      ['*Soy Texas.*', 'That says "I am Texas". Texas is big, but you need "from": *de*.']] },
    { ask: 'My sister is a teacher. How do I say it?', who: 'P', o: [
      ['*Mi hermana es profesora.*', 'A job is like a color. It needs no *una*.', 'Mi hermana es profesora.'],
      ['*Mi hermana es una profesora.*', 'People understand you. But a job alone has no *una* in Spanish.'],
      ['*Mi hermana soy profesora.*', '*Soy* is "I am". Your sister is a "she": *es*.']] },
    { ask: 'I hear *es* all the time. Is it "he is", "she is", or "it is"?', who: 'V', o: [
      ['All three', 'The situation tells you which one. That is why Spanish does not need "it".'],
      ['Only "he is"', 'Think of *Ana es alta*. Ana is a "she".'],
      ['Only "it is"', 'Think of *Pablo es alto*. Pablo is a "he".']] },
    { sum: [
      ['What is the job of *ser*?', 'It is an equals sign. It says what something is.'],
      ['Why is there no *un* in *soy estudiante*?', 'A job only describes you, like a color.'],
      ['Why *son simpáticas*, and not *son simpática*?', 'The two sides of the equals sign must agree.'],
      ['Where is "it" in *es tarde*?', 'It is inside the verb.']] }
  ],

  estar: [
    { scene: [['P', '¿Dónde estás?', 'Where are you?', 'ask'], ['A', 'Estoy en el metro.', 'I am in the metro.'], ['P', '¿Estás bien?', 'Are you OK?', 'ask'], ['A', '', 'In the last class, "I am" was *soy*. Why is it *estoy* now?', 'ask']] },
    { class: [
      ['T', 'English has one verb "to be". Spanish has two. *Ser* says what you are. Today we learn the other one: *estar*. Its story tells you all that you need.', ['to be → *ser*, *estar*']],
      ['T', '*Estar* comes from an old Latin word for "to stand". You know its English family: stand, stay, station, state. Do you hear the "st" in all of them?', ['e*st*ar | to stand', '= *st*and, *st*ay, *st*ation, *st*ate']],
      ['T', 'So *estar* answers two questions. Where does it stand? And in what state is it?', ['Ana *está* en casa. | Where? At home.', 'Ana *está* cansada. | In what state? Tired.']],
      ['T?', 'Your book is on the table. The table is a place. What do you say?', [['row', 'book', 'table']], [
        ['*El libro está en la mesa.*', 'Yes. Where does it stand? A place always needs *estar*.'],
        ['*El libro es en la mesa.*', '*Es* is the equals sign. A book does not equal a table! Where does it stand?']], ['+', 'El libro *está* en la mesa.']],
      ['T', 'The forms are *estoy, estás, está, estamos, estáis, están*. Listen to the beat. It is always on the *ta*: es-*tás*, es-*tá*.', ['yo → est*oy*', 'tú → est*ás*', 'ella → est*á*', 'nosotros → est*amos*', 'vosotros → est*áis*', 'ellos → est*án*']],
      ['A?', 'Why do I need the accent on *está*?'],
      ['T', 'Because there is a second word with the same letters: *esta*, "this". Its beat is at the start. The accent tells you which word it is: *Esta casa está limpia*.', [['beat', 'esta'], ['beat', 'está'], 'Esta casa *está* limpia. | This house is clean.']],
      ['V?', 'And *hay*? It means "there is". When do I use it?'],
      ['T', '*Hay* puts a new thing in front of us: *hay un banco*, "there is a bank". *Está* tells us where a known thing is: *el banco está allí*. New is *un*. Known is *el*.', ['*Hay un* banco. | new: There is a bank.', '*El* banco *está* allí. | known: The bank is there.']],
      ['T?', 'You need a bathroom, but you do not know if there is one. What do you ask first?', undefined, [
        ['*¿Hay un baño?*', 'Yes. First you ask if it exists. Then it is known, and you ask *¿dónde está?*'],
        ['*¿Está un baño?*', '*Está* is for a known thing. This bathroom is new for you. So you need *hay*.']], ['*¿Hay un* baño? | Does it exist?', '¿Dónde *está*? | Where is it?']],
      ['T', 'One more use. An action that happens now is also a state. *Estoy comiendo*: I stand in the middle of the action. "I am eating."', ['Estoy com*iendo*. | I am eating.', 'Estoy habl*ando*. | I am speaking.']],
      ['T?', 'So who is busy at this moment? Pablo: *Como a las dos.* Lucía: *Estoy comiendo.*', ['Pablo: Como a las dos.', 'Lucía: Estoy comiendo.'], [
        ['Lucía', 'Yes. *Estoy comiendo* is this minute. Pablo only tells you what he does each day.'],
        ['Pablo', '*Como a las dos* is "I eat at two". That is his habit. Who is in the middle of the action?']], ['Como a las dos. | a habit', '*Estoy comiendo*. | this minute']],
      ['T!', 'Write this down. *Estar* is "to stand": where, and in what state. *Hay* is for a new thing. In our next lecture, we put *ser* and *estar* side by side. Now you try it.', ['# Write this down', 'where → *está* en casa', 'state → *está* cansada', 'now → *está* comiendo', 'a new thing → *hay* un banco']]
    ] },
    { dial: ['who', ['What', ['en casa', 'bien', 'comiendo']]], at: [0, 0],
      show: (a, b, set) => [`${Up(red(conj('estar', 'pres')[a], 'est'))} ${['en casa', 'bien', 'comiendo'][b]}.`, `${Up(en6(a, a === 0 ? 'am' : 'are', 'is', set))} ${['at home', 'well', 'eating'][b]}.`],
      goals: [
        ['Make "we are at home".', [3, 0], 'Where do we stand? At home: *estamos*.', 'Take a friend home.'],
        ['Now make "they are eating".', [5, 2], 'They stand in the middle of the action: *están comiendo*.', 'Leave the group. Then change the end.'],
        ['Now "you are well". You speak to Pablo.', [1, 1], 'That is a state. And the beat is at the end, so there is an accent: *estás*.', 'Look at the accent.']
      ] },
    { dial: [['Bank', ['one', 'two']], ['You speak about', ['something new', 'something known']]], at: [0, 1],
      show: (a, b) => b ? [a ? '*Los* bancos est*án* allí.' : '*El* banco est*á* allí.', a ? 'The banks are there.' : 'The bank is there.'] : [a ? '*Hay* dos bancos.' : '*Hay* un banco.', a ? 'There are two banks.' : 'There is a bank.'],
      goals: [
        ['Your friend does not know this street. Say that there is a bank.', [0, 0], 'It is new for your friend. So: *hay un*.', 'Is it new, or is it known?'],
        ['There is a second one. Say that there are two.', [1, 0], '*Hay* does not change! It is the same for one and for many.', 'Look at *hay*. Does it change?'],
        ['Now your friend knows them. Say where they are.', [1, 1], 'Known things use *los*, and the verb copies them: *están*.', 'Which verb comes back?']
      ] },
    { ask: 'I look for my keys.', es: '¿Dónde *están* las llaves?', who: 'L', o: [
      ['*Están en la mesa.*', 'Where do they stand? Many keys: *están*.', 'Están en la mesa.'],
      ['*Son en la mesa.*', 'Keys do not equal a table. A place needs *estar*.'],
      ['*Hay en la mesa.*', '*Hay* is for new things. Lucía knows her keys.']] },
    { ask: 'What are you doing at this moment?', es: '¿Qué *estás* haciendo?', who: 'C', o: [
      ['*Estoy cocinando.*', 'You stand in the middle of the action.', 'Estoy cocinando.'],
      ['*Soy cocinando.*', '*Soy* is the equals sign. You are not "cooking". You are Alex!'],
      ['*Estoy cocinar.*', 'After *estar*, the action ends in *-ando* or *-iendo*.']] },
    { ask: 'Why does *está* need an accent?', who: 'P', o: [
      ['The beat is at the end. And *esta* means "this".', 'The accent shows the beat. So you see which word it is.', 'Esta casa está limpia.'],
      ['It makes a question.', 'No, the question marks do that. Think about the beat.'],
      ['It is only for women.', 'No. *Pablo está en casa* is correct too.']] },
    { sum: [
      ['What does *estar* really mean?', '"To stand". It tells you where, and in what state.'],
      ['Why is there an accent on *está*?', 'The beat is at the end. Without the accent, it is *esta*, "this".'],
      ['When do you use *hay*?', 'For a new thing: *hay un banco*. It never changes.'],
      ['How do you say "I am eating" now?', '*Estoy comiendo*: in the middle of the action.']] }
  ],

  cual: [
    { scene: [['L', '¿Estás aburrido, Pablo?', 'Are you bored, Pablo?', 'ask'], ['P', 'Sí. La película es aburrida.', 'Yes. The movie is boring.', 'bored'], ['L', '¡No! ¡Tú eres aburrido!', 'No! _You_ are boring!', 'yes'], ['P', '', '*Estás aburrido*, or *eres aburrido*? It is the same word!', 'wow']] },
    { class: [
      ['T', 'You know the two verbs. *Ser* is the equals sign. *Estar* is "to stand". Today I give you a test that always helps: the ID card and the photo.', ['the ID card → *ser*', 'the photo → *estar*']],
      ['T', 'This is the ID card of Pablo. It says what he is: his name, his country, his character. You can read it today or next year. That is *ser*: *Pablo es simpático*.', [['card', 'P', 'Es simpático', 'yes'], 'Pablo *es* simpático. | Pablo is nice.']],
      ['T', 'And this is a photo of Pablo from today. It shows where he is, and how he is at this moment. That is *estar*: *Pablo está cansado*.', [['photo', 'P', 'Está cansado', 'sad'], 'Pablo *está* cansado. | Pablo is tired.']],
      ['V?', 'So *ser* is forever, and *estar* is for a short time?'],
      ['T', 'Many books say that. But it is a trap! Madrid never moves, and we say *Madrid está en España*. So do not ask "How long?". Ask: "What is it?" or "Where and how is it?"', ['- How long?', 'What is it? → *ser*', 'Where? How? → *estar*']],
      ['T?', 'Try the test. My mother comes from Cádiz. Is that on her ID card, or in a photo of today?', undefined, [
        ['On the card: *es de Cádiz*', 'Yes. The city where she was born is a part of her. It stays on the card.'],
        ['In the photo: *está de Cádiz*', 'A photo shows where she is today. But the city where she was born is on her ID card.']], ['*Es* de Cádiz. | She is from Cádiz.', '*Está* en Madrid. | She is in Madrid.']],
      ['T', 'Now the magic. Some words change their meaning. *Es aburrido* is on his card: he is boring. *Está aburrido* is in the photo: he is bored now.', ['*Es* aburrido. | He is boring.', '*Está* aburrido. | He is bored.']],
      ['T?', '*Listo* means "clever" or "ready". The taxi is at the door. What do you ask your friend?', undefined, [
        ['*¿Estás listo?*', 'Yes. "Ready" is a state of this moment. It is in the photo.'],
        ['*¿Eres listo?*', 'That asks "Are you clever?" Your friend will look at you strangely!']], ['*Es* listo. | He is clever.', '*Está* listo. | He is ready.']],
      ['A?', 'And in a restaurant? I hear *está rico* about the food.'],
      ['T', 'Because you taste this plate, now: *está rico*, "it is delicious". But a person who *es rico* has a lot of money. That is on the card!', ['El pollo *está* rico. | The chicken is delicious.', 'Mi vecino *es* rico. | My neighbor is rich.']],
      ['T', 'One last trap: the party. *La fiesta es en mi casa.* It is a place, but we use *ser*! Why? A party does not stand there like a table. It is an event. It happens.', ['La mesa *está* en mi casa. | It stands there.', 'La fiesta *es* en mi casa. | It happens there.']],
      ['T?', 'So, a concert in the square, *la plaza*. Is a concert a thing or an event?', undefined, [
        ['*El concierto es en la plaza.*', 'Yes. A concert happens. It is an event: *es*.'],
        ['*El concierto está en la plaza.*', 'Does a concert stand there, like a table? No, it happens there.']], ['El concierto *es* en la plaza.', '= an event happens']],
      ['T!', 'Write this down. The card says what it is: *ser*. The photo shows where and how it is: *estar*. An event happens: *ser*. Now you try it.', ['# Write this down', 'the card: what? → *ser*', 'the photo: where? how? → *estar*', 'an event → *ser*']]
    ] },
    { dial: [['Verb', ['ser', 'estar']], ['Word', ['aburrido', 'listo', 'malo']]], at: [0, 0],
      show: (a, b) => { const w = ['aburrido', 'listo', 'malo'][b]; return [`Pablo *${a ? 'está' : 'es'}* ${w}.`, `Pablo is ${[['boring', 'clever', 'a bad person'], ['bored', 'ready', 'sick']][a][b]}.`, [a ? 'photo' : 'card', 'P', `${a ? 'Está' : 'Es'} ${w}`, [['bored', 'yes', 'no'], ['bored', 'yes', 'sad']][a][b]]]; },
      goals: [
        ['Pablo sits in a long class. Make "Pablo is bored".', [1, 0], 'A photo of this moment: *está aburrido*.', 'Is it on the card, or in the photo?'],
        ['The taxi is here. Make "Pablo is ready".', [1, 1], '"Ready" is a state of this moment.', 'Stay in the photo.'],
        ['He always has the best ideas. Make "Pablo is clever".', [0, 1], 'That is on his card: *es listo*. The same word, but a new meaning.', 'Card or photo?'],
        ['He has a fever and stays in bed. Make "Pablo is sick".', [1, 2], 'In Spain, *está malo* is "he is sick". But *es malo* is "he is a bad person"!', 'A fever is a state.']
      ] },
    { ask: 'How is the omelette?', es: '¿Qué tal la tortilla?', who: 'W', o: [
      ['*¡Está muy rica!*', 'You taste this one, now. That is the photo.', '¡Está muy rica!'],
      ['*¡Es muy rica!*', 'That sounds as if the omelette has a lot of money. You taste it _now_: *está*.'],
      ['*¡Hay muy rica!*', '*Hay* is "there is". You need a verb for the state.']] },
    { ask: 'Where is the party?', es: '¿Dónde *es* la fiesta?', who: 'V', o: [
      ['*Es en mi casa.*', 'A party happens. It is an event.', 'Es en mi casa.'],
      ['*Está en mi casa.*', 'A table stands in your home. A party _happens_ there.'],
      ['*Hay en mi casa.*', '*Hay* is for a new thing. Emma knows about the party.']] },
    { ask: 'My mother is from Cádiz, but she is in Madrid this week.', who: 'P', o: [
      ['*Es de Cádiz, pero está en Madrid.*', 'The card says "from Cádiz". The photo shows Madrid.', 'Es de Cádiz, pero está en Madrid.'],
      ['*Está de Cádiz, pero es en Madrid.*', 'Turn it around! Which part is on the card?'],
      ['*Es de Cádiz, pero es en Madrid.*', 'The first part is good. But a place now needs *estar*.']] },
    { sum: [
      ['What is the test?', 'The card says what it is: *ser*. The photo shows where and how it is: *estar*.'],
      ['Why *Madrid está en España*? It never moves!', 'The time is not important. A place always needs *estar*.'],
      ['What is the difference between *es aburrido* and *está aburrido*?', 'He is boring. He is bored.'],
      ['Why *la fiesta es en mi casa*?', 'A party is an event. It happens.']] }
  ]
});
Object.assign(WHY, {
  gusta: [
    { scene: [['L', '¿Te gusta el queso?', 'Do you like cheese?', 'ask'], ['A', 'Sí. ¡Y me gustan las gambas!', 'Yes. And I like shrimp!', 'yes'], ['L', '¡A mí también!', 'Me too!', 'yes'], ['A', '', 'Why not *yo gusto*? And why *gusta*, but then *gustan*?', 'ask']] },
    { class: [
      ['T', 'English says: "I like coffee". You are active, and the coffee does nothing. Spanish sees it the other way. The coffee does something to you: *me gusta el café*.', [['flow', 'coffee', [['A', 'yes']]], 'Me gusta el café. | Coffee pleases me.']],
      ['T', 'One word at a time. *El café* is the boss: it does the action. *Gusta* means "it pleases". And *me* means "to me". So: coffee is pleasing to me.', ['me → to me', 'gust*a* → it pleases', 'el café → the boss']],
      ['A?', 'So the coffee is active, and I only receive it?'],
      ['T!', 'Exactly! And English has this too. Think of "it disgusts me". You do not disgust the food. The food disgusts you! It is the same root: *gusto* is "taste".', ['= It dis*gusts* me.', '*Me gusta.*']],
      ['T?', 'Now there are many dogs: *los perros*. They please you. Who is the boss of the verb now?', ['el café → me gust*a*', 'los perros → me gust*?*'], [
        ['The dogs, so *me gustan*', 'Yes. The dogs are many. So the verb gets its *n*, like all verbs with "they".'],
        ['I am, so *me gusta*', 'You only receive it. Look at the active side: how many dogs are there?']], ['el café → me gust*a*', 'los perros → me gust*an*']],
      ['T', 'And an action, like "to dance"? An action is always one idea. So it is always *gusta*: *me gusta bailar*. Also with two actions: *me gusta bailar y viajar*.', ['Me gust*a* bailar. | I like to dance.', 'Me gust*a* bailar y viajar.']],
      ['V?', 'How do I say "you like" or "she likes"? Does the verb change?'],
      ['T', 'No! The verb looks only at the thing. You change the small word at the start: *me, te, le, nos, os, les*. It shows who receives it.', ['*me* gusta → I like it', '*te* gusta → you like it', '*le* gusta → he, she likes it', '*nos* gusta → we like it', '*os* gusta → you all like it', '*les* gusta → they like it']],
      ['T?', 'So how do you say "We like music"? Who is the boss?', undefined, [
        ['*Nos gusta la música.*', 'Yes. Music is one thing: *gusta*. It pleases us: *nos*.'],
        ['*Gustamos la música.*', 'Now _we_ are the boss, and we please the music! Turn it around.']], ['*Nos* gust*a* la música. | We like music.']],
      ['A?', 'Why is it *el café* and *la música*? In English, I like coffee, without "the".'],
      ['T', 'The boss of a Spanish sentence does not go out alone. It takes its *el* or *la* with it. *El café* is here all the coffee in the world.', ['- Me gusta café.', 'Me gusta *el* café.']],
      ['T', 'And who is *le*? He or she? To make it clear, Spanish puts the name in front: *A Lucía le gusta bailar*. The name and the *le* both stay.', ['*A Lucía le* gusta bailar. | Lucía likes to dance.', '- Lucía gusta bailar.']],
      ['T!', 'Write this down. The thing is the boss. One thing: *gusta*. Many things: *gustan*. And the small word shows who receives it. Now you try it.', ['# Write this down', 'el café → me gust*a*', 'los perros → me gust*an*', 'bailar → me gust*a*']]
    ] },
    { dial: ['who', ['Thing', ['coffee', 'churros', 'music']]], at: [0, 0],
      show: (a, b, set) => [`${Up(['me', 'te', 'le', 'nos', 'os', 'les'][a])} gust*${b === 1 ? 'an' : 'a'}* ${['el café', 'los churros', 'la música'][b]}.`, `${Up(en6(a, 'like', 'likes', set))} ${['coffee', 'churros', 'music'][b]}.`, ['flow', ['coffee', 'churros', 'music'][b], (set || SETS[a]).slice(0, 3).map(x => [x, 'yes'])]],
      goals: [
        ['Make "I like churros".', [0, 1], 'The churros are many, and they are the boss. So: *gustan*.', 'Look at the end of the verb.'],
        ['Now make "we like music".', [3, 2], 'Music is one thing: *gusta*. The people are in the small word: *nos*.', 'Take a friend. Does the verb look at you, or at the music?'],
        ['Now "they like coffee".', [5, 0], 'There are many people, but the coffee is one thing. So it is still *gusta*.', 'Leave the group. Does the verb get an *n*?']
      ] },
    { ask: 'Do you like shrimp?', es: '¿Te gustan las gambas?', who: 'L', o: [
      ['*Sí, me gustan.*', '*Me* is "to me". And the shrimp are many: *gustan*.', 'Sí, me gustan.'],
      ['*Sí, te gustan.*', '*Te* is "to you". She asks about you. So you say "to me".'],
      ['*Sí, gusto.*', 'Then you are the boss, and you please the shrimp! Turn it around.']] },
    { ask: 'I love Madrid! The verb *encantar* works like *gustar*. How do I say it?', who: 'P', o: [
      ['*Me encanta Madrid.*', 'Madrid enchants you. Madrid is the boss, and it is one city.', 'Me encanta Madrid.'],
      ['*Yo encanto Madrid.*', 'That says that Pablo enchants the city. Who does the action?'],
      ['*Me encantan Madrid.*', 'Madrid is only one city. So the verb needs no *n*.']] },
    { ask: 'My friends like cheese. What is correct?', who: 'V', o: [
      ['*A mis amigos les gusta el queso.*', '*Les* is "to them". The cheese is one thing: *gusta*.', 'A mis amigos les gusta el queso.'],
      ['*Mis amigos gustan el queso.*', 'That says that the friends please the cheese!'],
      ['*A mis amigos les gustan el queso.*', 'The friends are many. But the verb looks only at the cheese.']] },
    { sum: [
      ['Why *me gusta*, and not *yo gusto*?', 'The coffee does the action. It pleases me.'],
      ['Why *me gustan los perros*?', 'The dogs are many, and they are the boss of the verb.'],
      ['What does *nos* tell you in *nos gusta*?', 'Who receives it: we like it.'],
      ['Why *el café*, with *el*?', 'The boss of the sentence does not go out alone.']] }
  ],

  dia: [
    { scene: [['L', '¿A qué hora te levantas?', 'At what time do you get up?', 'ask'], ['A', 'Me levanto a las ocho.', 'I get up at eight.'], ['L', '¡Yo me levanto a las seis!', 'I get up at six!', 'wow'], ['A', '', 'What is this small *me*? And why did Lucía say *te*?', 'ask']] },
    { class: [
      ['T', 'Look at Lucía. She lifts a chair: *Lucía levanta la silla*. The action starts at the person, and it goes to the chair.', [['act', 'chair', [['L', '']]], 'Lucía levanta la silla. | Lucía lifts the chair.']],
      ['T', 'Now the chair is gone. Lucía lifts herself! The action goes out, and it comes back to the same person: *Lucía se levanta*.', [['act', '', [['L', 'yes']]], 'Lucía *se* levanta. | Lucía gets up.']],
      ['V?', 'So "to get up" is really "to lift yourself"?'],
      ['T!', 'Exactly. English hides this. Spanish says it. *Me ducho*: I shower myself. *Me visto*: I dress myself. *Me acuesto*: I put myself to bed.', ['*me* ducho → I shower', '*me* visto → I get dressed', '*me* acuesto → I go to bed']],
      ['T', 'The small word is a mirror. It shows the same person again: *me levanto, te levantas, se levanta*. Then *nos levantamos, os levantáis, se levantan*.', ['yo → *me* levanto', 'tú → *te* levantas', 'ella → *se* levanta', 'nosotros → *nos* levantamos', 'vosotros → *os* levantáis', 'ellos → *se* levantan']],
      ['T?', 'So each sentence has two signs for one person. Which one is correct for "I get up"?', undefined, [
        ['*Me levanto.*', 'Yes. *Me* and the *o* at the end are the same person: I.'],
        ['*Se levanto.*', 'Look in the mirror. *Se* shows "she", but the *o* says "I". Two different people!']], ['*Me* levant*o*. | two signs, one person']],
      ['A?', 'What happens if I forget the *me*?'],
      ['T', 'Then we wait for a thing. *Levanto* alone is "I lift". What do you lift? A chair? A bag? Only the *me* brings the action back to you.', ['Levanto... ~¿qué?~ | I lift... what?', '*Me* levanto. | I get up.']],
      ['V?', 'Where do I put the small word?'],
      ['T', 'Before a verb with a person in it: *me ducho*. But a full verb can hold it at the end: *voy a ducharme*. The two places are easy to hear.', ['*Me* ducho. | before the verb', 'Voy a duchar*me*. | at the end of the full verb']],
      ['T?', 'You are tired. The verb is *acostarse*. How do you say "I am going to go to bed"?', undefined, [
        ['*Voy a acostarme.*', 'Yes. You speak about yourself. So the mirror shows *me*, also at the end.'],
        ['*Voy a acostarse.*', '*Se* is the mirror for "she" or "he". But you stand in front of it!']], ['Voy a acostar*me*. | I am going to go to bed.']],
      ['T', 'That is why your word list says *levantarse*. The *se* at the end is a sign: here, the action comes back. When you use the verb, the mirror changes with the person.', ['levantar → to lift', 'levantar*se* → to get up']],
      ['T!', 'Write this down. The small word is a mirror. It must show the same person as the end of the verb. Now you try it.', ['# Write this down', '*me* levant*o* → I', '*te* levant*as* → you', '*nos* levant*amos* → we', '= two signs, one person']]
    ] },
    { dial: [['The action goes', ['to a chair', 'back']], 'who'], at: [0, 0],
      show: (a, b, set) => { const f = red(conj('levantar', 'pres')[b], 'levant'); return [a ? `${Up(['me', 'te', 'se', 'nos', 'os', 'se'][b]).replace(/.+/, '*$&*')} ${f}.` : `${Up(f)} la silla.`, `${Up(en6(b, a ? 'get up' : 'lift the chair', a ? 'gets up' : 'lifts the chair', set))}.`, ['act', a ? '' : 'chair', (set || SETS[b]).slice(0, 3).map(x => [x, a ? 'yes' : ''])]]; },
      goals: [
        ['Make "I get up".', [1, 0], 'The action comes back to you. So the mirror is there: *me*.', 'Let the action come back.'],
        ['Now make "we get up".', [1, 3], 'Two signs for "we": *nos* and *-amos*.', 'How many signs change?'],
        ['Now "they lift the chair".', [0, 5], 'The action goes to the chair. So there is no mirror.', 'Do you need the small word here?'],
        ['Now "you all get up". You speak to Pablo and Lucía.', [1, 4], 'Two signs for "you all": *os* and *-áis*.', 'Look at both red parts.']
      ] },
    { dial: [['Start', ['now', 'a plan', 'a must']], ['Person', ['I', 'you', 'we']]], at: [0, 0],
      show: (a, b) => { const p = ['me', 'te', 'nos'][b], i = [0, 1, 3][b], en = ['I', 'You', 'We'][b]; return [a ? `${Up(conj(a === 1 ? 'ir' : 'tener', 'pres')[i])} ${a === 1 ? 'a' : 'que'} duchar*${p}*.` : `*${Up(p)}* ${conj('duchar', 'pres')[i]}.`, `${en} ${a === 0 ? 'shower' : a === 1 ? `${b ? 'are' : 'am'} going to shower` : 'have to shower'}.`]; },
      goals: [
        ['Say your plan: "I am going to shower".', [1, 0], 'The full verb holds the small word at its end: *ducharme*.', 'Where does the *me* go?'],
        ['Now tell a friend: "you have to shower".', [2, 1], '*Tienes* is "you". So the mirror is *te*: *ducharte*.', 'Change the start and the person.']
      ] },
    { ask: 'I go to bed at eleven. And you?', es: '¿A qué hora *te* acuest*as*?', who: 'C', o: [
      ['*Me acuesto a las doce.*', 'She says *te*, and you answer with *me*.', 'Me acuesto a las doce.'],
      ['*Te acuesto a las doce.*', 'That says "I put _you_ to bed at twelve". Carmen laughs!'],
      ['*Acuesto a las doce.*', 'You put _who_ to bed? You need the mirror: *me*.']] },
    { ask: 'Lucía and I get dressed. *Vestirse* is a verb that changes: *me visto*. How do we say it?', who: 'V', o: [
      ['*Nos vestimos.*', 'The beat is on *ti*, so the *e* rests. And *nos* goes with *-imos*.', 'Nos vestimos.'],
      ['*Nos vistimos.*', 'Clap it: ves-TI-mos. The *e* has no beat, so it does not change.'],
      ['*Se vestimos.*', '*Se* is "she" or "they". With *-imos*, the mirror is *nos*.']] },
    { ask: 'On Sundays, I wash my car. Do I need a *me*?', who: 'P', o: [
      ['No: *lavo el coche*', 'The action goes to the car. It does not come back.', 'Los domingos lavo el coche.'],
      ['Yes: *me lavo*', 'That says "I wash myself". Pablo is clean, but the car is still dirty!']] },
    { sum: [
      ['What does the small *me* do?', 'It brings the action back to the same person.'],
      ['What is the difference between *levanto* and *me levanto*?', 'I lift a thing. I get up.'],
      ['Why is *se levanto* not possible?', 'The two signs must show one person: *me levanto*, *se levanta*.'],
      ['Where is the small word in *voy a ducharme*?', 'At the end of the full verb.']] }
  ],

  lola: [
    { scene: [['L', '¿Quién paga la cuenta?', 'Who pays the check?', 'ask'], ['A', 'Yo la pago.', 'I pay it.', 'yes'], ['L', '¿Y los churros? ¿Los pagas tú?', 'And the churros? Do you pay for them?', 'wow'], ['A', '', 'First *la*, then *los*. And they stand before the verb! Why?', 'ask']] },
    { class: [
      ['T', 'Listen to this. "Where is the book? I read the book. Give me the book!" That is boring. So English uses a small word: "it". Today we learn the Spanish "it".', ['= I read the book.', '= I read *it*.']],
      ['T', 'Spanish has two words for "it", because there are two families of nouns. *El libro* becomes *lo*. *La cuenta* becomes *la*.', ['el libro → *lo*', 'la cuenta → *la*']],
      ['T?', 'And if there are many? Think of *los billetes*, the tickets. What is the small word?', undefined, [
        ['*los*', 'Yes. The small word copies the family and the number. So *las llaves* become *las*.'],
        ['*lo*', '*Lo* is for only one thing. How many tickets are there?']], ['el libro → *lo*', 'la cuenta → *la*', 'los billetes → *los*', 'las llaves → *las*']],
      ['V?', 'Wait. *La*, *los* and *las* also mean "the"!'],
      ['T', 'Good eyes. They are old brothers with two jobs. Before a noun, *la* is "the": *la cuenta*. Before a verb, *la* is "it": *la pago*. So look at the next word.', ['*la* cuenta | before a noun: the check', '*la* pago | before a verb: I pay it']],
      ['A?', 'But why does it stand _before_ the verb? In English, it is after: I pay it.'],
      ['T', 'Because this word is weak. It never has the beat. It cannot stand alone, so it leans on the front of the verb. Say it like one word: *la pago*.', ['- Pago la.', '*La* pago. | I pay it.']],
      ['T', 'With a full verb, it can lean on the end: *quiero probarlo*. Do you remember *voy a ducharme*? It is the same rule. *Lo quiero probar* is correct too.', ['Quiero probar*lo*. | I want to try it.', '*Lo* quiero probar. | the same']],
      ['T?', 'A friend asks: *¿Tienes las llaves?* "Do you have the keys?" What do you answer?', ['¿Tienes las llaves?'], [
        ['*Sí, las tengo.*', 'Yes. The keys are feminine and many: *las*. And it leans on the front.'],
        ['*Sí, lo tengo.*', '*Lo* is for one masculine thing. Look at the noun: *las llaves*.']], ['+', 'Sí, *las* tengo. | Yes, I have them.']],
      ['T', 'Now a new question. Not "what?", but "to whom?". I give a book to Pablo. The book is the thing. Pablo receives it. For the person who receives, we use *le*.', ['*Le* doy un libro. | I give him a book.', 'the thing → *lo, la*', 'the receiver → *le*']],
      ['V?', 'And *me* and *te*? Which group are they in?'],
      ['T', 'Both! *Me ves* is "you see me". *Me das el pan* is "you give me the bread". With "me" and "you", one word does the two jobs. That is easier for you.', ['*Me* ves. | You see me.', '*Me* das el pan. | You give me the bread.']],
      ['T!', 'Write this down. The small word copies the noun, and it leans on the verb. For the person who receives, use *le*. Now you try it.', ['# Write this down', 'el libro → *lo* leo', 'la cuenta → *la* pago', 'las llaves → *las* tengo', 'to Pablo → *le* doy...']]
    ] },
    { dial: [['Thing', ['book', 'check', 'keys', 'churros']], ['Say', ['the name', 'it, them']]], at: [0, 0],
      show: (a, b) => { const n = ['el libro', 'la cuenta', 'las llaves', 'los churros'][a]; return [b ? `*${['Lo', 'La', 'Las', 'Los'][a]}* quiero.` : `Quiero ${n.replace(/^\w+/, '*$&*')}.`, `I want ${b ? a < 2 ? 'it' : 'them' : ['the book', 'the check', 'the keys', 'the churros'][a]}.`, ['things', ['book', 'bill', 'key', 'churros'][a], a === 2 ? 2 : 1]]; },
      goals: [
        ['Do not say "the book" again. Say "it".', [0, 1], '*El libro* becomes *lo*. And it jumps to the front.', 'Two things happen. Do you see both?'],
        ['Now you want the check. Say "it".', [1, 1], '*La cuenta* is feminine. So "it" is *la*.', 'Which family is *la cuenta*?'],
        ['Now you want the keys. Say "them".', [2, 1], 'Feminine and many: *las*.', 'How many keys are there?'],
        ['And now the churros. Say "them".', [3, 1], 'Masculine and many: *los*.', 'Which family is it now?']
      ] },
    { ask: 'Do you want to try the paella?', es: '¿Quieres probar la paella?', who: 'W', o: [
      ['*Sí, quiero probarla.*', '*La paella* becomes *la*. The full verb holds it at the end.', 'Sí, quiero probarla.'],
      ['*Sí, quiero probarlo.*', '*Lo* is masculine. Look at the noun: *la paella*.'],
      ['*Sí, quiero la probar.*', 'It cannot lean on this side of a full verb. Say *la quiero probar* or *quiero probarla*.']] },
    { ask: 'I write a message to my mother. Which small word is for her?', who: 'L', o: [
      ['*Le escribo un mensaje.*', 'She receives the message: *le*.', 'Le escribo un mensaje.'],
      ['*La escribo un mensaje.*', '*La* is the thing that you write. But your mother _receives_ it.'],
      ['*Lo escribo un mensaje.*', '*Lo* is a thing too. You need the word for the person who receives.']] },
    { ask: 'I read this: *La compro.* Is *la* here "the" or "it"?', who: 'V', o: [
      ['It is "it"', 'The next word is a verb. So *la* is a thing that you buy.', 'La compro.'],
      ['It is "the"', '"The" needs a noun after it. *Compro* is a verb.']] },
    { sum: [
      ['Why are there four words for "it" and "them"?', 'They copy the noun: its family and its number.'],
      ['How do you know if *la* is "the" or "it"?', 'Look at the next word. Before a verb, it is "it".'],
      ['Why does it stand before the verb?', 'It is weak, so it leans on the verb.'],
      ['When do you use *le*?', 'For the person who receives. In Madrid, you also hear *le veo*, "I see him". That is accepted for a man.']] }
  ],

  haz: [
    { scene: [['A', 'Perdona, ¿dónde está la plaza?', 'Excuse me, where is the square?', 'ask'], ['C', 'Sigue todo recto y gira a la derecha.', 'Go straight ahead and turn right.'], ['C', '¡Ven! ¡Mira el plano!', 'Come! Look at the map!', 'yes'], ['A', '', '*Sigue, gira, ven, mira.* What happened to these verbs?', 'ask']] },
    { class: [
      ['T', 'A command must be short and fast. "Look! Wait! Come!" English throws the word "you" away. Spanish throws something away too. Let us see what.', ['= ~You~ look!', '*¡Mira!*']],
      ['T', 'We start with *tú miras*, "you look". Take away the *tú*. Then take away the *s*. The rest is the command: *¡mira!*', ['tú mira*s* | you look', '*¡Mira!* | Look!']],
      ['T?', 'Now you do it. *Esperar* is "to wait": *tú esperas*. What is the command?', ['tú espera*s* | you wait'], [
        ['*¡Espera!*', 'Yes. The *s* is gone, and the command is ready.'],
        ['*¡Espero!*', '*Espero* is "I wait". Start with *tú esperas*, and cut only the last letter.']], ['+', '*¡Espera!* | Wait!']],
      ['V?', '*Mira* is also "he looks". How do people know?'],
      ['T', 'The situation tells them, and the voice. Your friend stands in front of you, and you say *¡mira!* That can only be a command.', ['Ana mira el plano. | Ana looks at the map.', '*¡Mira* el plano! | Look at the map!']],
      ['T', 'The verbs that change inside also change here, because the beat is on the vowel. *Tú sigues* gives *sigue*. *Tú cierras* gives *cierra*.', ['tú sigue*s* → *¡sigue!*', 'tú cierra*s* → *¡cierra!*']],
      ['A?', 'But Carmen said *ven*, not *viene*.'],
      ['T', 'The most used commands lost even more. People said them so often that the end fell off. There are only eight: *ven, ten, pon, sal*, and *haz, di, ve, sé*.', ['*ven, ten, pon, sal*', '= come, have, put, go out', '*haz, di, ve, sé*', '= do, say, go, be']],
      ['T?', 'Your friend is at the door. You want to say "Come here!" Which one is it?', undefined, [
        ['*¡Ven aquí!*', 'Yes. *Ven* is one of the short eight.'],
        ['*¡Viene aquí!*', 'That is "She comes here". The command lost its end. It is very short.']], ['*¡Ven* aquí! | Come here!']],
      ['T', 'Do you remember the weak words, like *me*? After a command, they lean on the end: *dime*, "tell me". *Dame*, "give me". A command is strong. It wants to be first.', ['di + me → *dime*', 'da + me → *dame*', 'levanta + te → *levántate*']],
      ['V?', 'Why does *levántate* have an accent? *Levanta* has none.'],
      ['T', 'The beat must stay in its place: *van*. But the word is longer now. Without the accent, you would read the beat in the wrong place. So we mark it.', [['beat', 'levanta'], ['beat', 'levántate']]],
      ['T', 'Is a command rude? In Spain, it is normal. In a bar, people say *ponme un café, por favor*. A smile and *por favor* make it nice.', ['*Ponme* un café, por favor.', '= A coffee for me, please.']],
      ['T!', 'Write this down. Take the *tú* form, and cut the *s*. Learn the short eight. The weak words lean on the end. Now you try it.', ['# Write this down', 'tú mira*s* → *¡mira!*', '*ven, ten, pon, sal*', '*haz, di, ve, sé*', 'di + me → *dime*']]
    ] },
    { dial: [['Verb', ['mirar', 'seguir', 'venir', 'hacer']], ['Say', ['tú...', 'command']]], at: [0, 0],
      show: (a, b) => { const v = ['mirar', 'seguir', 'venir', 'hacer'][a]; return [b ? `*¡${Up(conj(v, 'imp')[1])}${a === 3 ? 'lo' : ''}!*` : `Tú ${a === 3 ? 'lo ' : ''}${conj(v, 'pres')[1].replace(/s$/, '*s*')}.`, b ? ['Look!', 'Go on!', 'Come!', 'Do it!'][a] : ['You look.', 'You go on.', 'You come.', 'You do it.'][a]]; },
      goals: [
        ['Make a command: "Look!"', [0, 1], 'Only the *s* is gone: *¡mira!*', 'Which letter goes away?'],
        ['Now "Go on!"', [1, 1], '*Sigues* gives *sigue*. The *i* stays, because the beat is on it.', 'Is it the same trick?'],
        ['Now "Come!"', [2, 1], '*Vienes* gives *ven*. This is one of the short eight.', 'Is it still the same trick?'],
        ['And "Do it!"', [3, 1], '*Haz* is short too. And *lo*, "it", leans on the end: *hazlo*.', 'One more of the short eight.']
      ] },
    { ask: 'I am lost! How do I get to the metro?', en: 'Tell her: go straight ahead, and then turn left.', who: 'V', o: [
      ['*Sigue todo recto y gira a la izquierda.*', 'Two commands: *sigue* and *gira*.', 'Sigue todo recto y gira a la izquierda.'],
      ['*Sigo todo recto y giro a la izquierda.*', 'That is "I go on, and I turn". But Emma must walk, not you.'],
      ['*Seguir todo recto y girar a la izquierda.*', 'The full verb is only the name of the action. Emma needs a command.']] },
    { ask: 'You want to know the truth, *la verdad*. What do you say to me?', who: 'L', o: [
      ['*¡Dime la verdad!*', '*Di* and *me*. The weak word leans on the end.', '¡Dime la verdad!'],
      ['*¡Me di la verdad!*', 'A command wants to be first. Put the *me* at the end.'],
      ['*¡Dices la verdad!*', 'That is "You tell the truth". It is not a command.']] },
    { ask: 'Good morning! What can I get you?', who: 'W', o: [
      ['*Ponme un café, por favor.*', '*Pon* and *me*. In a bar in Spain, this is normal and friendly.', 'Ponme un café, por favor.'],
      ['*Pongo un café, por favor.*', 'That says that _you_ make the coffee. The waiter gives you his apron!'],
      ['*Pone un café, por favor.*', '*Poner* is in the short eight. The command lost its end: *pon*.']] },
    { sum: [
      ['How do you make a command for a friend?', 'Take the *tú* form, and cut the *s*: *miras*, *¡mira!*'],
      ['Why is it *ven*, and not *viene*?', 'People use it so often that the end fell off. There are eight like this.'],
      ['Where does *me* go in "tell me"?', 'At the end: *dime*. The command comes first.'],
      ['Why does *levántate* have an accent?', 'The word is longer, but the beat stays in its place.']] }
  ],

  hoy: [
    { scene: [['L', '¿Qué has hecho hoy?', 'What have you done today?', 'ask'], ['A', 'He comido con Pablo.', 'I have eaten with Pablo.', 'yes'], ['L', 'Yo todavía no he comido.', 'I have not eaten yet.', 'sad'], ['A', '', 'What is *he*? And why do we both say *comido*?', 'ask']] },
    { class: [
      ['T', 'Today we go into the past. The first past tense is easy for you, because English has the same one: "I have eaten". In Spanish, that is *he comido*.', ['he → have', 'comido → eaten', '*He comido.* | I have eaten.']],
      ['A?', 'But "I have" is *tengo*!'],
      ['T', 'Spanish has two verbs for "have". *Tener* holds a thing: *tengo un libro*. *Haber* holds no thing. It is only a helper. It opens the door to the past.', ['*Tengo* un libro. | I have a book.', '*He* comprado un libro. | I have bought a book.']],
      ['T', 'The helper shows the person: *he, has, ha, hemos, habéis, han*. Look at the ends. Your old friends are there again.', ['yo → he', 'tú → ha*s*', 'ella → ha', 'nosotros → he*mos*', 'vosotros → hab*éis*', 'ellos → ha*n*']],
      ['T', 'The second word is the finished action. Verbs with *-ar* take *-ado*: *hablado*. Verbs with *-er* and *-ir* take *-ido*: *comido, vivido*.', ['habl*ar* → habl*ado*', 'com*er* → com*ido*', 'viv*ir* → viv*ido*']],
      ['T?', 'Now think. Ana and Eva have eaten. They are two women. Does *comido* change?', undefined, [
        ['No: *han comido*', 'Right. The helper already shows the people. The second word shows only the action, so it never changes.'],
        ['Yes: *han comidas*', 'The helper *han* already says "they". The second word has only one job: the action.']], ['Ana y Eva *han* comid*o*. | They have eaten.']],
      ['V?', 'And when do I use this past?'],
      ['T', 'Think of time as a box. Today is not finished, so the box is open. All that you did today is still in the open box: *hoy he comido paella*.', [['box', false, 'hoy'], 'Hoy *he comido* paella.']],
      ['T', 'But yesterday is finished. That box is closed. For a closed box, Spain uses a different past tense: *ayer comí paella*. We learn it in the next lecture.', [['box', true, 'ayer'], 'Ayer *comí* paella.']],
      ['T?', '*Esta semana* means "this week". Is the box open or closed?', undefined, [
        ['Open: *esta semana he trabajado*', 'Yes. The week still goes on. So you use the helper.'],
        ['Closed: *esta semana trabajé*', 'Look at the calendar. Is this week finished? No. So the box is still open.']], [['box', false, 'esta semana'], 'Esta semana *he trabajado*.']],
      ['A?', 'Do they say it like this in all countries?'],
      ['T', 'Good question. In Mexico, people often say *hoy comí*. In Madrid, you hear *hoy he comido*. So with the helper, you sound like a person from Madrid.', ['Madrid → hoy *he comido*', 'Mexico → hoy *comí*']],
      ['T', 'Some old verbs have a short form: *hecho, visto, dicho, escrito*. English does it too: done, seen, said. They are few, and you will use them all the time.', ['hacer → *hecho*', 'ver → *visto*', 'decir → *dicho*', 'escribir → *escrito*']],
      ['T!', 'Write this down. A helper and a finished action. The helper changes, and the action does not. Use it for an open box. Now you try it.', ['# Write this down', 'he, has, ha + *-ado, -ido*', 'hoy, esta semana → the box is open', 'ayer → the box is closed']]
    ] },
    { dial: ['who', ['Verb', ['hablar', 'comer', 'hacer']]], at: [0, 0],
      show: (a, b, set) => { const v = ['hablar', 'comer', 'hacer'][b], [h, d] = conj(v, 'perf')[a].split(' '); return [b === 2 ? `Lo *${h}* ${d}.` : `*${Up(h)}* ${d}.`, `${Up(en6(a, 'have', 'has', set))} ${['spoken', 'eaten', 'done it'][b]}.`]; },
      goals: [
        ['Make "we have spoken".', [3, 0], 'Only the helper changed: *hemos*. The word *hablado* stays the same.', 'Take a friend. Which word changes?'],
        ['Now make "they have eaten".', [5, 1], '*Han* is "they". An *-er* verb takes *-ido*: *comido*.', 'Leave the group. Then change the verb.'],
        ['Now "you have done it". You speak to Pablo.', [1, 2], '*Hecho* is one of the old short forms. It does not change either.', 'Only Pablo is there.']
      ] },
    { dial: [['When', ['today', 'yesterday', 'this week']]], at: [0],
      show: a => [['Hoy *he comido* paella.', 'Ayer *comí* paella.', 'Esta semana *he comido* paella.'][a], ['Today I have eaten paella.', 'Yesterday I ate paella.', 'This week I have eaten paella.'][a], ['box', a === 1, ['hoy', 'ayer', 'esta semana'][a]]],
      goals: [
        ['Close the box. Go to yesterday.', [1], 'The day is finished. So the tense changes: *comí*. That is the next lecture.', 'What happens to the verb?'],
        ['Open it again: this week.', [2], 'The week still goes on. So the helper is back: *he comido*.', 'Find a time that is not finished.']
      ] },
    { ask: 'Did you see Pablo today?', es: '¿*Has visto* a Pablo hoy?', who: 'L', o: [
      ['*Sí, he visto a Pablo.*', '*Ver* has the short form *visto*. And she asks *has*, so you answer *he*.', 'Sí, he visto a Pablo.'],
      ['*Sí, he veído a Pablo.*', 'Your rule is good! But *ver* is one of the old short verbs: *visto*.'],
      ['*Sí, tengo visto a Pablo.*', '*Tener* holds a thing. Here you need the helper: *he*.']] },
    { ask: 'It is three o’clock! You did not eat yet.', es: '¿*Has comido* ya?', who: 'C', o: [
      ['*No, todavía no he comido.*', 'The *no* stands before the helper. The two words stay together.', 'No, todavía no he comido.'],
      ['*No, todavía he no comido.*', 'No word can stand between *he* and *comido*. They hold hands.'],
      ['*No, todavía no he comida.*', 'The second word never changes: *comido*. (*La comida* is the food!)']] },
    { ask: 'What about *este año*, "this year"? Is that box open?', who: 'V', o: [
      ['Yes: *este año he viajado mucho*', 'The year still goes on. The box is open.', 'Este año he viajado mucho.'],
      ['No: *este año viajé mucho*', 'It is closed only with *el año pasado*, "last year". This year still goes on.']] },
    { sum: [
      ['Why *he comido*, and not *tengo comido*?', '*Tener* holds a thing. *Haber* is the helper for the past.'],
      ['Why does *comido* never change?', 'The helper already shows the person.'],
      ['What is the open box?', 'A time that is not finished: *hoy, esta semana, este año*.'],
      ['What are the short forms of *hacer* and *ver*?', '*Hecho* and *visto*.']] }
  ]
});
Object.assign(WHY, {
  pasa: [
    { scene: [['P', '¡Anoche Lucía llegó a las tres!', 'Last night, Lucía arrived at three!', 'wow'], ['A', 'Yo llegué a las once.', 'I arrived at eleven.'], ['P', '¿Y cenaste?', 'And did you have dinner?', 'ask'], ['A', '', '*Llegó, llegué, cenaste.* What is this tense? And why the accents?', 'ask']] },
    { class: [
      ['T', 'Today you get the most important past tense: the preterite. Do not be afraid of the name. It only says two things: it happened, and it is finished.', [['rail', '', [[50, 'llegó']]], 'Lucía llegó anoche. | Lucía arrived last night.']],
      ['T', 'Think of a metro line. Each verb in the preterite is a stop. The train comes, it stops, and that is over. Then comes the next stop. *Llegó, cenó, llamó.*', [['rail', '', [[18, 'llegó'], [50, 'cenó'], [82, 'llamó']]], '*Llegó, cenó, llamó.* | She arrived, had dinner, and called.']],
      ['V?', 'But I know *ha llegado* too. What is the difference?'],
      ['T', 'Remember the box. Today is open: *hoy ha llegado*. Yesterday is closed: *ayer llegó*. A closed box needs the preterite. That is all.', ['hoy → ha llegado', 'ayer → *llegó*']],
      ['T', 'Now we build it. Take off *-ar*, and add the new ends: *hablé, hablaste, habló, hablamos, hablasteis, hablaron*.', ['yo → habl*é*', 'tú → habl*aste*', 'ella → habl*ó*', 'nosotros → habl*amos*', 'vosotros → habl*asteis*', 'ellos → habl*aron*']],
      ['A?', 'Why do *hablé* and *habló* have an accent?'],
      ['T', 'Because the beat is the only difference! Clap: *hablo*. The beat is at the start: "I speak", now. Clap: *habló*. The beat is at the end: "she spoke", and it is over.', [['beat', 'hablo'], '= I speak', ['beat', 'habló'], '= she spoke']],
      ['T?', 'So look at the accent. You read *Compró el pan.* What does it say?', ['Compr*ó* el pan.'], [
        ['She bought the bread.', 'Yes. The beat is at the end: it is finished, and somebody else did it.'],
        ['I buy the bread.', 'That is *compro*, with the beat at the start. Here the beat is at the end.']], ['compro → I buy', 'compr*ó* → she bought']],
      ['V?', '*Hablamos* is the same in the present and in the past!'],
      ['T', 'True. *Hablamos* is "we speak" and "we spoke". The other words tell you the time. English has the same thing: "I put" can be today or yesterday.', ['hoy *hablamos* → we speak', 'ayer *hablamos* → we spoke']],
      ['T', 'Now a puzzle: *llegar*, but *llegué*. Why is there a *u*? Before an *e*, the letter *g* has a different sound, like a strong "h". The *u* protects the old sound. You do not say it.', ['- llegé', 'lle*gué* | the u protects the g']],
      ['T?', 'The same thing happens with *buscar*. Before an *e*, the *c* loses its "k" sound. So how do you write "I looked for"?', ['bus*c*ar | with a "k" sound'], [
        ['*busqué*', 'Yes. *Qu* keeps the "k" sound. The ear is the boss, and the letters follow.'],
        ['*buscé*', 'In Madrid, that sounds like "bus-thay". The "k" is lost. Which letters keep it?']], ['llegar → lle*gué*', 'buscar → bus*qué*', 'empezar → empe*cé*']],
      ['T', 'How do you know that the box is closed? Look for these words: *ayer, anoche, la semana pasada, hace dos días*. When you see one, the train made a stop.', ['*ayer* | yesterday', '*anoche* | last night', 'la semana *pasada* | last week', '*hace* dos días | two days ago']],
      ['T!', 'Write this down. A stop on the line, finished: the preterite. The beat is at the end, because the action ended. Now you try it.', ['# Write this down', 'a stop, finished → preterite', 'I → habl*é*', 'you → habl*aste*', 'she, he → habl*ó*']]
    ] },
    { dial: ['who', ['When', ['hoy', 'ayer']]], at: [0, 0],
      show: (a, b, set) => { const f = conj('hablar', b ? 'pret' : 'pres')[a]; return [`${b ? 'Ayer' : 'Hoy'} ${red(f, 'habl')} con Ana.`, `${b ? 'Yesterday' : 'Today'} ${en6(a, b ? 'spoke' : 'speak', b ? 'spoke' : 'speaks', set)} with Ana.`, ['beat', f]]; },
      goals: [
        ['Go to yesterday: "I spoke".', [0, 1], 'The beat jumped to the end: *hablé*.', 'Watch the big red part.'],
        ['Now "she spoke".', [2, 1], '*Habló*. The same letters as *hablo*, but the beat is at the end.', 'Tap Emma only.'],
        ['Go back to today: "I speak".', [0, 0], '*Hablo*, *habló*. One beat makes the difference between you and her, now and then.', 'Where is the beat now?'],
        ['Now "they spoke", yesterday.', [5, 1], '*Hablaron*. The *n* is still the sign of "they".', 'Which old sign do you see at the end?']
      ] },
    { dial: [['Verb', ['llegar', 'buscar', 'empezar']], ['Who?', ['yo', 'ella']]], at: [0, 1],
      show: (a, b) => { const v = ['llegar', 'buscar', 'empezar'][a], f = conj(v, 'pret')[b ? 2 : 0]; return [b ? red(f, v.slice(0, -2)) : f.replace(/(gu|qu|c)é$/, '*$1*é'), `${b ? 'she' : 'I'} ${['arrived', 'looked for', 'started'][a]}`]; },
      goals: [
        ['Make "I arrived".', [0, 0], 'The *u* protects the sound of the *g*. You do not say the *u*.', 'What comes in before the *é*?'],
        ['Now "I started".', [2, 0], 'Spanish does not like *z* before *e*. The *c* has the same sound: *empecé*.', 'What happens to the *z*?'],
        ['Now "she looked for".', [1, 1], 'Before an *o*, the *c* is safe. So nothing changes: *buscó*.', 'Does the *c* change here?']
      ] },
    { ask: 'What did you buy yesterday?', es: '¿Qué compr*aste* ayer?', who: 'P', o: [
      ['*Compré un libro.*', 'He asks with *-aste*, "you". You answer with *-é*, "I".', 'Compré un libro.'],
      ['*Compró un libro.*', 'That is "she" or "he". You speak about yourself.'],
      ['*Compro un libro.*', 'That is now. But *ayer* is a closed box.']] },
    { ask: 'Today I have arrived late: *Hoy he llegado tarde*. And yesterday?', who: 'L', o: [
      ['*Ayer llegué a las ocho.*', '*Ayer* is a closed box. So you need the preterite.', 'Ayer llegué a las ocho.'],
      ['*Ayer he llegado a las ocho.*', 'The helper *he* is for an open box. Is yesterday open?'],
      ['*Ayer llego a las ocho.*', 'That is the present. The beat must go to the end.']] },
    { ask: 'Which sentence is a stop on the line?', who: 'V', o: [
      ['*Anoche Pablo llamó.*', 'He called one time, and it is over.', 'Anoche Pablo llamó.'],
      ['*Pablo llama todos los días.*', 'That goes on, day after day. The train does not stop.'],
      ['*Pablo va a llamar.*', 'That is a plan. The train is not there yet.']] },
    { sum: [
      ['What does the preterite tell you?', 'It happened, and it is finished: a stop on the line.'],
      ['Why does *habló* have an accent?', 'The beat is at the end. Without it, *hablo* is "I speak".'],
      ['Why *llegué*, with a *u*?', 'The *u* protects the sound of the *g*.'],
      ['*Hoy he llegado*, but *ayer llegué*. Why?', 'Today is an open box. Yesterday is closed.']] }
  ],

  paser: [
    { scene: [['L', '¿Comiste bien ayer?', 'Did you eat well yesterday?', 'ask'], ['A', 'Sí, comí paella.', 'Yes, I ate paella.', 'yes'], ['L', 'Pablo pidió tres platos… ¡y no durmió!', 'Pablo ordered three plates... and he did not sleep!', 'wow'], ['A', '', 'I know *dormir*. So why is it *durmió*, with a *u*?', 'ask']] },
    { class: [
      ['T', 'Last time, we had *hablé* and *habló*. Today: the same tense, but for verbs with *-er* and *-ir*. The idea is the same. It is a stop on the line.', [['rail', '', [[30, 'comí'], [70, 'salí']]], '*Comí* y *salí*. | I ate, and I went out.']],
      ['T', 'I have good news. The two families share one set of ends. Listen: *comí, comiste, comió, comimos, comisteis, comieron*.', ['yo → com*í*', 'tú → com*iste*', 'ella → com*ió*', 'nosotros → com*imos*', 'vosotros → com*isteis*', 'ellos → com*ieron*']],
      ['V?', 'It looks like the *-ar* set. But there is an *i* everywhere.'],
      ['T!', 'Yes! Put them side by side: *hablaste, comiste*. *Hablaron, comieron*. The *a* became an *i*. And the beat is still at the end.', ['habl*aste* ; com*iste*', 'habl*ó* ; com*ió*', 'habl*aron* ; com*ieron*']],
      ['T?', '*Abrir* is "to open". How do you say "She opened the door"?', undefined, [
        ['*Abrió la puerta.*', 'Yes. *-ió* is "she" or "he". The beat is at the end.'],
        ['*Abrí la puerta.*', 'That is "_I_ opened the door". You need the end for "she".']], ['Abr*ió* la puerta. | She opened the door.']],
      ['A?', 'Are "we eat" and "we ate" the same again?'],
      ['T', '*Comemos* is now, and *comimos* is the past. You hear the difference. But *vivimos* is both, because this verb always has an *i*. Then a word like *ayer* helps you.', ['now ; past', 'com*e*mos ; com*i*mos', 'viv*i*mos ; viv*i*mos']],
      ['V?', 'And why *durmió*? The verb is *dormir*, with an *o*.'],
      ['T', 'This is about your mouth. Say *ió*. Your mouth is almost closed. The *o* comes just before it, and your mouth closes too early. So the *o* becomes a *u*: *durmió*.', ['- dormió', 'd*u*rmió, d*u*rmieron']],
      ['T', 'The same thing happens in *pedir*. The *e* closes to an *i*: *pidió, pidieron*. It happens only in *-ir* verbs, and only before *ió* and *ie*. *Yo pedí* is normal.', ['yo → pedí', 'ella → p*i*dió', 'ellos → p*i*dieron']],
      ['T?', 'So what about "I slept badly"? Is there an *ió* in this form?', undefined, [
        ['No: *dormí mal*', 'Right. Only an *í*. So the *o* is safe.'],
        ['Yes: *durmí mal*', 'Say the end slowly: *mí*. There is no *ió*. So the *o* does not close.']], ['yo → dormí', 'ella → d*u*rm*ió*']],
      ['T', 'The last puzzle: *leer*, "to read". You expect *leió*. But between two vowels, a weak *i* becomes a *y*: *leyó*. Say the two forms. You hear almost no difference.', ['- leió', 'le*y*ó, le*y*eron']],
      ['T!', 'Write this down. One set for two families. In *-ir* verbs, the end *ió* closes the vowel before it. Now you try it.', ['# Write this down', 'I → com*í*', 'you → com*iste*', 'she, he → com*ió*', '-ir → p*i*dió, d*u*rmió']]
    ] },
    { dial: ['who', ['Verb', ['comer', 'dormir', 'pedir']]], at: [0, 0],
      show: (a, b, set) => { const f = conj(['comer', 'dormir', 'pedir'][b], 'pret')[a], low = b && [2, 5].includes(a); return [low ? f.replace(/^(.)(.)/, '$1*$2*') : red(f, ['com', 'dorm', 'ped'][b]), en6(a, ['ate', 'slept', 'ordered'][b], ['ate', 'slept', 'ordered'][b], set), ['beat', f]]; },
      goals: [
        ['Make "she ate".', [2, 0], '*Comió*. An *-er* verb never closes its vowel.', 'Tap Emma only.'],
        ['Now "she slept".', [2, 1], 'The *ió* closes the *o* to a *u*: *durmió*.', 'Look at the first vowel.'],
        ['Now "we slept".', [3, 1], 'There is no *ió* here. So the *o* is safe: *dormimos*.', 'Does the vowel still close?'],
        ['Now "they ordered".', [5, 2], '*Pidieron*: the *ie* closes the vowel too. The *e* becomes an *i*.', 'Which vowel closes now?']
      ] },
    { ask: 'I ask you and Pablo.', es: '¿A qué hora sal*isteis* anoche?', who: 'L', o: [
      ['*Salimos a las diez.*', 'She asks "you all": *-isteis*. You answer "we": *-imos*.', 'Salimos a las diez.'],
      ['*Salieron a las diez.*', 'That is "they". But you were there!'],
      ['*Salisteis a las diez.*', 'That is "you all went out". You are in the group.']] },
    { ask: 'Who ordered the omelette? You did.', es: '¿Quién pidió la tortilla?', who: 'W', o: [
      ['*Yo pedí la tortilla.*', '*Pedí* has no *ió*. So the *e* is safe.', 'Yo pedí la tortilla.'],
      ['*Yo pidí la tortilla.*', 'Only *ió* and *ie* close the vowel. *Pedí* has only an *í*.'],
      ['*Yo pidió la tortilla.*', '*Pidió* is "she" or "he". You need the "I" form.']] },
    { ask: 'Why is there a *y* in *leyó*?', who: 'V', o: [
      ['A weak *i* stands between two vowels.', 'There, the *i* becomes a *y*. The same in *oyó*, "she heard".', 'leyó, oyó'],
      ['The *y* means "and".', 'That is a different word. Here it is only a sound.'],
      ['*Leer* is a new type of verb.', 'It uses the same ends. Only the letter changes.']] },
    { sum: [
      ['Which ends do *comer* and *vivir* share in the past?', 'All of them: *-í, -iste, -ió, -imos, -isteis, -ieron*.'],
      ['Why *durmió*, and not *dormió*?', 'The *ió* closes the *o* to a *u*.'],
      ['Why *yo dormí*, with an *o*?', 'There is no *ió*. So the vowel is safe.'],
      ['*Comemos* or *comimos*: which one is the past?', '*Comimos*. The past has an *i*.']] }
  ],

  fui: [
    { scene: [['P', '¿Qué hiciste el sábado?', 'What did you do on Saturday?', 'ask'], ['A', 'Fui a Toledo.', 'I went to Toledo.', 'yes'], ['P', '¿Y cómo fue?', 'And how was it?', 'ask'], ['A', '', '*Fui* is "I went", but *fue* is "it was"? How can that be?', 'ask']] },
    { class: [
      ['T', 'Today we meet the rebels. They are the most used verbs in the past, and they do not follow the normal rule. But they are a family, and a family has its own logic.', ['I went → *fui*', 'I did → *hice*', 'I had → *tuve*']],
      ['T', 'The first one is *fui*. It has two meanings! *Ir*, "to go", and *ser*, "to be", share one preterite: *fui, fuiste, fue, fuimos, fuisteis, fueron*.', ['yo → fui', 'tú → fuiste', 'ella → fue', 'nosotros → fuimos', 'vosotros → fuisteis', 'ellos → fueron']],
      ['V?', 'That is crazy! How do I know which verb it is?'],
      ['T', 'Look at the next word. *Fui a Toledo*: there is an *a*, "to". So you went. *Fue un día perfecto*: here you can put the equals sign. So it was.', ['Fui *a* Toledo. | I went to Toledo.', 'Fue *=* un día perfecto. | It was a perfect day.']],
      ['T?', 'You read *La fiesta fue muy divertida.* What does it say?', ['La fiesta *fue* muy divertida.'], [
        ['The party was a lot of fun.', 'Yes. There is no *a*, and the party equals "fun". So it is *ser*.'],
        ['The party went away.', 'Can a party walk? Look for the *a*. It is not there.']], ['+', '= The party was a lot of fun.']],
      ['T', 'Now the strong family. The start of the verb is new, so learn the "I" form: *tener, tuve*. *Estar, estuve*. *Poder, pude*. *Hacer, hice*. *Venir, vine*.', ['tener → *tuve*', 'estar → *estuve*', 'poder → *pude*', 'hacer → *hice*', 'venir → *vine*']],
      ['A?', 'Where are the accents? It was *hablé* and *habló*.'],
      ['T', 'Clap, and you know it. *Hablé*: the beat is at the end. *Tuve*: the beat is at the start! In this family, the start is strong. So the end needs no accent.', [['beat', 'hablé'], ['beat', 'tuve']]],
      ['T', 'And all the strong verbs share one set of ends: *tuve, tuviste, tuvo, tuvimos, tuvisteis, tuvieron*. Learn it one time, and use it for the full family.', ['yo → tuv*e*', 'tú → tuv*iste*', 'ella → tuv*o*', 'nosotros → tuv*imos*', 'vosotros → tuv*isteis*', 'ellos → tuv*ieron*']],
      ['T?', '"I could" is *pude*. So how do you say "She could not come"?', ['yo → pud*e*'], [
        ['*No pudo venir.*', 'Yes. The strong start *pud*, and the short end *o*. No accent.'],
        ['*No pudió venir.*', '*-ió* is for normal verbs, like *comió*. The strong family has a short end.']], ['yo → pud*e*', 'ella → pud*o*']],
      ['V?', 'And *hizo*? Why is there a *z*? It is *hice*, with a *c*.'],
      ['T', 'The ear is the boss again. Before an *o*, the *c* sounds like a "k": *hico*. To keep the soft sound of *hice*, we write a *z*: *hizo*.', ['- hico', 'hi*c*e, hi*z*o']],
      ['T!', 'Write this down. *Fui* with an *a*: you went. *Fue* without it: it was. A strong start needs no accent. Now you try it.', ['# Write this down', 'fui *a*... → I went', 'fue *=*... → it was', 'a strong start → no accent', 'I tuv*e*, she tuv*o*']]
    ] },
    { dial: ['who', ['Verb', ['ir', 'tener', 'hacer']]], at: [0, 0],
      show: (a, b, set) => { const f = conj(['ir', 'tener', 'hacer'][b], 'pret')[a]; return [b === 2 && a === 2 ? 'hi*zo*' : red(f, ['fu', 'tuv', 'hic'][b]), en6(a, ['went', 'had', 'did'][b], ['went', 'had', 'did'][b], set), ['beat', f]]; },
      goals: [
        ['Make "we went".', [3, 0], '*Fuimos*. It is also "we were". The next word shows which one.', 'Take a friend.'],
        ['Now "she had".', [2, 1], '*Tuvo*. The beat is at the start. So there is no accent.', 'Where is the beat?'],
        ['Now "she did".', [2, 2], '*Hizo*. The *z* keeps the soft sound before the *o*.', 'Change only the verb. Look at the letters.'],
        ['Now "they had".', [5, 1], '*Tuvieron*. The old *n* is there again: "they".', 'Leave the group.']
      ] },
    { dial: [['The next words', ['a Toledo', 'un día perfecto', 'al cine']]], at: [0],
      show: a => [`Fue *${['a Toledo', 'un día perfecto', 'al cine'][a]}*.`, ['She went to Toledo.', 'It was a perfect day.', 'She went to the movies.'][a]],
      goals: [
        ['Change the meaning. Make "it was".', [1], 'There is no *a*. The equals sign fits. So it is *ser*.', 'Look for the small *a*.'],
        ['Now somebody goes to a place again.', [2], '*Al* is *a* and *el* together. The *a* is there. So it is *ir*.', 'Which words have an *a* inside?']
      ] },
    { ask: 'What did you do yesterday?', es: '¿Qué hic*iste* ayer?', who: 'L', o: [
      ['*Fui al cine.*', '*Fui* is the "I" form. And *al* shows that you went.', 'Fui al cine.'],
      ['*Fue al cine.*', '*Fue* is "she" or "he". You speak about yourself.'],
      ['*Voy al cine.*', 'That is now. *Ayer* is a closed box.']] },
    { ask: 'Ana told me the truth. How do I say it?', who: 'P', o: [
      ['*Ana me dijo la verdad.*', '*Decir* is strong: *dije, dijo*. The beat is at the start.', 'Ana me dijo la verdad.'],
      ['*Ana me dijó la verdad.*', 'Clap it: DI-jo. The beat is at the start. So it needs no accent.'],
      ['*Ana me dició la verdad.*', '*Decir* is in the strong family. Think of *dije*.']] },
    { ask: 'I came by metro. And you?', es: '¿Vin*iste* en metro?', who: 'C', o: [
      ['*Sí, vine en metro.*', '*Venir* is strong: *vine, viniste, vino*.', 'Sí, vine en metro.'],
      ['*Sí, viniste en metro.*', 'That is "you came". You speak about yourself.'],
      ['*Sí, vení en metro.*', 'You used the normal rule. But *venir* is a rebel: *vine*.']] },
    { sum: [
      ['How do you know if *fue* is "went" or "was"?', 'With an *a*, it is "went". With an equals sign, it is "was".'],
      ['Why does *tuvo* have no accent?', 'The beat is at the start. Only a beat at the end needs the accent.'],
      ['Why *hizo*, with a *z*?', 'It keeps the soft sound of *hice* before an *o*.'],
      ['How do you learn a strong verb?', 'With the "I" form: *tener, tuve*. The ends are always the same.']] }
  ],

  era: [
    { scene: [['C', 'De niña, yo vivía en un pueblo.', 'As a child, I lived in a small town.'], ['A', '¿Y cómo era?', 'And what was it like?', 'ask'], ['C', 'Era pequeño. Jugábamos en la calle.', 'It was small. We used to play in the street.', 'yes'], ['A', '', '*Vivía, era, jugábamos.* Another past tense? Why do I need two?', 'wow']] },
    { class: [
      ['T', 'You know the preterite: a stop on the line. But a trip is not only stops. Most of the time, the train is on the line. This is the second past tense: the imperfect.', [['rail', 'llovía', []], 'Llovía. | It was raining.']],
      ['T', 'Close your eyes. Think of your home when you were ten. What did it look like? What did you do each day? You see no start and no end. It is a film, not a photo.', ['a photo → I ate one time', 'a film → I used to eat']],
      ['T', 'English shows this too. You say "I _used to_ play", or "I _was_ play_ing_". When you can say it like that, Spanish uses the imperfect.', ['I used to play → jug*aba*', 'I was eating → com*ía*']],
      ['T', 'And the forms? They are the easiest in the language. Verbs with *-ar* take *-aba*: *hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban*.', ['yo → habl*aba*', 'tú → habl*abas*', 'ella → habl*aba*', 'nosotros → habl*ábamos*', 'vosotros → habl*abais*', 'ellos → habl*aban*']],
      ['T', 'Verbs with *-er* and *-ir* take *-ía*: *comía, vivía, tenía*. Again, one set for two families. No vowel breaks, and no rebels.', ['com*er* → com*ía*', 'viv*ir* → viv*ía*', 'ten*er* → ten*ía*']],
      ['V?', '"I" and "she" have the same form: *hablaba*. How do people know who it is?'],
      ['T', 'Here, the word *yo* finally gets a job. When it is not clear, people say it: *Yo leía y ella cocinaba*.', ['*Yo* leía, *ella* cocinaba. | I was reading, she was cooking.']],
      ['T?', 'As a child, Pablo played on the beach *todos los días*, "every day". Is that one stop, or the line?', ['todos los días | every day'], [
        ['The line: *jugaba*', 'Yes. Again and again. You cannot count the days.'],
        ['One stop: *jugó*', 'One stop is one day. But this went on, day after day.']], ['Jug*aba* todos los días. | He used to play every day.']],
      ['A?', 'And the irregular verbs? How many are there this time?'],
      ['T!', 'Only three in the full language! *Ser* is *era*. *Ir* is *iba*. *Ver* is *veía*. That is a gift for you.', ['ser → *era*', 'ir → *iba*', 'ver → *veía*']],
      ['T', 'Use this tense to paint the picture: the time, the weather, the age, the feelings. *Eran las ocho. Llovía. Yo tenía diez años.* You only see the scene.', ['*Eran* las ocho. | the time', '*Llovía*. | the weather', '*Tenía* diez años. | the age']],
      ['T?', '*Había* is the past of *hay*. You read *Había un perro en la calle.* What does this sentence do?', ['*Había* un perro en la calle.'], [
        ['It paints the picture.', 'Yes: "There was a dog in the street." The scene is ready. Now a story can start.'],
        ['It tells a finished action.', 'What did the dog do? Nothing. It is only a part of the picture.']], ['+', '= There was a dog in the street.']],
      ['T!', 'Write this down. The line, the film, the picture: the imperfect. In our last lecture, we put the two past tenses together. Now you try it.', ['# Write this down', 'the line → imperfect', '-ar → habl*aba*', '-er, -ir → com*ía*', '*era, iba, veía*']]
    ] },
    { dial: ['who', ['Verb', ['jugar', 'vivir', 'ser']]], at: [0, 0],
      show: (a, b, set) => { const f = conj(['jugar', 'vivir', 'ser'][b], 'impf')[a]; return [red(f, ['jug', 'viv', '-'][b]), en6(a, ['used to play', 'used to live', a === 0 ? 'was' : 'were'][b], ['used to play', 'used to live', 'was'][b], set), ['beat', f]]; },
      goals: [
        ['Make "we used to play".', [3, 0], '*Jugábamos*. The beat stays on the same *a*. So the long word needs an accent.', 'Look for the accent.'],
        ['Now "they used to live".', [5, 1], '*Vivían*. An *-ir* verb takes *-ía*, and *n* is "they".', 'Leave the group. Then change the verb.'],
        ['Now "she was".', [2, 2], '*Era*. "I" and "she" have the same form. So people often add *yo* or *ella*.', 'Tap Emma only.']
      ] },
    { dial: [['When', ['one day', 'every summer']]], at: [0],
      show: a => [['Un día *fui* a la playa.', 'Cada verano *iba* a la playa.'][a], ['One day, I went to the beach.', 'Every summer, I used to go to the beach.'][a], a ? ['rail', 'iba', []] : ['rail', '', [[50, 'fui']]]],
      goals: [
        ['Make it a habit: every summer.', [1], 'You cannot count the trips. It is the line: *iba*.', 'What happens to the picture? And to the verb?'],
        ['Now only one day again.', [0], 'One trip, one stop: *fui*. You can count it.', 'Go back to one trip.']
      ] },
    { ask: 'Tell me about your home when you were a child.', es: '¿Cómo *era* tu casa?', who: 'C', o: [
      ['*Era pequeña, pero bonita.*', 'You paint a picture. So you use the imperfect.', 'Era pequeña, pero bonita.'],
      ['*Fue pequeña, pero bonita.*', '*Fue* is a stop: it was, and it ended. But you only describe the home.'],
      ['*Es pequeña, pero bonita.*', 'That is now. Carmen asks about the past.']] },
    { ask: 'How do I say "I was ten years old"?', who: 'P', o: [
      ['*Tenía diez años.*', 'The age is a part of the picture. And in Spanish, you _have_ years.', 'Tenía diez años.'],
      ['*Tuve diez años.*', 'That is a stop: "I turned ten, and it ended". The age is the scene of your story.'],
      ['*Era diez años.*', 'You are not ten years. You have them: *tener*.']] },
    { ask: 'Why do people say *yo* more often with this tense?', who: 'V', o: [
      ['*Yo* and *ella* have the same form.', '*Yo cantaba, ella cantaba.* Only the small word shows the person.', 'Yo cantaba, ella cantaba.'],
      ['It is more polite.', 'No, it is only to be clear. Compare *yo cantaba* and *ella cantaba*.'],
      ['*Yo* is necessary in all tenses.', 'Think of *hablo*. The *o* already says "I".']] },
    { sum: [
      ['What is the imperfect?', 'The line: it went on, or it happened again and again.'],
      ['How do you hear it in English?', '"I used to play", "I was playing".'],
      ['What are the ends?', '*-aba* for *-ar* verbs, and *-ía* for the others.'],
      ['Which three verbs are irregular?', '*Era, iba, veía*.']] }
  ],

  dos: [
    { scene: [['L', '¿Por qué no contestaste anoche?', 'Why did you not answer last night?', 'ask'], ['A', 'Dormía cuando sonó el teléfono.', 'I was asleep when the phone rang.', 'bored'], ['L', '¡Eran las nueve!', 'It was nine o’clock!', 'wow'], ['A', '', '*Dormía, sonó, eran.* Two past tenses together! How do I choose?', 'ask']] },
    { class: [
      ['T', 'This is our last lecture, and it is the most beautiful one. You know the stop, and you know the line. Today we put them together, and you can tell a story.', [['rail', 'dormía', [[60, 'sonó']]], 'Dormía cuando sonó el teléfono. | I was asleep when the phone rang.']],
      ['T', 'Look at the picture. *Dormía* is the line. It was there already, and it went on. *Sonó* is the stop. It cuts into the line. Two tenses, because there are two jobs.', ['+', 'dorm*ía* → the line', 'son*ó* → the stop']],
      ['V?', 'So I do not look at the verb. I look at its job in the story?'],
      ['T!', 'Exactly! Ask two questions. "What was it like?" That is the line. "What happened?" That is a stop. With these two questions, you can always choose.', ['What was it like? → *imperfect*', 'What happened? → *preterite*']],
      ['T?', 'Try it. *Llovía y hacía frío.* "It was raining, and it was cold." Which question does this sentence answer?', ['Llovía y hacía frío.'], [
        ['What was it like?', 'Yes. It is only the picture. Nothing happened yet.'],
        ['What happened?', 'Who did something? Nobody. You only see the weather.']], ['Llov*ía* y hac*ía* frío. | What was it like?']],
      ['T', 'And now the action comes: *De repente, Ana abrió la puerta y entró.* "Suddenly, Ana opened the door and came in." Stop, and stop. Each stop moves the story.', [['rail', 'llovía', [[36, 'abrió'], [72, 'entró']]], 'De repente, Ana *abrió* y *entró*.']],
      ['T', 'So a story works like a film. First, the imperfect shows the place, the time and the weather. Then the preterite makes things happen.', ['the scene → *Llovía. Eran las ocho.*', 'the action → *Ana entró.*']],
      ['A?', 'Can one verb be in both tenses?'],
      ['T', 'Yes, and then the story changes! *Cuando llegué, Ana cocinaba*: she was cooking already. *Cuando llegué, Ana cocinó*: I arrived, and _then_ she cooked.', ['Cuando llegué, Ana cocin*aba*. | She was cooking already.', 'Cuando llegué, Ana cocin*ó*. | I arrived. Then she cooked.']],
      ['T?', '"As a child, I used to go to the beach every summer." Which verb do you need?', undefined, [
        ['*Iba a la playa cada verano.*', 'Yes. Again and again: the line.'],
        ['*Fui a la playa cada verano.*', '*Fui* is one trip. But this was a habit, summer after summer.']], ['*Iba* cada verano. | a habit', '*Fui* el verano pasado. | one trip']],
      ['V?', 'And if it was long? "I lived in Paris for ten years." Ten years is a long line!'],
      ['T', 'Ah, the famous trap! We say *Viví diez años en París*, with the preterite. You count the time from start to end. So the box is closed. Long is not important. Closed is important.', ['*Viví* diez años en París. | closed: ten years', '*Vivía* en París. | open: we see no end']],
      ['T?', 'The last question. "It was ten when Pablo arrived." *Eran las diez cuando Pablo…*', ['Eran las diez cuando Pablo...'], [
        ['*…llegó.*', 'Yes! The time is the picture, and Pablo is the stop. You can tell a story now.'],
        ['*…llegaba.*', 'What happened? Pablo arrived. First he was not there, and then he was. That is a stop.']], ['Er*an* las diez cuando Pablo lleg*ó*.']],
      ['T!', 'Write this down. "What was it like?" "What happened?" Two questions, two tenses. I am proud of you, class. Now it is your turn, one last time.', ['# Write this down', 'What was it like? → *-aba, -ía*', 'What happened? → *-é, -ó*', 'I count the time → closed, *-é, -ó*']]
    ] },
    { dial: [['Ana', ['cocinaba', 'cocinó']]], at: [1],
      show: a => [`Cuando llegué, Ana *${a ? 'cocinó' : 'cocinaba'}*.`, a ? 'When I arrived, Ana cooked. (First I came, then she cooked.)' : 'When I arrived, Ana was cooking.', a ? ['rail', '', [[30, 'llegué'], [70, 'cocinó']]] : ['rail', 'cocinaba', [[62, 'llegué']]]],
      goals: [
        ['You open the door, and the food smells good already. Tell that story.', [0], 'She was cooking before you came. The line was already there.', 'When did Ana start?'],
        ['Now Ana waits for you. You arrive, and then she cooks.', [1], 'Two stops, one after the other: *llegué*, *cocinó*.', 'What happened first? And then?']
      ] },
    { dial: [['When', ['ayer', 'cada verano', 'una vez', 'antes']]], at: [0],
      show: a => { const line = a % 2; return [`${['Ayer', 'Cada verano', 'Una vez', 'Antes'][a]} *${line ? 'iba' : 'fui'}* al cine.`, ['Yesterday, I went to the movies.', 'Every summer, I used to go to the movies.', 'One time, I went to the movies.', 'Before, I used to go to the movies.'][a], line ? ['rail', 'iba', []] : ['rail', '', [[50, 'fui']]]]; },
      goals: [
        ['Find a word that makes a habit.', a => a % 2 === 1, 'You cannot count how many times. So it is the line: *iba*.', 'Try the words, and look at the picture.'],
        ['Now find a word that makes one stop.', a => a % 2 === 0, 'One time, and it is finished: *fui*.', 'Which words close the box?']
      ] },
    { ask: 'The phone rang and rang! You did not answer. Why?', who: 'L', o: [
      ['*Porque dormía.*', 'You were in the middle of it when the phone rang. That is the line.', 'Porque dormía.'],
      ['*Porque dormí.*', 'That is a closed action: "I slept, and I finished". But the phone rang in the middle.'],
      ['*Porque duermo.*', 'That is now. You are awake, and you talk to me!']] },
    { ask: 'I was at home for three hours yesterday. *Estuve* or *estaba*?', who: 'P', o: [
      ['*Estuve tres horas en casa.*', 'You count the time: three hours. The box is closed.', 'Estuve tres horas en casa.'],
      ['*Estaba tres horas en casa.*', 'When you count the time, you see the start and the end. So the box is closed.']] },
    { ask: 'I was young, and I danced every night. Which verb do I use?', who: 'C', o: [
      ['*Bailaba todas las noches.*', 'Night after night: it is the line.', 'Bailaba todas las noches.'],
      ['*Bailé todas las noches.*', 'That is one closed time, like one week of parties. Carmen speaks about her life at that time.'],
      ['*Bailo todas las noches.*', 'That is now. Carmen smiles: "I still can!"']] },
    { sum: [
      ['Which two questions help you to choose?', '"What was it like?" is the imperfect. "What happened?" is the preterite.'],
      ['Why *dormía cuando sonó*?', 'Sleeping is the line. The phone is the stop.'],
      ['Why *viví diez años en París*?', 'You count the time. So the box is closed.'],
      ['How do you start a story?', 'You paint the picture with the imperfect: *Eran las ocho y llovía*.']] }
  ]
});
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

if (typeof module !== 'undefined') module.exports = { UNITS, COURSE, WHY, VERBS, TENSES, PERSONS, conj, slips, TRICK, HOOK, TALE, STORY, YOU };
