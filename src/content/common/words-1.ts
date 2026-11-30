import { defineWord, u } from "./types";

export const get = defineWord(
  {
    id: "get",
    tr: "almak, olmak, varmak, anlamak",
    tip: "İngilizcenin en çok iş gören fiili: 'almak' (get a job), 'hale gelmek' (get tired), 'varmak' (get home), 'anlamak' (I get it).",
    forms: ["get", "gets", "got", "getting", "gotten"],
  },
  [
    u("get up", "(yataktan) kalkmak", "I {get} up at seven every morning."),
    u("get home", "eve varmak", "Last night I {got} home after midnight.", { alsoOk: ["come", "go"] }),
    u("get ready", "hazırlanmak", "Hurry up and {get} ready, the taxi is here!"),
    u("get better", "iyileşmek, gelişmek", "My English is {getting} better every week."),
    u("get tired", "yorulmak", "I always {get} tired after long meetings."),
    u("get a job", "iş bulmak", "She {got} a job at a software company last month.", { alsoOk: ["take"] }),
    u("get it", "anlamak", "Sorry, I don't {get} it. Can you explain it again?", { note: "Konuşmada 'understand' yerine çok sık kullanılır." }),
    u("get on the bus", "otobüse binmek", "Yesterday I {got} on the wrong bus.", { note: "Otobüs, tren, uçak: get on / get off. Araba, taksi: get in / get out of." }),
    u("get married", "evlenmek", "My sister {got} married two years ago."),
    u("get back", "geri dönmek", "I'll call you when I {get} back from the gym.", { alsoOk: ["come"] }),
  ],
);

export const make = defineWord(
  {
    id: "make",
    tr: "yapmak, üretmek, yaratmak",
    tip: "make = ortaya bir şey çıkarmak (make a cake, make a mistake, make a decision). do = bir işi, görevi yerine getirmek (do homework).",
    forms: ["make", "makes", "made", "making", "made"],
  },
  [
    u("make a mistake", "hata yapmak", "Everyone {makes} mistakes when they learn a language.", { answers: ["make mistakes"] }),
    u("make a decision", "karar vermek", "We need to {make} a decision by Friday.", { alsoOk: ["take"], note: "İngiliz İngilizcesinde 'take a decision' da denir." }),
    u("make money", "para kazanmak", "These days he {makes} a lot of money as a freelancer.", { answers: ["earn money"] }),
    u("make friends", "arkadaş edinmek", "It's easy to {make} friends at university."),
    u("make a phone call", "telefon etmek", "Excuse me, I need to {make} a phone call.", { alsoOk: ["take"], answers: ["make a call"] }),
    u("make sure", "emin olmak, garantiye almak", "{Make} sure you save the file before you close it."),
    u("make progress", "ilerleme kaydetmek", "You're {making} good progress with your English."),
    u("make a plan", "plan yapmak", "Let's {make} a plan for the weekend.", { answers: ["make plans"] }),
    u("make noise", "gürültü yapmak", "Please don't {make} so much noise, the baby is sleeping.", { answers: ["make a noise"] }),
    u("make breakfast", "kahvaltı hazırlamak", "My dad {made} breakfast for us this morning.", { alsoOk: ["get"], answers: ["prepare breakfast"] }),
  ],
);

export const do_ = defineWord(
  {
    id: "do",
    tr: "yapmak (iş, görev, aktivite)",
    tip: "do = iş, görev, ev işi, genel aktivite (do homework, do the dishes, do your best). 'Ne iş yaparsın?' = What do you do?",
    forms: ["do", "does", "did", "doing", "done"],
  },
  [
    u("do homework", "ödev yapmak", "I {did} my homework before dinner yesterday.", { answers: ["do [my|your] homework"] }),
    u("do the dishes", "bulaşık yıkamak", "Can you {do} the dishes tonight?", { answers: ["wash the dishes"] }),
    u("do your best", "elinden geleni yapmak", "Don't worry about the result, just {do} your best.", { answers: ["do my best"] }),
    u("do business", "iş yapmak, ticaret yapmak", "We have {done} business with that company for years."),
    u("do exercise", "egzersiz yapmak", "I {do} exercise three times a week.", { alsoOk: ["take"], answers: ["exercise"] }),
    u("do the shopping", "(günlük) alışveriş yapmak", "My mum usually {does} the shopping on Saturdays."),
    u("do someone a favour", "birine iyilik yapmak", "Could you {do} me a favour?", { answers: ["do someone a favor", "do (a|me a) (favour|favor)"] }),
    u("do research", "araştırma yapmak", "She is {doing} research on machine learning."),
    u("do the laundry", "çamaşır yıkamak", "I {do} the laundry every Sunday.", { answers: ["do the washing"] }),
    u("do well", "iyi gitmek, başarılı olmak", "He {did} well in his job interview last week."),
  ],
);

export const take = defineWord(
  {
    id: "take",
    tr: "almak, götürmek, (zaman) sürmek",
    tip: "take = almak / götürmek; ulaşım (take the bus); süre (It takes 20 minutes). Ama 'getirmek' bring'dir.",
    forms: ["take", "takes", "took", "taking", "taken"],
  },
  [
    u("take a break", "mola vermek", "Let's {take} a break and get some coffee.", { alsoOk: ["have"], answers: ["have a break"] }),
    u("take a photo", "fotoğraf çekmek", "Can you {take} a photo of us, please?", { answers: ["take a picture"] }),
    u("take the bus", "otobüse binmek (ulaşım olarak)", "I {take} the bus to work every day.", { alsoOk: ["get"] }),
    u("it takes time", "zaman alır", "Learning a language {takes} time.", { note: "Süre: It takes (me) 20 minutes to get to work." }),
    u("take a shower", "duş almak", "I usually {take} a shower in the morning.", { alsoOk: ["have"], answers: ["have a shower"] }),
    u("take notes", "not almak", "Please {take} notes during the meeting.", { alsoOk: ["make"] }),
    u("take care of", "-e bakmak, ilgilenmek", "Who {takes} care of your dog when you travel?", { answers: ["look after"] }),
    u("take part in", "-e katılmak", "Last year I {took} part in a hackathon.", { answers: ["participate in", "join"] }),
    u("take an exam", "sınava girmek", "I'm {taking} my driving exam next week.", { alsoOk: ["have"], answers: ["take a test", "sit an exam"] }),
    u("take medicine", "ilaç almak", "You should {take} this medicine twice a day."),
  ],
);

export const have = defineWord(
  {
    id: "have",
    tr: "sahip olmak; yemek, içmek, geçirmek",
    tip: "have = sahip olmak; ama yemek-içmek ve deneyimler için de: have breakfast, have a good time, have a meeting.",
    forms: ["have", "has", "had", "having", "had"],
  },
  [
    u("have breakfast", "kahvaltı yapmak", "We {had} breakfast at a small café this morning."),
    u("have a good time", "iyi vakit geçirmek", "Did you {have} a good time at the party?", { answers: ["have fun"] }),
    u("have a meeting", "toplantı yapmak", "We {have} a meeting with the client every Monday."),
    u("have a look", "bakmak, göz atmak", "Can I {have} a look at your code?", { alsoOk: ["take"], answers: ["take a look"] }),
    u("have a problem", "sorunu olmak", "I'm {having} a problem with my laptop right now."),
    u("have fun", "eğlenmek", "{Have} fun at the concert tonight!", { answers: ["have a good time"] }),
    u("have a cold", "nezle olmak, soğuk algınlığı geçirmek", "I can't come to work today, I {have} a cold.", { alsoOk: ["get"] }),
    u("have a chat", "sohbet etmek, laflamak", "Let's {have} a quick chat after lunch."),
    u("have to", "-mek zorunda olmak", "I {have} to finish this report today.", { answers: ["must"] }),
    u("have dinner", "akşam yemeği yemek", "What time do you usually {have} dinner?", { answers: ["eat dinner"] }),
  ],
);

export const go = defineWord(
  {
    id: "go",
    tr: "gitmek",
    tip: "go = konuşandan uzağa gitmek. Aktiviteler: go + -ing (go shopping, go swimming). Ters gitmek: go wrong.",
    forms: ["go", "goes", "went", "going", "gone"],
  },
  [
    u("go shopping", "alışverişe gitmek", "Let's {go} shopping on Saturday."),
    u("go for a walk", "yürüyüşe çıkmak", "After dinner yesterday we {went} for a walk by the sea.", { answers: ["take a walk"] }),
    u("go to bed", "yatmak (uyumak için)", "I usually {go} to bed at eleven."),
    u("go wrong", "ters gitmek, bozulmak", "Everything {went} wrong during the demo yesterday."),
    u("go out", "dışarı çıkmak (eğlenmek için)", "Do you want to {go} out tonight?", { alsoOk: ["come"] }),
    u("go on holiday", "tatile gitmek", "We're {going} on holiday next week.", { answers: ["go on vacation"] }),
    u("go ahead", "buyur, devam et", "Can I ask a question? — Sure, {go} ahead."),
    u("go online", "internete girmek", "I {go} online every morning to check the news.", { alsoOk: ["get"] }),
    u("go back", "geri dönmek (oraya)", "I want to {go} back to Istanbul next summer.", { alsoOk: ["come", "get"] }),
  ],
);

export const come = defineWord(
  {
    id: "come",
    tr: "gelmek",
    tip: "come = konuşana / dinleyene doğru gelmek. 'Geliyorum!' = I'm coming! (I'm going değil).",
    forms: ["come", "comes", "came", "coming", "come"],
  },
  [
    u("come in", "içeri girmek, buyurun", "The door is open, please {come} in.", { alsoOk: ["go"] }),
    u("come back", "geri gelmek", "When are you {coming} back from London?", { alsoOk: ["get"], answers: ["return"] }),
    u("come from", "-li olmak, -den gelmek", "Where do you {come} from?", { answers: ["be from"] }),
    u("come true", "gerçekleşmek", "Last year her dream finally {came} true."),
    u("come up with", "(fikir, çözüm) bulmak", "Yesterday we {came} up with a new name for the app."),
    u("come over", "(birinin evine) gelmek, uğramak", "Why don't you {come} over for dinner tonight?"),
    u("come on", "hadi! / haydi ama!", "{Come} on, we're going to be late!"),
    u("come across", "tesadüfen rastlamak", "Yesterday I {came} across an interesting article about AI."),
  ],
);

export const give = defineWord(
  {
    id: "give",
    tr: "vermek",
    tip: "give = vermek. Konuşmada çok: give someone a call (aramak), give someone a hand (yardım etmek), give up (vazgeçmek).",
    forms: ["give", "gives", "gave", "giving", "given"],
  },
  [
    u("give up", "vazgeçmek, bırakmak", "I {gave} up smoking five years ago.", { answers: ["quit"] }),
    u("give someone a call", "birini (telefonla) aramak", "{Give} me a call when you arrive.", { answers: ["give (me|him|her|them) a call", "call someone"] }),
    u("give a presentation", "sunum yapmak", "Tomorrow I'm {giving} a presentation to the team.", { alsoOk: ["make", "do"], answers: ["make a presentation"] }),
    u("give advice", "tavsiye vermek", "My manager {gave} me some good advice last week."),
    u("give someone a hand", "birine yardım etmek", "Can you {give} me a hand with these boxes?", { answers: ["give (me|him|her|them) a hand", "help someone"] }),
    u("give back", "geri vermek", "Please {give} back my charger when you finish.", { alsoOk: ["bring"], answers: ["return"] }),
    u("give feedback", "geri bildirim vermek", "Our teacher {gives} us feedback on every essay."),
    u("give someone a lift", "birini arabayla bırakmak", "I can {give} you a lift to the station.", { answers: ["give someone a ride", "give (you|me|him|her) a (lift|ride)"] }),
  ],
);

export const put = defineWord(
  {
    id: "put",
    tr: "koymak",
    tip: "put = koymak; üç hâli de put. Phrasal verb'lerde çok geçer: put on (giymek), put off (ertelemek), put away (kaldırmak).",
    forms: ["put", "puts", "put", "putting", "put"],
  },
  [
    u("put on", "giymek, takmak", "It's cold outside, {put} on your jacket.", { answers: ["wear"], note: "put on = giyme eylemi; wear = üzerinde olması." }),
    u("put off", "ertelemek", "We decided to {put} off the meeting until next week.", { answers: ["postpone"] }),
    u("put away", "yerine kaldırmak", "Please {put} away your toys before dinner."),
    u("put up with", "-e katlanmak", "I can't {put} up with this noise any more.", { answers: ["tolerate", "stand"] }),
    u("put down", "elinden bırakmak, yere koymak", "{Put} down your phone and listen to me."),
    u("put something in", "bir şeyin içine koymak", "Did you {put} sugar in my coffee?", { answers: ["put in"] }),
    u("put out", "(ateşi) söndürmek", "The firefighters {put} out the fire very quickly."),
    u("put together", "bir araya getirmek, hazırlamak", "Can you {put} together a short report for Monday?"),
  ],
);
