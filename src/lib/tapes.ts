/** The Tapes: the physical archive, before Spotify. Each entry is one cassette or one CD, as it was found. */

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
  spine: { bg: string; ink: string };
  sides: { A: TapeTrack[]; B?: TapeTrack[] };
  incomplete?: boolean;   // tracklist still being transcribed
  playlistId?: string;    // Spotify, once created
  /** Cassette (default) or compact disc. */
  format?: "tape" | "cd";
  /** For a CD that came in a set, e.g. "Disc 1 of 2". */
  disc?: string;
  /** Why it can't be on Spotify, when it can't. */
  offSpotify?: string;
  /** Part of a numbered series whose covers belong together (Puter: PU · T · ER). */
  series?: { name: string; part: number; of: number };
}

/** Parts of a series known to exist but not found yet: shown as a gap in the row. */
export const MISSING: { series: string; part: number; title: string; cover: string }[] = [];

export const isCd = (x: Tape) => x.format === "cd";
export const kind = (x: Tape) => (isCd(x) ? "CD" : "tape");

const t = (artist: string, ...titles: string[]): TapeTrack[] => titles.map((title) => ({ artist, title }));

export const TAPES: Tape[] = [
  {
    slug: "indian-vibes", playlistId: "4OZ8YRHQCsRMXLc0fWwf6M", cat: "T01", title: "Indian Vibes", year: 2002, circa: true,
    dated: "Dated by its newest songs: the Verve Remixed series, 2002.",
    cover: "/images/tapes/indian-vibes.jpg", spine: { bg: "#2fb5a6", ink: "#121212" },
    sides: { A: [
      ...t("Nina Simone", "See-Line Woman (Masters At Work Remix)"),
      ...t("Sarah Vaughan", "Summertime (UFO Remix)"),
      ...t("Billie Holiday", "Strange Fruit (Tricky Remix)"),
      ...t("Carmen McRae", "How Long Has This Been Going On? (MJ Cole Remix)"),
      ...t("Astrud Gilberto", "Who Needs Forever? (Thievery Corporation Remix)"),
      ...t("Nina Simone", "Feeling Good (Joe Claussell Remix)"),
      ...t("Shirley Horn", "Return to Paradise (Mark De Clive-Lowe Remix)"),
      ...t("Ella Fitzgerald", "Wait Till You See Him (De-Phazz Remix)"),
      ...t("Billie Holiday", "Don't Explain (Dzihan & Kamien Remix)"),
    ] },
  },
  {
    slug: "lets-jump", playlistId: "6qOvK1yRu7Gc97quEp3kPn", cat: "T02", title: "Let's Jump!", year: 1994, circa: true,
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
    slug: "despacito", playlistId: "0zwyh0Re2X5E6uuf6gSGid", cat: "T03", title: "Despacito", year: 2000, circa: true,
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
    slug: "espeso", playlistId: "2GWXpmZTUHjJJq9JmJIrqs", cat: "T04", title: "Espeso", year: 2000, circa: true,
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
    slug: "liquido", playlistId: "4ZbthV05VfSQOJudVbuWGX", cat: "T05", title: "Líquido", year: 2000, circa: true,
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
    slug: "conductor-de-cuarta", playlistId: "2NaWRs3pBdj3SO5wsnLYHH", cat: "T06", title: "Para ser conductor de cuarta", year: 1999, circa: true,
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
    slug: "kathmandu", playlistId: "7BpjhS0ePrUlQpmEV04tyx", cat: "T07", title: "Kathmandu", year: 1996, circa: true,
    dated: "Dated by its newest song: Orbital, The Box, 1996.",
    cover: "/images/tapes/kathmandu.jpg", spine: { bg: "#1d3f9e", ink: "#f6ead2" },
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
    slug: "a-gusto", playlistId: "6ReltFPzJcZSi65xlLovXU", cat: "T08", title: "A gusto", year: 1997, circa: true,
    dated: "A soul compilation, sixties to early eighties: dated from memory, around 1997.",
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
    slug: "n-logo", playlistId: "6Pzsp43uWXAwiqYGgJx8gI", cat: "T09", title: "N.Logo", year: 1997, circa: true,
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
    slug: "feeling-lucky", playlistId: "66lEWQzDteU4QyaFutB1B0", cat: "T10", title: "Feeling Lucky", year: 1995, circa: true,
    dated: "Dated by its newest songs: The Killer Barbies, Dressed to Kiss, 1995.",
    cover: "/images/tapes/feeling-lucky.jpg", spine: { bg: "#1f7a4a", ink: "#f3ead2" },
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
    slug: "psychedelic-years-1", playlistId: "4CDbe2IgP92Vl5VEqqPhwB", cat: "T11", title: "The Psychedelic Years I", year: 1993, circa: true,
    dated: "Songs from 1966 to 1969, recorded around 1993: dated from memory.",
    cover: "/images/tapes/psychedelic-years-1.jpg", spine: { bg: "#3b0f5c", ink: "#f2a516" },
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
    slug: "psychedelic-years-2", playlistId: "5mFB2qahEAgAhkH7zZ2QzW", cat: "T12", title: "The Psychedelic Years II & Jimi Hendrix", year: 1993, circa: true,
    dated: "Volume two of the 1966–69 tapes, with a side for Jimi Hendrix. Recorded around 1993: dated from memory.",
    cover: "/images/tapes/psychedelic-years-2.jpg", spine: { bg: "#1d2f6e", ink: "#fbe9a8" },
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
  {
    slug: "singles", playlistId: "2cic2TyjJ86CVXhBhZnGrw", cat: "T13", title: "Singles", year: 1994, circa: true,
    dated: "Spanish indie singles from the early nineties: dated around 1994.",
    cover: "/images/tapes/singles.jpg", spine: { bg: "#e2412b", ink: "#f6ead2" },
    sides: {
      A: [
        ...t("Los Planetas", "Pegado a ti", "Mi hermana pequeña", "El centro del cerebro", "Cada vez"),
        ...t("Eliminator Jr", "Apathy", "Come Down Softly", "Byrd", "Dumbo"),
        ...t("Usura", "Cockamamie"),
      ],
      B: [
        ...t("Usura", "Fiddler's Green", "Lovesick", "Like a Sunday", "Brainstorm"),
        ...t("Australian Blonde", "Chup Chup"), ...t("Big Crunch", "Broken Bones Broken Bottles"), ...t("Hébridas", "Alice Over"),
      ],
    },
  },
  {
    slug: "azul", playlistId: "6WCGRiZh7IBb7BmymuNqpl", cat: "T14", title: "Azul", year: 1996, circa: true,
    dated: "Dated by its newest song: Guided by Voices, The Official Ironmen Rally Song, 1996.",
    cover: "/images/tapes/azul.jpg", spine: { bg: "#1c2150", ink: "#f2e9d4" },
    sides: {
      A: [
        ...t("Van Morrison", "Perfect Fit", "Days Like This"),
        ...t("Jeff Buckley", "Last Goodbye", "Lover, You Should've Come Over"),
        ...t("Satchel", "Suffering", "Trouble Come Down"),
        ...t("Guided by Voices", "The Official Ironmen Rally Song"),
        ...t("The Lemonheads", "My Drug Buddy"), ...t("Hank", "Mundo alrededor", "Humor"),
      ],
      B: [
        ...t("Buffalo Springfield", "For What It's Worth"), ...t("Paul Weller", "Wild Wood", "Shadow of the Sun"),
        ...t("Ride", "Howard Hughes"), ...t("The Charlatans", "Just Lookin'", "Just When You're Thinkin' Things Over"),
        ...t("Shed Seven", "Speakeasy"), ...t("Dinosaur Jr.", "Get Me"), ...t("Terrorvision", "Some People Say"),
        ...t("Teenage Fanclub", "Mellow Doubt", "Some People Try to Fuck With You"),
      ],
    },
  },
  {
    slug: "funky-groove", playlistId: "6eJzSYWcHx71pvDzueyL2I", cat: "T15", title: "Funky Groove 1", year: 1993, circa: true,
    dated: "Soul jazz and organ grooves, recorded around 1993: dated from memory.",
    cover: "/images/tapes/funky-groove.jpg", spine: { bg: "#2b1a10", ink: "#f1e2c0" },
    sides: {
      A: [
        ...t("Melvin Sparks", "Texas Twister"), ...t("Grant Green", "I Don't Want Nobody to Give Me Nothing"),
        ...t("Jimmy Smith", "Root Down (And Get It)"), ...t("Lou Donaldson", "It's Your Thing"),
      ],
      B: [
        ...t("Grant Green", "The Upshot"), ...t("Leon Spencer", "Message from the Meters"), ...t("Richard \"Groove\" Holmes", "Groovin' for Mr. G"),
      ],
    },
  },
  {
    slug: "pa-que-cantes", playlistId: "5dcV8yOLs8Eli4URNehLZM", cat: "T16", title: "Pa' que cantes", year: 1997, circa: true,
    dated: "Dated by its newest songs: Brad, Interiors, and Buckshot LeFonque, Music Evolution, both 1997.",
    cover: "/images/tapes/pa-que-cantes.jpg", spine: { bg: "#3aa38f", ink: "#f4f1e6" },
    sides: {
      A: [
        ...t("The Smiths", "Unloveable", "There Is a Light That Never Goes Out"), ...t("Liz Phair", "Glory", "Never Said"),
        ...t("The House of Love", "Beatles and Stones"), ...t("Belly", "Full Moon, Empty Heart"),
        ...t("Teenage Fanclub", "Gene Clark", "Golden Glades"),
      ],
      B: [
        ...t("Brad", "The Day Brings", "I Don't Know", "Some Never Come Home", "Circle & Line"),
        ...t("Temple of the Dog", "Hunger Strike", "Call Me a Dog", "Wooden Jesus", "All Night Thing"),
        ...t("Big Star", "The Ballad of El Goodo", "Thirteen", "Give Me Another Chance"), ...t("Buckshot LeFonque", "Weary With Toil"),
      ],
    },
  },

  {
    slug: "empieza-el-xiglo", playlistId: "6PgYZVKz8MamjE0ZCiwfuD", cat: "T17", title: "Empieza el xiglo con energía", year: 2001, circa: true,
    dated: "The century in the title and its newest songs, Zero 7 and Shantel, place it at the turn of the 2000s, around 2001.",
    note: "One of the New Year tapes: Empieza el año con energía.",
    cover: "/images/tapes/empieza-el-xiglo.jpg", spine: { bg: "#bfe3cd", ink: "#c8263f" },
    sides: {
      A: [
        ...t("Kevin Yost", "If She Only Knew"), ...t("Glenn Underground", "7th & Rhodes"),
        ...t("Soul Quality Quartet", "Toda Terça Feira (Jazzanova Remix)"), ...t("Marschmellows", "Soulpower (Jazzanova Reworked)"),
        ...t("Glenn Underground", "Fly With Me", "Head of House"), ...t("Kevin Yost", "One Starry Night"),
      ],
      B: [
        ...t("Zero 7", "Distractions"), ...t("Terranova", "Chase the Blues"), ...t("A Guy Called Gerald", "Humanity"),
        ...t("Shantel", "Great Delay"), ...t("Amalgamation of Soundz", "Enchant Me"), ...t("Mr. Scruff", "Honeydew"),
        ...t("Urban Species", "Blanket"),
      ],
    },
  },

  /* ——— The CDs ——— */
  {
    slug: "simpagra", format: "cd", playlistId: "7LVTAIOQl0IhakfA9g3RYe", cat: "C01", title: "Simpagra", year: 2007, circa: false,
    dated: "Printed on the box: Simpatina 2007. The songs are the best of 2006.",
    cover: "/images/tapes/simpagra.jpg", spine: { bg: "#1f3566", ink: "#ffffff" },
    sides: { A: [
      ...t("Peter Bjorn and John", "Young Folks"), ...t("My Morning Jacket", "Wordless Chorus"), ...t("The Kooks", "Ooh La"),
      ...t("Phoenix", "Rally"), ...t("The Spinto Band", "Oh Mandy"), ...t("Josh Rouse", "His Majesty Rides"),
      ...t("The Whitest Boy Alive", "Golden Cage"), ...t("El Cuarteto de Nos", "Yendo a la casa de Damián"),
      ...t("Absentee", "We Should Never Have Children"), ...t("Arctic Monkeys", "Fake Tales of San Francisco"),
      ...t("The Strokes & Eddie Vedder", "Mercy Mercy Me (The Ecology)"), ...t("The Twilight Singers", "Bonnie Brae"),
      ...t("William Elliott Whitmore", "Dry"), ...t("Animal Liberation Orchestra", "Pobrecito"), ...t("Fat Freddy's Drop", "Flashback"),
      ...t("Nightmares on Wax", "You Wish"), ...t("Junior Boys", "Double Shadow"), ...t("Booka Shade", "Night Falls"),
      ...t("Daft Punk", "Television Rules the Nation (Live)"),
    ] },
  },
  {
    slug: "recopilacion-2005", format: "cd", playlistId: "5zZjoV9lmKZGvV3xxE8UFG", cat: "C02", title: "Recopilación 2005", year: 2005, circa: false,
    dated: "Printed on the sleeve: 2005.",
    cover: "/images/tapes/recopilacion-2005.jpg", spine: { bg: "#8cc152", ink: "#1e3b16" },
    sides: { A: [
      ...t("Kings of Convenience", "Misread"), ...t("The Long Winters", "When I Pretend to Fall"),
      ...t("The Roots & Cody ChesnuTT", "Seed 2.0"), ...t("Kings of Leon", "Taper Jean Girl"), ...t("Mark Lanegan", "Wedding Dress"),
      ...t("Kings of Leon", "Milk"), ...t("Wolfman & Peter Doherty", "For Lovers"), ...t("Eva", "Moon River"),
      ...t("Feist", "One Evening"), ...t("Julieta Venegas", "Lento"), ...t("Alexkid", "Love We Have"),
      ...t("Magnus", "Hunter/Collector"), ...t("Deep Dish", "Flashdance"), ...t("Mylo", "Drop the Pressure"),
      ...t("Lazy Boy", "Police Dogs Bonfire"), ...t("Erlend Øye", "There Is a Light That Never Goes Out"),
    ] },
  },
  {
    slug: "one-label-no-records", format: "cd", playlistId: "3tCnLXJH561R3aOeGC3Vy5", disc: "Disc 1 of 2", cat: "C03", title: "One Label No Records", year: 2005, circa: true,
    dated: "Dated by its newest songs: Tiga, Ada and Kasabian, 2004 and 2005. Disc 2 is still to be found.",
    cover: "/images/tapes/one-label-no-records.jpg", spine: { bg: "#151515", ink: "#f4f1e6" }, incomplete: true,
    sides: { A: [
      ...t("2raumwohnung", "Sexy Girl (Tobi Neumann Meeting the Girls Remix)"), ...t("Erlend Øye", "The Black Keys Work"), ...t("Codec & Flexor", "Time Has Changed"),
      ...t("Tiga", "Pleasure from the Bass"), ...t("Scissor Sisters vs Tiga", "Comfortably Numb"),
      ...t("Alter Ego", "Rocker (Blackstrobe Remix)"), ...t("Ada", "Lifedriver", "Each and Everyone"),
      ...t("Mylo", "Drop the Pressure"), ...t("Kasabian", "Reason Is Treason", "Processed Beats"),
    ] },
  },
  {
    slug: "superanin", format: "cd", playlistId: "0ou84bw0vVK3wjfqpfw2jw", cat: "C04", title: "Superañín", year: 2005, circa: true,
    dated: "Dated by its newest songs: Black Rebel Motorcycle Club, Antony and the Johnsons and Kings of Tomorrow, all 2005.",
    cover: "/images/tapes/superanin.jpg", spine: { bg: "#f6d90f", ink: "#141414" },
    sides: { A: [
      ...t("Black Rebel Motorcycle Club", "Shuffle Your Feet"), ...t("Jack Johnson", "Never Know"), ...t("Ben Lee", "Catch My Disease"),
      ...t("Sidonie", "Bohème"), ...t("Tahiti 80", "Big Day"), ...t("Josh Rouse", "Love Vibration"),
      ...t("Nick Cave & The Bad Seeds", "Breathless"), ...t("Wilco", "Handshake Drugs"),
      ...t("Black Rebel Motorcycle Club", "Weight of the World"), ...t("Antony and the Johnsons", "Fistful of Love"),
      ...t("Celofunk", "Whole Lotta Love"), ...t("Big Boss Man", "Complicated Lady"),
      ...t("Facto Delafé y las Flores Azules", "Mar el poder del mar"), ...t("Camille", "Ta douleur"),
      ...t("Jamie Lidell", "A Little Bit More"), ...t("Kings of Tomorrow", "Thru"),
      ...t("Tiga", "You Gonna Want Me", "Louder Than a Bomb"), ...t("Students from 3rd Grade", "Pé na estrada"),
    ] },
  },
  {
    slug: "puter-3", format: "cd", playlistId: "1TzRsNjInxH21ZKQMPDoWc", series: { name: "Puter", part: 3, of: 3 }, cat: "C05", title: "Puter 3", year: 2002, circa: true,
    dated: "Dated by its newest songs: DJ Gregory and Alex Gopher, 2002.",
    cover: "/images/tapes/puter-3.jpg", spine: { bg: "#f4f1e6", ink: "#141414" },
    sides: { A: [
      ...t("Fatboy Slim", "Satisfaction Skank"), ...t("Silicone Soul", "Chic-O-Laa"), ...t("DJ Gregory", "Tropical Soundclash"),
      ...t("De La Soul", "All Good? (MJ Cole Remix)"), ...t("Alex Gopher & Demon", "Use Me"), ...t("Alex Gopher", "The Shell"),
      ...t("Alexkid", "Strawberry Lane"), ...t("Losoul", "Overland"), ...t("Girls on Top", "I Wanna Dance with Numbers"),
      ...t("Dove", "I'll Be Loving You"),
    ] },
  },
  {
    slug: "full-equipe", format: "cd", playlistId: "7zFZdJN7761rpfUhjP6Rcg", cat: "C06", title: "Full Equipe", year: 2003, circa: true,
    dated: "Dated by its newest song: Luomo, The Present Lover, 2003.",
    cover: "/images/tapes/full-equipe.jpg", spine: { bg: "#c8282e", ink: "#f4f1e6" },
    sides: { A: [
      ...t("Kruder & Dorfmeister", "Crack Commando (The A-Team)"), ...t("Luomo", "Diskonize Me"), ...t("Crazy Penis", "Omega Man"),
      ...t("Madonna", "Nothing Really Matters (Kruder & Dorfmeister Remix)"), ...t("Kruder & Dorfmeister", "Aquarius"), ...t("Baby Mammoth", "Ebb & Flow"),
      ...t("Kings of Convenience", "The Weight of My Words (Four Tet Remix)"), ...t("Beth Orton", "Carmella (Four Tet Remix)"),
    ] },
  },
  {
    slug: "puter-2", format: "cd", playlistId: "5dnyNqWDkQ7SIQwLz84ZGs", series: { name: "Puter", part: 2, of: 3 }, cat: "C07", title: "Puter 2", year: 2001, circa: true,
    dated: "Dated by its newest songs: Groove Armada and Safri Duo, 2001.",
    cover: "/images/tapes/puter-2.jpg", spine: { bg: "#f4f1e6", ink: "#141414" },
    sides: { A: [
      ...t("4hero", "Starchaser (Masters at Work Remix)"),
      ...t("Groove Armada", "My Friend (Peter Kruder vs Madrid de los Austrias Remix)"), ...t("Thievery Corporation", "Lebanese Blonde"),
      ...t("YBU vs Rae & Christian", "Soul Magic"), ...t("Nightmares on Wax", "You Are Not Alone", "Finer (Alex Gopher Remix)"),
      ...t("Sugababes", "Overload (Capoeira Twins Remix)"), ...t("Safri Duo", "Baya Baya"), ...t("Freedom Satellite", "Soul Samba"),
      ...t("Madrid de los Austrias", "Viva la Evolution"),
    ] },
  },
  {
    slug: "puter-1", format: "cd", series: { name: "Puter", part: 1, of: 3 }, cat: "C08", title: "Puter 1", year: 2002, circa: true,
    dated: "Dated by its one record: 2 Many DJ's, As Heard on Radio Soulwax Pt. 2, 2002.",
    cover: "/images/tapes/puter-1.jpg", spine: { bg: "#f4f1e6", ink: "#141414" },
    offSpotify: "This one is a DJ mix that was never released on Spotify.",
    sides: { A: [...t("2 Many DJ's", "As Heard on Radio Soulwax Pt. 2", "The Charlatans vs Michael Jackson")] },
  },
  {
    slug: "empieza-el-ano-2002", playlistId: "3Csq62zuR3jJry4jJdX5t4", format: "cd", cat: "C09", title: "Empieza el año con energía 2002", year: 2002, circa: false,
    dated: "Printed on the sleeve and written on the disc: 2002. The songs are the best of 2001.",
    note: "One of the New Year CDs: Empieza el año con energía.",
    cover: "/images/tapes/empieza-el-ano-2002.jpg", spine: { bg: "#ededeb", ink: "#3c3c3c" },
    sides: { A: [
      ...t("The Charlatans", "A Man Needs to Be Told"), ...t("Super Furry Animals", "Juxtapozed with U"), ...t("Télépopmusik", "Breathe"),
      ...t("GusGus", "Very Important People"), ...t("Sade", "By Your Side (Ben Watt Remix)"), ...t("4hero", "Star Chasers"),
      ...t("The Beta Band", "Squares"), ...t("Rae & Christian", "Salvation"), ...t("Zero 7", "In the Waiting Line"),
      ...t("GusGus", "Earl Grey"), ...t("Losoul", "Taste Not Waste"),
    ] },
  },
  {
    slug: "empieza-el-ano-2004", playlistId: "5RuUnpp6AZOmgZcba8bnpA", format: "cd", cat: "C10", title: "Empieza el año con energía 2004", year: 2004, circa: true,
    dated: "No year on the sleeve. Its newest songs, The White Stripes and Kings of Leon, are from 2003: made to start 2004.",
    note: "One of the New Year CDs: Empieza el año con energía.",
    cover: "/images/tapes/empieza-el-ano-2004.jpg", spine: { bg: "#1d1c1e", ink: "#f4f1e6" },
    sides: { A: [
      ...t("Mala Rodríguez", "Como el ruido del mar", "Lo fácil cae ligero"), ...t("Beth Orton", "Carmella (Four Tet Remix)"),
      ...t("J Walk", "Soul Vibration"), ...t("The White Stripes", "In the Cold, Cold Night"), ...t("Kings of Leon", "Molly's Chambers"),
      ...t("Audio Bullys", "I Go to Your House"), ...t("Luomo", "The Present Lover"), ...t("Ricardo Villalobos", "Waiworinao"),
      ...t("Kings of Tomorrow", "Vibes"), ...t("Marques Wyatt", "Departure"), ...t("Alexkid", "Jazz Course"),
      ...t("The White Stripes", "Seven Nation Army (Il Niño Remix)"),
    ] },
  },
  {
    slug: "vol-2004", playlistId: "6gXAss4FvAMHDY5F7vJuVn", format: "cd", cat: "C11", title: "Simpático Records Vol 2004", year: 2004, circa: false,
    dated: "Printed on the cover: Vol 2004.",
    cover: "/images/tapes/vol-2004.jpg", spine: { bg: "#d4e6f0", ink: "#141414" },
    sides: { A: [
      ...t("Deodato", "Also Sprach Zarathustra"), ...t("Lalo Schifrin", "Jim on the Move"), ...t("La Lupe", "Fever"),
      ...t("José Feliciano", "(I Can't Get No) Satisfaction"), ...t("Willie Hutch", "Brother's Gonna Work It Out"), ...t("Sly & The Family Stone", "Family Affair"),
      ...t("The Jackson 5", "ABC"), ...t("Beyoncé vs Sly & The Family Stone", "Crazy in Love"), ...t("Sade", "By Your Side (The Neptunes Remix)"),
      ...t("The Jackson 5", "Get It Together (4hero Remix)"), ...t("OutKast", "Hey Ya!"), ...t("Erykah Badu", "A Boodoo Thang"),
      ...t("Willie Bobo", "Spanish Grease"), ...t("Ella Fitzgerald", "Slap That Bass"), ...t("Yonderboy", "Cantaloupe Island"),
    ] },
  },
  {
    slug: "32", playlistId: "2wkLoNm3jXBTE1eiLSjJNO", format: "cd", cat: "C12", title: "32", year: 2002, circa: true,
    dated: "Dated by its newest songs: Cornershop, Handcream for a Generation, 2002.",
    note: "A birthday CD: thirty-two.",
    cover: "/images/tapes/32.jpg", spine: { bg: "#141213", ink: "#f2c6d1" },
    sides: { A: [
      ...t("Cornershop", "Music Plus 1"), ...t("Étienne de Crécy", "Am I Wrong", "Scratched"), ...t("Röyksopp", "Poor Leno"),
      ...t("Cornershop", "Slip the Drummer One"), ...t("Dimitri From Paris", "Groove EP", "Brazil Over Zurich"),
      ...t("Kings of Tomorrow", "Finally"), ...t("Silicone Soul", "Right On!"), ...t("Circulation", "Turquoise"),
      ...t("Green Velvet", "La La Land"), ...t("Fischerspooner", "Emerge"), ...t("Beige", "Knights of the Jaguar"),
    ] },
  },
  {
    slug: "35-no-son-nada", playlistId: "6dgv9MDqcdLrlvx87UEs1l", format: "cd", cat: "C13", title: "35 no son nada", year: 2005, circa: true,
    dated: "Dated by its newest song: LCD Soundsystem, Too Much Love, 2005.",
    note: "A birthday CD: thirty-five is nothing.",
    cover: "/images/tapes/35-no-son-nada.jpg", spine: { bg: "#f2f1ec", ink: "#141414" },
    sides: { A: [
      ...t("Ben Lee", "Catch My Disease"), ...t("Jack Johnson", "Never Know"), ...t("Wilco", "Handshake Drugs"),
      ...t("Donavon Frankenreiter", "It Don't Matter"), ...t("Jack Johnson", "Gone"), ...t("Josele Santiago", "Olé papá"),
      ...t("Jack Johnson", "Flake"), ...t("Sia", "Breathe Me"), ...t("Codec & Flexor", "She"), ...t("Kasabian", "Processed Beats"),
      ...t("LCD Soundsystem", "Too Much Love"), ...t("Le Tigre", "Deceptacon"), ...t("Ada", "Each and Every One"),
    ] },
  },
];

/** Shelf order: undated first (far left), then by year, then by catalogue number. */
/** A series sits together, at the year of its earliest part, in part order. */
const groupYear = (x: Tape) =>
  x.series ? Math.min(...TAPES.filter((y) => y.series?.name === x.series!.name).map((y) => y.year ?? 0)) : (x.year ?? 0);
const groupKey = (x: Tape) => (x.series ? `${x.series.name}` : x.cat);
export const TAPES_SORTED: Tape[] = [...TAPES].sort((a, b) =>
  groupYear(a) - groupYear(b) || groupKey(a).localeCompare(groupKey(b)) || (a.series?.part ?? 0) - (b.series?.part ?? 0));

export const getTape = (slug: string) => TAPES.find((x) => x.slug === slug);
export const tapeDate = (x: Tape) => (x.year === null ? "Undated" : `${x.circa ? "c. " : ""}${x.year}`);
export const tapeCount = (x: Tape) => x.sides.A.length + (x.sides.B?.length ?? 0);
