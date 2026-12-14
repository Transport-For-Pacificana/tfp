// ============================================================
//  EDIT THIS FILE to update the whole website.
//  Anything marked "placeholder" is made up: replace it.
// ============================================================

const SITE = {
  hero: {
    headline: "Getting around Pacificana.",
    sub: "Transport for Pacificana runs the metro, light rail, buses and regional rail that connect the city."
  },

  server: { version: "1.20.1" },
  discord: { invite: "https://discord.gg/bJqcuM84jG", code: "bJqcuM84jG" },

  // Shown in the yellow bar at the top of the page. Set show to false to hide it.
  notice: { show: false, text: "" },

  // The ways to get around. color is the circle color, letter is what's written in it.
  // The descriptions are placeholders: replace them with how your services really work.
  modes: [
    { id: "metro", name: "Metro", letter: "M", color: "#3c44aa", textColor: "#ffffff", text: "The metro is not open yet. Check back here for news when it is." },
    { id: "light-rail", name: "Light Rail", letter: "L", color: "#3ab3da", textColor: "#0f1e44", text: "Light rail services A, B, C, D, F and G run on the Bridgeport, Crownsburg, Embarcadero and Georgetown Lines, linking Pacific Central, Union Station, Belasco City, Redsburgh and the airport.", photo: "light-rail.jpg", photoAlt: "A light rail train waiting at a night platform at Junction Rd, its sign reading Centralia Commons." },
    { id: "bus", name: "Bus", letter: "B", color: "#f5a300", textColor: "#0f1e44", text: "Local routes 1, 2 and 3 and the express route 99X serve Pacific Transit Center, the airport and the neighbourhoods around the light rail." },
    { id: "regional", name: "Regional Rail", letter: "R", color: "#8932b8", textColor: "#ffffff", text: "Pacific Express Rail runs the Centralia Line and the Malibou Line from Pacific Central, out to the edges of Pacificana.", link: "regional.html", linkLabel: "About Pacific Express Rail" }
  ],

  // Network map. Save your map image in the repo (for example as map.png) and set image to its name.
  // Leave image as "" to show "coming soon".
  map: {
    image: "map.png",
    alt: "Network map. Light rail: Bridgeport Lines (orange) C and D, Crownsburg Lines (blue) A and B, Embarcadero Lines (red) F, Georgetown Lines (green) G. Bus routes 1, 2, 3 and 99X are shown in teal."
  },

  // Routes used by the trip planner. Each line lists its stops in order, from one end to the other.
  // A stop with the same name on two lines is where riders can change.
  // sample: true shows a note that these routes are examples. Set it to false (or delete it)
  // once these are your real lines.
  network: {
    sample: false,
    lines: [
      { id: "a", letter: "A", mode: "light-rail", name: "A Service", color: "#3c44aa", stops: ["Crownsburg", "Hampshire", "Curvetown", "Metropolis", "Union Station", "Belasco City", "Fieldview", "Redtown", "Redlands", "15th Ave", "Redsburgh"] },
      { id: "b", letter: "B", mode: "light-rail", name: "B Service", color: "#3c44aa", stops: ["Crownsburg", "Hampshire", "Curvetown", "Metropolis", "Union Station", "Belasco City", "Dorchester Heights", "Centralia Commons", "Station Square", "Norwood Blvd", "Pacific Central", "Redwood Bay"] },
      { id: "c", letter: "C", mode: "light-rail", name: "C Service", color: "#f9801d", stops: ["Bridgeport", "Hampshire", "Curvetown", "Metropolis", "Union Station", "Belasco City", "Fieldview", "Redtown", "Redlands", "Station 17", "25th Street", "Queens"] },
      { id: "d", letter: "D", mode: "light-rail", name: "D Service", color: "#f9801d", stops: ["Bridgeport", "Hampshire", "Curvetown", "Metropolis", "Union Station", "Belasco City", "Square Plaza", "Metrotech", "50th Street"] },
      { id: "f", letter: "F", mode: "light-rail", name: "F Service", color: "#b02e26", stops: ["Embarcadero", "Pacific Central", "Norwood Blvd", "Station Square", "Centralia Commons", "Dorchester Heights", "Belasco City", "Fieldview", "Redtown", "Redlands", "Junction Rd", "Penn Ave", "Bronx Ave", "I-10", "Del Mar", "Civic Plaza", "Los Cincos Palmas", "Redsburgh", "Station 17", "Riverside"] },
      { id: "g", letter: "G", mode: "light-rail", name: "G Service", color: "#80c71f", stops: ["Georgetown", "Riverbanks", "Union Bayside", "Community Gardens", "Lloydstown", "Civic Banks", "Redsburgh", "15th Ave", "Redlands", "Redtown", "Fieldview", "Belasco City", "Union Station", "Metropolis", "Hightown", "Portland St", "Mali City", "Los Palmas"] },
      { id: "bus-1", letter: "1", mode: "bus", name: "Bus 1", color: "#1e9fa0", stops: ["Pacific Transit Center", "Pacific Central", "Norwood Blvd", "Station Square", "Dorchester Heights"] },
      { id: "bus-2", letter: "2", mode: "bus", name: "Bus 2", color: "#1e9fa0", stops: ["Pacific Transit Center", "Pacific Central", "Dikeburg Center", "Los Angeles Center"] },
      { id: "bus-3", letter: "3", mode: "bus", name: "Bus 3", color: "#1e9fa0", stops: ["Metrotech", "Square Plaza", "Belasco City", "Centralia Commons", "Station Square", "Dikeburg Center", "Intelligence Area", "Burbank Center"] },
      { id: "bus-99x", letter: "99X", mode: "bus", name: "Bus 99X (express)", color: "#1e9fa0", stops: ["Airport", "Pacific Transit Center"] }
    ]
  },

  // Service alerts. Delete every line for "Good service" on all modes.
  // mode: an id from the list above, or "all". level: "info", "delay" or "closure".
  // "delay" and "closure" change that mode's status on the Service today board.
  alerts: [
    { mode: "all", level: "info", title: "We've moved to a new server", text: "Everything now runs on our new server (Minecraft 1.20.1).", date: "November 2026" }
    // { mode: "regional", level: "delay", title: "Delays on Pacific Express Rail", text: "Expect 10 minute delays while we repair track.", date: "Nov 30" },
    // { mode: "bus", level: "closure", title: "Bus service suspended", text: "No buses are running until further notice.", date: "Dec 1" }
  ],

  // Pacific Express Rail, the regional rail service
  regional: {
    name: "Pacific Express Rail",
    text: [
      "Pacific Express Rail is the regional rail service of the Transport for Pacificana. Its trains run along the Pacific coast, hauled by diesel locomotives and made up of two-level coaches in an ocean livery.",
    ],
    fleet: [
      { name: "GE P42DC", role: "Locomotive", description: "Diesel-electric locomotive that hauls our coach trains." },
      { name: "Bombardier Bi-Level", role: "Coach", description: "Two-level passenger coaches with seating on both decks." },
      { name: "Class 423", role: "Passenger", description: "Comfort and space focused." },
      { name: "Stadler FLIRT", role: "Passenger", description: "Comfort focused." }
    ]
  },

  about: [
    "Transport for Pacificana runs public transport in Pacificana, California, a fictional city in Minecraft. Our services are the metro, light rail, buses and Pacific Express Rail, our regional rail service."
  ],
  facts: {
    "Founded": "2026",
    "Minecraft version": "1.20.1",
    "Services": "4"
  },

  // News and history, newest first.
  news: [
    { date: "November 2026", title: "Pacific Express Rail joins the Transport for Pacificana", text: "Pacific Express Rail is now the regional rail service of the Transport for Pacificana, alongside the metro, light rail and buses.", highlight: true },
    { date: "November 2026", title: "We've moved to a new server", text: "All services now run on our new server, still on Minecraft 1.20.1. Our Discord invite hasn't changed." },
    { date: "Now", title: "We're hiring", text: "The Transport for Pacificana needs operators, station staff and builders. See Jobs to apply." },
    { date: "2026", title: "Pacific Express Rail is founded", text: "A fictional railway is born in Minecraft." }
  ],

  // Screenshots. Upload your pictures into a folder called "photos" in the repo,
  // then add one line per picture, for example:
  //   { src: "photos/downtown.png", caption: "Downtown station at sunset" },
  gallery: [
    { src: "light-rail.jpg", caption: "A Red Line light rail train at Junction Rd, bound for Centralia Commons" }
  ],

  // Staff list, for example: { name: "YourName", role: "Director" },
  team: [
  ],

  // Sample rules: edit these to match your server.
  rules: [
    "Be respectful to all riders and staff.",
    "No griefing, stealing or damaging Transport for Pacificana property such as tracks, stations, trains and buses.",
    "Keep tracks, roads and platforms clear of items, mobs and blocks.",
    "Stay on board until you reach your stop.",
    "Follow the instructions of Transport for Pacificana staff.",
    "No cheating or hacked clients.",
    "Keep chat friendly and don't spam."
  ],

  jobs: {
    intro: "Want to help run Pacificana's transport? We're always looking for people to join the team. Fill out the application and we'll get back to you on Discord.",
    applyUrl: "https://forms.gle/sGhKUa3823ztBfed7",
    positions: [
      { title: "Train Operator", description: "Drive passenger trains and keep services on time." },
      { title: "Bus Operator", description: "Drive a bus route and keep it on schedule." },
      { title: "Station Staff", description: "Look after a station, help riders and keep platforms tidy." },
      { title: "Builder", description: "Help build and extend track, roads, stations and scenery." }
    ]
  },

  ride: [
    "Join our Discord at <a href=\"https://discord.gg/bJqcuM84jG\" target=\"_blank\" rel=\"noopener\">discord.gg/bJqcuM84jG</a> to get the server details and connect with other riders.",
    "Join the server with the Pacificana modpack (Minecraft 1.20.1) and head to any station or stop.",
    "Check the Service today board for delays before you travel.",
    "Board at your platform or stop and wait for your service.",
    "Stay on board until you reach your stop, and please don't grief the network."
  ]
};
