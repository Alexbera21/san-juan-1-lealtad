// Cofradía San Juan 1 Lealtad · idiomas (Español, English, Italiano, 中文, Quechua)
// El italiano está más abajo, en su propia lista (IT).
// Cada línea: 'texto en español': ['English', '中文', 'Quechua'].
// Para cambiar una traducción, edita aquí. Si un texto no está en la lista, se queda en español.
(() => {
const T = {
  // ---------- Menú ----------
  'Historia': ['History', '历史', 'Willakuy'],
  'Cofradía': ['Brotherhood', '兄弟会', 'Tusuq huñu'],
  'Programa': ['Program', '节目', 'Raymi'],
  'Galería': ['Gallery', '相册', 'Rikchaykuna'],
  'Contacto': ['Contact', '联系', 'Rimanakuy'],
  'Únete a la cofradía': ['Join the brotherhood', '加入兄弟会', 'Tusuq huñuman yaykuy'],
  'Únete': ['Join us', '加入我们', 'Yaykuy'],
  'Abrir menú': ['Open menu', '打开菜单', 'Akllanakunata kichay'],
  'Cerrar menú': ['Close menu', '关闭菜单', 'Akllanakunata wichqay'],
  'Escudo San Juan 1 Lealtad': ['San Juan 1 Lealtad crest', 'San Juan 1 Lealtad 徽章', 'San Juan 1 Lealtadpa unanchan'],
  'Cofradía San Juan 1 Lealtad · Negritos de Huánuco desde 1989': ['San Juan 1 Lealtad Brotherhood · Negritos of Huánuco since 1989', 'San Juan 1 Lealtad 兄弟会 · 瓦努科内格里托斯舞 · 始于1989年', 'San Juan 1 Lealtad tusuq huñu · Huánucopa Negritonkuna 1989 watamanta'],

  // ---------- Portada ----------
  'Cofradía de Negritos · Barrio San Juan Cuchillo · Huánuco': ['Negritos Brotherhood · San Juan Cuchillo neighborhood · Huánuco', '内格里托斯兄弟会 · 圣胡安库奇略街区 · 瓦努科', 'Negritokunapa tusuq huñun · San Juan Cuchillo llaqta · Huánuco'],
  'Fe, unión y lealtad al Niño Jesús': [
    'Faith, unity and <em class="gold" style="font-weight: 600">loyalty</em><br>to the Child Jesus',
    '对圣婴耶稣的<br>信仰、团结与<em class="gold" style="font-weight: 600">忠诚</em>',
    'Iñiy, huñunakuy, <em class="gold" style="font-weight: 600">chiqan sunqu</em><br>Niño Jesúspaq'],
  'Escudo de la Cofradía San Juan 1 Lealtad, desde 1989': ['Crest of the San Juan 1 Lealtad Brotherhood, since 1989', 'San Juan 1 Lealtad 兄弟会徽章，始于1989年', 'San Juan 1 Lealtad tusuq huñupa unanchan, 1989 watamanta'],
  'Desde 1989, padres e hijos bailamos juntos la danza de los Negritos de Huánuco, con la devoción y la energía de los negritos de antaño.': [
    'Since 1989, parents and children have danced together the dance of the Negritos de Huánuco, with the devotion and energy of the Negritos of old.',
    '自1989年起，父母与孩子一同跳起瓦努科的内格里托斯舞，延续昔日舞者的虔诚与活力。',
    '1989 watamantapacha, taytakuna wawakunawan kuska Huánucopa Negritos tusuyninta tusuyku, ñawpa negritokuna hina iñiywan kallpawan ima.'],
  'Quiero bailar con San Juan 1': ['I want to dance with San Juan 1', '我想和 San Juan 1 一起跳舞', 'San Juan 1 nisqawan tusuyta munani'],
  'Ver el programa': ['See the program', '查看节目', 'Raymi ruraykunata qhaway'],

  // ---------- Cinta ----------
  'Fe': ['Faith', '信仰', 'Iñiy'],
  'Unión': ['Unity', '团结', 'Huñunakuy'],
  'Lealtad': ['Loyalty', '忠诚', 'Chiqan sunqu'],
  'Tradición': ['Tradition', '传统', 'Ñawpa yachay'],
  'Desde 1989': ['Since 1989', '始于1989年', '1989 watamanta'],
  'Patrimonio Cultural de la Nación': ['National Cultural Heritage', '国家文化遗产', 'Perú suyupa kawsay qhapaqnin'],

  // ---------- Invitaciones ----------
  'Invitación': ['Invitation', '邀请函', 'Waqyakuy'],
  'Invitaciones': ['Invitations', '邀请函', 'Waqyakuykuna'],
  'Invita a alguien a vivir la fiesta con nosotros': ['Invite someone to live the festival <em class="gold">with us</em>', '邀请亲友<em class="gold">与我们</em>共度节庆', 'Pitapas raymipi kawsananpaq <em class="gold">ñuqaykuwan</em> waqyay'],
  'Llena tus datos, elige un diseño y descarga una invitación lista para enviar por WhatsApp a tu familia y amigos.': ['Fill in your details, choose a design and download an invitation ready to send to your family and friends on WhatsApp.', '填写信息，选择设计，下载一张邀请函，通过 WhatsApp 发给家人和朋友。', 'Sutiykita qillqay, rikchayta akllay, hinaspa waqyakuyta uraykachiy, ayllukunaman masikunaman WhatsApppi apachinaykipaq.'],
  '¿A quién invitas?': ['Who are you inviting?', '你要邀请谁？', '¿Pitataq waqyanki?'],
  'Para': ['To', '致', 'Paypaq'],
  'De parte de': ['From', '邀请人', 'Pimanta'],
  'Tu personaje': ['Your character', '你的角色', 'Tusuyniykipi kayniyki'],
  'Ej.: Familia Quispe': ['E.g.: The Quispe family', '例如：基斯佩一家', 'Qhawarina: Quispe ayllu'],
  'Tu nombre': ['Your name', '你的名字', 'Sutiyki'],
  'Integrante de la cofradía': ['Brotherhood member', '兄弟会成员', 'Tusuq huñupa runan'],
  'Caporal': ['Caporal', '领舞者', 'Caporal'],
  'Negrito': ['Negrito', '内格里托舞者', 'Negrito'],
  'Dama': ['Lady', '贵妇', 'Dama'],
  'Turco': ['Turk', '土耳其人', 'Turco'],
  'Corochano': ['Corochano', '科罗查诺', 'Corochano'],
  'Abanderado': ['Flag bearer', '旗手', 'Unancha apaq'],
  'Cargadora': ['Bearer', '抬轿女', 'Apaq'],
  'Mayordomo': ['Festival sponsor', '节庆主办人', 'Raymi apaq'],
  'Escribe a quién invitas': ['Write who you are inviting', '请填写你要邀请的人', 'Pitam waqyasqaykita qillqay'],
  'Elige un mensaje': ['Choose a message', '选择一段话', 'Willakuyta akllay'],
  'Con mucha fe y alegría te invitamos a acompañarnos en la fiesta del Niño Jesús. Ven a vivir con nosotros estos días de fe, devoción y tradición.': ['With great faith and joy, we invite you to join us at the festival of the Child Jesus. Come and share with us these days of faith, devotion and tradition.', '我们满怀信仰与喜悦，邀请你参加圣婴节。来和我们一起度过这些充满信仰、虔诚与传统的日子。', 'Hatun iñiywan kusikuywan Niño Jesuspa rayminpi ñuqaykuwan kanaykipaq waqyaykiku. Hamuy, ñuqaykuwan kay iñiy, munakuy, ñawpa kawsay p\'unchaykunata kawsanaykipaq.'],
  'Sería un honor contar con tu presencia. Acompáñanos a bailar, rezar y celebrar al Niño Jesús junto a toda la cofradía.': ['It would be an honor to have you with us. Join us to dance, pray and celebrate the Child Jesus together with the whole brotherhood.', '若你能到来，将是我们的荣幸。和整个兄弟会一起跳舞、祈祷，共同庆祝圣婴。', 'Hamuptiykiqa ancha kusikuymi kanqa. Tusuq huñuwan kuska tusunaykipaq, mañakunaykipaq, Niño Jesusta raymichanaykipaq hamuy.'],
  'Las campanillas ya suenan en el barrio. Ven con tu familia y comparte con nosotros la alegría de los negritos de Huánuco.': ['The little bells are already ringing in the neighborhood. Come with your family and share with us the joy of the negritos of Huánuco.', '街区里铃声已经响起。带上家人，和我们一起分享瓦努科内格里托斯的欢乐。', 'Llaqtapiqa campanillakunañam waqachkan. Aylluykiwan hamuy, Huánuco negritokunapa kusikuyninta ñuqaykuwan rakinakuy.'],
  'Escribir el mío': ['Write my own', '自己写', 'Ñuqapa qillqasqay'],
  'Escribe aquí tu mensaje': ['Write your message here', '在这里写下你的话', 'Kaypi willakuyniykita qillqay'],
  'Tu mensaje': ['Your message', '你的话', 'Willakuyniyki'],
  'Elige el diseño': ['Choose the design', '选择设计', 'Rikchayta akllay'],
  'Morado real': ['Royal purple', '皇家紫', 'Kulli'],
  'Esmeralda': ['Emerald', '翡翠绿', 'Qumir'],
  'Marfil y oro': ['Ivory and gold', '象牙金', 'Yuraq quriwan'],
  'Foto': ['Photo', '照片', 'Rikchay'],
  'Niño Jesús': ['Child Jesus', '圣婴', 'Niño Jesús'],
  'Vista previa de la invitación': ['Invitation preview', '邀请函预览', 'Waqyakuypa rikchaynin'],
  'Descargar invitación': ['Download invitation', '下载邀请函', 'Waqyakuyta uraykachiy'],
  'Compartir': ['Share', '分享', 'Rakiy'],
  'Se guarda como imagen. Luego envíala por WhatsApp como una foto.': ['It is saved as an image. Then send it on WhatsApp as a photo.', '它会保存为图片，然后用 WhatsApp 当作照片发送。', 'Rikchay hina waqaychakun. Chaymanta WhatsApppi rikchay hina apachiy.'],
  '¡Lista! Revisa tus descargas y envíala a quien invitas.': ['Done! Check your downloads and send it to your guest.', '完成！查看下载内容，发给你邀请的人。', '¡Listuñam! Uraykachisqaykikunata qhaway, waqyasqaykiman apachiy.'],
  'Cofradía de Negritos': ['Negritos Brotherhood', '内格里托斯兄弟会', 'Negritos tusuq huñu'],
  'Con mucho cariño invitamos a': ['With much love, we invite', '我们诚挚邀请', 'Sumaq munakuywan waqyayku'],
  'Nombre del invitado': ['Guest\'s name', '受邀人姓名', 'Waqyasqapa sutin'],
  'Fiesta del Niño Jesús · 2027': ['Festival of the Child Jesus · 2027', '圣婴节 · 2027', 'Niño Jesuspa raymin · 2027'],
  'Víspera: jueves 7 de enero · 4:00 p. m.': ['Eve: Thursday, January 7 · 4:00 p.m.', '前夜：1月7日 星期四 · 下午4:00', 'Raymi ch\'isin: illapachaw 7 Qhapaq raymi killapi · 4:00 p. m.'],
  'Jr. Seichi Izumi cdra. 2 · Barrio San Juan Cuchillo · Huánuco': ['Jr. Seichi Izumi, block 2 · San Juan Cuchillo · Huánuco', 'Seichi Izumi街2段 · 圣胡安库奇略 · 瓦努科', 'Jr. Seichi Izumi cdra. 2 · San Juan Cuchillo llaqta · Huánuco'],
  'Te espera con cariño,': ['Waiting for you with love,', '满怀期待等你，', 'Munakuywan suyasunki,'],
  'Cofradía San Juan 1 Lealtad': ['San Juan 1 Lealtad Brotherhood', 'San Juan 1 Lealtad 兄弟会', 'San Juan 1 Lealtad tusuq huñu'],
  'Te invito a la fiesta del Niño Jesús con la Cofradía San Juan 1 Lealtad.': ['I invite you to the festival of the Child Jesus with the San Juan 1 Lealtad Brotherhood.', '我邀请你和 San Juan 1 Lealtad 兄弟会一起参加圣婴节。', 'Niño Jesuspa rayminman San Juan 1 Lealtad tusuq huñuwan waqyayki.'],

  // ---------- Atajos y cuenta regresiva ----------
  'Atajos': ['Shortcuts', '快捷导航', 'Utqay ñankuna'],
  'Inicio': ['Home', '首页', 'Qallariy'],
  'Fiesta 2027': ['2027 Festival', '2027年节庆', '2027 raymi'],
  'Falta poco para la víspera': [
    'The <em class="gold">eve</em> is almost here',
    '<em class="gold">前夜</em>即将到来',
    '<em class="gold">Raymi ch\'isin</em> hichpamuchkanña'],
  'Jueves 7 de enero · 4:00 p. m. · Huánuco': ['Thursday, January 7 · 4:00 p.m. · Huánuco', '1月7日 星期四 · 下午4:00 · 瓦努科', 'Illapachaw 7 Qhapaq raymi killapi · 4:00 p. m. · Huánuco'],
  'Días': ['Days', '天', 'P\'unchay'],
  'Horas': ['Hours', '小时', 'Ura'],
  'Minutos': ['Minutes', '分钟', 'Minutu'],
  'Segundos': ['Seconds', '秒', 'Sikundu'],
  '¡La fiesta ya empezó! Te esperamos en el barrio.': ['The festival has begun! We\'ll be waiting for you in the neighborhood.', '节庆已经开始！我们在街区等你。', '¡Raymiqa qallarinña! Llaqtapi suyaykiku.'],
  'Gracias por acompañarnos en la fiesta 2027. Pronto anunciaremos la próxima.': ['Thank you for joining us at the 2027 festival. We will announce the next one soon.', '感谢你参加2027年的节庆。我们很快会公布下一届的日期。', 'Añay 2027 raymipi ñuqaykuwan kasqaykimanta. Qhipa raymitaqa ñaqhamanmi willasaqku.'],
  'Descargar el programa (PDF)': ['Download the program (PDF)', '下载节目单（PDF）', 'Raymi ruraykunata uraykachiy (PDF)'],
  'Guárdalo en tu celular y míralo cuando quieras.': ['Save it on your phone and check it anytime.', '保存到手机，随时查看。', 'Waqaychay, munasqaykipi qhawanaykipaq.'],

  // ---------- Tarjetas de personajes (cara de atrás) ----------
  'Toca una tarjeta para conocer a cada personaje': ['Tap a card to meet each character', '点击卡片，认识每个角色', 'Sapanka runata riqsinaykipaq rikchayta llamiy'],
  'Toca para volver': ['Tap to flip back', '点击返回', 'Kutinapaq llamiy'],
  'Ver descripción': ['See description', '查看介绍', 'Willakuyninta qhaway'],
  'Son los guías mayores de la cofradía. Van al frente, marcan el paso de la danza y anuncian cada cambio, cuidando el orden y la disciplina de todos los negritos durante la fiesta.': [
    'They are the brotherhood\'s chief leaders. They dance at the front, set the pace and announce every change in the dance, keeping all the negritos in order throughout the festival.',
    '他们是兄弟会的首领。他们走在队伍最前面，掌握舞蹈的节奏并发出每一次变换的信号，在整个节庆中维护所有舞者的秩序。',
    'Tusuq huñupa hatun pusaqninkunam. Ñawpaqpi purinku, tusuypa purinanta rikuchinku, sapa tikrakuytataq willanku, llapan negritokunata raymi pachapi allinta kamachispa.'],
  'Son el corazón de la cofradía. Con máscara, cadenas y campanilla, bailan en dos filas al ritmo de la banda, con la alegría y la fe de los negritos de antaño.': [
    'They are the heart of the brotherhood. With mask, chains and bell, they dance in two lines to the rhythm of the band, with the joy and faith of the negritos of old.',
    '他们是兄弟会的核心。他们戴着面具和锁链，手持铃铛，随着乐队的节奏排成两列起舞，传承昔日舞者的欢乐与信仰。',
    'Tusuq huñupa sunqunmi. Saynatayuq, q\'illay waskhayuq, chilinchiyuq, iskay sinripi tusunku bandapa takinman hina, ñawpa negritokuna hina kusikuywan iñiywan.'],
  'La pareja elegante de la cofradía. La dama, con su sombrilla, y el turco, con su bastón, bailan con galantería y le dan a la comparsa un toque de distinción.': [
    'The brotherhood\'s elegant couple. The Lady, with her parasol, and the Turk, with his cane, dance gallantly and give the troupe a touch of distinction.',
    '兄弟会中优雅的一对。撑着阳伞的贵妇与手执手杖的土耳其人翩翩起舞，为队伍增添一份高雅。',
    'Tusuq huñupa sumaq yanantin. Damaqa llantuchanwan, turcoqa k\'aspinwan, sumaqta tusunku, llapan tusuqkunatataq aswan sumaqchanku.'],
  'Van a la cabeza de cada fila y la mantienen ordenada. Con su penacho de colores, guían los movimientos de los pampas y abren el camino por las calles del barrio.': [
    'They lead each line and keep it in order. With their colorful plumes, they guide the Pampas\' movements and open the way through the neighborhood streets.',
    '他们走在每一列的最前面，保持队列整齐。他们头戴彩色羽饰，引导潘帕舞者的动作，在街区的街道上开路。',
    'Sapa sinripa umanpi purinku, allin churasqata waqaychanku. Llimp\'i phuruyuq chukunkunawan pampakunapa kuyurisqanta pusanku, llaqtapa ñankunapitaq ñanta kichanku.'],
  'De larga barba y sombrero alto bordado, son los personajes más pícaros. Con sus bromas y travesuras alegran a la gente, y son de los más queridos por los niños.': [
    'With long beards and tall embroidered hats, they are the most mischievous characters. Their jokes and pranks delight the crowd, and they are among the children\'s favorites.',
    '他们留着长胡子，戴着高顶刺绣帽，是最调皮的角色。他们的玩笑和恶作剧让观众开怀大笑，也是孩子们最喜爱的角色之一。',
    'Suni sunkhayuq, hatun awasqa chukuyuq, aswan pukllaysapa runakunam. Asichikuyninkunawan runakunata kusichinku, wawakunataq anchata kuyanku.'],
  'Llevan en alto el estandarte y las banderas de San Juan 1 Lealtad. Con su traje rojo abren paso a la cofradía y representan el orgullo del barrio.': [
    'They hold high the banner and flags of San Juan 1 Lealtad. In their red costumes they lead the way for the brotherhood and embody the pride of the neighborhood.',
    '他们高举 San Juan 1 Lealtad 的旗帜。他们身穿红衣，为兄弟会开路，代表着街区的骄傲。',
    'San Juan 1 Lealtadpa unanchankunata hanaqman huqarinku. Puka p\'achankunawan tusuq huñupaq ñanta kichanku, llaqtapa hatunchakuynintataq rikuchinku.'],
  'Con devoción y esfuerzo, llevan en hombros el anda del Niño Jesús en cada procesión. Lo acompañan en todo el recorrido y son el rostro más devoto de la fiesta.': [
    'With devotion and effort, they carry the Child Jesus\'s platform on their shoulders in every procession. They accompany him the whole way and are the most devoted face of the festival.',
    '她们怀着虔诚，不辞辛劳，在每一次游行中肩扛圣婴耶稣的神轿。她们一路陪伴圣婴，是节庆中最虔诚的面孔。',
    'Sunqunkuwan kallpanchakuspa, Niño Jesúspa wantunta rikranpi apanku sapa purichiypi. Llapan ñanta pusanku, raymipi aswan iñiq uyakunam.'],

  // ---------- Cifras ----------
  'Nace la cofradía en el barrio': ['The brotherhood is born in the neighborhood', '兄弟会在街区诞生', 'Tusuq huñu llaqtapi paqarin'],
  '5 días': ['5 days', '5 天', '5 p\'unchay'],
  'De fiesta, del confesatorio a la despedida': ['Of celebration, from confession to farewell', '节庆，从告解到告别', 'Raymi, hucha willakuymanta kacharpariykama'],
  'La danza es Patrimonio Cultural de la Nación': ['The dance becomes National Cultural Heritage', '该舞蹈被列为国家文化遗产', 'Tusuyqa Perú suyupa kawsay qhapaqninmi'],

  // ---------- Historia ----------
  'Los Niños Jesús vestidos de blanco, cada uno con una rosa roja': ['The Child Jesus figures dressed in white, each holding a red rose', '身着白衣的圣婴耶稣像，各持一朵红玫瑰', 'Yuraq p\'achasqa Niño Jesúskuna, sapakama puka t\'ikayuq'],
  'Niño Jesús, razón de nuestra fe': ['The Child Jesus, the reason for our faith', '圣婴耶稣，我们信仰的根源', 'Niño Jesús, iñiyniykupa sunqun'],
  'años de fe': ['years of faith', '年的信仰', 'wata iñiy'],
  'Nuestra historia': ['Our story', '我们的历史', 'Willakuyniyku'],
  'Nacimos del sueño de los niños del barrio': [
    'Born from the dream of the <em style="color: #F1D78A">neighborhood children</em>',
    '源自<em style="color: #F1D78A">街区孩子们</em>的梦想',
    '<em style="color: #F1D78A">Llaqtapi wawakunapa</em> musquyninmanta paqariyku'],
  'En 1989, en el tradicional barrio de San Juan Cuchillo, en la cuadra 2 del jirón Seichi Izumi, los niños de la vecindad miraban con admiración a las cofradías de adultos y soñaban con adorar al Niño Jesús bailando.': [
    'In 1989, in the traditional neighborhood of San Juan Cuchillo, on block 2 of Jirón Seichi Izumi, the local children watched the adult brotherhoods with admiration and dreamed of worshipping the Child Jesus through dance.',
    '1989年，在传统的圣胡安库奇略街区 Seichi Izumi 街第2段，邻里的孩子们满怀敬佩地看着大人们的兄弟会，梦想着用舞蹈来敬拜圣婴耶稣。',
    '1989 watapi, San Juan Cuchillo ñawpa llaqtapi, Seichi Izumi ñanpa iskay kaq k\'itinpi, llaqtapa wawankuna kuraq runakunapa tusuq huñunkunata anchata munaspa qhawarqanku, Niño Jesústa tususpa yupaychayta musquspa.'],
  'Familias amigas del barrio decidieron adorar al Niño Jesús de tamaño real que acababa de llegar al hogar de la familia Rojas Cabrera. Con el apoyo de padres y vecinos, el sueño se hizo realidad: al principio los trajes se alquilaban, y aun con poca economía se salía a bailar con toda la devoción.': [
    'Friendly families from the neighborhood decided to worship the life-size Child Jesus that had just arrived at the home of the Rojas Cabrera family. With the support of parents and neighbors, the dream came true: at first the costumes were rented, and even with little money they went out to dance with all their devotion.',
    '街区里几户要好的家庭决定敬拜刚刚来到 Rojas Cabrera 家中的真人大小的圣婴耶稣像。在父母和邻居的支持下，梦想成真：起初服装是租来的，即使经济拮据，大家仍满怀虔诚地上街起舞。',
    'Llaqtapi kuyanakuq ayllukuna Rojas Cabrera ayllupa wasinman chayamuq hatun Niño Jesústa yupaychayta yuyaykurqanku. Taytakunapa, wasimasikunapa yanapakuyninwan musquyqa chiqapman tukurqan: qallariypiqa p\'achakunata qullqiwan mañakuq kanku, pisi qullqiwanpas tukuy sunquwan tusuq lluqsirqanku.'],
  'El nombre Lealtad llegó por la fe, la unión y la devoción de sus integrantes. No buscamos protagonismo ni competencia: bailamos para el Niño Jesús y pasamos el legado de generación en generación.': [
    'The name <strong style="color: #F1D78A">Lealtad</strong> (Loyalty) came from the faith, unity and devotion of its members. We do not seek the spotlight or competition: we dance for the Child Jesus and pass the legacy on from generation to generation.',
    '<strong style="color: #F1D78A">Lealtad</strong>（忠诚）之名，源于成员们的信仰、团结与虔诚。我们不求出风头，也不为竞争：我们为圣婴耶稣而舞，并将这份传承代代相传。',
    '<strong style="color: #F1D78A">Lealtad</strong> (chiqan sunqu) sutiqa runakunapa iñiyninmanta, huñunakuyninmanta, sunqu yupaychayninmanta ima hamurqan. Manam hatun kayta nitaq atipanakuyta maskhaykuchu: Niño Jesúspaq tusuyku, ñawpa yachaytataq miraymanta mirayman saqiyku.'],
  'Fundadores': ['Founders', '创始人', 'Qallariqkuna'],
  'Junta directiva': ['Board of directors', '理事会', 'Kamachiqkuna'],
  'Pdte. Rider Alvarado Cabrera Vice. Bryan A. Castañón Acosta Tes. Luis Perris Figueroa Rep. legal Orlando Gabriel Rojas Cabrera': [
    'President Rider Alvarado Cabrera<br>Vice Pres. Bryan A. Castañón Acosta<br>Treasurer Luis Perris Figueroa<br>Legal rep. Orlando Gabriel Rojas Cabrera',
    '会长 Rider Alvarado Cabrera<br>副会长 Bryan A. Castañón Acosta<br>财务 Luis Perris Figueroa<br>法定代表 Orlando Gabriel Rojas Cabrera',
    'Umalliq Rider Alvarado Cabrera<br>Iskay kaq umalliq Bryan A. Castañón Acosta<br>Qullqi waqaychaq Luis Perris Figueroa<br>Kamachiy rantiq Orlando Gabriel Rojas Cabrera'],

  // ---------- Personajes ----------
  'La cofradía': ['The brotherhood', '兄弟会', 'Tusuq huñu'],
  'Cada personaje tiene su lugar': ['Every character has its place', '每个角色都有自己的位置', 'Sapanka runaqa kamayniyuqmi'],
  'Una danza nacida en el Virreinato, unida a la devoción al Niño Jesús, y declarada Patrimonio Cultural de la Nación en 2021.': [
    'A dance born in the Viceroyalty, bound to devotion to the Child Jesus, and declared National Cultural Heritage in 2021.',
    '这支舞蹈诞生于总督辖区时期，与对圣婴耶稣的虔诚紧密相连，并于2021年被宣布为国家文化遗产。',
    'Ispañakuna kamachikusqan pachapi paqariq tusuy, Niño Jesústa yupaychaywan hukllachasqa, 2021 watapi Perú suyupa kawsay qhapaqnin nisqa.'],
  'Dos caporales de San Juan 1 Lealtad bailando': ['Two San Juan 1 Lealtad caporales dancing', 'San Juan 1 Lealtad 的两位领舞者正在跳舞', 'San Juan 1 Lealtadpa iskay caporalnin tusuchkan'],
  'Negritos pampas bailando en fila con sus penachos de colores': ['Pampa Negritos dancing in line with their colorful plumes', '头戴彩色羽饰、排成一列起舞的潘帕舞者', 'Negritos pampakuna sinrinpi tusuchkanku llimp\'i penachonkunawan'],
  'La dama con sombrilla y el turco con bastón': ['The Lady with her parasol and the Turk with his cane', '撑伞的贵妇与执杖的土耳其人', 'Damaqa llantuchanwan, turcoqa k\'aspinwan'],
  'Dos guiadores de San Juan 1 Lealtad saludándose con sus penachos de colores': ['Two San Juan 1 Lealtad guides greeting each other, wearing colorful plumes', 'San Juan 1 Lealtad 的两位引路者头戴彩色羽饰互相致意', 'San Juan 1 Lealtadpa iskay pusaqnin napaykunakuchkanku'],
  'Dos corochanos con sombrero alto bordado frente a la Hacienda Yuncán': ['Two Corochanos with tall embroidered hats in front of Hacienda Yuncán', '两位头戴高顶刺绣帽的科罗查诺站在尤恩坎庄园前', 'Iskay corochano hatun awasqa chukunkunawan Hacienda Yuncán ñawpaqpi'],
  'Dos abanderados de traje rojo cruzando sus banderas': ['Two red-clad flag bearers crossing their flags', '两位身穿红衣的旗手交叉着旗帜', 'Iskay puka p\'achayuq unancha apaq unanchankunata chimpachichkanku'],
  'Cargadoras llevando en hombros el anda del Niño Jesús': ['Bearers carrying the Child Jesus\'s platform on their shoulders', '女抬轿人肩扛圣婴耶稣的神轿', 'Apaqkuna Niño Jesúspa wantunta rikranpi apachkanku'],
  'Caporales': ['Caporales', '领舞者', 'Caporalkuna'],
  'Negritos pampas': ['Pampa Negritos', '潘帕舞者', 'Negritos pampakuna'],
  'Dama y Turco': ['Lady and Turk', '贵妇与土耳其人', 'Dama, Turco ima'],
  'Guiadores': ['Guides', '引路者', 'Pusaqkuna'],
  'Corochanos': ['Corochanos', '科罗查诺', 'Corochanokuna'],
  'Abanderados': ['Flag bearers', '旗手', 'Unancha apaqkuna'],
  'Cargadoras': ['Bearers', '抬轿女', 'Apaqkuna'],
  'Encabezan y dirigen la cofradía.': ['They head and direct the brotherhood.', '他们带领并指挥兄弟会。', 'Tusuq huñuta umallinku, pusanku ima.'],
  'El cuerpo de la cofradía, con máscara, cadenas y campanilla.': ['The heart of the brotherhood, with mask, chains and bell.', '兄弟会的主体，佩戴面具、锁链和铃铛。', 'Tusuq huñupa sunqun, saynatayuq, q\'illay waskhayuq, chilinchiyuq.'],
  'La pareja elegante que acompaña a la cofradía.': ['The elegant couple who accompany the brotherhood.', '陪伴兄弟会的优雅伴侣。', 'Tusuq huñuta pusaq sumaq yanantin.'],
  'Guían las filas y marcan el camino.': ['They guide the lines and lead the way.', '他们引领队列，指明道路。', 'Sinrikunata pusanku, ñanta rikuchinku.'],
  'De larga barba y sombrero alto bordado.': ['Long-bearded, with tall embroidered hats.', '留着长胡子，戴着高顶刺绣帽。', 'Suni sunkhayuq, hatun awasqa chukuyuq.'],
  'Llevan en alto el estandarte de San Juan 1 Lealtad.': ['They hold high the banner of San Juan 1 Lealtad.', '他们高举 San Juan 1 Lealtad 的旗帜。', 'San Juan 1 Lealtadpa unanchanta hanaqman huqarinku.'],
  'Llevan en hombros el anda del Niño Jesús.': ['They carry the Child Jesus\'s platform on their shoulders.', '她们肩扛圣婴耶稣的神轿。', 'Niño Jesúspa wantunta rikranpi apanku.'],

  // ---------- Programa ----------
  'Programa de fiesta': ['Festival program', '节庆节目', 'Raymi ruraykuna'],
  'Así vivimos la fiesta 2026': ['How we lived the 2026 festival', '我们这样度过2026年节庆', 'Kayhinatam 2026 raymita kawsarqayku'],
  '7 — 11 de enero Huánuco · Barrio San Juan Cuchillo El programa 2027 se publicará aquí.': [
    '<span>January 7 — 11</span>Huánuco · San Juan Cuchillo neighborhood<br>The 2027 program will be posted here.',
    '<span>1月7日 — 11日</span>瓦努科 · 圣胡安库奇略街区<br>2027年节目将在此公布。',
    '<span>7 — 11 Qhapaq raymi killapi</span>Huánuco · San Juan Cuchillo llaqta<br>2027 ruraykunaqa kaypim rikhurimunqa.'],
  'Días de la fiesta': ['Festival days', '节庆日', 'Raymi p\'unchaykuna'],
  'Mié': ['Wed', '周三', 'Quy'],
  'Jue': ['Thu', '周四', 'Ill'],
  'Vie': ['Fri', '周五', 'Ch\'a'],
  'Sáb': ['Sat', '周六', 'K\'uy'],
  'Dom': ['Sun', '周日', 'Int'],
  'Confesatorio': ['Confession', '告解日', 'Hucha willakuy'],
  'Víspera': ['Eve', '前夜', 'Raymi ch\'isin'],
  'Primer día': ['First day', '第一天', 'Ñawpaq p\'unchay'],
  'Gran despedida': ['Grand farewell', '盛大告别', 'Hatun kacharpari'],
  'Miércoles · enero 2026': ['Wednesday · January 2026', '星期三 · 2026年1月', 'Quyllurchaw · Qhapaq raymi 2026'],
  'Jueves · enero 2026': ['Thursday · January 2026', '星期四 · 2026年1月', 'Illapachaw · Qhapaq raymi 2026'],
  'Viernes · enero 2026': ['Friday · January 2026', '星期五 · 2026年1月', 'Ch\'askachaw · Qhapaq raymi 2026'],
  'Sábado · enero 2026': ['Saturday · January 2026', '星期六 · 2026年1月', 'K\'uychichaw · Qhapaq raymi 2026'],
  'Domingo · enero 2026': ['Sunday · January 2026', '星期日 · 2026年1月', 'Intichaw · Qhapaq raymi 2026'],
  'Segundo día · Churubamba': ['Second day · Churubamba', '第二天 · 丘鲁班巴', 'Iskay kaq p\'unchay · Churubamba'],
  'Tercer día · Gran despedida': ['Third day · Grand farewell', '第三天 · 盛大告别', 'Kimsa kaq p\'unchay · Hatun kacharpari'],
  '1 actividad': ['1 activity', '1 项活动', '1 ruray'],
  '3 actividades': ['3 activities', '3 项活动', '3 ruraykuna'],
  '4 actividades': ['4 activities', '4 项活动', '4 ruraykuna'],
  '5 actividades': ['5 activities', '5 项活动', '5 ruraykuna'],
  '6 actividades': ['6 activities', '6 项活动', '6 ruraykuna'],
  'Confesión de los integrantes en la Parroquia San Pedro': ['Members\' confession at San Pedro Parish', '成员在圣佩德罗堂区办告解', 'Runakunapa hucha willakuynin San Pedro yupaychana wasipi'],
  'Concentración en el local institucional, Jr. Seichi Izumi cdra. 2': ['Gathering at the brotherhood hall, Jr. Seichi Izumi block 2', '在会所集合（Seichi Izumi 街第2段）', 'Huñunakuy tusuq huñupa wasinpi, Seichi Izumi ñan, iskay kaq k\'iti'],
  'Primer baile, el pachahuara, en el frontis del local': ['First dance, the pachahuara, in front of the hall', '第一支舞“帕查瓦拉”，在会所门前', 'Ñawpaq tusuy, pachahuara, wasipa punkun ñawpaqpi'],
  'Misa en honor al Niño Jesús': ['Mass in honor of the Child Jesus', '纪念圣婴耶稣的弥撒', 'Niño Jesúspaq hatun mañakuy'],
  'Presentación y recepción de la cofradía en el barrio': ['Presentation and welcome of the brotherhood in the neighborhood', '兄弟会在街区亮相并受到迎接', 'Tusuq huñupa rikhuriynin, chaskiynin ima llaqtapi'],
  'Números artísticos y baile social': ['Performances and social dance', '文艺表演与联欢舞会', 'Takikuna, tusuykuna, raymi tusuy ima'],
  'Misa en la Parroquia Virgen del Carmen': ['Mass at Virgen del Carmen Parish', '在卡门圣母堂区望弥撒', 'Hatun mañakuy Virgen del Carmen yupaychana wasipi'],
  'Adoración al Niño Jesús en el frontis de la iglesia': ['Worship of the Child Jesus in front of the church', '在教堂门前敬拜圣婴耶稣', 'Niño Jesústa yupaychay yupaychana wasipa punkun ñawpaqpi'],
  'Entrega del trucay y de la fiesta': ['Handover of the trucay and of the festival', '交接“特鲁凯”与节庆主办权', 'Trucaypa, raymipa quykunakuynin'],
  'Misa en la Parroquia Santa Cruz de Churubamba': ['Mass at Santa Cruz Parish in Churubamba', '在丘鲁班巴圣十字堂区望弥撒', 'Hatun mañakuy Churubambapa Santa Cruz yupaychana wasinpi'],
  'Almuerzo de confraternidad en la Hacienda Yuncán': ['Fellowship lunch at Hacienda Yuncán', '在尤恩坎庄园共进联谊午餐', 'Hacienda Yuncánpi huñunakuspa mikhuy'],
  'Baile y adoración en gratitud a los mayordomos': ['Dance and worship in gratitude to the sponsors (mayordomos)', '以舞蹈和敬拜感谢节庆主办人', 'Raymi apaqkunata añaychaspa tusuy, yupaychay ima'],
  'Cena de cortesía': ['Courtesy dinner', '答谢晚宴', 'Tutapa mikhuy'],
  'Misa en la Capilla Comboni': ['Mass at Comboni Chapel', '在孔博尼小堂望弥撒', 'Hatun mañakuy Comboni uchuy yupaychana wasipi'],
  'Presentación en la Plaza de Armas de Huánuco': ['Performance at the Plaza de Armas of Huánuco', '在瓦努科武器广场表演', 'Huánucopa hatun pampanpi rikhuriy'],
  'Visita al barrio San Juan Cuchillo': ['Visit to the San Juan Cuchillo neighborhood', '探访圣胡安库奇略街区', 'San Juan Cuchillo llaqtaman watukuy'],
  'Retorno al local de fundación': ['Return to the founding hall', '返回创立会所', 'Qallarisqan wasiman kutimuy'],
  'Gran despedida de la cofradía': ['The brotherhood\'s grand farewell', '兄弟会的盛大告别', 'Tusuq huñupa hatun kacharpariynin'],
  'Baile social con Maxiband y Kevin y su Orquesta': ['Social dance with Maxiband and Kevin y su Orquesta', '与 Maxiband 和 Kevin y su Orquesta 联欢舞会', 'Raymi tusuy Maxiband, Kevin y su Orquesta ima kuska'],

  // ---------- Programa 2027 ----------
  '4 días': ['4 days', '4 天', '4 p\'unchay'],
  'De fiesta, de la víspera a la gran despedida': ['Of celebration, from the eve to the grand farewell', '从前夜到盛大告别的节庆', 'Raymi, raymi ch\'isinmanta hatun kacharparikama'],
  'Ver el programa completo': ['See the full program', '查看完整节目', 'Tukuy ruraykunata qhaway'],
  'Próxima actividad': ['Next activity', '下一项活动', 'Qatiq ruray'],
  'Hoy': ['Today', '今天', 'Kunan p\'unchay'],
  'Mañana': ['Tomorrow', '明天', 'Paqarin'],
  'Música': ['Music', '音乐', 'Taki'],
  'En curso': ['Happening now', '进行中', 'Kunan ruwakuchkan'],
  'Ya pasó': ['Done', '已结束', 'Ñam ruwakurqa'],
  'Acompáñanos, juega con nosotros y llévate tu regalo': ['Join us, play with us and <em>take home your gift</em>', '和我们一起来、一起玩，<em>把礼物带回家</em>', 'Ñuqaykuwan hamuy, pukllay, <em>suñayniykita apakuy</em>'],
  'Auspiciadores oficiales 2027': ['Official sponsors 2027', '2027 年官方赞助商', '2027 watapi yanapaqkuna'],
  'Gracias a quienes hacen posible nuestra fiesta': ['Thank you to those who make our festival possible', '感谢让我们的节庆得以举办的各位', 'Raymiykuta yanapaqkunaman sulpayki'],
  'Toca la imagen para verla en grande.': ['Tap the image to see it larger.', '点击图片查看大图。', 'Rikchayta llapiy hatunta qhawanaykipaq.'],
  'Ver en grande: auspiciadores oficiales 2027': ['View larger: official sponsors 2027', '查看大图：2027 年官方赞助商', 'Hatunta qhaway: 2027 watapi yanapaqkuna'],
  'Auspiciadores oficiales 2027 de la cofradía San Juan 1 Lealtad': ['Official 2027 sponsors of the San Juan 1 Lealtad brotherhood', 'San Juan 1 Lealtad 兄弟会 2027 年官方赞助商', 'San Juan 1 Lealtad tusuq huñup 2027 watapi yanapaqninkuna'],
  'Escuchar música de negritos': ['Listen to Negritos music', '聆听内格里托斯音乐', 'Negritokunap takinta uyariy'],
  'Pausar la música': ['Pause the music', '暂停音乐', 'Takita samachiy'],
  'Así viviremos la fiesta 2027': ['How we will live the 2027 festival', '我们将这样度过2027年节庆', 'Kayhinam 2027 raymita kawsasaqku'],
  '7 — 10 de enero Huánuco · Barrio San Juan Cuchillo Programa oficial de la cofradía': ['<span>January 7 — 10</span>Huánuco · San Juan Cuchillo neighborhood<br>Official program of the brotherhood', '<span>1月7日 — 10日</span>瓦努科 · 圣胡安库奇略街区<br>兄弟会官方节目', '<span>7 — 10 Qhapaq raymi killapi</span>Huánuco · San Juan Cuchillo llaqta<br>Tusuq huñupa chiqap ruraykunan'],
  'Segundo día': ['Second day', '第二天', 'Iskay kaq p\'unchay'],
  'Jueves · enero 2027': ['Thursday · January 2027', '星期四 · 2027年1月', 'Illapachaw · Qhapaq raymi 2027'],
  'Viernes · enero 2027': ['Friday · January 2027', '星期五 · 2027年1月', 'Ch\'askachaw · Qhapaq raymi 2027'],
  'Sábado · enero 2027': ['Saturday · January 2027', '星期六 · 2027年1月', 'K\'uychichaw · Qhapaq raymi 2027'],
  'Domingo · enero 2027': ['Sunday · January 2027', '星期日 · 2027年1月', 'Intichaw · Qhapaq raymi 2027'],
  '7 actividades': ['7 activities', '7 项活动', '7 ruraykuna'],
  '8 actividades': ['8 activities', '8 项活动', '8 ruraykuna'],
  '12 actividades': ['12 activities', '12 项活动', '12 ruraykuna'],
  'Mayordomos': ['Sponsors (mayordomos)', '节庆主办人', 'Raymi apaqkuna'],
  'Familia Castañón Acosta': ['Castañón Acosta family', 'Castañón Acosta 一家', 'Castañón Acosta ayllu'],
  'Desayuno, almuerzo, cena y banda': ['Breakfast, lunch, dinner and band', '早餐、午餐、晚餐与乐队', 'Tutamanta mikhuy, chawpi p\'unchay mikhuy, tutapa mikhuy, takiq huñu ima'],
  'Familias Mingos Alcántara, Mingos Tarazona, Verde Mingos y Verde Ramos': ['The Mingos Alcántara, Mingos Tarazona, Verde Mingos and Verde Ramos families', 'Mingos Alcántara、Mingos Tarazona、Verde Mingos 与 Verde Ramos 各家', 'Mingos Alcántara, Mingos Tarazona, Verde Mingos, Verde Ramos ayllukuna'],
  'Familia Ramírez Alvarado': ['Ramírez Alvarado family', 'Ramírez Alvarado 一家', 'Ramírez Alvarado ayllu'],
  'Desayuno, almuerzo y gran locreada tradicional': ['Breakfast, lunch and the great traditional locreada', '早餐、午餐与传统“洛克雷达”盛宴', 'Tutamanta mikhuy, chawpi p\'unchay mikhuy, hatun ñawpa locreada ima'],
  'Familias Rojas Barrueta, Rojas Mucha y Mucha Quinto': ['The Rojas Barrueta, Rojas Mucha and Mucha Quinto families', 'Rojas Barrueta、Rojas Mucha 与 Mucha Quinto 三家', 'Rojas Barrueta, Rojas Mucha, Mucha Quinto ayllukuna'],
  'Recepción y almuerzo ofrecido por los mayordomos': ['Reception and lunch offered by the sponsors', '节庆主办人举办的招待会与午餐', 'Raymi apaqkunapa chaskiyninwan chawpi p\'unchay mikhuyninwan'],
  'Última visita al hogar de las familias Castro Barrueta y Castro Mendoza': ['Last visit to the home of the Castro Barrueta and Castro Mendoza families', '最后拜访 Castro Barrueta 与 Castro Mendoza 两家', 'Castro Barrueta, Castro Mendoza ayllukunap wasinman qhipa watukuy'],
  '11 actividades': ['11 activities', '11 项活动', '11 ruraykuna'],
  'Familias Barrueta Matos y Rojas Mucha': ['The Barrueta Matos and Rojas Mucha families', 'Barrueta Matos 与 Rojas Mucha 两家', 'Barrueta Matos, Rojas Mucha ayllukuna'],
  'Ver mapa': ['View map', '查看地图', 'Mapata qhaway'],
  'Concentración y recepción de los bailantes en el local institucional': ['Gathering and welcome of the dancers at the brotherhood hall', '舞者在会所集合并受到迎接', 'Tusuqkuna tusuq huñupa wasinpi huñunakunku, chaskisqa kanku'],
  'Ingreso y bienvenida a la banda de músicos Virgen del Carmen': ['Arrival and welcome of the Virgen del Carmen band', '迎接“卡门圣母”乐队入场', 'Virgen del Carmen takiq huñu yaykumun, kusikuywan chaskiyku'],
  'Presentación del primer baile, el pachahuara': ['First dance performance: the pachahuara', '第一支舞“帕查瓦拉”表演', 'Ñawpaq tusuy rikuchiy: pachahuara'],
  'Misa en honor al Niño Jesús ofrecida por los mayordomos': ['Mass in honor of the Child Jesus offered by the sponsors', '由节庆主办人奉献的圣婴耶稣弥撒', 'Raymi apaqkunapa haywasqan Niño Jesúspaq hatun mañakuy'],
  'Retorno, presentación y recepción de la cofradía': ['Return, performance and welcome of the brotherhood', '兄弟会返回、表演并受到迎接', 'Tusuq huñu kutimun, tusuyta rikuchin, chaskisqa kan'],
  'Números artísticos y baile social ofrecido por los mayordomos': ['Performances and social dance offered by the sponsors', '由节庆主办人举办的文艺表演与联欢舞会', 'Raymi apaqkunapa haywasqan takikuna, raymi tusuy ima'],
  'Desayuno ofrecido por los mayordomos': ['Breakfast offered by the sponsors', '节庆主办人提供的早餐', 'Raymi apaqkunapa haywasqan tutamanta mikhuy'],
  'Presentación en la casa de los mayordomos': ['Performance at the sponsors\' house', '在节庆主办人家中表演', 'Raymi apaqkunapa wasinpi tusuy rikuchiy'],
  'Misa de honor al Niño Jesús en la capilla Virgen del Carmen': ['Mass in honor of the Child Jesus at the Virgen del Carmen chapel', '在卡门圣母小堂举行圣婴耶稣弥撒', 'Niño Jesúspaq hatun mañakuy Virgen del Carmen uchuy yupaychana wasipi'],
  'Presentación en la capilla Virgen del Carmen': ['Performance at the Virgen del Carmen chapel', '在卡门圣母小堂表演', 'Virgen del Carmen uchuy yupaychana wasipi tusuy rikuchiy'],
  'Visita al restobar El Rincón del Negro, ofrecida por el Sr. Carlos Morán y su esposa Tilsa Tapia': ['Visit to the El Rincón del Negro restobar, hosted by Mr. Carlos Morán and his wife Tilsa Tapia', '拜访“El Rincón del Negro”餐吧，由 Carlos Morán 先生及其妻子 Tilsa Tapia 招待', 'El Rincón del Negro mikhuna wasiman watukuy; Carlos Morán wiraqucha, warmin Tilsa Tapiawan chaskiwanku'],
  'Almuerzo en el restaurante Los Cántaros, ofrecido por los mayordomos': ['Lunch at Los Cántaros restaurant, offered by the sponsors', '在 Los Cántaros 餐厅享用午餐，由节庆主办人提供', 'Los Cántaros mikhuna wasipi chawpi p\'unchay mikhuy, raymi apaqkunapa haywasqan'],
  'Presentación en el restaurante Los Cántaros': ['Performance at Los Cántaros restaurant', '在 Los Cántaros 餐厅表演', 'Los Cántaros mikhuna wasipi tusuy rikuchiy'],
  'Cena con la tradicional locreada, ofrecida por los mayordomos': ['Dinner with the traditional locreada, offered by the sponsors', '传统“洛克雷达”晚餐，由节庆主办人提供', 'Ñawpa locreadawan tutapa mikhuy, raymi apaqkunapa haywasqan'],
  'Concentración de los bailantes en la casa de los mayordomos': ['Dancers gather at the sponsors\' house', '舞者在节庆主办人家中集合', 'Tusuqkuna raymi apaqkunapa wasinpi huñunakunku'],
  'Almuerzo ofrecido por los mayordomos': ['Lunch offered by the sponsors', '节庆主办人提供的午餐', 'Raymi apaqkunapa haywasqan chawpi p\'unchay mikhuy'],
  'Recepción, baile y números artísticos ofrecidos por los mayordomos': ['Reception, dance and performances offered by the sponsors', '由节庆主办人举办的招待会、舞蹈与文艺表演', 'Raymi apaqkunapa haywasqan chaskiy, tusuy, takikuna ima'],
  'Cambio de trucay y entrega de fiesta en la casa de los mayordomos': ['Trucay exchange and handover of the festival at the sponsors\' house', '在节庆主办人家中交换“特鲁凯”并交接节庆', 'Raymi apaqkunapa wasinpi trucayta tikray, raymita hap\'ichiy'],
  'Desayuno ofrecido por la familia Barrueta Matos': ['Breakfast offered by the Barrueta Matos family', 'Barrueta Matos 一家提供的早餐', 'Barrueta Matos ayllupa haywasqan tutamanta mikhuy'],
  'Presentación artística en la casa de los mayordomos': ['Artistic performance at the sponsors\' house', '在节庆主办人家中进行文艺表演', 'Raymi apaqkunapa wasinpi takiy tusuy rikuchiy'],
  'Misa en honor al Niño Jesús en la iglesia San Cristóbal': ['Mass in honor of the Child Jesus at San Cristóbal church', '在圣克里斯托瓦尔教堂举行圣婴耶稣弥撒', 'Niño Jesúspaq hatun mañakuy San Cristóbal yupaychana wasipi'],
  'Almuerzo en la casa de los mayordomos': ['Lunch at the sponsors\' house', '在节庆主办人家中享用午餐', 'Raymi apaqkunapa wasinpi chawpi p\'unchay mikhuy'],
  'Visita en el barrio San Juan Cuchillo a la familia Donaires Palomino Graciela': ['Visit in the San Juan Cuchillo neighborhood to the Donaires Palomino Graciela family', '在圣胡安库奇略街区拜访 Donaires Palomino Graciela 一家', 'San Juan Cuchillo llaqtapi Donaires Palomino Graciela ayllu watukuy'],
  'Visita al market El Cacique y a la panadería Don Joaquín': ['Visit to El Cacique market and Don Joaquín bakery', '拜访 El Cacique 商店和 Don Joaquín 面包店', 'El Cacique rantina wasiman, Don Joaquín t\'anta wasiman ima watukuy'],
  'Retorno al local de fundación para la despedida': ['Return to the founding hall for the farewell', '返回创立会所举行告别', 'Kacharparinapaq qallarisqan wasiman kutimuy'],
  'Números artísticos previos a la despedida': ['Performances before the farewell', '告别前的文艺表演', 'Kacharpari manaraq takikuna, tusuykuna'],
  'Tradicional locreada ofrecida por los mayordomos': ['Traditional locreada offered by the sponsors', '节庆主办人提供的传统“洛克雷达”', 'Raymi apaqkunapa haywasqan ñawpa locreada'],
  'Baile social como cierre de la festividad': ['Social dance to close the festival', '以联欢舞会为节庆画上句号', 'Raymi tukunanpaq raymi tusuy'],

  // ---------- Galería ----------
  'Momentos que bordamos en la memoria': [
    'Moments we <em style="color: #F1D78A">embroider</em> into memory',
    '我们<em style="color: #F1D78A">绣</em>进记忆的时刻',
    'Yuyayniykupi <em style="color: #F1D78A">awasqa</em> pachakuna'],
  'Pasa el mouse para detener · haz clic en una foto para verla en grande': ['Hover to pause · click a photo to see it larger', '鼠标悬停可暂停 · 点击照片查看大图', 'Mouseta churay sayachinapaq · rikchayta ñit\'iy hatunta qhawanapaq'],
  'Toca una foto para verla en grande': ['Tap a photo to see it larger', '点击照片查看大图', 'Rikchayta llamiy hatunta qhawanapaq'],
  'Reconocimiento en la Plaza de Armas de Huánuco': ['Recognition at the Plaza de Armas of Huánuco', '在瓦努科武器广场获得表彰', 'Huánucopa hatun pampanpi hatunchay'],
  'La cofradía recibiendo un reconocimiento en la Plaza de Armas de Huánuco': ['The brotherhood receiving recognition at the Plaza de Armas of Huánuco', '兄弟会在瓦努科武器广场接受表彰', 'Tusuq huñu Huánucopa hatun pampanpi hatunchasqa'],
  'La cofradía reunida en la víspera': ['The brotherhood gathered on the eve', '前夜齐聚的兄弟会', 'Tusuq huñu raymi ch\'isinpi huñusqa'],
  'Integrantes de la cofradía reunidos en la calle el día de la víspera': ['Brotherhood members gathered in the street on the eve', '前夜兄弟会成员聚集在街头', 'Tusuq huñupa runankuna raymi ch\'isinpi ñanpi huñusqa'],
  'Listos para salir': ['Ready to go out', '准备出发', 'Lluqsinapaq wakichisqa'],
  'Pampa y corochano listos para salir': ['A Pampa and a Corochano ready to go out', '潘帕舞者与科罗查诺准备出发', 'Pampa, corochano ima lluqsinapaq wakichisqa'],
  'Nuestro corochano travieso': ['Our mischievous Corochano', '我们调皮的科罗查诺', 'Pukllaysapa corochanoyku'],
  'Corochano de la cofradía bailando con picardía': ['The brotherhood\'s Corochano dancing playfully', '兄弟会的科罗查诺俏皮起舞', 'Tusuq huñupa corochanon pukllaspa tusuchkan'],
  'Abanderado en plena danza': ['Flag bearer mid-dance', '舞蹈中的旗手', 'Unancha apaq tusuypa chawpinpi'],
  'Abanderado de traje rojo con lanza dorada en plena danza': ['Red-clad flag bearer with a golden lance, mid-dance', '身穿红衣、手持金色长矛的旗手正在起舞', 'Puka p\'achayuq unancha apaq quri chukinwan tusuchkan'],
  'Corochano triste por la despedida': ['Corochano saddened by the farewell', '因告别而伤心的科罗查诺', 'Kacharpariymanta llakisqa corochano'],
  'Corochano secándose las lágrimas en la noche de la despedida': ['Corochano wiping away his tears on the night of the farewell', '告别之夜擦拭眼泪的科罗查诺', 'Corochano kacharpari tutapi wiqinta pichakuchkan'],
  'Ver en grande:': ['View larger:', '查看大图：', 'Hatunta qhaway:'],
  'Foto ampliada': ['Enlarged photo', '放大的照片', 'Hatun rikchay'],
  'Cerrar': ['Close', '关闭', 'Wichqay'],
  'Foto anterior': ['Previous photo', '上一张', 'Ñawpaq rikchay'],
  'Foto siguiente': ['Next photo', '下一张', 'Qhipa rikchay'],

  // ---------- Reseñas ----------
  'Reseñas': ['Reviews', '评价', 'Rimaykuna'],
  'Lo que dicen quienes nos acompañan': [
    'What those who <em class="gold">walk with us</em> say',
    '<em class="gold">陪伴</em>我们的人怎么说',
    'Ñuqaykuwan <em class="gold">kuska puriqkuna</em> imata ninku'],
  'Fe, familia y tradición, contadas por quienes viven la fiesta con nosotros.': ['Faith, family and tradition, told by those who live the festival with us.', '信仰、家庭与传统——由与我们共度节庆的人讲述。', 'Iñiy, ayllu, ñawpa yachay ima, ñuqaykuwan raymita kawsaqkunapa willasqan.'],
  'Bailar para el Niño Jesús junto a mi papá es lo más bonito que me ha dado el barrio. Cuando suena la campanilla se me olvida el cansancio y solo queda la fe.': [
    'Dancing for the Child Jesus next to my dad is the most beautiful thing the neighborhood has given me. When the bell rings I forget how tired I am, and only faith remains.',
    '和爸爸一起为圣婴耶稣跳舞，是街区给我最美好的礼物。铃声一响，疲惫全忘，只剩下信仰。',
    'Taytaywan kuska Niño Jesúspaq tusuyqa llaqtaypa quwasqan aswan sumaq kawsaymi. Chilinchi waqaqtinqa sayk\'uyniy qunqakapun, iñiylla qhipan.'],
  'Ser mayordomos fue una bendición para toda la familia. La cofradía nos recibió con cariño y nos acompañó en cada paso, como si fuéramos de la casa. Esa unión no se olvida.': [
    'Being mayordomos (festival sponsors) was a blessing for the whole family. The brotherhood welcomed us warmly and stood by us every step of the way, as if we were family. That kind of unity is never forgotten.',
    '担任节庆主办人，对我们全家来说是一种祝福。兄弟会热情地接纳我们，每一步都陪伴着我们，就像一家人一样。这份团结永远难忘。',
    'Raymi apaq kayqa llapan ayllupaqmi saminchay karqan. Tusuq huñu kuyakuywan chaskiwarqanku, sapa purisqaykupi pusawarqanku, wasimasikuna hina. Chay huñunakuyqa manam qunqakunchu.'],
  'Vine a Huánuco por la fiesta de enero y me quedé admirando a San Juan 1 Lealtad: la elegancia de sus trajes, la devoción y la alegría que se siente en cada baile.': [
    'I came to Huánuco for the January festival and was left admiring San Juan 1 Lealtad: the elegance of their costumes, the devotion and the joy you feel in every dance.',
    '我为了一月的节庆来到瓦努科，便被 San Juan 1 Lealtad 深深吸引：服饰的优雅、信仰的虔诚，以及每一支舞中洋溢的喜悦。',
    'Qhapaq raymi killapi Huánucoman hamurqani, San Juan 1 Lealtadta anchata munaspa qhipakurqani: p\'achankunapa sumaq kaynin, yupaychayninku, sapa tusuypi kusikuy ima.'],
  'Negrito pampa Integrante de la cofradía': ['<strong>Pampa Negrito</strong>Brotherhood member', '<strong>潘帕舞者</strong>兄弟会成员', '<strong>Negrito pampa</strong>Tusuq huñupa runan'],
  'Familia mayordoma Fiesta del Niño Jesús': ['<strong>Sponsor family</strong>Festival of the Child Jesus', '<strong>主办人家庭</strong>圣婴耶稣节', '<strong>Raymi apaq ayllu</strong>Niño Jesúspa raymin'],
  'Visitante De paso por la fiesta de enero': ['<strong>Visitor</strong>Here for the January festival', '<strong>游客</strong>一月节庆期间到访', '<strong>Watukuq</strong>Qhapaq raymi killapi purispa'],

  // ---------- Únete ----------
  'Baila con nosotros, sé mayordomo o acompáñanos en la fiesta': [
    'Dance with us, become a sponsor or <em class="gold">join us</em> at the festival',
    '与我们共舞、担任节庆主办人，或来节庆<em class="gold">陪伴</em>我们',
    'Ñuqaykuwan tusuy, raymi apaq kay utaq raymipi <em class="gold">kuska kay</em>'],
  'Recibimos a nuevos bailantes, devotos y familias que quieran ser mayordomos u oferentes. Escríbele a nuestro representante legal y te contamos cómo participar.': [
    'We welcome new dancers, devotees and families who wish to be mayordomos (sponsors) or offerers. Write to our legal representative and we\'ll tell you how to take part.',
    '我们欢迎新的舞者、信众，以及愿意担任节庆主办人或奉献者的家庭。请联系我们的法定代表，我们会告诉你如何参与。',
    'Musuq tusuqkunata, iñiqkunata, raymi apaq utaq haywaq kayta munaq ayllukunatapas chaskiyku. Kamachiy rantiqniykuman qillqamuy, imaynatam yaykuyta atinki willasqaykiku.'],
  'Escríbenos': ['Message us', '给我们留言', 'Qillqamuwayku'],
  'Síguenos': ['Follow us', '关注我们', 'Qatiwayku'],

  // ---------- Dónde ensayamos ----------
  'Dónde ensayamos': ['Where we rehearse', '排练地点', 'Maypim yachaqakuyku'],
  'Te esperamos en el barrio': [
    'We\'ll be waiting for you in the <em class="gold">neighborhood</em>',
    '我们在<em class="gold">街区</em>等你',
    '<em class="gold">Llaqtapi</em> suyaykiku'],
  'Nuestro local institucional está en el jirón Seichi Izumi, cuadra 2, barrio San Juan Cuchillo, Huánuco. Ahí ensayamos y nos reunimos antes de cada salida.': [
    'Our brotherhood hall is on Jirón Seichi Izumi, block 2, in the San Juan Cuchillo neighborhood of Huánuco. That\'s where we rehearse and gather before every outing.',
    '我们的会所位于瓦努科圣胡安库奇略街区 Seichi Izumi 街第2段。我们在那里排练，并在每次出行前集合。',
    'Tusuq huñuykupa wasinqa Seichi Izumi ñanpi kachkan, iskay kaq k\'itipi, San Juan Cuchillo llaqtapi, Huánucopi. Chaypim yachaqakuyku, sapa lluqsiypa ñawpaqninpi huñunakuyku.'],
  'Dirección': ['Address', '地址', 'Maypi'],
  'Jr. Seichi Izumi cdra. 2, Huánuco': ['Jr. Seichi Izumi, block 2, Huánuco', '瓦努科 Seichi Izumi 街第2段', 'Seichi Izumi ñan, iskay kaq k\'iti, Huánuco'],
  'Referencia': ['Landmark', '参照地标', 'Riqsichiq'],
  'En la misma cuadra del local IBIZA': ['On the same block as the IBIZA venue', '与 IBIZA 场所在同一街段', 'IBIZA wasiwan kikin k\'itipi'],
  'Consultas': ['Questions', '咨询', 'Tapukuykuna'],
  'Escríbenos por WhatsApp': ['Message us on WhatsApp', '通过 WhatsApp 联系我们', 'WhatsApppi qillqamuwayku'],
  'Cómo llegar': ['Get directions', '如何到达', 'Imaynam chayana'],
  'Mapa del local de ensayos de San Juan 1 Lealtad': ['Map of the San Juan 1 Lealtad rehearsal hall', 'San Juan 1 Lealtad 排练场地地图', 'San Juan 1 Lealtadpa yachaqakuna wasin maypi kasqan'],
  'Local institucional': ['Brotherhood hall', '会所', 'Tusuq huñupa wasin'],
  'San Juan 1 Lealtad · desde 1989': ['San Juan 1 Lealtad · since 1989', 'San Juan 1 Lealtad · 始于1989年', 'San Juan 1 Lealtad · 1989 watamanta'],

  // ---------- Pie de página ----------
  'Cofradía de Negritos del barrio San Juan Cuchillo, desde 1989.': ['Negritos brotherhood of the San Juan Cuchillo neighborhood, since 1989.', '圣胡安库奇略街区的内格里托斯兄弟会，始于1989年。', 'San Juan Cuchillo llaqtapa Negritos tusuq huñun, 1989 watamanta.'],
  'Ver en el mapa →': ['View on the map →', '在地图上查看 →', 'Maypi kasqanta qhaway →'],
  '¿Quieres bailar o ser mayordomo?': ['Want to dance or be a sponsor?', '想跳舞或担任节庆主办人？', '¿Tusuyta utaq raymi apaq kayta munankichu?'],
  'Escríbenos por WhatsApp →': ['Message us on WhatsApp →', '通过 WhatsApp 联系我们 →', 'WhatsApppi qillqamuwayku →'],
  '© Cofradía de Negritos San Juan 1 Lealtad': ['© San Juan 1 Lealtad Negritos Brotherhood', '© San Juan 1 Lealtad 内格里托斯兄弟会', '© Negritos San Juan 1 Lealtad tusuq huñu'],
  'Gracias a nuestros mayordomos, devotos y vecinos del barrio San Juan Cuchillo': ['Thanks to our sponsors, devotees and neighbors of San Juan Cuchillo', '感谢我们的主办人、信众以及圣胡安库奇略街区的邻居们', 'Añay raymi apaqniykunaman, iñiqkunaman, San Juan Cuchillo llaqtapa wasimasinkunaman ima'],
};

// ---------- Italiano: 'texto en español': 'Italiano' ----------
const IT = {
  '4 días': '4 giorni',
  'De fiesta, de la víspera a la gran despedida': 'Di festa, dalla vigilia al grande commiato',
  'Ver el programa completo': 'Vedi il programma completo',
  'Próxima actividad': 'Prossima attività',
  'Hoy': 'Oggi',
  'Mañana': 'Domani',
  'Música': 'Musica',
  'En curso': 'In corso',
  'Ya pasó': 'Conclusa',
  'Acompáñanos, juega con nosotros y llévate tu regalo': 'Unisciti a noi, gioca con noi e <em>porta a casa il tuo regalo</em>',
  'Auspiciadores oficiales 2027': 'Sponsor ufficiali 2027',
  'Gracias a quienes hacen posible nuestra fiesta': 'Grazie a chi rende possibile la nostra festa',
  'Toca la imagen para verla en grande.': "Tocca l'immagine per vederla in grande.",
  'Ver en grande: auspiciadores oficiales 2027': 'Vedi in grande: sponsor ufficiali 2027',
  'Auspiciadores oficiales 2027 de la cofradía San Juan 1 Lealtad': 'Sponsor ufficiali 2027 della confraternita San Juan 1 Lealtad',
  'Escuchar música de negritos': 'Ascolta la musica dei negritos',
  'Pausar la música': 'Metti in pausa la musica',
  'Así viviremos la fiesta 2027': 'Così vivremo la festa 2027',
  '7 — 10 de enero Huánuco · Barrio San Juan Cuchillo Programa oficial de la cofradía': '<span>7 — 10 gennaio</span>Huánuco · Quartiere San Juan Cuchillo<br>Programma ufficiale della confraternita',
  'Segundo día': 'Secondo giorno',
  'Jueves · enero 2027': 'Giovedì · gennaio 2027',
  'Viernes · enero 2027': 'Venerdì · gennaio 2027',
  'Sábado · enero 2027': 'Sabato · gennaio 2027',
  'Domingo · enero 2027': 'Domenica · gennaio 2027',
  '7 actividades': '7 attività',
  '8 actividades': '8 attività',
  '12 actividades': '12 attività',
  'Mayordomos': 'Mayordomos',
  'Familia Castañón Acosta': 'Famiglia Castañón Acosta',
  'Desayuno, almuerzo, cena y banda': 'Colazione, pranzo, cena e banda',
  'Familias Mingos Alcántara, Mingos Tarazona, Verde Mingos y Verde Ramos': 'Famiglie Mingos Alcántara, Mingos Tarazona, Verde Mingos e Verde Ramos',
  'Familia Ramírez Alvarado': 'Famiglia Ramírez Alvarado',
  'Desayuno, almuerzo y gran locreada tradicional': 'Colazione, pranzo e grande locreada tradizionale',
  'Familias Barrueta Matos y Rojas Mucha': 'Famiglie Barrueta Matos e Rojas Mucha',
  'Familias Rojas Barrueta, Rojas Mucha y Mucha Quinto': 'Famiglie Rojas Barrueta, Rojas Mucha e Mucha Quinto',
  'Recepción y almuerzo ofrecido por los mayordomos': 'Accoglienza e pranzo offerti dai mayordomos',
  'Última visita al hogar de las familias Castro Barrueta y Castro Mendoza': 'Ultima visita a casa delle famiglie Castro Barrueta e Castro Mendoza',
  '11 actividades': '11 attività',
  'Ver mapa': 'Vedi mappa',
  'Concentración y recepción de los bailantes en el local institucional': 'Raduno e accoglienza dei ballerini nella sede della confraternita',
  'Ingreso y bienvenida a la banda de músicos Virgen del Carmen': 'Arrivo e benvenuto alla banda musicale Virgen del Carmen',
  'Presentación del primer baile, el pachahuara': 'Presentazione del primo ballo, il pachahuara',
  'Misa en honor al Niño Jesús ofrecida por los mayordomos': 'Messa in onore del Gesù Bambino offerta dai mayordomos',
  'Retorno, presentación y recepción de la cofradía': 'Ritorno, presentazione e accoglienza della confraternita',
  'Números artísticos y baile social ofrecido por los mayordomos': 'Numeri artistici e ballo sociale offerti dai mayordomos',
  'Desayuno ofrecido por los mayordomos': 'Colazione offerta dai mayordomos',
  'Presentación en la casa de los mayordomos': 'Presentazione a casa dei mayordomos',
  'Misa de honor al Niño Jesús en la capilla Virgen del Carmen': 'Messa in onore del Gesù Bambino nella cappella Virgen del Carmen',
  'Presentación en la capilla Virgen del Carmen': 'Presentazione nella cappella Virgen del Carmen',
  'Visita al restobar El Rincón del Negro, ofrecida por el Sr. Carlos Morán y su esposa Tilsa Tapia': 'Visita al restobar El Rincón del Negro, offerta dal sig. Carlos Morán e da sua moglie Tilsa Tapia',
  'Almuerzo en el restaurante Los Cántaros, ofrecido por los mayordomos': 'Pranzo al ristorante Los Cántaros, offerto dai mayordomos',
  'Presentación en el restaurante Los Cántaros': 'Presentazione al ristorante Los Cántaros',
  'Cena con la tradicional locreada, ofrecida por los mayordomos': 'Cena con la tradizionale locreada, offerta dai mayordomos',
  'Concentración de los bailantes en la casa de los mayordomos': 'Raduno dei ballerini a casa dei mayordomos',
  'Almuerzo ofrecido por los mayordomos': 'Pranzo offerto dai mayordomos',
  'Recepción, baile y números artísticos ofrecidos por los mayordomos': 'Accoglienza, ballo e numeri artistici offerti dai mayordomos',
  'Cambio de trucay y entrega de fiesta en la casa de los mayordomos': 'Scambio del trucay e consegna della festa a casa dei mayordomos',
  'Desayuno ofrecido por la familia Barrueta Matos': 'Colazione offerta dalla famiglia Barrueta Matos',
  'Presentación artística en la casa de los mayordomos': 'Esibizione artistica a casa dei mayordomos',
  'Misa en honor al Niño Jesús en la iglesia San Cristóbal': 'Messa in onore del Gesù Bambino nella chiesa di San Cristóbal',
  'Almuerzo en la casa de los mayordomos': 'Pranzo a casa dei mayordomos',
  'Visita en el barrio San Juan Cuchillo a la familia Donaires Palomino Graciela': 'Visita nel quartiere San Juan Cuchillo alla famiglia Donaires Palomino Graciela',
  'Visita al market El Cacique y a la panadería Don Joaquín': 'Visita al market El Cacique e alla panetteria Don Joaquín',
  'Retorno al local de fundación para la despedida': 'Ritorno alla sede di fondazione per il commiato',
  'Números artísticos previos a la despedida': 'Numeri artistici prima del commiato',
  'Tradicional locreada ofrecida por los mayordomos': 'Tradizionale locreada offerta dai mayordomos',
  'Baile social como cierre de la festividad': 'Ballo sociale a chiusura della festa',
  'Invitación': 'Invito',
  'Invitaciones': 'Inviti',
  'Invita a alguien a vivir la fiesta con nosotros': 'Invita qualcuno a vivere la festa <em class="gold">con noi</em>',
  'Llena tus datos, elige un diseño y descarga una invitación lista para enviar por WhatsApp a tu familia y amigos.': 'Inserisci i tuoi dati, scegli un design e scarica un invito pronto da inviare su WhatsApp a familiari e amici.',
  '¿A quién invitas?': 'Chi inviti?',
  'Para': 'Per',
  'De parte de': 'Da parte di',
  'Tu personaje': 'Il tuo personaggio',
  'Ej.: Familia Quispe': 'Es.: Famiglia Quispe',
  'Tu nombre': 'Il tuo nome',
  'Integrante de la cofradía': 'Membro della confraternita',
  'Caporal': 'Caporal',
  'Negrito': 'Negrito',
  'Dama': 'Dama',
  'Turco': 'Turco',
  'Corochano': 'Corochano',
  'Abanderado': 'Portabandiera',
  'Cargadora': 'Portatrice',
  'Mayordomo': 'Mayordomo',
  'Escribe a quién invitas': 'Scrivi chi inviti',
  'Elige un mensaje': 'Scegli un messaggio',
  'Con mucha fe y alegría te invitamos a acompañarnos en la fiesta del Niño Jesús. Ven a vivir con nosotros estos días de fe, devoción y tradición.': 'Con tanta fede e gioia ti invitiamo ad accompagnarci nella festa del Gesù Bambino. Vieni a vivere con noi questi giorni di fede, devozione e tradizione.',
  'Sería un honor contar con tu presencia. Acompáñanos a bailar, rezar y celebrar al Niño Jesús junto a toda la cofradía.': 'Sarebbe un onore averti con noi. Vieni a ballare, pregare e festeggiare il Gesù Bambino insieme a tutta la confraternita.',
  'Las campanillas ya suenan en el barrio. Ven con tu familia y comparte con nosotros la alegría de los negritos de Huánuco.': 'Le campanelle suonano già nel quartiere. Vieni con la tua famiglia e condividi con noi la gioia dei negritos di Huánuco.',
  'Escribir el mío': 'Scrivo il mio',
  'Escribe aquí tu mensaje': 'Scrivi qui il tuo messaggio',
  'Tu mensaje': 'Il tuo messaggio',
  'Elige el diseño': 'Scegli il design',
  'Morado real': 'Viola reale',
  'Esmeralda': 'Smeraldo',
  'Marfil y oro': 'Avorio e oro',
  'Foto': 'Foto',
  'Niño Jesús': 'Gesù Bambino',
  'Vista previa de la invitación': 'Anteprima dell’invito',
  'Descargar invitación': 'Scarica l’invito',
  'Compartir': 'Condividi',
  'Se guarda como imagen. Luego envíala por WhatsApp como una foto.': 'Si salva come immagine. Poi inviala su WhatsApp come una foto.',
  '¡Lista! Revisa tus descargas y envíala a quien invitas.': 'Fatto! Controlla i tuoi download e invialo a chi inviti.',
  'Cofradía de Negritos': 'Confraternita dei Negritos',
  'Con mucho cariño invitamos a': 'Con tanto affetto invitiamo',
  'Nombre del invitado': 'Nome dell’invitato',
  'Fiesta del Niño Jesús · 2027': 'Festa del Gesù Bambino · 2027',
  'Víspera: jueves 7 de enero · 4:00 p. m.': 'Vigilia: giovedì 7 gennaio · ore 16:00',
  'Jr. Seichi Izumi cdra. 2 · Barrio San Juan Cuchillo · Huánuco': 'Jr. Seichi Izumi, isolato 2 · Quartiere San Juan Cuchillo · Huánuco',
  'Te espera con cariño,': 'Ti aspetta con affetto,',
  'Cofradía San Juan 1 Lealtad': 'Confraternita San Juan 1 Lealtad',
  'Te invito a la fiesta del Niño Jesús con la Cofradía San Juan 1 Lealtad.': 'Ti invito alla festa del Gesù Bambino con la Confraternita San Juan 1 Lealtad.',
  'Toca una tarjeta para conocer a cada personaje': 'Tocca una carta per conoscere ogni personaggio',
  'Toca para volver': 'Tocca per tornare',
  'Ver descripción': 'Vedi descrizione',
  'Son los guías mayores de la cofradía. Van al frente, marcan el paso de la danza y anuncian cada cambio, cuidando el orden y la disciplina de todos los negritos durante la fiesta.': 'Sono le guide principali della confraternita. Ballano in testa, segnano il passo della danza e annunciano ogni cambio, mantenendo l’ordine di tutti i negritos durante la festa.',
  'Son el corazón de la cofradía. Con máscara, cadenas y campanilla, bailan en dos filas al ritmo de la banda, con la alegría y la fe de los negritos de antaño.': 'Sono il cuore della confraternita. Con maschera, catene e campanella, ballano in due file al ritmo della banda, con la gioia e la fede dei negritos di un tempo.',
  'La pareja elegante de la cofradía. La dama, con su sombrilla, y el turco, con su bastón, bailan con galantería y le dan a la comparsa un toque de distinción.': 'L’elegante coppia della confraternita. La dama, con il suo ombrellino, e il turco, con il suo bastone, ballano con galanteria e danno al gruppo un tocco di distinzione.',
  'Van a la cabeza de cada fila y la mantienen ordenada. Con su penacho de colores, guían los movimientos de los pampas y abren el camino por las calles del barrio.': 'Sono in testa a ogni fila e la mantengono ordinata. Con il loro pennacchio colorato guidano i movimenti dei pampas e aprono la strada per le vie del quartiere.',
  'De larga barba y sombrero alto bordado, son los personajes más pícaros. Con sus bromas y travesuras alegran a la gente, y son de los más queridos por los niños.': 'Con la barba lunga e l’alto cappello ricamato, sono i personaggi più birichini. Con i loro scherzi rallegrano la gente e sono tra i più amati dai bambini.',
  'Llevan en alto el estandarte y las banderas de San Juan 1 Lealtad. Con su traje rojo abren paso a la cofradía y representan el orgullo del barrio.': 'Portano in alto lo stendardo e le bandiere di San Juan 1 Lealtad. Con il loro abito rosso aprono la strada alla confraternita e rappresentano l’orgoglio del quartiere.',
  'Con devoción y esfuerzo, llevan en hombros el anda del Niño Jesús en cada procesión. Lo acompañan en todo el recorrido y son el rostro más devoto de la fiesta.': 'Con devozione e fatica portano sulle spalle la portantina del Gesù Bambino in ogni processione. Lo accompagnano lungo tutto il percorso e sono il volto più devoto della festa.',
  'Atajos': 'Scorciatoie',
  'Inicio': 'Inizio',
  'Fiesta 2027': 'Festa 2027',
  'Falta poco para la víspera': 'Manca poco alla <em class="gold">vigilia</em>',
  'Jueves 7 de enero · 4:00 p. m. · Huánuco': 'Giovedì 7 gennaio · ore 16:00 · Huánuco',
  'Días': 'Giorni',
  'Horas': 'Ore',
  'Minutos': 'Minuti',
  'Segundos': 'Secondi',
  '¡La fiesta ya empezó! Te esperamos en el barrio.': 'La festa è iniziata! Ti aspettiamo nel quartiere.',
  'Gracias por acompañarnos en la fiesta 2027. Pronto anunciaremos la próxima.': 'Grazie per averci accompagnato alla festa 2027. Presto annunceremo la prossima.',
  'Descargar el programa (PDF)': 'Scarica il programma (PDF)',
  'Guárdalo en tu celular y míralo cuando quieras.': 'Salvalo sul telefono e consultalo quando vuoi.',
  'Historia': 'Storia',
  'Cofradía': 'Confraternita',
  'Programa': 'Programma',
  'Galería': 'Galleria',
  'Contacto': 'Contatti',
  'Únete a la cofradía': 'Unisciti alla confraternita',
  'Únete': 'Unisciti',
  'Abrir menú': 'Apri il menu',
  'Cerrar menú': 'Chiudi il menu',
  'Escudo San Juan 1 Lealtad': 'Stemma di San Juan 1 Lealtad',
  'Cofradía San Juan 1 Lealtad · Negritos de Huánuco desde 1989': 'Confraternita San Juan 1 Lealtad · Negritos di Huánuco dal 1989',
  'Cofradía de Negritos · Barrio San Juan Cuchillo · Huánuco': 'Confraternita dei Negritos · Quartiere San Juan Cuchillo · Huánuco',
  'Fe, unión y lealtad al Niño Jesús': 'Fede, unione e <em class="gold" style="font-weight: 600">lealtà</em><br>al Gesù Bambino',
  'Escudo de la Cofradía San Juan 1 Lealtad, desde 1989': 'Stemma della Confraternita San Juan 1 Lealtad, dal 1989',
  'Desde 1989, padres e hijos bailamos juntos la danza de los Negritos de Huánuco, con la devoción y la energía de los negritos de antaño.': 'Dal 1989, genitori e figli balliamo insieme la danza dei Negritos di Huánuco, con la devozione e l’energia dei negritos di un tempo.',
  'Quiero bailar con San Juan 1': 'Voglio ballare con San Juan 1',
  'Ver el programa': 'Vedi il programma',
  'Fe': 'Fede',
  'Unión': 'Unione',
  'Lealtad': 'Lealtà',
  'Tradición': 'Tradizione',
  'Desde 1989': 'Dal 1989',
  'Patrimonio Cultural de la Nación': 'Patrimonio Culturale della Nazione',
  'Nace la cofradía en el barrio': 'Nasce la confraternita nel quartiere',
  '5 días': '5 giorni',
  'De fiesta, del confesatorio a la despedida': 'Di festa, dalla confessione al congedo',
  'La danza es Patrimonio Cultural de la Nación': 'La danza diventa Patrimonio Culturale della Nazione',
  'Los Niños Jesús vestidos de blanco, cada uno con una rosa roja': 'Le statue di Gesù Bambino vestite di bianco, ognuna con una rosa rossa',
  'Niño Jesús, razón de nuestra fe': 'Gesù Bambino, ragione della nostra fede',
  'años de fe': 'anni di fede',
  'Nuestra historia': 'La nostra storia',
  'Nacimos del sueño de los niños del barrio': 'Siamo nati dal sogno dei <em style="color: #F1D78A">bambini del quartiere</em>',
  'En 1989, en el tradicional barrio de San Juan Cuchillo, en la cuadra 2 del jirón Seichi Izumi, los niños de la vecindad miraban con admiración a las cofradías de adultos y soñaban con adorar al Niño Jesús bailando.': 'Nel 1989, nel tradizionale quartiere di San Juan Cuchillo, all’isolato 2 di via Seichi Izumi, i bambini del vicinato guardavano con ammirazione le confraternite degli adulti e sognavano di adorare il Gesù Bambino ballando.',
  'Familias amigas del barrio decidieron adorar al Niño Jesús de tamaño real que acababa de llegar al hogar de la familia Rojas Cabrera. Con el apoyo de padres y vecinos, el sueño se hizo realidad: al principio los trajes se alquilaban, y aun con poca economía se salía a bailar con toda la devoción.': 'Alcune famiglie amiche del quartiere decisero di adorare il Gesù Bambino a grandezza naturale appena arrivato nella casa della famiglia Rojas Cabrera. Con l’aiuto di genitori e vicini, il sogno divenne realtà: all’inizio i costumi si noleggiavano e, pur con pochi mezzi, si usciva a ballare con tutta la devozione.',
  'El nombre Lealtad llegó por la fe, la unión y la devoción de sus integrantes. No buscamos protagonismo ni competencia: bailamos para el Niño Jesús y pasamos el legado de generación en generación.': 'Il nome <strong style="color: #F1D78A">Lealtad</strong> (Lealtà) è nato dalla fede, dall’unione e dalla devozione dei suoi membri. Non cerchiamo protagonismo né competizione: balliamo per il Gesù Bambino e tramandiamo l’eredità di generazione in generazione.',
  'Fundadores': 'Fondatori',
  'Junta directiva': 'Consiglio direttivo',
  'Pdte. Rider Alvarado Cabrera Vice. Bryan A. Castañón Acosta Tes. Luis Perris Figueroa Rep. legal Orlando Gabriel Rojas Cabrera': 'Presidente Rider Alvarado Cabrera<br>Vicepresidente Bryan A. Castañón Acosta<br>Tesoriere Luis Perris Figueroa<br>Rappr. legale Orlando Gabriel Rojas Cabrera',
  'La cofradía': 'La confraternita',
  'Cada personaje tiene su lugar': 'Ogni personaggio ha il suo posto',
  'Una danza nacida en el Virreinato, unida a la devoción al Niño Jesús, y declarada Patrimonio Cultural de la Nación en 2021.': 'Una danza nata nel Vicereame, unita alla devozione al Gesù Bambino e dichiarata Patrimonio Culturale della Nazione nel 2021.',
  'Dos caporales de San Juan 1 Lealtad bailando': 'Due caporales di San Juan 1 Lealtad che ballano',
  'Negritos pampas bailando en fila con sus penachos de colores': 'Negritos pampas che ballano in fila con i loro pennacchi colorati',
  'La dama con sombrilla y el turco con bastón': 'La dama con l’ombrellino e il turco con il bastone',
  'Dos guiadores de San Juan 1 Lealtad saludándose con sus penachos de colores': 'Due guide di San Juan 1 Lealtad che si salutano con i loro pennacchi colorati',
  'Dos corochanos con sombrero alto bordado frente a la Hacienda Yuncán': 'Due corochanos con alto cappello ricamato davanti alla Hacienda Yuncán',
  'Dos abanderados de traje rojo cruzando sus banderas': 'Due portabandiera in abito rosso che incrociano le bandiere',
  'Cargadoras llevando en hombros el anda del Niño Jesús': 'Portatrici che reggono sulle spalle la portantina del Gesù Bambino',
  'Caporales': 'Caporales',
  'Negritos pampas': 'Negritos pampas',
  'Dama y Turco': 'Dama e Turco',
  'Guiadores': 'Guide',
  'Corochanos': 'Corochanos',
  'Abanderados': 'Portabandiera',
  'Cargadoras': 'Portatrici',
  'Encabezan y dirigen la cofradía.': 'Guidano e dirigono la confraternita.',
  'El cuerpo de la cofradía, con máscara, cadenas y campanilla.': 'Il cuore della confraternita, con maschera, catene e campanella.',
  'La pareja elegante que acompaña a la cofradía.': 'L’elegante coppia che accompagna la confraternita.',
  'Guían las filas y marcan el camino.': 'Guidano le file e segnano il cammino.',
  'De larga barba y sombrero alto bordado.': 'Con la barba lunga e l’alto cappello ricamato.',
  'Llevan en alto el estandarte de San Juan 1 Lealtad.': 'Portano in alto lo stendardo di San Juan 1 Lealtad.',
  'Llevan en hombros el anda del Niño Jesús.': 'Portano sulle spalle la portantina del Gesù Bambino.',
  'Programa de fiesta': 'Programma della festa',
  'Así vivimos la fiesta 2026': 'Così abbiamo vissuto la festa 2026',
  '7 — 11 de enero Huánuco · Barrio San Juan Cuchillo El programa 2027 se publicará aquí.': '<span>7 — 11 gennaio</span>Huánuco · Quartiere San Juan Cuchillo<br>Il programma 2027 sarà pubblicato qui.',
  'Días de la fiesta': 'Giorni della festa',
  'Mié': 'Mer',
  'Jue': 'Gio',
  'Vie': 'Ven',
  'Sáb': 'Sab',
  'Dom': 'Dom',
  'Confesatorio': 'Confessione',
  'Víspera': 'Vigilia',
  'Primer día': 'Primo giorno',
  'Gran despedida': 'Gran congedo',
  'Miércoles · enero 2026': 'Mercoledì · gennaio 2026',
  'Jueves · enero 2026': 'Giovedì · gennaio 2026',
  'Viernes · enero 2026': 'Venerdì · gennaio 2026',
  'Sábado · enero 2026': 'Sabato · gennaio 2026',
  'Domingo · enero 2026': 'Domenica · gennaio 2026',
  'Segundo día · Churubamba': 'Secondo giorno · Churubamba',
  'Tercer día · Gran despedida': 'Terzo giorno · Gran congedo',
  '1 actividad': '1 attività',
  '3 actividades': '3 attività',
  '4 actividades': '4 attività',
  '5 actividades': '5 attività',
  '6 actividades': '6 attività',
  'Confesión de los integrantes en la Parroquia San Pedro': 'Confessione dei membri nella Parrocchia di San Pedro',
  'Concentración en el local institucional, Jr. Seichi Izumi cdra. 2': 'Raduno nella sede della confraternita, Jr. Seichi Izumi isolato 2',
  'Primer baile, el pachahuara, en el frontis del local': 'Primo ballo, il pachahuara, davanti alla sede',
  'Misa en honor al Niño Jesús': 'Messa in onore del Gesù Bambino',
  'Presentación y recepción de la cofradía en el barrio': 'Presentazione e accoglienza della confraternita nel quartiere',
  'Números artísticos y baile social': 'Spettacoli e ballo sociale',
  'Misa en la Parroquia Virgen del Carmen': 'Messa nella Parrocchia Virgen del Carmen',
  'Adoración al Niño Jesús en el frontis de la iglesia': 'Adorazione del Gesù Bambino davanti alla chiesa',
  'Entrega del trucay y de la fiesta': 'Consegna del trucay e della festa',
  'Misa en la Parroquia Santa Cruz de Churubamba': 'Messa nella Parrocchia Santa Cruz di Churubamba',
  'Almuerzo de confraternidad en la Hacienda Yuncán': 'Pranzo di fraternità nella Hacienda Yuncán',
  'Baile y adoración en gratitud a los mayordomos': 'Ballo e adorazione in ringraziamento ai mayordomos',
  'Cena de cortesía': 'Cena di cortesia',
  'Misa en la Capilla Comboni': 'Messa nella Cappella Comboni',
  'Presentación en la Plaza de Armas de Huánuco': 'Esibizione nella Plaza de Armas di Huánuco',
  'Visita al barrio San Juan Cuchillo': 'Visita al quartiere San Juan Cuchillo',
  'Retorno al local de fundación': 'Ritorno alla sede di fondazione',
  'Gran despedida de la cofradía': 'Gran congedo della confraternita',
  'Baile social con Maxiband y Kevin y su Orquesta': 'Ballo sociale con Maxiband e Kevin y su Orquesta',
  'Momentos que bordamos en la memoria': 'Momenti che <em style="color: #F1D78A">ricamiamo</em> nella memoria',
  'Pasa el mouse para detener · haz clic en una foto para verla en grande': 'Passa il mouse per fermare · clicca su una foto per ingrandirla',
  'Toca una foto para verla en grande': 'Tocca una foto per ingrandirla',
  'Reconocimiento en la Plaza de Armas de Huánuco': 'Riconoscimento nella Plaza de Armas di Huánuco',
  'La cofradía recibiendo un reconocimiento en la Plaza de Armas de Huánuco': 'La confraternita riceve un riconoscimento nella Plaza de Armas di Huánuco',
  'La cofradía reunida en la víspera': 'La confraternita riunita alla vigilia',
  'Integrantes de la cofradía reunidos en la calle el día de la víspera': 'Membri della confraternita riuniti in strada il giorno della vigilia',
  'Listos para salir': 'Pronti per uscire',
  'Pampa y corochano listos para salir': 'Pampa e corochano pronti per uscire',
  'Nuestro corochano travieso': 'Il nostro corochano birichino',
  'Corochano de la cofradía bailando con picardía': 'Il corochano della confraternita che balla con malizia',
  'Abanderado en plena danza': 'Portabandiera in piena danza',
  'Abanderado de traje rojo con lanza dorada en plena danza': 'Portabandiera in abito rosso con lancia dorata in piena danza',
  'Corochano triste por la despedida': 'Corochano triste per il congedo',
  'Corochano secándose las lágrimas en la noche de la despedida': 'Corochano che si asciuga le lacrime nella notte del congedo',
  'Ver en grande:': 'Ingrandisci:',
  'Foto ampliada': 'Foto ingrandita',
  'Cerrar': 'Chiudi',
  'Foto anterior': 'Foto precedente',
  'Foto siguiente': 'Foto successiva',
  'Reseñas': 'Testimonianze',
  'Lo que dicen quienes nos acompañan': 'Cosa dice chi ci <em class="gold">accompagna</em>',
  'Fe, familia y tradición, contadas por quienes viven la fiesta con nosotros.': 'Fede, famiglia e tradizione, raccontate da chi vive la festa con noi.',
  'Bailar para el Niño Jesús junto a mi papá es lo más bonito que me ha dado el barrio. Cuando suena la campanilla se me olvida el cansancio y solo queda la fe.': 'Ballare per il Gesù Bambino accanto a mio papà è la cosa più bella che mi ha dato il quartiere. Quando suona la campanella dimentico la stanchezza e resta solo la fede.',
  'Ser mayordomos fue una bendición para toda la familia. La cofradía nos recibió con cariño y nos acompañó en cada paso, como si fuéramos de la casa. Esa unión no se olvida.': 'Essere mayordomos è stata una benedizione per tutta la famiglia. La confraternita ci ha accolti con affetto e ci ha accompagnati a ogni passo, come se fossimo di casa. Un’unione così non si dimentica.',
  'Vine a Huánuco por la fiesta de enero y me quedé admirando a San Juan 1 Lealtad: la elegancia de sus trajes, la devoción y la alegría que se siente en cada baile.': 'Sono venuto a Huánuco per la festa di gennaio e sono rimasto ad ammirare San Juan 1 Lealtad: l’eleganza dei costumi, la devozione e la gioia che si sente in ogni ballo.',
  'Negrito pampa Integrante de la cofradía': '<strong>Negrito pampa</strong>Membro della confraternita',
  'Familia mayordoma Fiesta del Niño Jesús': '<strong>Famiglia mayordoma</strong>Festa del Gesù Bambino',
  'Visitante De paso por la fiesta de enero': '<strong>Visitatore</strong>Di passaggio per la festa di gennaio',
  'Baila con nosotros, sé mayordomo o acompáñanos en la fiesta': 'Balla con noi, diventa mayordomo o <em class="gold">accompagnaci</em> alla festa',
  'Recibimos a nuevos bailantes, devotos y familias que quieran ser mayordomos u oferentes. Escríbele a nuestro representante legal y te contamos cómo participar.': 'Accogliamo nuovi ballerini, devoti e famiglie che desiderano essere mayordomos (padrini della festa) od offerenti. Scrivi al nostro rappresentante legale e ti diremo come partecipare.',
  'Escríbenos': 'Scrivici',
  'Síguenos': 'Seguici',
  'Dónde ensayamos': 'Dove proviamo',
  'Te esperamos en el barrio': 'Ti aspettiamo nel <em class="gold">quartiere</em>',
  'Nuestro local institucional está en el jirón Seichi Izumi, cuadra 2, barrio San Juan Cuchillo, Huánuco. Ahí ensayamos y nos reunimos antes de cada salida.': 'La nostra sede si trova in via Seichi Izumi, isolato 2, quartiere San Juan Cuchillo, Huánuco. Lì proviamo e ci riuniamo prima di ogni uscita.',
  'Dirección': 'Indirizzo',
  'Jr. Seichi Izumi cdra. 2, Huánuco': 'Jr. Seichi Izumi, isolato 2, Huánuco',
  'Referencia': 'Punto di riferimento',
  'En la misma cuadra del local IBIZA': 'Nello stesso isolato del locale IBIZA',
  'Consultas': 'Informazioni',
  'Escríbenos por WhatsApp': 'Scrivici su WhatsApp',
  'Cómo llegar': 'Come arrivare',
  'Mapa del local de ensayos de San Juan 1 Lealtad': 'Mappa della sede delle prove di San Juan 1 Lealtad',
  'Local institucional': 'Sede della confraternita',
  'San Juan 1 Lealtad · desde 1989': 'San Juan 1 Lealtad · dal 1989',
  'Cofradía de Negritos del barrio San Juan Cuchillo, desde 1989.': 'Confraternita dei Negritos del quartiere San Juan Cuchillo, dal 1989.',
  'Ver en el mapa →': 'Vedi sulla mappa →',
  '¿Quieres bailar o ser mayordomo?': 'Vuoi ballare o diventare mayordomo?',
  'Escríbenos por WhatsApp →': 'Scrivici su WhatsApp →',
  '© Cofradía de Negritos San Juan 1 Lealtad': '© Confraternita dei Negritos San Juan 1 Lealtad',
  'Gracias a nuestros mayordomos, devotos y vecinos del barrio San Juan Cuchillo': 'Grazie ai nostri mayordomos, ai devoti e ai vicini del quartiere San Juan Cuchillo',
};

const IDIOMAS = { es: ['ES', 'es'], en: ['EN', 'en'], it: ['IT', 'it'], zh: ['中文', 'zh-Hans'], qu: ['QU', 'qu'] };
const POS = { en: 0, zh: 1, qu: 2 };
let actual = 'es';
const tr = (es, l = actual) => {
  if (l === 'es' || !T[es]) return es;
  if (l === 'it') return IT[es] ?? es;
  return T[es][POS[l]];
};
window.tr = (es) => tr(es);

// Texto "plano" de un elemento (los <br> y etiquetas cuentan como espacio)
const plano = (el) => {
  let s = '';
  el.childNodes.forEach((n) => {
    if (n.nodeType === 3) s += n.nodeValue;
    else if (n.nodeName === 'BR') s += ' ';
    else if (n.nodeType === 1 && n.nodeName.toLowerCase() !== 'svg') s += ' ' + plano(n) + ' ';
  });
  return s;
};
const norm = (s) => s.replace(/\s+/g, ' ').trim();

// 1) Registrar todo lo traducible (una sola vez, en español)
const textos = [];
const saltar = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'svg']);
const recorrer = (el) => {
  if (saltar.has(el.nodeName) || el.id === 'idioma') return;
  const k = norm(plano(el));
  // Una caja con un solo elemento adentro (y sin texto propio): se traduce ese elemento, no la caja
  const envoltorio = el.children.length === 1 && ![...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim());
  if (k && T[k] && !envoltorio) {
    // Si dentro hay un enlace, se traduce el enlace (no el párrafo entero) para no perder el link
    if (!el.querySelector('svg, img, a, input, select, textarea')) { textos.push({ el, k, es: el.innerHTML }); return; }
    const sueltos = [...el.childNodes].filter((n) => n.nodeType === 3 && n.nodeValue.trim());
    if (sueltos.length === 1 && norm(sueltos[0].nodeValue) === k) { textos.push({ nodo: sueltos[0], k, es: sueltos[0].nodeValue }); return; }
  }
  [...el.children].forEach(recorrer);
};
recorrer(document.body);

const atributos = [];
document.querySelectorAll('[alt], [aria-label], [title], [placeholder]').forEach((el) => {
  ['alt', 'aria-label', 'title', 'placeholder'].forEach((a) => {
    const v = el.getAttribute(a);
    if (v && T[norm(v)]) atributos.push({ el, a, k: norm(v) });
  });
});

// Galería: textos que usa el visor y los botones de cada foto
const fotos = typeof fuente !== 'undefined' ? fuente.map((f) => ({ alt: f.alt, texto: f.texto })) : [];
const abrirFotos = [...document.querySelectorAll('.fr-abrir')].map((b) => ({ b, k: b.getAttribute('aria-label').replace(/^Ver en grande:\s*/, '') }));
const tituloEs = document.title;

// 2) Aplicar un idioma
const aplicar = (l) => {
  actual = IDIOMAS[l] ? l : 'es';
  textos.forEach((t) => {
    const v = tr(t.k);
    if (t.nodo) t.nodo.nodeValue = t.es.replace(t.es.trim(), v);
    else t.el.innerHTML = actual === 'es' ? t.es : v;
  });
  atributos.forEach((t) => t.el.setAttribute(t.a, tr(t.k)));
  fotos.forEach((f, i) => { fuente[i].alt = tr(f.alt); fuente[i].texto = tr(f.texto); });
  abrirFotos.forEach(({ b, k }) => b.setAttribute('aria-label', tr('Ver en grande:') + ' ' + tr(k)));
  document.title = tr(tituloEs);
  const pdf = document.getElementById('prog-pdf');
  if (pdf) pdf.setAttribute('href', `pdf/programa-2027-${actual}.pdf`);
  document.dispatchEvent(new Event('idiomacambio'));
  document.documentElement.lang = IDIOMAS[actual][1];
  document.getElementById('idioma-cod').textContent = IDIOMAS[actual][0];
  document.querySelectorAll('#idioma-menu [data-idioma]').forEach((b) => {
    if (b.dataset.idioma === actual) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
  });
  try { localStorage.setItem('idioma', actual); } catch (e) {}
};

// 3) Selector de idioma
const caja = document.getElementById('idioma');
const btn = document.getElementById('idioma-btn');
const cerrar = () => { caja.classList.remove('abierto'); btn.setAttribute('aria-expanded', 'false'); };
btn.addEventListener('click', () => {
  const abierto = caja.classList.toggle('abierto');
  btn.setAttribute('aria-expanded', String(abierto));
  if (abierto) caja.querySelector('[aria-current="true"]')?.focus();
});
caja.querySelectorAll('[data-idioma]').forEach((b) => b.addEventListener('click', () => { aplicar(b.dataset.idioma); cerrar(); btn.focus(); }));
caja.addEventListener('keydown', (e) => {
  const opciones = [...caja.querySelectorAll('[data-idioma]')];
  const i = opciones.indexOf(document.activeElement);
  if (e.key === 'Escape' && caja.classList.contains('abierto')) { e.stopPropagation(); cerrar(); btn.focus(); }
  if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && i > -1) {
    e.preventDefault();
    opciones[(i + (e.key === 'ArrowDown' ? 1 : -1) + opciones.length) % opciones.length].focus();
  }
});
document.addEventListener('click', (e) => { if (!caja.contains(e.target)) cerrar(); });

// Idioma guardado, o el del navegador la primera vez
let inicial = 'es';
try { inicial = localStorage.getItem('idioma') || ''; } catch (e) {}
if (!inicial) {
  const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
  inicial = IDIOMAS[nav] ? nav : 'es';
}
if (inicial !== 'es') aplicar(inicial);
})();
