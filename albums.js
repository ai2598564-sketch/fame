// Everything you are likely to change lives in this file.
//
// title     The album name, as it is on YouTube Music.
// board     The section of the "fame r" Pinterest board it is paired with.
// playlist  The part after "list=" in the playlist's YouTube Music link.
// text      The short note beside the sleeve.
// image     A picture for the sleeve, such as "images/wedding.jpg". Leave "" for the drawn cover.
// art       Which drawn cover to use (see art.js).
// bg, ink   Background and text colour of the band.  label  Colour of the record's label.
// songs     [song, artist], in playlist order.
//
// To pair a board with a different album, swap title, playlist and songs between two entries.

const ALBUMS = [
  {
    id: "before-i-go", title: "Before I go", board: "The group days", playlist: "PLZnf_KPsg8tA",
    art: "group", image: "", bg: "#2b35c4", ink: "#ffffff", label: "#f7b1cb",
    text: "Where it starts. Matching hoops, big hair and voices stacked in harmony, before anyone knew the names apart.",
    songs: [
      ["Encore", "Cheryl Lynn"],
      ["My Boo (Hitman's Club Mix)", "Ghost Town DJs"],
      ["Honey", "Mariah Carey"],
      ["Weak", "SWV"],
      ["Flaws and All", "Beyoncé"],
      ["Before I Let Go (Homecoming Live)", "Beyoncé"],
      ["You Can't Stop The Rain", "Loose Ends"],
      ["Babybird", "Chloe x Halle"],
      ["Like a Tattoo", "Sade"],
      ["Green Eyes", "Erykah Badu"],
      ["Ease Your Mind", "Rochelle Jordan"],
      ["On Your Mind", "FKA twigs & Lil Yachty"],
      ["LOYALTY.", "Kendrick Lamar feat. Rihanna"],
      ["borderline", "Ariana Grande feat. Missy Elliott"],
      ["DISRESPECTFUL", "Doja Cat"],
      ["Cat in the Hat", "cupcakKe"],
      ["Swamp Bitches", "Doechii & Rico Nasty"],
      ["Q.U.E.E.N.", "Janelle Monáe feat. Erykah Badu"]
    ]
  },
  {
    id: "best-of-my-love", title: "Best of my love", board: "70s and 80s looks with fame", playlist: "PLWwbcY7OCpOI",
    art: "beads", image: "", bg: "#3a1238", ink: "#ffe9d6", label: "#f26a0a",
    text: "Dressed for the back row and the mirror ball. Beaded collars, braids with gold in them, and a new silhouette every night.",
    songs: [
      ["I'm Coming Out", "Diana Ross"],
      ["Got to Be Real", "Cheryl Lynn"],
      ["Best of My Love", "The Emotions"],
      ["What Cha' Gonna Do for Me", "Chaka Khan"],
      ["Forget Me Nots", "Patrice Rushen"],
      ["Square Biz", "Teena Marie"],
      ["Greedy", "Ariana Grande"],
      ["Ring My Bell", "Anita Ward"],
      ["Love To Love You Baby", "Donna Summer"],
      ["Last Dance", "Donna Summer"]
    ]
  },
  {
    id: "sweet-love", title: "Sweet love", board: "My life outside fame (70s)", playlist: "PLP8LYgki4cFY",
    art: "garden", image: "", bg: "#f7b1cb", ink: "#3a1238", label: "#2f7d4f",
    text: "The cameras are gone. Stone steps, flowerpots, a pink cotton dress and the sea at the end of the garden.",
    songs: [
      ["Mad", "Solange feat. Lil Wayne"],
      ["Ooo La La La", "Teena Marie"],
      ["MORNING DEW (DONK)", "Beyoncé"],
      ["needy", "Ariana Grande"],
      ["Freak", "Doja Cat"],
      ["King of Sorrow", "Sade"],
      ["Blow", "Beyoncé"],
      ["Freak Like Me", "Adina Howard"],
      ["Sweet Love", "Anita Baker"],
      ["Love On The Brain", "Rihanna"],
      ["Let's Do it Again", "TLC"],
      ["James Joint (Extended)", "Rihanna & James Fauntleroy"],
      ["Partition", "Beyoncé"],
      ["party 4 u", "Charli xcx"]
    ]
  },
  {
    id: "honeymoon-ep", title: "Honeymoon EP", board: "Wedding", playlist: "PLEIm5NF_VFZM",
    art: "chandelier", image: "", bg: "#7a1f2b", ink: "#fff0d2", label: "#f0c368",
    text: "One room, every chandelier lit. Three songs: one for the aisle, one for the toast and one for the last dance.",
    songs: [
      ["Honeymoon Avenue", "Ariana Grande"],
      ["Cuz I Love You", "Lizzo"],
      ["Play Dead (Tim Simenon 7\" Remix)", "Björk & David Arnold"]
    ]
  },
  {
    id: "les-fleurs", title: "Les Fleurs", board: "Baby", playlist: "PLQmFmdZjuFk0",
    art: "mobile", image: "", bg: "#a9d3ee", ink: "#1d2560", label: "#ffffff",
    text: "The tender one. Frilled socks and bath time, and a record that opens with a lullaby.",
    songs: [
      ["Lullabye", "Ravyn Lenae"],
      ["Angel", "Madonna"],
      ["Strawberry Bounce", "Janet Jackson"],
      ["Ooo Baby Baby", "Ella Fitzgerald"],
      ["I Get High (On Your Memory)", "Freda Payne"],
      ["Strawberry Blond", "Mitski"],
      ["Venus as a Boy", "Björk"],
      ["Saving All My Love for You", "Whitney Houston"],
      ["My All", "Mariah Carey"],
      ["Les Fleurs", "Minnie Riperton"],
      ["Berghain", "ROSALÍA, Björk & Yves Tumor"],
      ["Time To Say Goodbye", "Sarah Brightman & Andrea Bocelli"],
      ["Play Dead", "Björk"],
      ["Play Dead (Tim Simenon Orchestral Mix)", "Björk"]
    ]
  },
  {
    id: "honey", title: "Honey", board: "90s", playlist: "PLXsZjLszFHZg",
    art: "dress", image: "", bg: "#f26a0a", ink: "#2a0f2c", label: "#b9abe2",
    text: "The return. An orange dress, a white runway, and ruffles that arrive a full second later.",
    songs: [
      ["My Boo (Hitman's Club Mix)", "Ghost Town DJs"],
      ["Weak", "SWV"],
      ["Luxurious", "Gwen Stefani"],
      ["Before I Let Go (Homecoming Live)", "Beyoncé"],
      ["Before I Let Go", "Maze"],
      ["Honey", "Mariah Carey"],
      ["You Can't Stop The Rain", "Loose Ends"],
      ["Get You", "Daniel Caesar feat. Kali Uchis"],
      ["My Prerogative", "Bobby Brown"],
      ["BODYGUARD", "Beyoncé"],
      ["If You Had My Love", "Jennifer Lopez"],
      ["borderline", "Ariana Grande feat. Missy Elliott"]
    ]
  }
];

// The other playlists, shown as loose records near the bottom.
const MORE = [
  { title: "Midnight on Venus", playlist: "PLPsf6-1UKSyY", count: 16, label: "#2b35c4", ink: "#ffffff" },
  { title: "World Wide Woman", playlist: "PLbLeJ8z73pZk", count: 14, label: "#f26a0a", ink: "#2a0f2c" },
  { title: "1 Thing", playlist: "PLdU5J8q6qGYw", count: 12, label: "#f7b1cb", ink: "#2a0f2c" },
  { title: "promiscuous girl", playlist: "PLQuOkcJNdcRQ", count: 12, label: "#c22a55", ink: "#ffffff" },
  { title: "body", playlist: "PLfVguA3AQ53w", count: 25, label: "#7a1f2b", ink: "#ffffff" },
  { title: "the big big beat", playlist: "PLXpucaeK_ymI", count: 10, label: "#a9d3ee", ink: "#2a0f2c" },
  { title: "LOUD and GAY", playlist: "PLKXo-Tu3-SuI", count: 53, label: "#ffd24d", ink: "#2a0f2c" }
];
