var artworks = [];

var GOGH1 = "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/330px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg";
var GOGH2= "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Vincent_Willem_van_Gogh_127.jpg/500px-Vincent_Willem_van_Gogh_127.jpg"
var GOGH3= "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Vincent_van_Gogh_-_Almond_blossom_-_Google_Art_Project.jpg/1139px-Vincent_van_Gogh_-_Almond_blossom_-_Google_Art_Project.jpg"
var DAVINCI1 = "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/480px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg";
var DAVINCI2= "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg/500px-The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg"
var DAVINCI3 = "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Leonardo_Da_Vinci_-_Vergine_delle_Rocce_%28Louvre%29.jpg/500px-Leonardo_Da_Vinci_-_Vergine_delle_Rocce_%28Louvre%29.jpg"
var VERMEER1 = "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Meisje_met_de_parel.jpg/480px-Meisje_met_de_parel.jpg";
var VERMEER2 = "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Johannes_Vermeer_-_Het_melkmeisje_-_Google_Art_Project.jpg/1070px-Johannes_Vermeer_-_Het_melkmeisje_-_Google_Art_Project.jpg"
var VERMEER3 = "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Johannes_Vermeer_-_Girl_Reading_a_Letter_by_an_Open_Window_-_Google_Art_Project.jpg/960px-Johannes_Vermeer_-_Girl_Reading_a_Letter_by_an_Open_Window_-_Google_Art_Project.jpg"
var KLIMT1= "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg/500px-The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg";
var KLIMT2 = "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Gustav_Klimt_039.jpg/500px-Gustav_Klimt_039.jpg"
var KLIMT3 = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Gustav_Klimt_032.jpg/500px-Gustav_Klimt_032.jpg"
var MONET1 = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/aa/Claude_Monet_-_Water_Lilies_-_1906%2C_Ryerson.jpg/1247px-Claude_Monet_-_Water_Lilies_-_1906%2C_Ryerson.jpg";
var MONET2 = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Monet_-_Impression%2C_Sunrise.jpg/500px-Monet_-_Impression%2C_Sunrise.jpg"
var MONET3 = "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/RouenCathedral_Monet_1894.jpg/500px-RouenCathedral_Monet_1894.jpg"
var MUNCH1 = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/The_Scream.jpg/480px-The_Scream.jpg";
var MUNCH2 = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Edvard_Munch_-_Madonna_-_Google_Art_Project_%28495100%29.jpg/960px-Edvard_Munch_-_Madonna_-_Google_Art_Project_%28495100%29.jpg"
var MUNCH3 = "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Edvard_Munch_-_Death_in_the_Sickroom_-_Google_Art_Project.jpg/1070px-Edvard_Munch_-_Death_in_the_Sickroom_-_Google_Art_Project.jpg?20150101210854"
var RIJN1 = "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/The_Nightwatch_by_Rembrandt_-_Rijksmuseum.jpg/500px-The_Nightwatch_by_Rembrandt_-_Rijksmuseum.jpg";
var RIJN2= "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Rembrandt_-_The_Anatomy_Lesson_of_Dr_Nicolaes_Tulp.jpg/500px-Rembrandt_-_The_Anatomy_Lesson_of_Dr_Nicolaes_Tulp.jpg"
var RIJN3= "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Rembrandt_Self-portrait_%28Kenwood%29.jpg/500px-Rembrandt_Self-portrait_%28Kenwood%29.jpg"
var PICASSO1= "https://upload.wikimedia.org/wikipedia/tr/thumb/7/7f/Picasso_Guernica.jpg/500px-Picasso_Guernica.jpg"
var PICASSO2= "https://upload.wikimedia.org/wikipedia/tr/4/42/Mademoiselle_D%27Avignon.jpg"
var PICASSO3= "https://upload.wikimedia.org/wikipedia/en/1/14/Picasso_The_Weeping_Woman_Tate_identifier_T05010_10.jpg"
var DEGAS1= "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Edgar_Degas_-_La_Classe_de_danse.jpg/1044px-Edgar_Degas_-_La_Classe_de_danse.jpg"
var DEGAS2= "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Edgar_Degas%2C_1867c_-_Ballerinas_in_Pink.jpg/1094px-Edgar_Degas%2C_1867c_-_Ballerinas_in_Pink.jpg?20161117073312"
var DEGAS3= "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Degas_l%27orchestre.jpg/500px-Degas_l%27orchestre.jpg"
var CEZANNE1= "https://upload.wikimedia.org/wikipedia/commons/3/30/Paul_Cezanne_La_Montagne_Saint_Victoire_Barnes.jpg"
var CEZANNE2= "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Nature_morte_aux_pommes_et_aux_oranges%2C_par_Paul_C%C3%A9zanne.jpg/500px-Nature_morte_aux_pommes_et_aux_oranges%2C_par_Paul_C%C3%A9zanne.jpg"
var CEZANNE3= "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Les_Joueurs_de_cartes%2C_par_Paul_C%C3%A9zanne.jpg/500px-Les_Joueurs_de_cartes%2C_par_Paul_C%C3%A9zanne.jpg"
var BOTTICELLI1= "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg/960px-Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg"
var BOTTICELLI2= "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Botticelli-primavera.jpg/1200px-Botticelli-primavera.jpg"
var BOTTICELLI3= "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Mystic_Nativity%2C_Sandro_Botticelli.jpg/500px-Mystic_Nativity%2C_Sandro_Botticelli.jpg"
var RAPHAEL1= "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg/500px-%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg"
var RAPHAEL2= "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/RAFAEL_-_Madonna_Sixtina_%28Gem%C3%A4ldegalerie_Alter_Meister%2C_Dresden%2C_1513-14._%C3%93leo_sobre_lienzo%2C_265_x_196_cm%29.jpg/500px-RAFAEL_-_Madonna_Sixtina_%28Gem%C3%A4ldegalerie_Alter_Meister%2C_Dresden%2C_1513-14._%C3%93leo_sobre_lienzo%2C_265_x_196_cm%29.jpg"
var RAPHAEL3= "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Baldassare_Castiglione%2C_by_Raffaello_Sanzio%2C_from_C2RMF_retouched.jpg/500px-Baldassare_Castiglione%2C_by_Raffaello_Sanzio%2C_from_C2RMF_retouched.jpg"
var CARAVAGGIO1= "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/The_Calling_of_Saint_Matthew-Caravaggo_%281599-1600%29.jpg/1253px-The_Calling_of_Saint_Matthew-Caravaggo_%281599-1600%29.jpg"
var CARAVAGGIO2= "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Judith_Beheading_Holofernes_-_Caravaggio.jpg/1199px-Judith_Beheading_Holofernes_-_Caravaggio.jpg"
var CARAVAGGIO3= "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Narcissus-Caravaggio_%281594-96%29_edited.jpg/960px-Narcissus-Caravaggio_%281594-96%29_edited.jpg"
var VELAZQUEZ1= "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg/500px-Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg"
var VELAZQUEZ2= "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Innocent-x-velazquez.jpg/330px-Innocent-x-velazquez.jpg"
var VELAZQUEZ3= "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/La_adoraci%C3%B3n_de_los_Reyes_Magos%2C_1619%2C_Vel%C3%A1zquez.jpg/500px-La_adoraci%C3%B3n_de_los_Reyes_Magos%2C_1619%2C_Vel%C3%A1zquez.jpg"
var SEURAT1= "https://upload.wikimedia.org/wikipedia/commons/7/7d/A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg"
var SEURAT2= "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Georges_Seurat%2C_1891%2C_Le_Cirque_%28The_Circus%29%2C_oil_on_canvas%2C_185_x_152_cm%2C_Mus%C3%A9e_d%27Orsay.jpg/960px-Georges_Seurat%2C_1891%2C_Le_Cirque_%28The_Circus%29%2C_oil_on_canvas%2C_185_x_152_cm%2C_Mus%C3%A9e_d%27Orsay.jpg"
var SEURAT3= "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Georges_Seurat%2C_1889-90%2C_Le_Chahut%2C_Kr%C3%B6ller-M%C3%BCller_Museum.jpg/960px-Georges_Seurat%2C_1889-90%2C_Le_Chahut%2C_Kr%C3%B6ller-M%C3%BCller_Museum.jpg"

var artworks = [
  {
    id: 0,
    artist: "Vincent van Gogh",
    title: "Yıldızlı Gece",
    img: GOGH1,
    year: "1889",
    desc: "Saint-Rémy’de akıl hastanesinde kaldığı dönemde, odasının penceresinden gördüğü manzarayı hayal gücüyle birleştirerek kurguladığı bir gece sahnesidir. Gökyüzü, dönen yıldız girdapları ve kalın boya katmanlarıyla neredeyse canlı bir varlık gibi hareket eder.",
    critic: "Kasaba kısmı sakin ve küçük tutulurken, gökyüzü dev ve hareketlidir; bu zıtlık, ressamın iç dünyasındaki fırtınayı görselleştiriyormuş gibi algılanır.",
    museum: "MoMA, New York"
  },
  {
    id: 1,
    artist: "Vincent van Gogh",
    title: "Ayçiçekleri",
    img: GOGH2,
    year: "1888",
    desc: "Van Gogh’un Arles döneminde yaptığı bu ayçiçeği natürmortları, sıcak sarı tonların baskın olduğu, güneş ışığını iç mekâna taşıyan çalışmalar olarak bilinir.",
    critic: "Çiçeklerin ideal güzellikte değil, solmaya başlamış hâlleriyle resmedilmesi, zamanın geçişini ve kırılganlığı hatırlatır.",
    museum: "National Gallery, Londra (çeşitli versiyonlar)"
  },
  {
    id: 2,
    artist: "Vincent van Gogh",
    title: "Badem Çiçeği",
    img: GOGH3,
    year: "1890",
    desc: "Mavi gökyüzü fonunda çiçek açmış badem dalları, Japon baskılarından etkilenmiş düz ve dekoratif bir kompozisyon oluşturur.",
    critic: "Hem baharın gelişi hem de yeni bir yaşam umudu ile ilişkilendirilir; Van Gogh’un yeğeninin doğumu için yaptığı bilinen en neşeli tablolarından biridir.",
    museum: "Van Gogh Müzesi, Amsterdam"
  },

  {
    id: 3,
    artist: "Leonardo da Vinci",
    title: "Mona Lisa",
    img: DAVINCI1,
    year: "c. 1503–1506",
    desc: "Sfumato tekniğiyle yumuşatılmış yüz hatları ve belirsiz gülümsemesi sayesinde portre, tek bir duyguya indirgenemeyen çok katmanlı bir ifade taşır.",
    critic: "Figür ile fantastik manzara arasındaki ilişki, modeli gerçek bir insandan çok düşünsel bir simgeye dönüştürür.",
    museum: "Louvre, Paris"
  },
  {
    id: 4,
    artist: "Leonardo da Vinci",
    title: "Son Akşam Yemeği",
    img: DAVINCI2,
    year: "c. 1495–1498",
    desc: "İsa ve havarileri, ihaneti öğrenme anında aynı masa etrafında toplanmıştır; her figür farklı bir duygusal tepki gösterir.",
    critic: "Tek kaçışlı perspektif kullanımı, bakışı doğrudan İsa’ya yönlendirir; mimari mekân, dramatik anlatımı güçlendirir.",
    museum: "Santa Maria delle Grazie, Milano"
  },
  {
    id: 5,
    artist: "Leonardo da Vinci",
    title: "Kayalıklar Madonnası",
    img: DAVINCI3,
    year: "c. 1483–1486",
    desc: "Meryem, çocuk İsa ve diğer figürler, kayalık bir manzara içinde yer alır; ışık ve gölge geçişleri figürleri yumuşak biçimde çevreler.",
    critic: "Doğal çevre ile kutsal figürler arasındaki bağlantı, resme hem mistik hem bilimsel bir gözlem havası verir.",
    museum: "Louvre, Paris"
  },

  {
    id: 6,
    artist: "Johannes Vermeer",
    title: "İnci Küpeli Kız",
    img: VERMEER1,
    year: "c. 1665",
    desc: "Karanlık fon önünde, başını geriye çevirip izleyiciye bakan genç bir kızın portresidir; ışık, yüz ve inci küpeye odaklanır.",
    critic: "Tablo, belirli bir kimlikten çok, ani yakalanmış bir bakış ve kısa bir karşılaşma duygusu yaratır.",
    museum: "Mauritshuis, Lahey"
  },
  {
    id: 7,
    artist: "Johannes Vermeer",
    title: "Süt Döken Kadın",
    img: VERMEER2,
    year: "c. 1657–1658",
    desc: "Ev içi bir sahnede, hizmetçi kadın masaya süt dökerken gösterilir; ışık, soldaki pencereden içeri girer ve masa üzerindeki nesneleri vurgular.",
    critic: "Gündelik ve sıradan bir an, ışık ve kompozisyon sayesinde neredeyse anıtsal bir ağırlık kazanır.",
    museum: "Rijksmuseum, Amsterdam"
  },
  {
    id: 8,
    artist: "Johannes Vermeer",
    title: "Mektup Okuyan Kız",
    img: VERMEER3,
    year: "c. 1657–1659",
    desc: "Genç bir kadın, pencere önünde elindeki mektuba odaklanmıştır; izleyici mektubun içeriğini bilmez, sadece atmosferi hisseder.",
    critic: "Sessizlik, ışık ve gizem kombinasyonu, tabloyu dramatik olaylardan çok içsel bir an üzerine kurar.",
    museum: "Dresden Sanat Koleksiyonu"
  },

  {
    id: 9,
    artist: "Gustav Klimt",
    title: "Öpücük",
    img: KLIMT1,
    year: "1907–1908",
    desc: "Altın varaklı yüzey ve dekoratif desenler içinde sarılmış bir çift, zeminden ve arka plandan neredeyse tamamen koparılmıştır.",
    critic: "Figürlerin yüzlerindeki sakin ifade ile altın zeminin yoğunluğu arasında güçlü bir duygu-gerilim karşıtlığı oluşur.",
    museum: "Belvedere, Viyana"
  },
  {
    id: 10,
    artist: "Gustav Klimt",
    title: "Judith ve Holofernes",
    img: KLIMT2,
    year: "1901",
    desc: "Kutsal metinlerden bilinen Judith figürü, başını kestiği Holofernes’in başını elinde tutarken gösterilir; ancak odak yüzündeki yarı erotik, yarı tehditkâr ifadeye kayar.",
    critic: "Klasik dinî hikâye, sembolik ve erotik bir dille yeniden yorumlanır; kadın figür hem kurtarıcı hem tehlikeli olarak sunulur.",
    museum: "Belvedere, Viyana"
  },
  {
    id: 11,
    artist: "Gustav Klimt",
    title: "Hayat Ağacı",
    img: KLIMT3,
    year: "1905–1909",
    desc: "Spiral dallarla dolu altın bir ağaç, dekoratif figürler ve sembollerle birlikte hayat, ölüm ve yeniden doğuş temalarını bir araya getirir.",
    critic: "Ağacın kıvrımlı dalları, bakışı tuval üzerinde dolaştırarak izleyiciyi resmin ritmine dahil eder.",
    museum: "Özgün tasarım: Stoclet Frizi, Brüksel"
  },

  {
    id: 12,
    artist: "Claude Monet",
    title: "Nilüferler",
    img: MONET1,
    year: "20. yüzyıl başı",
    desc: "Monet, bahçesindeki havuzda su yüzeyine düşen yansımaları ve nilüferleri defalarca resmederek ışığın değişimlerini kaydetmeye çalışır.",
    critic: "Ufuk çizgisinin olmaması, izleyicinin nerede durduğunu unutturarak tabloyu neredeyse soyut bir renk alanına dönüştürür.",
    museum: "Musée de l'Orangerie, Paris"
  },
  {
    id: 13,
    artist: "Claude Monet",
    title: "İzlenim: Gün Doğumu",
    img: MONET2,
    year: "1872",
    desc: "Sisli bir liman sahnesinde yükselen güneş, turuncu bir leke olarak soğuk mavi tonların üzerine oturur; fırça darbeleri belirgindir.",
    critic: "Empresyonizm adını bu tablodan alır; önemli olan sahnenin ayrıntıları değil, atmosferin bıraktığı ilk izlenimdir.",
    museum: "Musée Marmottan Monet, Paris"
  },
  {
    id: 14,
    artist: "Claude Monet",
    title: "Rouen Katedrali",
    img: MONET3,
    year: "1890’lar",
    desc: "Monet, aynı katedral cephesini günün farklı saatlerinde resmederek taş yüzeyin ışığa göre nasıl değiştiğini gösterir.",
    critic: "Mimari form neredeyse çözünür; geriye sadece ışık ve renk titreşimleri kalır.",
    museum: "Çeşitli koleksiyonlar"
  },

  {
    id: 15,
    artist: "Edvard Munch",
    title: "Çığlık",
    img: MUNCH1,
    year: "1893",
    desc: "Köprüde duran figür elleriyle kulaklarını kapamış, arka plandaki kıpkırmızı gökyüzü ve bükülen hatlar tüm sahneyi deforme etmiştir.",
    critic: "Tablo, bireysel bir korku sahnesinden çok, modern insanın genel kaygı hâlinin ikonik bir ifadesi olarak okunur.",
    museum: "Nasjonalmuseet ve Munch Müzesi, Oslo"
  },
  {
    id: 16,
    artist: "Edvard Munch",
    title: "Madonna",
    img: MUNCH2,
    year: "1894–1895",
    desc: "Koyu fon önünde yarı çıplak bir kadın figürü, hafif geriye atılmış başıyla hem erotik hem melankolik bir aura taşır.",
    critic: "Munch, kutsal ‘Madonna’ imgesini, yaşam ve ölüm arasında sıkışmış modern bir femme fatale figürüne dönüştürür.",
    museum: "Munch Müzesi, Oslo"
  },
  {
    id: 17,
    artist: "Edvard Munch",
    title: "Hastanın Odasındaki Ölüm",
    img: MUNCH3,
    year: "1893",
    desc: "Sanatçının kız kardeşinin ölümüyle ilişkili bu sahnede, odadaki figürler kendi içine kapanmış durumdadır; perspektif sıkışık ve klostrofobiktir.",
    critic: "Kayıp ve yas duygusu, dramatik jestlerden çok, figürlerin kırılmış duruşlarıyla ve ağır renk paletiyle aktarılır.",
    museum: "Nasjonalmuseet, Oslo"
  },

  {
    id: 18,
    artist: "Rembrandt van Rijn",
    title: "Gece Devriyesi",
    img: RIJN1,
    year: "1642",
    desc: "Askerî bir birlik, hareket hâlindeki bir sahnede resmedilmiştir; ışık bazı figürleri vurgularken diğerlerini gölgeye iter.",
    critic: "Klasik grup portresi beklentisini kırar; izleyici kendini gerçekten yürüyen ve hazırlık yapan bir birliğin ortasında hisseder.",
    museum: "Rijksmuseum, Amsterdam"
  },
  {
    id: 19,
    artist: "Rembrandt van Rijn",
    title: "Dr. Tulp'un Anatomi Dersi",
    img: RIJN2,
    year: "1632",
    desc: "Doktor Tulp, bir kadavranın kolundaki kasları öğrencilerine gösterirken resmedilir; izleyicinin bakışı da neredeyse derse dahil edilir.",
    critic: "Bilimsel bir gösterim olmasına rağmen, figürlerin yüz ifadeleri tek tek karaktere dönüştürülmüştür; bu da tabloyu hem tarihsel belge hem psikolojik sahne yapar.",
    museum: "Mauritshuis, Lahey"
  },
  {
    id: 20,
    artist: "Rembrandt van Rijn",
    title: "İki Çemberli Otoportre",
    img: RIJN3,
    year: "c. 1665–1669",
    desc: "Yaşlı Rembrandt, koyu fon önünde kendinden emin, sakin bir duruşla izleyiciye bakar; arka plandaki iki belirsiz daire kompozisyona gizem katar.",
    critic: "Yüzündeki kırışıklıklar ve bakıştaki yorgun güven, uzun bir hayat ve kariyerin özetini tek karede toplar gibidir.",
    museum: "Kenwood House, Londra"
  },

  {
    id: 21,
    artist: "Pablo Picasso",
    title: "Guernica",
    img: PICASSO1,
    year: "1937",
    desc: "İspanya İç Savaşı sırasındaki Guernica bombardımanını konu alan dev tablo, parçalanmış figürler ve çığlık atan yüzlerle savaşın dehşetini anlatır.",
    critic: "Siyah-beyaz palet, tabloyu fotoğraf ya da gazete görüntüsü gibi soğuk bir tanıklığa dönüştürür; politik bir manifesto niteliğindedir.",
    museum: "Museo Reina Sofía, Madrid"
  },
  {
    id: 22,
    artist: "Pablo Picasso",
    title: "Avignonlu Kızlar",
    img: PICASSO2,
    year: "1907",
    desc: "Beş kadın figür, keskin ve köşeli formlarla, maskeyi andıran yüzlerle resmedilmiştir; mekân parçalanmıştır.",
    critic: "Bu eser, geleneksel perspektifi parçalayan ve kübizme giden yolu açan en radikal kırılmalardan biri sayılır.",
    museum: "MoMA, New York"
  },
  {
    id: 23,
    artist: "Pablo Picasso",
    title: "Ağlayan Kadın",
    img: PICASSO3,
    year: "1937",
    desc: "Guernica ile aynı dönemde yapılan bu portrede, mendile ağlayan bir kadının yüzü kübist biçimde parçalanmıştır.",
    critic: "Şiddetli renk kontrastları ve bozulmuş yüz, bireysel acıyı kolektif bir savaş travmasına bağlar.",
    museum: "Tate, Londra"
  },

  {
    id: 24,
    artist: "Edgar Degas",
    title: "Dans Dersi",
    img: DEGAS1,
    year: "c. 1874",
    desc: "Balerinler prova sırasında, hocanın etrafında toplanmıştır; sahne, sahne arkasındaki yorgunluk ve konsantrasyonu gösterir.",
    critic: "Degas, mükemmel poz yerine, figürleri dinlenirken, gerinirken ya da dikkati dağılmış hâlleriyle resmetmeyi tercih eder.",
    museum: "Musée d'Orsay, Paris"
  },
  {
    id: 25,
    artist: "Edgar Degas",
    title: "Balerinler",
    img: DEGAS2,
    year: "19. yüzyıl sonu",
    desc: "Pelerinli, tüllü balerinler sahnenin kenarında bekler; ışık elbiselerin dokusunu öne çıkarır.",
    critic: "Hareket hâlindeki figürler ve eğik kadraj, resme fotoğrafik bir anlık görüntü etkisi kazandırır.",
    museum: "Çeşitli koleksiyonlar"
  },
  {
    id: 26,
    artist: "Edgar Degas",
    title: "Operada Bir Loj",
    img: DEGAS3,
    year: "c. 1880",
    desc: "Tiyatro locasında oturan iki figür, opera sahnesinden çok seyir deneyiminin kendisine odaklanır.",
    critic: "Toplumsal yaşamı gözlemleyen Degas, sahne kadar seyirciyi de modern hayatın parçası olarak resmeder.",
    museum: "Clark Art Institute"
  },

  {
    id: 27,
    artist: "Paul Cézanne",
    title: "Sainte-Victoire Dağı",
    img: CEZANNE1,
    year: "19. yüzyıl sonu",
    desc: "Sanatçı, Aix-en-Provence yakınlarındaki bu dağı defalarca resmederek doğayı geometrik kütlelere indirger.",
    critic: "Manzara, romantik bir atmosferden çok, yapısal bir analiz gibi görünür; bu yaklaşım, kübizmin öncüsü sayılır.",
    museum: "Çeşitli koleksiyonlar"
  },
  {
    id: 28,
    artist: "Paul Cézanne",
    title: "Elmalar ve Portakallar",
    img: CEZANNE2,
    year: "c. 1899",
    desc: "Meyveler, masa örtüsü ve tabaklarla birlikte dengeli ama tam simetrik olmayan bir düzenlemeyle yerleştirilmiştir.",
    critic: "Masa yüzeyinin perspektifi bilinçli olarak bozulur; izleyici, sahnenin etrafında dolaşıyormuş gibi farklı açılar görür.",
    museum: "Musée d'Orsay, Paris"
  },
  {
    id: 29,
    artist: "Paul Cézanne",
    title: "Kart Oynayanlar",
    img: CEZANNE3,
    year: "1890’lar",
    desc: "Masada kart oynayan köylüler, ciddi ve ağırbaşlı bir atmosfer içinde gösterilir; renk paleti sakindir.",
    critic: "Figürlerin heykelsi ağırlığı, resme neredeyse klasik bir anıt hissi verir; gündelik bir sahne yüceltilmiştir.",
    museum: "Musée d'Orsay, Paris"
  },

  {
    id: 30,
    artist: "Sandro Botticelli",
    title: "Venüs'ün Doğuşu",
    img: BOTTICELLI1,
    year: "c. 1485",
    desc: "Venüs, deniz kabuğu üzerinde kıyıya yaklaşırken, rüzgâr tanrıları ve onu örten figürlerle çevrilidir; sahne zarif çizgilerle idealize edilmiştir.",
    critic: "Mitolojik anlatı, Hristiyan sembolizmiyle de ilişkilendirilerek Rönesans’ın güzellik ve saflık idealini temsil eder.",
    museum: "Uffizi, Floransa"
  },
  {
    id: 31,
    artist: "Sandro Botticelli",
    title: "İlkbahar (Primavera)",
    img: BOTTICELLI2,
    year: "c. 1482",
    desc: "Bahçede toplanmış mitolojik figürler, çiçekler ve nar ağaçları arasında ritmik bir düzenle yerleştirilmiştir.",
    critic: "Figürlerin pozları ve bakış yönleri, tabloyu çözülmesi gereken sembolik bir metin hâline getirir.",
    museum: "Uffizi, Floransa"
  },
  {
    id: 32,
    artist: "Sandro Botticelli",
    title: "Mistik Doğuş",
    img: BOTTICELLI3,
    year: "c. 1500",
    desc: "İsa’nın doğum sahnesi, melekler ve dans eden figürlerle çevrili, yoğun sembolik anlamlar taşıyan bir kompozisyondur.",
    critic: "Geleneksel Nativite temasını, dönemin dinsel krizlerini yansıtan mistik bir dille birleştirir.",
    museum: "National Gallery, Londra"
  },

  {
    id: 33,
    artist: "Raphael",
    title: "Atina Okulu",
    img: RAPHAEL1,
    year: "c. 1509–1511",
    desc: "Antik filozoflar ve bilim insanları, büyük bir mimari mekân içinde toplanmıştır; merkezde Platon ve Aristoteles yürürken görülür.",
    critic: "Farklı düşünce akımlarını aynı sahnede buluşturan kompozisyon, Rönesans hümanizminin görsel manifestosu gibi okunur.",
    museum: "Vatikan Sarayı, Roma"
  },
  {
    id: 34,
    artist: "Raphael",
    title: "Sistine Madonna",
    img: RAPHAEL2,
    year: "c. 1513–1514",
    desc: "Meryem ve çocuk İsa, perde aralığından gökyüzüne doğru yürüyormuş gibi gösterilir; alt kısımda ünlü iki küçük melek figürü yer alır.",
    critic: "Figürlerin yumuşak idealizasyonu, Raphael üslubunun en saf örneklerinden biri kabul edilir.",
    museum: "Gemäldegalerie Alte Meister, Dresden"
  },
  {
    id: 35,
    artist: "Raphael",
    title: "Baldassare Castiglione'nin Portresi",
    img: RAPHAEL3,
    year: "c. 1514–1515",
    desc: "Şık giyimli bir saraylı, sakin ve kendinden emin bir ifadeyle izleyiciye bakar; arka plan yumuşak tutulmuştur.",
    critic: "Portre, sadece fiziksel benzerlik değil, karakter ve zihin yapısını da yansıtma çabasıyla öne çıkar.",
    museum: "Louvre, Paris"
  },

  {
    id: 36,
    artist: "Caravaggio",
    title: "Aziz Matta'nın Çağrılışı",
    img: CARAVAGGIO1,
    year: "c. 1599–1600",
    desc: "Karanlık bir hana benzeyen mekânda, İsa ve Petrus içeri girer; İsa’nın işaret ettiği kişi Aziz Matta’dır.",
    critic: "Işık, odanın karanlığını bir bıçak gibi yararak seçilen figürü ortaya çıkarır; dramatik Barok ışık kullanımının örneklerindendir.",
    museum: "Contarelli Şapeli, Roma"
  },
  {
    id: 37,
    artist: "Caravaggio",
    title: "Judith Holofernes'i Öldürürken",
    img: CARAVAGGIO2,
    year: "c. 1598–1599",
    desc: "Judith, Holofernes’in başını keserken gösterilir; sahne son derece dramatik ve şiddetlidir, ancak yüzlerdeki ifadeler sakin kalır.",
    critic: "Gerçekçi kan ve beden betimlemesi, klasik idealleştirilmiş sahnelerden radikal biçimde ayrılır.",
    museum: "Galleria Nazionale d'Arte Antica, Roma"
  },
  {
    id: 38,
    artist: "Caravaggio",
    title: "Narkissos",
    img: CARAVAGGIO3,
    year: "c. 1597–1599",
    desc: "Genç Narkissos, suya yansıyan kendi yüzüne hayranlıkla bakarken resmedilir; mekân neredeyse tamamen karanlığa gömülüdür.",
    critic: "Yansıma ve benlik teması, Barok karanlık-ışık kontrastı ile birleşerek yoğun bir içe bakış sahnesi yaratır.",
    museum: "Palazzo Barberini, Roma"
  },

  {
    id: 39,
    artist: "Diego Velázquez",
    title: "Nedimeler (Las Meninas)",
    img: VELAZQUEZ1,
    year: "1656",
    desc: "İspanya sarayında geçen bu iç mekân sahnesinde, prenses ve nedimeleri, ressam ve kral-kraliçe yansımalarıyla aynı kompozisyonda buluşur.",
    critic: "Resim, kim kimi izliyor sorusunu sürekli gündemde tutan karmaşık bir bakış düzeni kurar.",
    museum: "Prado Müzesi, Madrid"
  },
  {
    id: 40,
    artist: "Diego Velázquez",
    title: "Papa X. Innocentius'un Portresi",
    img: VELAZQUEZ2,
    year: "c. 1650",
    desc: "Papa, kırmızı giysileri içinde bir tahtta otururken resmedilir; bakışı doğrudan izleyiciye yönelmiştir.",
    critic: "Portre, güç ve otoriteyi gösterirken aynı zamanda hafif bir rahatsızlık ve kırılganlık hissi de hissettirir.",
    museum: "Galleria Doria Pamphilj, Roma"
  },
  {
    id: 41,
    artist: "Diego Velázquez",
    title: "Sebzeci Kadın ile Kraliyet Çocuğu",
    img: VELAZQUEZ3,
    year: "c. 1620",
    desc: "Alt sınıftan bir sebzeci kadın ve aristokrat bir çocuk aynı sahnede yer alır; gündelik nesneler büyük bir dikkatle detaylandırılmıştır.",
    critic: "Toplumsal hiyerarşiyi gösterirken, figürlerin insanî yanlarını da öne çıkarır.",
    museum: "Scottish National Gallery, Edinburgh"
  },

  {
    id: 42,
    artist: "Georges Seurat",
    title: "La Grande Jatte Adası'nda Bir Pazar Öğleden Sonrası",
    img: SEURAT1,
    year: "1884–1886",
    desc: "Paris yakınlarındaki Seine kıyısında piknik yapan kalabalık, tamamen küçük renk noktalarıyla işlenmiştir.",
    critic: "Noktalama tekniği (pointillisme), rengi optik karışım prensibine göre kullanan bilimsel bir yaklaşım sunar.",
    museum: "Art Institute of Chicago"
  },
  {
    id: 43,
    artist: "Georges Seurat",
    title: "Sirkte",
    img: SEURAT2,
    year: "1890–1891",
    desc: "Sirk sahnesinde akrobatlar ve seyirciler, yine düzenli renk noktalarıyla resmedilmiştir; hareketli bir an donmuştur.",
    critic: "Kompozisyonun geometrik düzeni, eğlenceli bir sahneye beklenmedik bir ciddiyet kazandırır.",
    museum: "Musée d'Orsay, Paris"
  },
  {
    id: 44,
    artist: "Georges Seurat",
    title: "Le Chahut",
    img: SEURAT3,
    year: "1889–1890",
    desc: "Kafe-konser ortamında dans eden figürler, ritmik çizgiler ve tekrarlayan noktalarla bütünleşir.",
    critic: "Müzik ve dansın ritmi, renk ve biçim tekrarlarıyla görsel bir ritme dönüştürülmüştür.",
    museum: "Kröller-Müller Müzesi, Hollanda"
  }
];



document.addEventListener("DOMContentLoaded", function () {
    
    var subscribeForm = document.getElementById("subscribeForm");
    if (subscribeForm) {
        subscribeForm.addEventListener("submit", function (e) {
            e.preventDefault();
            var emailInput = document.getElementById("email");
            if (!emailInput) return;
            var email = emailInput.value;
            if (!email) return;
            alert("Abonelik kaydı şu an çalışmıyor\n" + email );
            subscribeForm.reset();
        });
    }


var artistModal = document.getElementById("artistImgModal");
var artistModalImg = document.getElementById("artistModalImg");

// kart fotoğraflarına tıklama
document.querySelectorAll(".artist-img").forEach(function (img) {
    img.addEventListener("click", function () {
        artistModalImg.src = this.src;
        artistModal.classList.add("show");
    });
});

// modalı kapatmak için tıklama
if (artistModal) {
    artistModal.addEventListener("click", function () {
        artistModal.classList.remove("show");
    });
}



    // Müze sayfası değilse, buradan sonrası çalışmaz
    var corridorWall = document.getElementById("corridorWall");
    if (!corridorWall) return;

    // koridor kurulumu

    var camera = document.getElementById("corridorCamera");
    var prevBtn = document.getElementById("prevWall");
    var nextBtn = document.getElementById("nextWall");
    var wallIndicator = document.getElementById("wallIndicator");

    var wallsCount = Math.ceil(artworks.length / 3);
    var currentWall = 0;
    var animating = false;

    function renderWall() {
        corridorWall.innerHTML = "";
        for (var i = 0; i < 3; i++) {
            var idx = (currentWall * 3 + i) % artworks.length;
            var art = artworks[idx];

            var frame = document.createElement("article");
            frame.className = "art-frame";
            frame.setAttribute("data-id", art.id);

            frame.innerHTML =
                '<div class="art-image-wrap">' +
                    '<img class="art-image" src="' + art.img + '" alt="' + art.title + ' - ' + art.artist + '">' +
                '</div>' +
                '<div class="art-meta">' +
                    '<div class="art-title">' + art.title + '</div>' +
                    '<div class="art-artist">' + art.artist + '</div>' +
                    '<div class="art-year">' + art.year + '</div>' +
                '</div>';

            frame.addEventListener("click", function () {
                var id = parseInt(this.getAttribute("data-id"), 10);
                openModal(id);
            });

            corridorWall.appendChild(frame);
        }

        wallIndicator.textContent = "Duvar " + (currentWall + 1) + " / " + wallsCount;
    }

    function turn(direction) {
        if (animating) return;
        animating = true;

        // animasyon sınıfı ekle
        camera.classList.remove("anim-left", "anim-right");
        void camera.offsetWidth; // reflow
        camera.classList.add(direction > 0 ? "anim-right" : "anim-left");

        // animasyonun ortasında duvarı değiştir
        setTimeout(function () {
            currentWall += direction;
            if (currentWall < 0) currentWall = wallsCount - 1;
            if (currentWall >= wallsCount) currentWall = 0;
            renderWall();
        }, 400);

        // animasyon tamamlanınca temizle
        setTimeout(function () {
            camera.classList.remove("anim-left", "anim-right");
            animating = false;
        }, 820);
    }

    if (nextBtn) nextBtn.addEventListener("click", function () { turn(1); });
    if (prevBtn) prevBtn.addEventListener("click", function () { turn(-1); });

    // Klavye ile kontrol
    window.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            turn(1);
        } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            turn(-1);
        } else if (e.key === "Escape") {
            closeModal();
        }
    });

    renderWall();

    // modal yapısı

    var artModal = document.getElementById("artModal");
    var modalImage = document.getElementById("modalImage");
    var modalTitle = document.getElementById("modalTitle");
    var modalArtist = document.getElementById("modalArtist");
    var modalYear = document.getElementById("modalYear");
    var modalMuseum = document.getElementById("modalMuseum");
    var modalDesc = document.getElementById("modalDesc");
    var modalCritic = document.getElementById("modalCritic");
    var modalDownload = document.getElementById("modalDownload");
    var modalMoreBtn = document.getElementById("modalMoreBtn");
    var modalExtra = document.getElementById("modalExtra");
    var modalClose = document.getElementById("modalClose");

    var currentArt = null;

    function openModal(id) {
        var art = artworks[id];
        if (!art) return;
        currentArt = art;

        modalImage.src = art.img;
        modalImage.alt = art.title + " - " + art.artist;
        modalTitle.textContent = art.title;
        modalArtist.textContent = "Sanatçı: " + art.artist;
        modalYear.textContent = "Yıl: " + art.year;
        modalMuseum.textContent = "Müze: " + art.museum;
        modalDesc.textContent = art.desc;
        modalCritic.textContent = art.critic;
        modalDownload.href = art.img;
        modalExtra.textContent = "";

        artModal.classList.add("show");
    }

    function closeModal() {
        if (!artModal) return;
        artModal.classList.remove("show");
    }

    if (modalClose) {
        modalClose.addEventListener("click", function () {
            closeModal();
        });
    }


    if (modalMoreBtn) {
        modalMoreBtn.addEventListener("click", function () {
            if (!currentArt) return;
            modalExtra.textContent =
                "Sanatçı hakkında ek bilgi (kısa): Bu çalışma, " +
                currentArt.artist +
                " üslubunu ve döneminin sanat anlayışını hatırlatmak için seçilmiş temsili bir örnektir.";
        });
    }
});
