import type { Article } from "../types";

const article: Article = {
  id: "daily-train-trip",
  title: "A Weekend Trip by Train",
  level: "B1-",
  topic: "Yolculuk ve bilet",
  summaryTr: "Hızlı trenle Ankara'dan Eskişehir'e hafta sonu gezisi: bilet almak, rötar ve küçük bir şehirde iki gün.",
  paragraphs: [
    "Ayşe and her husband Burak usually spend their weekends at home, but last month they wanted to do something different. They didn't want to drive for hours, so they decided to take the high-speed train from Ankara to Eskişehir. The journey takes only about an hour and a half.",
    "They booked their tickets online two weeks before the trip. Tickets are cheaper if you buy them early, and on Friday evenings the trains are often fully booked. They chose seats next to each other, and Burak downloaded the tickets to his phone so they didn't need to print anything.",
    "On Saturday morning they got to the station thirty minutes before departure. Unfortunately, there was an announcement: their train was delayed by twenty-five minutes because of a technical problem. Burak was a bit annoyed, but Ayşe bought two coffees and a simit, and they waited on the platform.",
    "The journey itself was comfortable. The carriage was quiet and clean, and there was free Wi-Fi, although it didn't work very well. Ayşe read a novel while Burak looked out of the window at the fields and the small villages.",
    "In Eskişehir they checked in to a small hotel near the old town. They spent the afternoon walking around the colourful Ottoman houses in Odunpazarı and visited a glass museum. In the evening they took a boat tour on the river and tried çibörek, a local dish that they had never eaten before.",
    "On Sunday they went to a big park, did some souvenir shopping and caught the train back in the late afternoon. It was a short trip, but they both felt refreshed. 'We should do this more often,' Burak said, and Ayşe agreed. They are already planning their next weekend away.",
  ],
  glossary: [
    { word: "high-speed train", tr: "hızlı tren", pos: "noun" },
    { word: "journey", tr: "yolculuk", pos: "noun" },
    { word: "booked", tr: "rezervasyon yaptılar", pos: "verb" },
    { word: "fully booked", tr: "tamamen dolu", pos: "phrase" },
    { word: "departure", tr: "kalkış", pos: "noun" },
    { word: "announcement", tr: "anons, duyuru", pos: "noun" },
    { word: "delayed", tr: "rötarlı, gecikmeli", pos: "adjective" },
    { word: "annoyed", tr: "canı sıkılmış", pos: "adjective" },
    { word: "platform", tr: "peron", pos: "noun" },
    { word: "carriage", tr: "vagon", pos: "noun" },
    { word: "checked in", tr: "giriş yaptılar (otele)", pos: "phrase" },
    { word: "souvenir", tr: "hatıra eşya", pos: "noun" },
    { word: "caught the train", tr: "trene yetiştiler, trene bindiler", pos: "phrase" },
    { word: "refreshed", tr: "dinlenmiş, tazelenmiş", pos: "adjective" },
  ],
  questions: [
    {
      id: "q1",
      question: "Why did they book their tickets two weeks before the trip?",
      sample: "Because tickets are cheaper if you buy them early, and the trains are often fully booked.",
      keywords: ["cheaper", "early", "fully booked"],
    },
    {
      id: "q2",
      question: "What happened at the station on Saturday morning?",
      sample: "There was an announcement that their train was delayed by twenty-five minutes because of a technical problem.",
      keywords: ["announcement", "delayed", "technical problem"],
    },
    {
      id: "q3",
      question: "What did Ayşe and Burak do during the journey?",
      sample: "Ayşe read a novel and Burak looked out of the window at the fields and villages.",
      keywords: ["read", "novel", "window"],
    },
    {
      id: "q4",
      question: "How did they spend Saturday in Eskişehir?",
      sample: "They walked around the Ottoman houses, visited a glass museum, took a boat tour and tried a local dish.",
      keywords: ["Ottoman houses", "museum", "boat tour", "local dish"],
    },
  ],
};

export default article;
