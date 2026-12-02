// Christebob Goes Fishing: the scroll reader's script.
// Words are exactly as in Christebob_Goes_Fishing_Picture_Book.pdf (Feb 8, 2026),
// one entry per block of text, in reading order. `side` says which half of the
// spread the picture centers on during that beat. A beat's position in BEATS is
// its line number in the narration script (0 = title, 31 = The End).

export type Beat = {
  spread: number;
  side: 'left' | 'right' | 'full';
  kind: 'cover' | 'page' | 'end';
  lines: string[];
};

export const BOOK = {
  slug: 'goes-fishing',
  title: 'Christebob Goes Fishing',
  author: 'Christopher Coyne',
  art: (spread: number) => `/books/goes-fishing/spread-${String(spread).padStart(2, '0')}.jpg`,
  // Chris's narration, one file per line per language (spec: multi-language
  // narration). GF-00 (the title) to GF-31 (The End), e.g. audio/en/GF-07.mp3.
  // Language codes are ISO 639-1 (en, es, fr, ...).
  audio: (line: number, lang = 'en') =>
    `/books/goes-fishing/audio/${lang}/GF-${String(line).padStart(2, '0')}.mp3`,
};

// Turn on once the narration files are in /public/books/goes-fishing/audio/en/.
export const NARRATION_READY = false;

export const BEATS: Beat[] = [
  {
    "spread": 1,
    "side": "full",
    "kind": "cover",
    "lines": []
  },
  {
    "spread": 1,
    "side": "right",
    "kind": "page",
    "lines": [
      "Christebob couldn’t sleep."
    ]
  },
  {
    "spread": 2,
    "side": "left",
    "kind": "page",
    "lines": [
      "He was too excited about tomorrow.",
      "He was going fishing!"
    ]
  },
  {
    "spread": 2,
    "side": "right",
    "kind": "page",
    "lines": [
      "But Christebob forgot to remember",
      "one tiny thing…"
    ]
  },
  {
    "spread": 3,
    "side": "left",
    "kind": "page",
    "lines": [
      "He didn’t know how to FISH!!"
    ]
  },
  {
    "spread": 3,
    "side": "right",
    "kind": "page",
    "lines": [
      "Christebob tossed and",
      "turned all night."
    ]
  },
  {
    "spread": 4,
    "side": "left",
    "kind": "page",
    "lines": [
      "He blinked only once before",
      "Ole Mister Shooster shouted,",
      "“get up Christebob!",
      "It’s time to go fishing!!”"
    ]
  },
  {
    "spread": 4,
    "side": "right",
    "kind": "page",
    "lines": [
      "“Holy Moly!” Christebob",
      "smothered a yelp.",
      "“The fishies are gonna start",
      "eating without ME!”"
    ]
  },
  {
    "spread": 5,
    "side": "left",
    "kind": "page",
    "lines": [
      "Christebob leapt out of bed,",
      "pulling on the perfectly",
      "thought out fishing gear,"
    ]
  },
  {
    "spread": 5,
    "side": "right",
    "kind": "page",
    "lines": [
      "he barely got it fixed as he",
      "burst through the door just",
      "in time for his favorite part",
      "of the day—sunrise over Beartown."
    ]
  },
  {
    "spread": 6,
    "side": "left",
    "kind": "page",
    "lines": [
      "“Time to fish!” he said,",
      "then froze."
    ]
  },
  {
    "spread": 6,
    "side": "right",
    "kind": "page",
    "lines": [
      "His head started spinning with",
      "strange questions like,",
      "“what’s the plan?”",
      "And “why’s my shirt backwards?”"
    ]
  },
  {
    "spread": 7,
    "side": "left",
    "kind": "page",
    "lines": [
      "Then he heard what he was 100%",
      "positive was the 257,000th",
      "cymbal hit from Frank,",
      "the new cymbal guy with the",
      "Cricket Symphony Orchestra."
    ]
  },
  {
    "spread": 7,
    "side": "right",
    "kind": "page",
    "lines": [
      "“Guys? Could you not?",
      "I’m having a moment here.",
      "And shouldn’t you be asleep",
      "or something?”",
      "Christebob said."
    ]
  },
  {
    "spread": 8,
    "side": "left",
    "kind": "page",
    "lines": [
      "…then doing his best",
      "Patrick Stewart impression,",
      "Christebob declared",
      "“I’ve got a plan!",
      "To the rivahh!",
      "Maaaake iiit soooo”",
      "he said as his voice trailed off",
      "into the thick grass."
    ]
  },
  {
    "spread": 8,
    "side": "right",
    "kind": "page",
    "lines": [
      "Christebob dashed to the icy",
      "river and jumped in.",
      "Head first!",
      "What could go wrong?"
    ]
  },
  {
    "spread": 9,
    "side": "left",
    "kind": "page",
    "lines": [
      "His Plan? Stand in the middle,",
      "open wide, and let those fishies",
      "jump right in—",
      "easy peasy, honey beezy!"
    ]
  },
  {
    "spread": 9,
    "side": "right",
    "kind": "page",
    "lines": [
      "…and waited…",
      "“C’c’c’mon f-f-fishies”",
      "…And he waited…",
      "…and waited…"
    ]
  },
  {
    "spread": 10,
    "side": "left",
    "kind": "page",
    "lines": [
      "Suddenly, a fly landed right",
      "in Christebob’s nose.",
      "Eureka!! FISH DINNER!",
      "He thought."
    ]
  },
  {
    "spread": 10,
    "side": "right",
    "kind": "page",
    "lines": [
      "This wasn’t a fish, it was a FLY.",
      "“AAA” “AAAAAAh cheeeeeew!!”",
      "“Ugh… if only I brought",
      "a fly swatter,”",
      "Christebob muttered."
    ]
  },
  {
    "spread": 11,
    "side": "left",
    "kind": "page",
    "lines": [
      "Then he paused.",
      "“Wait a minute…”",
      "He narrowed his eyes and",
      "whispered in his most whispery",
      "of whispervoices—",
      "“It’s fish squishin’ time.”"
    ]
  },
  {
    "spread": 11,
    "side": "right",
    "kind": "page",
    "lines": [
      "He Body Slammed.",
      "He Leg Dropped.",
      "He Suplexed.",
      "But those fishies were squirmier",
      "than he thought."
    ]
  },
  {
    "spread": 12,
    "side": "left",
    "kind": "page",
    "lines": [
      "Finally, Christebob drifted",
      "downstream, tired, cold,",
      "and very hungry.",
      "Would he ever catch a fish?"
    ]
  },
  {
    "spread": 12,
    "side": "right",
    "kind": "page",
    "lines": [
      "Soaked to the stitches and",
      "ready to give up, Christebob",
      "spotted a big gray bear",
      "across the pond.",
      "And he had at least a hundred",
      "and twenty-seven fishies",
      "over there!"
    ]
  },
  {
    "spread": 13,
    "side": "left",
    "kind": "page",
    "lines": [
      "Not ready to give up,",
      "Christebob shook off the water,",
      "caught his own reflection",
      "in the pond, and said with",
      "his most charismatic of",
      "charismatic voices,",
      "“With great cuteness, comes",
      "ah, great… amount of fishy-e’s.”"
    ]
  },
  {
    "spread": 13,
    "side": "right",
    "kind": "page",
    "lines": [
      "“A’Hoy, sir. I know a fellow",
      "fisher-bear when I see one.”",
      "Christebob almost shouted.",
      "“Would you believe I haven’t",
      "caught a single fish today?",
      "How ’bout you?”"
    ]
  },
  {
    "spread": 14,
    "side": "left",
    "kind": "page",
    "lines": [
      "“Here. Lesson one: Hold this.”",
      "The Big Grey Bear tossed a pole",
      "at the tiny bear, taking pity",
      "on him.",
      "Christebob grabbed the pole",
      "with supreme confidence.",
      "Then screamed.",
      "“Holy moly! What do I do?!”"
    ]
  },
  {
    "spread": 14,
    "side": "right",
    "kind": "page",
    "lines": [
      "Big Grey Bear smiled gently.",
      "“Sometimes, nothing.”",
      "The line went still.",
      "The fish had gotten away.",
      "Christebob slumped.",
      "“I guess I blew it.”"
    ]
  },
  {
    "spread": 15,
    "side": "left",
    "kind": "page",
    "lines": [
      "But The Big Grey Bear handed",
      "him the most delicious sardine",
      "and honey sandwich he had",
      "ever seen.",
      "“You didn’t blow anything.",
      "You learned. And we still get",
      "to sit here and listen to",
      "the sun set.”"
    ]
  },
  {
    "spread": 15,
    "side": "right",
    "kind": "page",
    "lines": [
      "Christebob looked out at the",
      "pink sky and could have sworn",
      "he heard his song playing",
      "on the wind.",
      "Yup, this was turning out to be",
      "the best fishing trip ever!",
      "“You know… I really like",
      "learning stuff while I’m",
      "doing it.” Christebob giggled."
    ]
  },
  {
    "spread": 16,
    "side": "left",
    "kind": "page",
    "lines": [
      "“Yup, fishing’s a lot like life,”",
      "Big Grey Bear said.",
      "“You don’t always catch something,",
      "but you always gain something.",
      "Today I guess you gained",
      "some knowledge, huh?”",
      "Christebob took a bite",
      "and smiled.",
      "“Next time,",
      "I’m gaining a whale!”"
    ]
  },
  {
    "spread": 16,
    "side": "right",
    "kind": "end",
    "lines": [
      "THE END"
    ]
  }
];
