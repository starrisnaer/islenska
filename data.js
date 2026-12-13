/* Íslenska with Queen: all course content. Edit words, stories and radio here. */
const DECKS={
"Greetings":[["Halló","Hello"],["Góðan daginn","Good morning / good day"],["Gott kvöld","Good evening"],["Góða nótt","Good night"],["Bless","Bye"],["Takk","Thanks"],["Takk fyrir","Thank you"],["Takk kærlega","Thank you very much"],["Já","Yes"],["Nei","No"],["Fyrirgefðu","Excuse me / sorry"],["Gjörðu svo vel","Here you go / you're welcome"],["Hvað segirðu?","How are you?"],["Allt gott","All good"],["Ég heiti Jessica","My name is Jessica"],["Hvað heitir þú?","What's your name?"]],
"Numbers":[["Einn","One"],["Tveir","Two"],["Þrír","Three"],["Fjórir","Four"],["Fimm","Five"],["Sex","Six"],["Sjö","Seven"],["Átta","Eight"],["Níu","Nine"],["Tíu","Ten"]],
"Food & drink":[["Vatn","Water"],["Kaffi","Coffee"],["Mjólk","Milk"],["Bjór","Beer"],["Brauð","Bread"],["Ostur","Cheese"],["Fiskur","Fish"],["Kjöt","Meat"],["Epli","Apple"],["Pylsa","Hot dog"],["Skyr","Skyr (Icelandic yogurt)"]],
"Everyday":[["Hús","House"],["Bíll","Car"],["Köttur","Cat"],["Hundur","Dog"],["Bók","Book"],["Vinur","Friend (male)"],["Vinkona","Friend (female)"],["Dagur","Day"],["Nótt","Night"],["Kalt","Cold"],["Heitt","Hot"],["Gaman","Fun"]],
"Nature":[["Jökull","Glacier"],["Eldfjall","Volcano"],["Foss","Waterfall"],["Fjall","Mountain"],["Haf","Ocean"],["Norðurljós","Northern lights"],["Snjór","Snow"],["Rigning","Rain"],["Vindur","Wind"],["Sól","Sun"],["Tungl","Moon"],["Hver","Hot spring"]],
"Love":[["Ég elska þig","I love you"],["Ástin mín","My love"],["Elskan mín","My darling"],["Kærasti","Boyfriend"],["Kærasta","Girlfriend"],["Koss","Kiss"],["Faðmlag","Hug"],["Ég sakna þín","I miss you"],["Þú ert falleg","You are beautiful (to a woman)"],["Þú ert fallegur","You are handsome (to a man)"]],
"Phrases":[["Hvar er klósettið?","Where is the toilet?"],["Hvað kostar þetta?","How much does this cost?"],["Ég skil ekki","I don't understand"],["Talarðu ensku?","Do you speak English?"],["Einn bjór, takk","One beer, please"],["Skál!","Cheers!"],["Ég er að læra íslensku","I'm learning Icelandic"],["Þetta reddast","It'll all work out"]],
"To be & to have":[["Ég er","I am"],["Þú ert","You are"],["Hún er","She is"],["Hann er","He is"],["Við erum","We are"],["Þau eru","They are"],["Ég hef","I have"],["Þú hefur","You have"],["Við höfum","We have"],["Ég á kött","I have a cat"]],
"Questions":[["Hvaðan ertu?","Where are you from?",["Hvaðan ert þú"]],["Hvar áttu heima?","Where do you live?",["Hvar átt þú heima"]],["Hvað ertu að gera?","What are you doing?",["Hvað ert þú að gera"]],["Hvenær?","When?"],["Af hverju?","Why?"],["Hvernig hefurðu það?","How are you doing?",["Hvernig hefur þú það"]],["Getur þú hjálpað mér?","Can you help me?",["Geturðu hjálpað mér"]],["Mig langar í kaffi","I want coffee"],["Ég er svöng","I'm hungry (said by a woman)"],["Ég er þreytt","I'm tired (said by a woman)"]],
"Royal business":[["Drottning","Queen"],["Kóngur","King"],["Kóróna","Crown"],["Kastali","Castle"],["Ég er drottning","I am a queen"],["Þú ert drottningin mín","You are my queen"],["Drottningin er svöng","The queen is hungry"],["Drottningin vill pizzu","The queen wants pizza"],["Hvar er kórónan mín?","Where is my crown?"],["Lengi lifi drottningin!","Long live the queen!"]],
"Days":[["Mánudagur","Monday"],["Þriðjudagur","Tuesday"],["Miðvikudagur","Wednesday"],["Fimmtudagur","Thursday"],["Föstudagur","Friday"],["Laugardagur","Saturday"],["Sunnudagur","Sunday"],["Í dag","Today"],["Á morgun","Tomorrow"],["Í gær","Yesterday"]],
"Colours":[["Rauður","Red"],["Blár","Blue"],["Grænn","Green"],["Gulur","Yellow"],["Svartur","Black"],["Hvítur","White"],["Bleikur","Pink"],["Fjólublár","Purple"],["Brúnn","Brown"],["Grár","Grey"]],
"Silly sentences":[["Kötturinn drekkur bjór","The cat drinks beer"],["Hundurinn minn talar íslensku","My dog speaks Icelandic"],["Það er lundi í eldhúsinu","There is a puffin in the kitchen"],["Ég borða ekki snjó","I don't eat snow"],["Hesturinn minn er í sturtu","My horse is in the shower"],["Eldfjallið er reitt","The volcano is angry"],["Amma mín er víkingur","My grandma is a viking"],["Fiskurinn er forsetinn","The fish is the president"],["Kærastinn minn er kartafla","My boyfriend is a potato"],["Af hverju er ostur í skónum mínum?","Why is there cheese in my shoes?"]],
"Christmas":[["Gleðileg jól","Merry Christmas"],["Gleðilegt nýtt ár","Happy New Year"],["Jólasveinn","Yule Lad (Icelandic Santa)"],["Jólatré","Christmas tree"],["Gjöf","Gift"],["Jólakötturinn","The Yule Cat"],["Snjókarl","Snowman"],["Kerti","Candle"],["Laufabrauð","Leaf bread"],["Jólabókaflóð","Christmas book flood"],["Ég vil bók í jólagjöf","I want a book for Christmas"]],
"Family":[["Fjölskylda","Family"],["Mamma","Mom"],["Pabbi","Dad"],["Bróðir","Brother"],["Systir","Sister"],["Amma","Grandma"],["Afi","Grandpa"],["Sonur","Son"],["Dóttir","Daughter"],["Barn","Child"],["Ég á tvo bræður","I have two brothers"],["Systir mín býr í Reykjavík","My sister lives in Reykjavík"]],
"Feelings":[["Ég er glöð","I'm happy (said by a woman)"],["Ég er leið","I'm sad (said by a woman)"],["Ég er reið","I'm angry (said by a woman)"],["Ég er spennt","I'm excited (said by a woman)"],["Ég er hrædd","I'm scared (said by a woman)"],["Ég er ástfangin","I'm in love (said by a woman)"],["Mér er kalt","I'm cold"],["Mér er heitt","I'm hot"],["Mér leiðist","I'm bored"],["Mér líður vel","I feel good"]],
"Verbs in action":[["Ég borða","I eat"],["Ég drekk","I drink"],["Ég sef","I sleep"],["Ég les","I read"],["Ég skrifa","I write"],["Ég tala","I speak"],["Ég fer","I go"],["Ég kem","I come"],["Ég vinn","I work"],["Ég syng","I sing"]],
"At the restaurant":[["Matseðill","Menu"],["Borð fyrir tvo","A table for two"],["Má ég fá vatn?","Can I have some water?"],["Hvað mælir þú með?","What do you recommend?",["Hvað mælirðu með"]],["Ég ætla að fá fisk","I'll have the fish"],["Ég er grænmetisæta","I'm a vegetarian"],["Þetta er mjög gott","This is very good"],["Reikninginn, takk","The bill, please"],["Takk fyrir matinn","Thanks for the food"],["Verði þér að góðu","Enjoy your meal"]],
"Weather":[["Hvernig er veðrið?","How's the weather?"],["Veðrið er gott","The weather is good"],["Veðrið er vont","The weather is bad"],["Það er kalt","It's cold"],["Það er rigning","It's raining"],["Það snjóar","It's snowing"],["Það er hvasst","It's windy"],["Það er skýjað","It's cloudy"],["Það er heitt í dag","It's hot today"],["Þoka","Fog"],["Stormur","Storm"]],
"Body":[["Höfuð","Head"],["Auga","Eye"],["Eyra","Ear"],["Nef","Nose"],["Munnur","Mouth"],["Hönd","Hand"],["Fótur","Foot"],["Hjarta","Heart"],["Hár","Hair"],["Tönn","Tooth"]],
"Past tense":[["Ég var","I was"],["Ég fór","I went"],["Ég borðaði","I ate"],["Ég drakk","I drank"],["Ég svaf","I slept"],["Ég sá","I saw"],["Ég kom","I came"],["Ég keypti","I bought"],["Ég talaði","I spoke"],["Ég gleymdi","I forgot"]],
"Silly sentences 2":[["Mörgæsin er að læra að dansa","The penguin is learning to dance"],["Kóngurinn borðar pylsu í baði","The king eats a hot dog in the bath"],["Hákarlinn minn heitir Siggi","My shark is called Siggi"],["Draugurinn vill knús","The ghost wants a hug"],["Kindin keyrir rútuna","The sheep drives the bus"],["Það eru of margir lundar hérna","There are too many puffins here"],["Ég er ekki kartafla","I am not a potato"],["Tröllið drekkur kaffi á hverjum morgni","The troll drinks coffee every morning"],["Drottningin á tíu ketti","The queen owns ten cats"],["Víkingurinn er hræddur við kisur","The viking is afraid of kitties"]],
"Idioms":[["Ég kem alveg af fjöllum","I have no idea (lit. I come right from the mountains)"],["Eins og álfur út úr hól","Totally lost (lit. like an elf out of a hill)"],["Að slá tvær flugur í einu höggi","To kill two birds with one stone (lit. two flies in one blow)"],["Þetta er ekki upp í nös á ketti","That's hardly anything (lit. not up a cat's nostril)"],["Sjaldan er ein báran stök","Trouble never comes alone (lit. a wave is seldom single)"],["Fall er fararheill","A bad start means a good trip"],["Margur er knár þótt hann sé smár","Small but mighty (lit. many are strong though small)"],["Hver er sinnar gæfu smiður","Everyone makes their own luck (lit. is the smith of their fortune)"],["Hann er með allt niður um sig","He's in a total mess (lit. has everything down around him)"]]
};
const BASIC=["Greetings","Numbers","Food & drink","Everyday","Nature","Love","Phrases"];
const SUBS={"Greetings":"Say hello","Numbers":"Count to ten","Food & drink":"Order at a café","Everyday":"Around the house","Nature":"Land of fire and ice","Love":"Sweet words","Phrases":"Travel talk","To be & to have":"The verbs you need most","Questions":"Ask like a local","Royal business":"Fit for a queen","Days":"Plan the week","Colours":"Paint the town","Silly sentences":"Very useful, very serious","Christmas":"Jól in Iceland","Family":"Who's who","Feelings":"Say how you feel","Verbs in action":"Things you do","At the restaurant":"Eat like a queen","Weather":"Everyone's favourite topic","Body":"Head to toe","Past tense":"What happened yesterday","Silly sentences 2":"Even more serious","Idioms":"Talk like a true Icelander"};
const LETTERS=[["Á á","“ow” as in cow","Ást (love)"],["É é","“yeh” as in yes","Ég (I)"],["Í í · Ý ý","“ee” as in see","Níu (nine)"],["I i · Y y","“i” as in sit","Fiskur (fish)"],["Ó ó","“oh” as in go","Góða nótt"],["Ú ú","“oo” as in moon","Þú (you)"],["Æ æ","“eye” as in eye","Kærasta"],["Ö ö","like “u” in fur, without the r","Köttur (cat)"],["Þ þ","“th” as in thin","Þrír (three)"],["Ð ð","“th” as in this, never at the start of a word","Góðan daginn"],["Au au","like “öy”, close to French œil","Augu (eyes)"],["Ei · Ey","“ay” as in day","Einn (one)"],["J j","“y” as in yes","Já (yes)"],["Ll","usually “tl”","Fjall (mountain)"],["Hv","“kv”","Hvað (what)"],["R r","rolled or tapped, as in Spanish","Rigning (rain)"]];

/* Cast: voice = which recorded voice reads their lines */
const CAST={
 queen:{name:"Queen",voice:"queen",desc:"Your boyfriend, and a king in his own mind. Loves pizza. Keeps losing his crown.",line:"Hvar er kórónan mín?"},
 jess:{name:"Jess",voice:"jess",desc:"That's you! Brilliant, quick, and the actual royalty around here.",line:"Ég er að læra íslensku."},
 sigga:{name:"Sigga amma",voice:"sigga",desc:"Knits a lopapeysa a day. Kind, blunt, and possibly a retired viking.",line:"Ég er ekki skrímsli."},
 bjossi:{name:"Bjössi",voice:"bjossi",desc:"Runs the café by day and the radio show by morning. Very dramatic about the weather.",line:"Hér koma fréttirnar."},
 lundi:{name:"Lundi",voice:"lundi",desc:"A puffin with expensive taste. Wants pizza. Always.",line:"Ég vil pizzu."},
 kottur:{name:"Jólakötturinn",voice:"kottur",desc:"The Yule Cat from Icelandic folklore. Eats people who get no new clothes for Christmas. Harmless if you're wearing a sweater.",line:"Mjá. Ég er svangur."}
};

/* Stories: lines {c: cast id, is, en} and questions {q, o: options, a: right index} */
const STORIES=[
{id:"s1",is:"Kaffi, takk",en:"Coffee, please",adv:false,items:[
 {c:"bjossi",is:"Góðan daginn! Hvað má bjóða þér?",en:"Good morning! What can I get you?"},
 {c:"jess",is:"Góðan daginn. Ég ætla að fá kaffi, takk.",en:"Good morning. I'll have a coffee, please."},
 {c:"bjossi",is:"Viltu mjólk?",en:"Do you want milk?"},
 {c:"jess",is:"Nei takk. Bara svart kaffi.",en:"No thanks. Just black coffee."},
 {q:"What does Jess order?",o:["Black coffee","Coffee with milk","A beer"],a:0},
 {c:"bjossi",is:"Viltu líka kanilsnúð?",en:"Do you also want a cinnamon roll?"},
 {c:"jess",is:"Já, takk! Hvað kostar þetta?",en:"Yes, please! How much is this?"},
 {c:"bjossi",is:"Þetta kostar tvö þúsund krónur.",en:"That's two thousand krónur."},
 {c:"queen",is:"Bíddu! Ég borga fyrir drottninguna mína!",en:"Wait! I'm paying for my queen!"},
 {q:"Who pays?",o:["Queen","Jess","Bjössi"],a:0},
 {c:"bjossi",is:"Og hvar er kórónan þín?",en:"And where is your crown?"},
 {c:"queen",is:"Ég gleymdi henni heima.",en:"I forgot it at home."},
 {q:"What did Queen forget at home?",o:["His crown","His wallet","His cat"],a:0}]},
{id:"s2",is:"Lundi í eldhúsinu",en:"A puffin in the kitchen",adv:false,items:[
 {c:"jess",is:"Queen, það er lundi í eldhúsinu!",en:"Queen, there's a puffin in the kitchen!"},
 {c:"queen",is:"Hvað? Af hverju?",en:"What? Why?"},
 {c:"lundi",is:"Halló! Ég heiti Lundi. Ég er svangur.",en:"Hello! My name is Lundi. I'm hungry."},
 {c:"jess",is:"Viltu fisk?",en:"Do you want fish?"},
 {c:"lundi",is:"Nei takk. Ég vil pizzu.",en:"No thanks. I want pizza."},
 {q:"What does Lundi want?",o:["Pizza","Fish","Skyr"],a:0},
 {c:"queen",is:"Lundar borða ekki pizzu!",en:"Puffins don't eat pizza!"},
 {c:"lundi",is:"Þessi lundi gerir það.",en:"This puffin does."},
 {c:"jess",is:"Allt í lagi. Ein pizza fyrir Lunda.",en:"Okay. One pizza for Lundi."},
 {c:"lundi",is:"Takk kærlega! Þú ert besta drottningin.",en:"Thank you so much! You're the best queen."},
 {q:"What does Queen say about puffins?",o:["They don't eat pizza","They can't fly","They love coffee"],a:0}]},
{id:"s3",is:"Lopapeysan",en:"The wool sweater",adv:false,items:[
 {c:"sigga",is:"Jess mín, það er kalt úti í dag.",en:"Jess dear, it's cold outside today."},
 {c:"jess",is:"Já, og það er hvasst.",en:"Yes, and it's windy."},
 {c:"sigga",is:"Ég prjónaði lopapeysu handa þér.",en:"I knitted a wool sweater for you."},
 {c:"jess",is:"Vá! Hún er falleg. Takk, amma!",en:"Wow! It's beautiful. Thanks, grandma!"},
 {q:"What did Sigga make for Jess?",o:["A sweater","A cake","A crown"],a:0},
 {c:"sigga",is:"Svo áttu að drekka heitt kakó.",en:"And then you should drink hot cocoa."},
 {c:"jess",is:"Með rjóma?",en:"With cream?"},
 {c:"sigga",is:"Auðvitað. Ég er ekki skrímsli.",en:"Of course. I'm not a monster."},
 {q:"What should Jess drink?",o:["Hot cocoa","Cold water","Beer"],a:0}]},
{id:"s4",is:"Jólakötturinn",en:"The Yule Cat",adv:false,items:[
 {c:"bjossi",is:"Jess, áttu ný föt fyrir jólin?",en:"Jess, do you have new clothes for Christmas?"},
 {c:"jess",is:"Nei. Af hverju?",en:"No. Why?"},
 {c:"bjossi",is:"Jólakötturinn borðar fólk sem fær ekki ný föt!",en:"The Yule Cat eats people who don't get new clothes!"},
 {c:"jess",is:"Ég er hrædd!",en:"I'm scared!"},
 {c:"kottur",is:"Mjá. Ég er svangur.",en:"Meow. I'm hungry."},
 {q:"Who does the Yule Cat eat?",o:["People without new clothes","People who can't knit","Puffins"],a:0},
 {c:"sigga",is:"Engar áhyggjur. Hér er ný lopapeysa!",en:"No worries. Here's a new wool sweater!"},
 {c:"kottur",is:"Æ. Þá fæ ég bara skyr.",en:"Oh. Then I'll just have skyr."},
 {q:"What saves Jess?",o:["A new sweater","A pizza","Her crown"],a:0}]},
{id:"a1",is:"Týnda kórónan",en:"The lost crown",adv:true,items:[
 {c:"queen",is:"Jess, hefurðu séð kórónuna mína?",en:"Jess, have you seen my crown?"},
 {c:"jess",is:"Nei, ég kem alveg af fjöllum.",en:"No, I have no idea."},
 {c:"queen",is:"Ég var með hana í gær þegar ég fór í sund.",en:"I had it yesterday when I went swimming."},
 {c:"jess",is:"Fórstu í sund með kórónuna?",en:"You went swimming with the crown?"},
 {c:"queen",is:"Auðvitað. Kóngar fara aldrei án kórónu.",en:"Of course. Kings never go anywhere without a crown."},
 {q:"Where did Queen go yesterday?",o:["Swimming","To work","To a castle"],a:0},
 {c:"bjossi",is:"Ég fann kórónu í heita pottinum í morgun.",en:"I found a crown in the hot tub this morning."},
 {c:"queen",is:"Hún er mín! Hvar er hún núna?",en:"It's mine! Where is it now?"},
 {c:"bjossi",is:"Lundi tók hana. Hann segir að hún passi honum betur.",en:"Lundi took it. He says it fits him better."},
 {q:"Who took the crown?",o:["Lundi","Bjössi","Sigga"],a:0},
 {c:"lundi",is:"Sjaldan er ein báran stök, kóngur.",en:"Trouble never comes alone, king."},
 {c:"jess",is:"Lundi, gefðu honum kórónuna, annars færðu enga pizzu.",en:"Lundi, give him the crown, or you get no pizza."},
 {c:"lundi",is:"Allt í lagi, allt í lagi. Þetta reddast.",en:"Okay, okay. It'll all work out."},
 {q:"How does Jess get the crown back?",o:["She threatens: no pizza","She gives Lundi a fish","She sings a song"],a:0}]},
{id:"a2",is:"Í búðinni",en:"At the shop",adv:true,items:[
 {c:"sigga",is:"Queen, við þurfum að kaupa mjólk, brauð og egg.",en:"Queen, we need to buy milk, bread and eggs."},
 {c:"queen",is:"Og pizzu?",en:"And pizza?"},
 {c:"sigga",is:"Nei. Þú borðaðir þrjár pizzur í gær.",en:"No. You ate three pizzas yesterday."},
 {c:"queen",is:"Það var ekki ég. Það var Lundi.",en:"That wasn't me. That was Lundi."},
 {c:"sigga",is:"Lundi er fugl. Fuglar kunna ekki að panta pizzu.",en:"Lundi is a bird. Birds don't know how to order pizza."},
 {q:"How many pizzas did Queen eat yesterday?",o:["Three","One","Ten"],a:0},
 {c:"queen",is:"Þessi fugl kann að nota símann minn.",en:"This bird knows how to use my phone."},
 {c:"sigga",is:"Þú ert eins og álfur út úr hól. Komdu, við förum að kassanum.",en:"You look totally lost. Come on, we're going to the checkout."},
 {c:"queen",is:"Má ég að minnsta kosti fá eitt súkkulaði?",en:"Can I at least have one chocolate?"},
 {c:"sigga",is:"Eitt. Ekki tvö.",en:"One. Not two."},
 {q:"What does Queen get in the end?",o:["One chocolate","A pizza","Nothing"],a:0}]},
{id:"a3",is:"Norðurljósin",en:"The northern lights",adv:true,items:[
 {c:"queen",is:"Jess, komdu út! Það eru norðurljós á himninum.",en:"Jess, come outside! There are northern lights in the sky."},
 {c:"jess",is:"Vá, þau eru græn og bleik!",en:"Wow, they're green and pink!"},
 {q:"What colours are the northern lights?",o:["Green and pink","Red and blue","Yellow and white"],a:0},
 {c:"queen",is:"Ég held að þau séu álfar að dansa.",en:"I think they're elves dancing."},
 {c:"jess",is:"Þú ert skrýtinn, en ég elska þig.",en:"You're weird, but I love you."},
 {c:"queen",is:"Ég elska þig líka, drottningin mín.",en:"I love you too, my queen."},
 {q:"What does Queen think the lights are?",o:["Elves dancing","Fireworks","A volcano"],a:0},
 {c:"lundi",is:"Afsakið, má ég vera með?",en:"Excuse me, can I join?"},
 {c:"queen",is:"Nei, Lundi!",en:"No, Lundi!"},
 {q:"Who interrupts the moment?",o:["Lundi","Sigga","The Yule Cat"],a:0}]}
];

/* Radio episodes: played as audio one line after another; transcript hidden until the end */
const RADIO=[
{id:"r1",is:"Morgunþáttur Bjössa",en:"Bjössi's morning show",items:[
 {c:"bjossi",is:"Góðan daginn og velkomin í morgunþáttinn! Ég heiti Bjössi.",en:"Good morning and welcome to the morning show! My name is Bjössi."},
 {c:"bjossi",is:"Fyrst er það veðrið. Í dag er kalt og hvasst, og á morgun snjóar.",en:"First, the weather. Today it's cold and windy, and tomorrow it will snow."},
 {q:"What's the weather tomorrow?",o:["Snow","Sun","Rain"],a:0},
 {c:"bjossi",is:"Gesturinn minn í dag er Sigga. Halló, Sigga!",en:"My guest today is Sigga. Hello, Sigga!"},
 {c:"sigga",is:"Halló, Bjössi. Takk fyrir að bjóða mér.",en:"Hello, Bjössi. Thanks for having me."},
 {c:"bjossi",is:"Sigga, hvað ertu að gera þessa dagana?",en:"Sigga, what are you up to these days?"},
 {c:"sigga",is:"Ég prjóna. Ég prjónaði tíu lopapeysur í þessum mánuði.",en:"I knit. I knitted ten wool sweaters this month."},
 {c:"bjossi",is:"Tíu! Fyrir hvern?",en:"Ten! For whom?"},
 {c:"sigga",is:"Fyrir Jólaköttinn. Honum er alltaf kalt.",en:"For the Yule Cat. He's always cold."},
 {q:"Who are the sweaters for?",o:["The Yule Cat","Her grandchildren","Lundi"],a:0}]},
{id:"r2",is:"Lundi á línunni",en:"Lundi on the line",items:[
 {c:"lundi",is:"Halló, þetta er Lundi á línunni. Í dag tölum við um mat.",en:"Hello, this is Lundi on the line. Today we're talking about food."},
 {c:"lundi",is:"Gesturinn minn er kóngurinn sjálfur, Queen.",en:"My guest is the king himself, Queen."},
 {c:"queen",is:"Takk, Lundi. Ég elska mat.",en:"Thanks, Lundi. I love food."},
 {c:"lundi",is:"Hver er uppáhaldsmaturinn þinn?",en:"What's your favourite food?"},
 {c:"queen",is:"Pizza, auðvitað. En kærastan mín vill alltaf fisk.",en:"Pizza, of course. But my girlfriend always wants fish."},
 {q:"What does Queen's girlfriend always want?",o:["Fish","Pizza","Skyr"],a:0},
 {c:"lundi",is:"Fiskur er góður. Ég borða tuttugu fiska á dag.",en:"Fish is good. I eat twenty fish a day."},
 {c:"queen",is:"Bara tuttugu? Það er ekki upp í nös á ketti!",en:"Only twenty? That's hardly anything!"},
 {c:"lundi",is:"Fyrir lunda er það mikið.",en:"For a puffin, that's a lot."},
 {q:"How many fish does Lundi eat a day?",o:["Twenty","Two","Two hundred"],a:0}]},
{id:"r3",is:"Fréttir",en:"The news",items:[
 {c:"bjossi",is:"Hér koma fréttirnar.",en:"Here's the news."},
 {c:"bjossi",is:"Kind keyrði rútu frá Reykjavík til Akureyrar í gær.",en:"A sheep drove a bus from Reykjavík to Akureyri yesterday."},
 {c:"bjossi",is:"Enginn meiddist, en kindin fékk sekt.",en:"Nobody was hurt, but the sheep got a fine."},
 {q:"What did the sheep do?",o:["Drove a bus","Sang on TV","Swam to Greenland"],a:0},
 {c:"bjossi",is:"Í öðrum fréttum: eldfjallið Katla er reitt í dag.",en:"In other news: the volcano Katla is angry today."},
 {c:"bjossi",is:"Vísindamenn segja að hún vilji bara knús.",en:"Scientists say she just wants a hug."},
 {c:"bjossi",is:"Og að lokum: drottningin fékk fullt hús stiga á íslenskuprófi!",en:"And finally: the queen got full marks on an Icelandic test!"},
 {c:"bjossi",is:"Til hamingju, Jess! Þetta var Bjössi. Bless bless!",en:"Congratulations, Jess! This was Bjössi. Bye bye!"},
 {q:"Who got full marks?",o:["Jess","Queen","Lundi"],a:0}]}
];

/* Tap-a-word hints: lower-case word form -> short English gloss */
const DICT={
"af":"of / from / off","afi":"grandpa","afsakið":"excuse me","akureyrar":"Akureyri (a town in the north)","aldrei":"never","allt":"everything / all","alltaf":"always","alveg":"completely","amma":"grandma","annars":"otherwise","auga":"eye","auðvitað":"of course","að":"to / that / at","bara":"just / only","barn":"child","baði":"bath","besta":"best","betur":"better","bjór":"beer","bjóða":"to offer / to invite","bjössa":"Bjössi's","bjössi":"Bjössi (a name)","bleik":"pink","bleikur":"pink","bless":"bye","blár":"blue","borga":"to pay / I pay","borð":"table","borða":"eat / to eat","borðar":"eats","borðaði":"ate (I/he/she)","borðaðir":"ate (you)","brauð":"bread","bræður":"brothers","bróðir":"brother","brúnn":"brown","báran":"the wave","bíddu":"wait!","bíll":"car","bók":"book","búðinni":"the shop","býr":"lives","dag":"day","dagana":"the days","daginn":"the day","dagur":"day","dansa":"to dance","drakk":"drank","draugurinn":"the ghost","drekk":"drink (I)","drekka":"to drink","drekkur":"drinks","drottning":"queen","drottningin":"the queen","drottninguna":"the queen","dóttir":"daughter","egg":"eggs / egg","ein":"one","einn":"one","eins":"like / as","einu":"one","eitt":"one","ekki":"not","eldfjall":"volcano","eldfjallið":"the volcano","eldhúsinu":"the kitchen","elska":"love","elskan":"darling","en":"but","enga":"no / none","engar":"no","enginn":"nobody","ensku":"English","epli":"apple","er":"is / am","ert":"are (you)","ertu":"are you","eru":"are","erum":"are (we)","eyra":"ear","fall":"a fall / a stumble","falleg":"beautiful","fallegur":"handsome","fann":"found","fara":"go / to go","fararheill":"a good journey","faðmlag":"hug","fer":"go (I)","fimm":"five","fimmtudagur":"Thursday","fisk":"fish","fiska":"fish (plural)","fiskur":"fish","fiskurinn":"the fish","fjall":"mountain","fjólublár":"purple","fjórir":"four","fjöllum":"the mountains","fjölskylda":"family","flugur":"flies","forsetinn":"the president","foss":"waterfall","frá":"from","fréttir":"news","fréttirnar":"the news","fréttum":"news","fugl":"bird","fuglar":"birds","fullt":"full","fyrir":"for","fyrirgefðu":"sorry / excuse me","fyrst":"first","fá":"get / have","fæ":"get (I)","fær":"gets","færðu":"you get","fékk":"got","fólk":"people","fór":"went","fórstu":"did you go","fótur":"foot","förum":"go (we)","föstudagur":"Friday","föt":"clothes","gaman":"fun","gefðu":"give!","gera":"do / to do","gerir":"does","gesturinn":"the guest","getur":"can (you)","gjöf":"gift","gjörðu":"do (please)","gleymdi":"forgot","gleðileg":"merry / happy","gleðilegt":"happy","glöð":"happy","gott":"good","grár":"grey","græn":"green","grænmetisæta":"vegetarian","grænn":"green","gulur":"yellow","gæfu":"luck / fortune","gær":"yesterday (í gær)","góða":"good","góðan":"good","góðu":"good","góður":"good","haf":"ocean","halló":"hello","hamingju":"happiness (til hamingju = congrats)","hana":"her / it","handa":"for","hann":"he","hef":"have (I)","hefur":"have / has","hefurðu":"have you","heima":"at home","heita":"hot","heiti":"am called","heitir":"is called / are called","heitt":"hot","held":"think (I)","henni":"her / it","hesturinn":"the horse","himninum":"the sky","hjarta":"heart","hjálpað":"helped / help","honum":"him / to him","hrædd":"scared","hræddur":"scared / afraid","hundur":"dog","hundurinn":"the dog","hvar":"where","hvasst":"windy","hvað":"what","hvaðan":"where from","hvenær":"when","hver":"who / which / each","hverju":"what (af hverju = why)","hverjum":"every","hvern":"whom","hvernig":"how","hvítur":"white","hákarlinn":"the shark","hár":"hair","hér":"here","hérna":"here","hól":"hill","höfum":"have (we)","höfuð":"head","höggi":"blow / strike","hönd":"hand","hún":"she / it","hús":"house","jess":"Jess","jessica":"Jessica","já":"yes","jól":"Christmas","jólabókaflóð":"Christmas book flood","jólagjöf":"Christmas present","jólaköttinn":"the Yule Cat","jólakötturinn":"the Yule Cat","jólasveinn":"Yule Lad","jólatré":"Christmas tree","jólin":"Christmas","jökull":"glacier","kaffi":"coffee","kakó":"cocoa","kalt":"cold","kanilsnúð":"cinnamon roll","kann":"knows how to","kartafla":"potato","kassanum":"the checkout","kastali":"castle","katla":"Katla (a volcano)","kaupa":"to buy","kem":"come (I)","kerti":"candle","ketti":"cats / a cat","keypti":"bought","keyrir":"drives","keyrði":"drove","kind":"sheep","kindin":"the sheep","kisur":"kitties","kjöt":"meat","klósettið":"the toilet","knár":"strong / sturdy","knús":"hug","kom":"came","koma":"come","komdu":"come!","koss":"kiss","kostar":"costs","kosti":"(að minnsta kosti = at least)","krónur":"krónur (Icelandic money)","kunna":"know how to","kvöld":"evening","kærasta":"girlfriend","kærastan":"the girlfriend","kærasti":"boyfriend","kærastinn":"the boyfriend","kærlega":"very much / kindly","kóngar":"kings","kóngur":"king","kóngurinn":"the king","kóróna":"crown","kórónan":"the crown","kórónu":"crown","kórónuna":"the crown","kött":"cat","köttur":"cat","kötturinn":"the cat","lagi":"order (í lagi = okay)","langar":"want (mig langar = I want)","laufabrauð":"leaf bread","laugardagur":"Saturday","leið":"sad","leiðist":"(mér leiðist = I'm bored)","lengi":"long","les":"read (I)","lifi":"live (may... live)","lokum":"(að lokum = finally)","lopapeysa":"wool sweater","lopapeysan":"the wool sweater","lopapeysu":"wool sweater","lopapeysur":"wool sweaters","lunda":"puffin / Lundi","lundar":"puffins","lundi":"puffin","læra":"learn / to learn","líka":"also / too","línunni":"the line","líður":"(mér líður vel = I feel good)","mamma":"mom","margir":"many","margur":"many a one","mat":"food","matinn":"the food","matseðill":"menu","meiddist":"got hurt","með":"with","mig":"me","mikið":"a lot","minn":"my","minnsta":"least","miðvikudagur":"Wednesday","mjá":"meow","mjólk":"milk","mjög":"very","morgni":"morning","morgun":"morning (á morgun = tomorrow)","morgunþáttinn":"the morning show","morgunþáttur":"morning show","munnur":"mouth","má":"may / can","mánudagur":"Monday","mánuði":"month","mælir":"recommend (mæla með)","mér":"me / to me","mín":"my","mína":"my","mínum":"my","mörgæsin":"the penguin","nef":"nose","nei":"no","niður":"down","norðurljós":"northern lights","norðurljósin":"the northern lights","nota":"to use","níu":"nine","nótt":"night","nös":"nostril","núna":"now","ný":"new","nýtt":"new","of":"too","og":"and","ostur":"cheese","pabbi":"dad","panta":"to order","passi":"fits","pizza":"pizza","pizzu":"pizza","pizzur":"pizzas","pottinum":"the (hot) tub","prjóna":"knit","prjónaði":"knitted","pylsa":"hot dog","pylsu":"hot dog","queen":"Queen","rauður":"red","reddast":"works out","reikninginn":"the bill","reitt":"angry","reið":"angry","reykjavík":"Reykjavík","rigning":"rain","rjóma":"cream","rútu":"bus","rútuna":"the bus","sakna":"miss","sef":"sleep (I)","segir":"says","segirðu":"do you say","segja":"say","sekt":"a fine","sem":"who / that","sex":"six","sig":"himself / itself","sigga":"Sigga (a name)","siggi":"Siggi (a name)","sinnar":"their own","sjaldan":"seldom","sjálfur":"himself","sjö":"seven","skil":"understand (I)","skrifa":"write","skrímsli":"monster","skrýtinn":"weird","skyr":"skyr","skál":"cheers","skónum":"the shoes","skýjað":"cloudy","slá":"to hit / to kill","smiður":"smith / carpenter","smár":"small","snjó":"snow","snjóar":"snows","snjókarl":"snowman","snjór":"snow","sonur":"son","spennt":"excited","stiga":"points","stormur":"storm","sturtu":"shower","stök":"single / alone","sund":"swimming / the pool","sunnudagur":"Sunday","svaf":"slept","svangur":"hungry","svart":"black","svartur":"black","svo":"so / then","svöng":"hungry","syng":"sing (I)","systir":"sister","sá":"saw","sé":"is (subjunctive)","séu":"are (subjunctive)","séð":"seen","símann":"the phone","sól":"sun","súkkulaði":"chocolate","takk":"thanks","tala":"speak","talar":"speaks","talarðu":"do you speak","talaði":"spoke","til":"to","tröllið":"the troll","tungl":"moon","tuttugu":"twenty","tveir":"two","tvo":"two","tvær":"two","tvö":"two","tíu":"ten","tók":"took","tölum":"talk (we)","tönn":"tooth","týnda":"lost","um":"about / around","upp":"up","uppáhaldsmaturinn":"the favourite food","var":"was","vatn":"water","vel":"well","velkomin":"welcome","vera":"be / to be","verði":"may it be","veðrið":"the weather","vil":"want (I)","vilji":"wants (subjunctive)","vill":"wants","viltu":"do you want","vindur":"wind","vinkona":"friend (female)","vinn":"work (I)","vinur":"friend","við":"we / at / of","vont":"bad","vá":"wow","víkingur":"viking","víkingurinn":"the viking","vísindamenn":"scientists","á":"on / in / have (eiga)","áhyggjur":"worries","álfar":"elves","álfur":"elf","án":"without","ár":"year","ástfangin":"in love","ástin":"the love","átta":"eight","áttu":"you have / you should","æ":"oh / ugh","ætla":"intend / am going to","ég":"I","í":"in","íslensku":"Icelandic","íslenskuprófi":"Icelandic test","öðrum":"other","úr":"out of","út":"out","úti":"outside","þau":"they","það":"it / that / there","þegar":"when","þessa":"these / this","þessi":"this","þessum":"this","þetta":"this / that","þig":"you","þinn":"your","þoka":"fog","þreytt":"tired","þriðjudagur":"Tuesday","þrjár":"three","þrír":"three","þurfum":"need (we)","þá":"then","þér":"you / to you","þín":"you / your","þótt":"although","þú":"you","þúsund":"thousand","kóngar":"kings"
};
