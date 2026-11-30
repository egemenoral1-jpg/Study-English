import { defineWord, u } from "./types";

export const keep = defineWord(
  {
    id: "keep",
    tr: "tutmak, saklamak, devam etmek",
    tip: "keep = tutmak / saklamak. keep + -ing = bir şeyi yapmaya devam etmek (keep going, keep trying).",
    forms: ["keep", "keeps", "kept", "keeping", "kept"],
  },
  [
    u("keep going", "devam etmek, durmamak", "Don't stop now, {keep} going!", { answers: ["carry on", "go on"] }),
    u("keep in touch", "iletişimi koparmamak", "Let's {keep} in touch after the course.", { alsoOk: ["get"], answers: ["stay in touch"] }),
    u("keep a secret", "sır tutmak", "Can you {keep} a secret?"),
    u("keep calm", "sakin kalmak", "Try to {keep} calm during the interview.", { answers: ["stay calm"] }),
    u("keep trying", "denemeye devam etmek", "Her code didn't work, but she {kept} trying all night."),
    u("keep an eye on", "-e göz kulak olmak", "Can you {keep} an eye on my bag for a minute?", { answers: ["watch"] }),
    u("keep up with", "-e ayak uydurmak", "It's hard to {keep} up with new technology."),
    u("keep the change", "üstü kalsın", "Here's ten dollars. {Keep} the change."),
  ],
);

export const look = defineWord(
  {
    id: "look",
    tr: "bakmak; görünmek",
    tip: "look at = bir şeye bakmak. look + sıfat = görünmek (You look tired). look for = aramak, look after = bakmak (çocuk, hasta).",
    forms: ["look", "looks", "looked", "looking", "looked"],
  },
  [
    u("look for", "aramak", "I'm {looking} for my keys. Have you seen them?", { answers: ["search for"] }),
    u("look after", "-e bakmak (çocuk, hasta, ev)", "My grandmother {looked} after me when I was a child.", { answers: ["take care of"] }),
    u("look forward to", "dört gözle beklemek", "I {look} forward to hearing from you.", { note: "to'dan sonra -ing ya da isim gelir." }),
    u("look like", "-e benzemek", "Everyone says I {look} like my father."),
    u("look tired", "yorgun görünmek", "You {look} tired. Did you sleep well?"),
    u("look up", "(sözlükte, internette) aramak", "Yesterday I {looked} up the word in the dictionary."),
    u("look at", "-e bakmak", "{Look} at this photo!"),
    u("look into", "incelemek, araştırmak", "We're {looking} into the problem right now.", { answers: ["investigate"] }),
  ],
);

export const turn = defineWord(
  {
    id: "turn",
    tr: "dönmek, çevirmek",
    tip: "turn = dönmek. Cihazlarla: turn on / turn off (açmak / kapatmak), turn up / turn down (sesini açmak / kısmak). İsim olarak: sıra (It's your turn).",
    forms: ["turn", "turns", "turned", "turning", "turned"],
  },
  [
    u("turn on", "(cihaz) açmak", "Can you {turn} on the lights, please?", { answers: ["switch on"] }),
    u("turn off", "(cihaz) kapatmak", "Please {turn} off your phones during the exam.", { answers: ["switch off"] }),
    u("turn left", "sola dönmek", "{Turn} left at the traffic lights.", { alsoOk: ["go"] }),
    u("turn down", "(sesi) kısmak; reddetmek", "Could you {turn} down the music a bit?"),
    u("turn up", "(beklenen yere) gelmek, ortaya çıkmak", "Only five people {turned} up to the meeting yesterday.", { answers: ["show up"] }),
    u("turn into", "-e dönüşmek", "Over the years, the small project {turned} into a big company.", { answers: ["become"] }),
    u("turn around", "arkasını dönmek", "{Turn} around and look at me."),
    u("it's your turn", "sıra sende", "It's your {turn} to make coffee today.", { answers: ["your turn"] }),
  ],
);

export const bring = defineWord(
  {
    id: "bring",
    tr: "getirmek",
    tip: "bring = buraya, konuşana doğru getirmek. take = oraya götürmek. Konu açmak: bring up.",
    forms: ["bring", "brings", "brought", "bringing", "brought"],
  },
  [
    u("bring back", "geri getirmek", "Can you {bring} back my book tomorrow?", { answers: ["return"] }),
    u("bring me something", "bana bir şey getirmek", "Could you {bring} me a glass of water, please?", { alsoOk: ["get"], answers: ["bring me (something|a glass of water)"] }),
    u("bring up", "(konu) açmak", "In the meeting she {brought} up an important question.", { answers: ["raise"] }),
    u("bring someone along", "birini yanında getirmek", "You can {bring} your friend along to the party.", { alsoOk: ["take"] }),
    u("bring an umbrella", "yanına şemsiye almak", "It might rain, so {bring} an umbrella.", { alsoOk: ["take"], answers: ["take an umbrella"] }),
    u("bring about", "yol açmak, neden olmak", "The internet has {brought} about huge changes in our lives.", { answers: ["cause"] }),
    u("bring together", "bir araya getirmek", "Every year the festival {brings} together people from all over the world."),
  ],
);

export const run = defineWord(
  {
    id: "run",
    tr: "koşmak; yönetmek, çalıştırmak",
    tip: "run = koşmak; ama 'yönetmek / işletmek' (run a company) ve 'çalıştırmak' (run the code) anlamları da çok yaygın.",
    forms: ["run", "runs", "ran", "running", "run"],
  },
  [
    u("run a business", "bir işletme yürütmek", "My uncle {runs} a small business in Izmir.", { answers: ["run a company"] }),
    u("run the tests", "testleri / kodu çalıştırmak", "Always {run} the tests before you push your code.", { answers: ["run the code"] }),
    u("run out of", "-i tükenmek, bitmek", "We {ran} out of milk yesterday."),
    u("run late", "gecikmek, geç kalmak", "Sorry, I'm {running} late. Start without me.", { answers: ["be late"] }),
    u("run into", "tesadüfen karşılaşmak", "Last week I {ran} into my old teacher at the supermarket.", { answers: ["bump into"] }),
    u("run away", "kaçmak", "The cat {ran} away when it saw the dog."),
    u("in the long run", "uzun vadede", "Learning to code is worth it in the long {run}."),
    u("run a meeting", "toplantıyı yönetmek", "Who is {running} the meeting today?", { answers: ["lead a meeting"] }),
  ],
);

export const let_ = defineWord(
  {
    id: "let",
    tr: "izin vermek, bırakmak",
    tip: "let = izin vermek (let me go). Let's = hadi …-elim. let me know = haber ver. Üç hâli de let.",
    forms: ["let", "lets", "let", "letting", "let"],
  },
  [
    u("let me know", "bana haber ver", "{Let} me know if you need any help.", { answers: ["tell me"] }),
    u("let's go", "hadi gidelim", "It's late. {Let}'s go home.", { answers: ["let us go"] }),
    u("let someone in", "birini içeri almak", "Can you {let} me in? I forgot my key.", { answers: ["let me in"] }),
    u("let go of", "elinden bırakmak", "Don't {let} go of the rope!", { answers: ["let go"] }),
    u("let someone down", "birini hayal kırıklığına uğratmak", "I won't {let} you down, I promise.", { answers: ["let (you|me|him|her|them) down"] }),
    u("let me see", "bir bakayım, dur düşüneyim", "{Let} me see... yes, I'm free on Tuesday.", { answers: ["let me think"] }),
    u("let someone do something", "birinin bir şey yapmasına izin vermek", "Yesterday my brother {let} me use his car.", { answers: ["allow someone to do something"] }),
  ],
);

export const say = defineWord(
  {
    id: "say",
    tr: "söylemek, demek",
    tip: "say + söz: say hello, say sorry, say something. Kişiyi doğrudan almaz: 'say me' YANLIŞ → tell me ya da say to me.",
    forms: ["say", "says", "said", "saying", "said"],
  },
  [
    u("say hello", "selam söylemek", "{Say} hello to your parents for me.", { answers: ["say hi"] }),
    u("say sorry", "özür dilemek", "Yesterday he {said} sorry for being late.", { answers: ["apologise", "apologize"] }),
    u("say goodbye", "veda etmek", "We {said} goodbye at the airport last night."),
    u("say yes", "evet demek, kabul etmek", "I asked her for help yesterday, and she {said} yes.", { answers: ["agree"] }),
    u("say no", "hayır demek", "It's hard for me to {say} no to my boss.", { answers: ["refuse"] }),
    u("say something", "bir şey söylemek", "Can I {say} something before we start?"),
    u("how do you say", "… nasıl denir", "How do you {say} 'kalem' in English?", { answers: ["how do you say it in english"] }),
  ],
);

export const tell = defineWord(
  {
    id: "tell",
    tr: "anlatmak, söylemek",
    tip: "tell + kişi: tell me, tell him. Hikâye, şaka, yalan, gerçek için hep tell: tell a story / a joke / a lie / the truth.",
    forms: ["tell", "tells", "told", "telling", "told"],
  },
  [
    u("tell the truth", "doğruyu söylemek", "Please {tell} me the truth."),
    u("tell a lie", "yalan söylemek", "He never {tells} lies.", { answers: ["tell lies", "lie"] }),
    u("tell a joke", "fıkra anlatmak, şaka yapmak", "My dad always {tells} the same jokes.", { answers: ["tell jokes"] }),
    u("tell a story", "hikâye anlatmak", "Last night grandma {told} us a story before bed.", { answers: ["tell stories"] }),
    u("tell me about", "bana … hakkında anlat", "{Tell} me about your new job."),
    u("tell the difference", "farkı ayırt etmek", "I can't {tell} the difference between these two colours."),
    u("tell someone to do something", "birine bir şey yapmasını söylemek", "Yesterday my boss {told} me to finish the report by Friday."),
    u("can you tell me", "bana söyler misiniz", "Excuse me, can you {tell} me the way to the station?", { answers: ["could you tell me"] }),
  ],
);
