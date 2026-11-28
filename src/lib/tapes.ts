/** The Tapes: the archive before 2005. Each entry is one cassette, as it was found. */

export interface TapeTrack { artist: string; title: string }

export interface Tape {
  slug: string;
  cat: string;            // catalogue number, in order of finding
  title: string;
  /** Year used to place the tape on the shelf; null when it can't be dated. */
  year: number | null;
  /** "c." when the date is estimated from the songs. */
  circa: boolean;
  /** One line on how the date was worked out. */
  dated: string;
  note?: string;
  cover: string;          // /images/tapes/…
  /** Handwritten original, when the cover had to be made new. */
  inlay?: string;
  spine: { bg: string; ink: string };
  sides: { A: TapeTrack[]; B?: TapeTrack[] };
  incomplete?: boolean;   // tracklist still being transcribed
  playlistId?: string;    // Spotify, once created
}

const t = (artist: string, ...titles: string[]): TapeTrack[] => titles.map((title) => ({ artist, title }));

export const TAPES: Tape[] = [
  {
    slug: "indian-vibes", cat: "T01", title: "Indian Vibes", year: 2002, circa: true,
    dated: "Dated by its newest songs: the Verve Remixed series, 2002.",
    cover: "/images/tapes/indian-vibes.jpg", spine: { bg: "#2fb5a6", ink: "#121212" }, incomplete: true,
    sides: { A: [
      ...t("Nina Simone", "See-Line Woman (Masters At Work Remix)"),
      ...t("Sarah Vaughan", "Summertime (UFO Remix)"),
      ...t("Billie Holiday", "Strange Fruit"),
      ...t("Carmen McRae", "How Long Has This Been Going On? (MJ Cole Remix)"),
      ...t("Astrud Gilberto", "Who Needs Forever? (Thievery Corporation Remix)"),
      ...t("Nina Simone", "Feeling Good (Joe Claussell Remix)"),
      ...t("Shirley Horn", "Return to Paradise (Mark De Clive-Lowe Remix)"),
      ...t("Ella Fitzgerald", "Wait Till You See Him (De-Phazz Remix)"),
      ...t("Billie Holiday", "Don't Explain (Dzihan & Kamien Remix)"),
    ] },
  },
  {
    slug: "lets-jump", cat: "T02", title: "Let's Jump!", year: 1994, circa: true,
    dated: "Dated by its newest song: Luscious Jackson, Natural Ingredients, 1994.",
    cover: "/images/tapes/lets-jump.jpg", spine: { bg: "#3c63c9", ink: "#ffffff" },
    sides: {
      A: [
        ...t("Urban Dance Squad", "Demagogue", "Alienated", "(Some) Chitchat", "Burnt Up Cigarette", "Selfstyled"),
        ...t("Luscious Jackson", "Intro", "Citysong", "Angel", "Here", "Find Your Mind", "Pelé Merengue", "LP Retreat"),
      ],
      B: t("Beastie Boys", "Fight for Your Right", "No Sleep till Brooklyn", "Slow and Low", "Time to Get Ill", "Rhymin & Stealin",
        "The New Style", "She's Crafty", "Posse in Effect", "Slow Ride", "Girls", "Paul Revere", "Hold It Now, Hit It", "Brass Monkey"),
    },
  },
  {
    slug: "despacito", cat: "T03", title: "Despacito", year: 2000, circa: true,
    dated: "Dated by its newest songs: Tim Hutton and Arling & Cameron, 2000.",
    cover: "/images/tapes/despacito.jpg", spine: { bg: "#aa4040", ink: "#f8f2e6" },
    sides: {
      A: [
        ...t("The Go-Betweens", "Going Blind"), ...t("Mojave 3", "In Love with a View"), ...t("Tim Hutton", "Didn't I Say"),
        ...t("Arling & Cameron", "W.E.E.K.E.N.D."), ...t("La Buena Vida", "Después de tanto tiempo"), ...t("Lambchop", "Grumpus", "Up with People"),
      ],
      B: [
        ...t("Jane's Addiction", "Jane Says"),
        ...t("Travis", "Writing to Reach You", "Driftwood", "The Last Laugh of the Laughter", "Why Does It Always Rain on Me?"),
        ...t("Elvis Costello", "Sulky Girl", "So Like Candy"),
      ],
    },
  },
  {
    slug: "espeso", cat: "T04", title: "Espeso", year: 2000, circa: true,
    dated: "Dated by its newest songs: St Germain, Tourist, 2000.",
    cover: "/images/tapes/espeso.jpg", spine: { bg: "#1896c4", ink: "#ffffff" },
    sides: {
      A: [...t("St Germain", "Pont des Arts"), ...t("Nightmares on Wax", "Nights Introlude", "Dreddoverboard", "Rise"), ...t("Tosca", "Boss on the Boat")],
      B: [
        ...t("Boozoo Bajou", "Under My Sensi"), ...t("Mo' Horizons", "Prince Charles' Last Affair"), ...t("St Germain", "What You Think About..."),
        ...t("Peace Orchestra", "Domination"), ...t("Nightmares on Wax", "Wait a Minute", "Prayin' for a Jeepbeat", "Groove St."),
      ],
    },
  },
  {
    slug: "liquido", cat: "T05", title: "Líquido", year: 2000, circa: true,
    dated: "Dated by its newest songs: St Germain, Tourist, 2000.",
    cover: "/images/tapes/liquido.jpg", spine: { bg: "#f5d508", ink: "#1f7a3c" },
    sides: {
      A: [
        ...t("Zuco 103", "Brazilectro"), ...t("Mo' Horizons", "Come Touch the Sun"), ...t("Zuco 103", "Outro Lado"),
        ...t("St Germain", "Latin Note"), ...t("Nuyorican Soul", "I Am the Black Gold of the Sun"), ...t("Zuco 103", "No Bar do Samba"),
      ],
      B: [
        ...t("Fantastic Plastic Machine", "There Must Be an Angel"), ...t("Mo' Horizons", "Fever 99°", "Foto Viva", "Oye Bossa"),
        ...t("Moodorama", "Mango Mongo"),
      ],
    },
  },
  {
    slug: "conductor-de-cuarta", cat: "T06", title: "Para ser conductor de cuarta", year: 1999, circa: true,
    dated: "Dated by its newest song: Dynamic Syncopation, Dynamism, 1999.",
    cover: "/images/tapes/cuarta.jpg", spine: { bg: "#f26a1b", ink: "#fdf0d8" },
    sides: {
      A: [
        ...t("Bomb the Bass", "Bug Powder Dust"), ...t("Aphrodelics", "Rollin' on Chrome"), ...t("Lewis Parker", "101 Pianos"),
        ...t("CPV", "Grandes planes"), ...t("The Herbaliser", "8 Point Agenda"), ...t("Dynamic Syncopation", "Ground Zero"),
        ...t("Violadores del Verso", "Sólo quedar consuelo"), ...t("Urban Species", "Listen"),
      ],
      B: [
        ...t("Urban Species", "The Experience", "Brother", "I Wonder"), ...t("Bran Van 3000", "Drinking in L.A."),
        ...t("Cypress Hill", "Hits from the Bong", "What Go Around Come Around, Kid"),
        ...t("Fun Lovin' Criminals", "The Grave and the Constant", "Scooby Snacks", "King of New York"),
        ...t("G. Love & Special Sauce", "I-76"), ...t("Orishas", "Atención", "A lo cubano", "Represent"),
      ],
    },
  },
  {
    slug: "kathimandu", cat: "T07", title: "Kathimandu", year: 1996, circa: true,
    dated: "Dated by its newest song: Orbital, The Box, 1996.",
    cover: "/images/tapes/kathimandu.jpg", spine: { bg: "#1d3f9e", ink: "#f6ead2" },
    sides: {
      A: [
        ...t("Purr", "The Sun Comes Up Inside a Big Strawberry"), ...t("Orbital", "Adnan's"), ...t("Doctor Rockit", "At Home with the Hoppers"),
        ...t("Spacelink", "Timezone"), ...t("4hero", "Parallel Universe"), ...t("Peanut Pie", "What Is This"),
        ...t("Leftfield", "Storm 3000"), ...t("The Prodigy", "The Trick"),
      ],
      B: [
        ...t("Orbital", "The Box"), ...t("Pressure Drop", "Call to Mind"), ...t("Black Star Liner", "Anna Drome Anna Jam"),
        ...t("Bob Holroyd", "Waking the Spirits"), ...t("Ramshackle", "Eyes, Lips, Body"), ...t("Funki Porcini", "The Deep"),
        ...t("Global Communication", "Incidental Harmony"),
      ],
    },
  },
  {
    slug: "a-gusto", cat: "T08", title: "A gusto", year: null, circa: false,
    dated: "A soul compilation: its songs run from the sixties to the early eighties, so the songs alone can't tell when it was made.",
    cover: "/images/tapes/a-gusto.jpg", spine: { bg: "#f7c843", ink: "#121212" },
    sides: {
      A: [
        ...t("Marvin Gaye", "Let's Get It On"), ...t("Aretha Franklin", "I Say a Little Prayer"), ...t("Sam & Dave", "Don't Pull Your Love"),
        ...t("Martha Reeves & The Vandellas", "Jimmy Mack"), ...t("The Isley Brothers", "This Old Heart of Mine"), ...t("Percy Sledge", "Cover Me"),
        ...t("Betty Wright", "Girls Can't Do What the Guys Do"), ...t("Four Tops", "Baby I Need Your Loving"), ...t("Otis Redding", "Hard to Handle"),
        ...t("Marvin Gaye & Tammi Terrell", "You're All I Need to Get By / Good Lovin' Ain't Easy to Come By"),
      ],
      B: t("Stevie Wonder", "You Are the Sunshine of My Life", "Ribbon in the Sky", "Golden Lady", "Higher Ground",
        "Jesus Children of America", "Don't You Worry 'bout a Thing", "He's Misstra Know-It-All"),
    },
  },
  {
    slug: "n-logo", cat: "T09", title: "N.Logo", year: 1997, circa: true,
    dated: "Dated by its newest songs: Van Morrison, The Healing Game, 1997.",
    cover: "/images/tapes/n-logo.jpg", spine: { bg: "#4b2377", ink: "#9cc0ee" },
    sides: {
      A: [
        ...t("Faithless", "Reverence", "Don't Leave", "Flowerstand Man"),
        ...t("Olive", "This Time", "Safer Hands", "Killing", "Blood Red Tears", "Curious"),
        ...t("Dimitri from Paris", "Nothing to Lose", "Un Interlude"),
      ],
      B: [
        ...t("Everything but the Girl", "Before Today", "Single", "The Heart Remains a Child", "Flipside", "Mirrorball", "Good Cop Bad Cop"),
        ...t("Van Morrison", "Rough God Goes Riding", "The Piper at the Gates of Dawn", "Burning Ground", "The Healing Game"),
      ],
    },
  },
  {
    slug: "feeling-lucky", cat: "T10", title: "Feeling Lucky", year: 1995, circa: true,
    dated: "Dated by its newest songs: The Killer Barbies, Dressed to Kiss, 1995.",
    note: "It had no printed cover, only a handwritten inlay. The cover was made in 2026.",
    cover: "/images/tapes/feeling-lucky.jpg", inlay: "/images/tapes/feeling-lucky-inlay.jpg", spine: { bg: "#1f7a4a", ink: "#f3ead2" },
    sides: {
      A: [
        ...t("The Jesus and Mary Chain", "Feeling Lucky", "Save Me", "Till It Shines"), ...t("Bob Dylan", "Jokerman"),
        ...t("Flamin' Groovies", "Slow Death", "Shake Some Action", "Tallahassee Lassie"),
        ...t("The Sonics", "Psycho", "Walkin' the Dog", "Witch", "Have Love Will Travel"),
        ...t("Eric Burdon & The Animals", "To Love Somebody"),
      ],
      B: [
        ...t("The Killer Barbies", "Comic Books", "Skulls", "Kissing Cousins"), ...t("Yogur", "Kinder", "Alfombra", "La Sorbona"),
        ...t("Parkinson DC", "The Trip", "Sad Love"), ...t("Australian Blonde", "Annie's Back"),
      ],
    },
  },
  {
    slug: "psychedelic-years-1", cat: "T11", title: "The Psychedelic Years I", year: null, circa: false,
    dated: "Its title says it: songs from 1966 to 1969, so the songs can't tell when the tape was made.",
    note: "It had no printed cover, only a handwritten inlay. The cover was made in 2026.",
    cover: "/images/tapes/psychedelic-years-1.jpg", inlay: "/images/tapes/psychedelic-years-1-inlay.jpg", spine: { bg: "#3b0f5c", ink: "#f2a516" },
    sides: {
      A: [
        ...t("The Byrds", "Eight Miles High"), ...t("Jefferson Airplane", "White Rabbit"), ...t("The Turtles", "Happy Together"),
        ...t("The Association", "Along Comes Mary"), ...t("Jefferson Airplane", "Somebody to Love"), ...t("Count Five", "Psychotic Reaction"),
        ...t("The Electric Prunes", "I Had Too Much to Dream (Last Night)"), ...t("The Syndicate of Sound", "Little Girl"),
        ...t("The Blues Magoos", "(We Ain't Got) Nothin' Yet"), ...t("Spirit", "Fresh Garbage"),
      ],
      B: [
        ...t("The Chambers Brothers", "Time Has Come Today"), ...t("13th Floor Elevators", "You're Gonna Miss Me"),
        ...t("Canned Heat", "On the Road Again"), ...t("The Youngbloods", "Get Together"),
        ...t("Jefferson Airplane", "The House at Pooneil Corners"), ...t("Moby Grape", "Hey Grandma"),
        ...t("The Velvet Underground & Nico", "Venus in Furs"), ...t("Quicksilver Messenger Service", "Mona"),
      ],
    },
  },
  {
    slug: "psychedelic-years-2", cat: "T12", title: "The Psychedelic Years II & Jimi Hendrix", year: null, circa: false,
    dated: "Volume two of the 1966–69 tapes, with a side for Jimi Hendrix.",
    note: "It had no printed cover, only a handwritten inlay. The cover was made in 2026.",
    cover: "/images/tapes/psychedelic-years-2.jpg", inlay: "/images/tapes/psychedelic-years-2-inlay.jpg", spine: { bg: "#1d2f6e", ink: "#fbe9a8" },
    sides: {
      A: [
        ...t("The Youngbloods", "Darkness, Darkness"), ...t("Donovan", "Sunshine Superman"), ...t("Procol Harum", "A Whiter Shade of Pale"),
        ...t("Cream", "Strange Brew"), ...t("Eric Burdon & The Animals", "San Franciscan Nights"),
        ...t("Small Faces", "Itchycoo Park"), ...t("The Move", "Flowers in the Rain"), ...t("Tomorrow", "My White Bicycle"),
        ...t("July", "Dandelion Seeds"),
      ],
      B: [
        ...t("The Pretty Things", "S.F. Sorrow Is Born"), ...t("Cream", "Sunshine of Your Love"),
        ...t("The Jimi Hendrix Experience", "Hey Joe", "Fire", "Foxy Lady", "The Wind Cries Mary", "I Don't Live Today", "Crosstown Traffic"),
      ],
    },
  },
];

/** Shelf order: undated first (far left), then by year, then by catalogue number. */
export const TAPES_SORTED: Tape[] = [...TAPES].sort((a, b) => (a.year ?? 0) - (b.year ?? 0) || a.cat.localeCompare(b.cat));

export const getTape = (slug: string) => TAPES.find((x) => x.slug === slug);
export const tapeDate = (x: Tape) => (x.year === null ? "Undated" : `${x.circa ? "c. " : ""}${x.year}`);
export const tapeCount = (x: Tape) => x.sides.A.length + (x.sides.B?.length ?? 0);
