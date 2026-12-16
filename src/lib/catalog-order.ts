// Display-only ordering metadata. Keys are stable title/year pairs; catalog IDs remain untouched.
export const PHASE_ORDER: string[][] = [
  ["Iron Man|2008", "The Incredible Hulk|2008", "Iron Man 2|2010", "Thor|2011", "Captain America The First Avenger|2011", "The Avengers|2012"],
  ["Iron Man 3|2013", "All Hail the King|2014", "Thor The Dark World|2013", "Captain America The Winter Soldier|2014", "Guardians of the Galaxy|2014", "Avengers Age of Ultron|2015", "Ant-Man|2015"],
  ["Captain America Civil War|2016", "Doctor Strange|2016", "Guardians of the Galaxy Vol 2|2017", "Spider-Man Homecoming|2017", "Thor Ragnarok|2017", "Black Panther|2018", "Avengers Infinity War|2018", "Ant-Man and the Wasp|2018", "Captain Marvel|2019", "Avengers Endgame|2019", "Spider-Man Far From Home|2019"],
  [
    "WandaVision|2021", "The Falcon and the Winter Soldier|2021", "Black Widow|2021", "Loki Season 1|2021", "What If...? Season 1|2021",
    "Shang-Chi and the Legend of the Ten Rings|2021", "Eternals|2021", "Hawkeye|2021",
    "Spider-Man|2002", "Spider-Man 2|2004", "Spider-Man 3|2007", "The Amazing Spider-Man|2012", "The Amazing Spider-Man 2|2014",
    "Venom|2018", "Venom Let There Be Carnage|2021", "Spider-Man No Way Home|2021", "Venom The Last Dance|2024",
    "Moon Knight|2022", "Doctor Strange in the Multiverse of Madness|2022", "Ms Marvel|2022", "Thor Love and Thunder|2022",
    "Werewolf by Night|2022", "She-Hulk Attorney at Law|2022", "Black Panther Wakanda Forever|2022", "The Guardians of the Galaxy Holiday Special|2022",
  ],
  [
    "Ant-Man and the Wasp Quantumania|2023", "Guardians of the Galaxy Vol 3|2023", "Secret Invasion|2023", "Loki Season 2|2023",
    "What If...? Season 2|2023", "The Marvels|2023", "Echo|2024",
    "X-Men|2000", "X2|2003", "X-Men The Last Stand|2006", "X-Men Origins Wolverine|2009", "X-Men First Class|2011",
    "The Wolverine|2013", "X-Men Days of Future Past|2014", "Deadpool|2016", "X-Men Apocalypse|2016", "Logan|2017",
    "Deadpool 2|2018", "Dark Phoenix|2019", "The New Mutants|2020",
    "Blade|1998", "Daredevil|2003", "Elektra|2005", "Fantastic Four|2005", "Deadpool & Wolverine|2024",
    "Agatha All Along|2024", "What If...? Season 3|2024", "Captain America Brave New World|2025",
    "Daredevil Season 1|2015", "Daredevil Season 2|2016", "The Defenders|2017", "Daredevil Season 3|2018",
    "Daredevil Born Again Season 1|2025", "Thunderbolts*|2025", "Ironheart|2025",
  ],
  [
    "Fantastic Four First Steps|2025", "Wonder Man|2026", "Daredevil Born Again Season 2|2026", "The Punisher One Last Kill|2026",
    "Spider-Man Brand New Day|2026", "VisionQuest|2026", "Avengers Doomsday|2026", "Avengers Secret Wars|2027",
  ],
];

export const EXTRA_SECTION_ORDER = ["s6", "s7", "s8", "s11", "s9", "s10"];

export const EXTRA_GROUP_ORDER: Record<string, string[]> = {
  "s6": ["Morbius|2022", "Madame Web|2024", "Kraven the Hunter|2024"],
  "s7": ["Blade II|2002", "Hulk|2003", "Blade Trinity|2004", "Punisher|2004", "Fantastic Four Rise of the Silver Surfer|2007", "Ghost Rider|2007", "Ghost Rider Spirit of Vengeance|2011", "Fantastic Four|2015"],
  "s8": ["Jessica Jones Season 1|2015", "Luke Cage Season 1|2016", "Iron Fist Season 1|2017", "The Punisher Season 1|2017", "Jessica Jones Season 2|2018", "Luke Cage Season 2|2018", "Iron Fist Season 2|2018", "The Punisher Season 2|2019", "Jessica Jones Season 3|2019"],
  "s11": ["Agents of S.H.I.E.L.D.|2013", "Agent Carter Series|2015", "Inhumans|2017"],
  "s9": ["The Consultant|2011", "A Funny Thing Happened on the Way to Thor's Hammer|2011", "Item 47|2012", "Agent Carter|2013"],
  "s10": ["Spider-Man Into the Spider-Verse|2018", "Spider-Man Across the Spider-Verse|2023"],
};

export const MOVED_EXTRA_KEYS = new Set([
  "All Hail the King|2014", "Venom The Last Dance|2024", "Blade|1998", "Daredevil|2003", "Elektra|2005",
  "Fantastic Four|2005", "Daredevil Season 1|2015", "Daredevil Season 2|2016", "The Defenders|2017", "Daredevil Season 3|2018",
]);

export const RELEASE_MONTHS: Record<string, string> = {
  "Iron Man|2008": "2008-05", "The Incredible Hulk|2008": "2008-06", "Iron Man 2|2010": "2010-05",
  "Thor|2011": "2011-05", "Captain America The First Avenger|2011": "2011-07", "The Avengers|2012": "2012-05",
  "Iron Man 3|2013": "2013-05", "All Hail the King|2014": "2014-02", "Thor The Dark World|2013": "2013-11",
  "Captain America The Winter Soldier|2014": "2014-04", "Guardians of the Galaxy|2014": "2014-08", "Avengers Age of Ultron|2015": "2015-05",
  "Ant-Man|2015": "2015-07", "Captain America Civil War|2016": "2016-05", "Doctor Strange|2016": "2016-11",
  "Guardians of the Galaxy Vol 2|2017": "2017-05", "Spider-Man Homecoming|2017": "2017-07", "Thor Ragnarok|2017": "2017-11",
  "Black Panther|2018": "2018-02", "Avengers Infinity War|2018": "2018-04", "Ant-Man and the Wasp|2018": "2018-07",
  "Captain Marvel|2019": "2019-03", "Avengers Endgame|2019": "2019-04", "Spider-Man Far From Home|2019": "2019-07",
  "WandaVision|2021": "2021-01", "The Falcon and the Winter Soldier|2021": "2021-03", "Loki Season 1|2021": "2021-06",
  "Black Widow|2021": "2021-07", "What If...? Season 1|2021": "2021-08", "Shang-Chi and the Legend of the Ten Rings|2021": "2021-09",
  "Venom Let There Be Carnage|2021": "2021-10", "Eternals|2021": "2021-11", "Hawkeye|2021": "2021-11",
  "Spider-Man No Way Home|2021": "2021-12", "Moon Knight|2022": "2022-03", "Doctor Strange in the Multiverse of Madness|2022": "2022-05",
  "Ms Marvel|2022": "2022-06", "Thor Love and Thunder|2022": "2022-07", "She-Hulk Attorney at Law|2022": "2022-08",
  "Werewolf by Night|2022": "2022-10", "Black Panther Wakanda Forever|2022": "2022-11", "The Guardians of the Galaxy Holiday Special|2022": "2022-11",
  "Ant-Man and the Wasp Quantumania|2023": "2023-02", "Guardians of the Galaxy Vol 3|2023": "2023-05", "Secret Invasion|2023": "2023-06",
  "Loki Season 2|2023": "2023-10", "The Marvels|2023": "2023-11", "What If...? Season 2|2023": "2023-12", "Echo|2024": "2024-01",
  "Deadpool & Wolverine|2024": "2024-07", "Agatha All Along|2024": "2024-09", "Venom The Last Dance|2024": "2024-10",
  "What If...? Season 3|2024": "2024-12", "Captain America Brave New World|2025": "2025-02", "Daredevil Born Again Season 1|2025": "2025-03",
  "Thunderbolts*|2025": "2025-05", "Ironheart|2025": "2025-06", "Fantastic Four First Steps|2025": "2025-07",
  "Wonder Man|2026": "2026-01", "Daredevil Born Again Season 2|2026": "2026-03", "The Punisher One Last Kill|2026": "2026-06",
  "Spider-Man Brand New Day|2026": "2026-07", "VisionQuest|2026": "2026-10", "Avengers Doomsday|2026": "2026-12", "Avengers Secret Wars|2027": "2027-12",
  "Spider-Man|2002": "2002-05", "Spider-Man 2|2004": "2004-06", "Spider-Man 3|2007": "2007-05",
  "The Amazing Spider-Man|2012": "2012-07", "The Amazing Spider-Man 2|2014": "2014-05", "Venom|2018": "2018-10",
  "X-Men|2000": "2000-07", "X2|2003": "2003-05", "X-Men The Last Stand|2006": "2006-05", "X-Men Origins Wolverine|2009": "2009-05",
  "X-Men First Class|2011": "2011-06", "The Wolverine|2013": "2013-07", "X-Men Days of Future Past|2014": "2014-05",
  "Deadpool|2016": "2016-02", "X-Men Apocalypse|2016": "2016-05", "Logan|2017": "2017-03", "Deadpool 2|2018": "2018-05",
  "Dark Phoenix|2019": "2019-06", "The New Mutants|2020": "2020-08", "Blade|1998": "1998-08", "Daredevil|2003": "2003-02",
  "Elektra|2005": "2005-01", "Fantastic Four|2005": "2005-07", "Daredevil Season 1|2015": "2015-04",
  "Daredevil Season 2|2016": "2016-03", "The Defenders|2017": "2017-08", "Daredevil Season 3|2018": "2018-10",
};