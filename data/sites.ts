// All links shown on the Parpanet home page.
// To add a site: find the right category below and add a line like
//   { name: "Nimi", description: "Kuvaus", url: "https://...", parpanetPick: true, popular: true },
// Tags: parpanetPick, popular, coop, localVS, onlineVS

export interface Site {
  name: string;
  description: string;
  url: string;
  overrideFavicon?: boolean;
  parpanetPick?: boolean;
  popular?: boolean;
  coop?: boolean;
  localVS?: boolean;
  onlineVS?: boolean;
  image?: string;
  icon?: string;
  rating?: number;
}

export interface GameCategory {
  name: string;
  emoji: string;
  games: Site[];
}

export interface SiteSubsection {
  name: string;
  sites: Site[];
}

export interface SiteCategory {
  name: string;
  emoji: string;
  sites: Site[];
  subsection?: SiteSubsection[];
}

export const featured: Site[] = [
  { name: "SuperBlobs!", description: "SuperBlobs nannapeli", url: "/parpanet/SuperBlobs.html",  rating: 5, image: "/parpanet/SuperBlobs.png", },
  { name: "Rivestream 🍿", description: "Streaming & Movies", url: "https://www.rivestream.app/", rating: 5, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpuJ3wkLlx4F3Si_Uu3A6o1VVpwHxZUjuCNAuIcVPEl_JHK9rdyzA2buo&s=10" },
  { name: "Krillion", description: "Keksi harvinaisin oikea vastaus", url: "https://krillion.io/", rating: 5, image: "https://krillion.io/og.png" },
  { name: "OpenFront", description: "Valtaa maita, liittoudu ja petä", url: "https://openfront.io/", rating: 5, image: "/parpanet/openfront.jpg" },
  { name: "Draw A Fish", description: "Piirrä kala yhteiseen akvaarioon", url: "https://drawafish.com/", rating: 5, image: "https://drawafish.com/og-card.png" },
  { name: "Craiyon", description: "Image Generator", url: "https://www.craiyon.com/en", rating: 5, image: "https://i0.wp.com/techtips.eglibrary.org/wp-content/uploads/2022/07/craiyonlogo.png?fit=680%2C383&ssl=1", },
];

export const gameCategories: GameCategory[] = [
  {
    name: "Nettipelisivustot",
    emoji: "🎮",
    games: [
      { name: "GAM.ONL", description: "Based emulaattori", url: "https://gam.onl/", parpanetPick: true, popular: true },
      { name: "RetroGames.cc", description: "Based emulaattori", url: "https://www.retrogames.cc/", parpanetPick: true, popular: true },
      { name: "RetroGames.onl", description: "Based emulaattori", url: "https://www.retrogames.onl/", parpanetPick: true, popular: true },
      { name: "CrazyGames", description: "Suosittu peliportaali", url: "https://crazygames.com/", popular: true },
      { name: "Poki", description: "Peliportaali", url: "https://poki.com/", popular: true },
      { name: "Kongregate", description: "Peliportaali", url: "https://www.kongregate.com/", popular: true },
      { name: "Coolmathgames", description: "Peliportaali", url: "https://www.coolmathgames.com/", popular: true },
      { name: "Duckmath", description: "Peliportaali", url: "https://duckmath.org/" },
      { name: "Armor Games", description: "Peliportaali", url: "https://armorgames.com/", popular: true },
      { name: "Nitrome", description: "Indie games", url: "https://www.nitrome.com/" },
      { name: "Construct Games", description: "Kehittyneemmät pelit", url: "https://www.construct.net/en/free-online-games" },
      { name: "Fancade", description: "Cartoon-tyylinen pelialusta", url: "https://play.fancade.com/" },
      { name: "Genex Games", description: "Selaimessa pelattavia 3D-pelejä ja demoja", url: "https://genex.games/" },
    ],
  },
  {
    name: "Parhaat pelit",
    emoji: "⭐",
    games: [
      { name: "RedCoats.io", description: "RedCoats", url: "https://redcoats.io/app/", parpanetPick: true, coop: true, onlineVS: true },
      { name: "Ginton HV-peli", description: "Allan Mallan", url: "https://scratch.mit.edu/projects/1210624790", parpanetPick: true, },
      { name: "3d.City", description: "Similar to Cities Skylines", url: "https://lo-th.github.io/3d.city/index.html", parpanetPick: true, },
      { name: "Tetris", description: "OG", url: "https://play.tetris.com/", popular: true },
      { name: "Tekken 3", description: "Based ottelupeli", url: "https://www.retrogames.cc/psx-games/tekken-3.html", localVS: true },
      { name: "Ragdoll Archers", description: "Jousuammuntaa", url: "https://games.crazygames.com/en_US/ragdoll-archers/index.html", coop: true, localVS: true },
      { name: "Snowrider 3D", description: "Extreme pulkkailu", url: "https://html5.gamedistribution.com/3b79a8537ebc414fb4f9672a9b8c68c8/" },
      { name: "Apple Shooter", description: "Ammu omenaa jousella, älä tapa miestä", url: "https://www.surfertoday.com/games/apple-shooter" },
      { name: "Bloons TD1", description: "Tower defense", url: "https://www.1001games.com/action/bloons-tower-defense-1", popular: true },
      { name: "Duck Life", description: "Ankkasimulaattori", url: "https://ducklife.online/", popular: true },
      { name: "Murder", description: "Lege", url: "https://poki.com/fi/g/murder" },
      { name: "Mad Stick", description: "Tuff", url: "https://www.crazygames.fi/peli/mad-stick" },
      { name: "Ships 3D", description: "KP Gang", url: "https://yp3d.com/ships3d/", coop: true, onlineVS: true },
      { name: "Sandboxels", description: "Physics sandbox", url: "https://sandboxels.r74n.com/" },
      { name: "OpenFront", description: "Valtaa maita, liittoudu ja petä", url: "https://openfront.io/", popular: true, coop: true, onlineVS: true },
      { name: "Territorial.io", description: "Valtaa karttaa muilta", url: "https://territorial.io/", popular: true, coop: true, onlineVS: true },
      { name: "DEADSHOT.io", description: "FPS suoraan selaimessa", url: "https://deadshot.io/", popular: true, onlineVS: true },
      { name: "TETR.IO", description: "Nopeaa Tetristä muita vastaan", url: "https://tetr.io/", popular: true, onlineVS: true },
      { name: "Gartic Phone", description: "Rikkinäinen puhelin piirtäen", url: "https://garticphone.com/", popular: true, onlineVS: true },
      { name: "Smash Karts", description: "Kartteja ja raketteja", url: "https://smashkarts.io/", popular: true, onlineVS: true },
      { name: "Play-CS", description: "CS 1.6 selaimessa", url: "https://play-cs.com/en/", popular: true, coop: true, onlineVS: true },
      { name: "Minigun Mushrooms", description: "Erne's pick", url: "https://games.crazygames.com/en_US/minigun-mushrooms/index.html", onlineVS: true,  },
      { name: "Torture Game", description: "MAGA's pick", url: "https://ext.minijuegosgratis.com/the-torture-game-2x/index.html",  },
      { name: "Hole.IO", description: "Brainrot fun", url: "https://html5.gamedistribution.com/bf10577cd0644646a2a0152fe3b4d586/", popular: true },
      { name: "Paper.IO 2", description: "Klassikko", url: "https://html5.gamedistribution.com/c5d4966b176246748d6c847103ebfd51/", popular: true },
      { name: "Tag", description: "Two player, Erne and Cube's pick", url: "https://www.construct.net/en/free-online-games/tag-39/play", localVS: true },
      { name: "PewPew", description: "Two player", url: "https://www.construct.net/en/free-online-games/pew-pew-79/play", localVS: true },
      { name: "House Of Hazards", description: "Local multiplayer, Erne and Cube's pick", url: "https://houseofhazards.com/", coop: true, localVS: true },
      { name: "Terrorist.Center", description: "Flappy Bird", url: "https://terrorist.center/", },
      { name: "Carl", description: "Ragdoll-peli", url: "https://carlragdoll.itch.io/carl" },
      { name: "Trauma Lab", description: "Anatomia- ja fysiikkasandbox, seuraa luodin reittiä", url: "https://traumalab.itch.io/trauma-lab" },
      { name: "Ketchup and Doll Sim", description: "Ragdoll-simulaattori", url: "https://17han5.itch.io/ketchup-and-doll-sim" },
      { name: "Test Fire", description: "Itch.io-peli", url: "https://matthewz80.itch.io/test-fire" },
      { name: "Snowball", description: "Kasvata lumipalloa ja jyrää kylä, live-moninpeli", url: "https://genex.games/snowball", onlineVS: true },
      { name: "VIPER 11", description: "Hävittäjäsimulaattori: F-16, F-35, dogfightit", url: "https://viperoneone.com/", onlineVS: true },
      { name: "Doodle District", description: "Piirrostyylinen räiskintä", url: "https://doodleshooter.vercel.app/", onlineVS: true },
      { name: "Firewood", description: "Halkojen hakkaus 3D:nä", url: "https://screen.toys/firewood/" },
    ],
  },
  {
    name: "ParpaGames",
    emoji: "🕹️",
    games: [
      { name: "SuperBlobs!", description: "Superblobs nannapeli", url: "/parpanet/SuperBlobs.html", parpanetPick: true, image: "/parpanet/games/superblobs.jpg",  },
      { name: "Paapat Game", description: "Based pärpätti game", url: "https://lezmox.itch.io/paapat", parpanetPick: true, image: "/parpanet/games/paapat.jpg",  },
      { name: "Mätäri: The Morning After", description: "Parpanetin oma 3D-peli, aamu Rekolassa", url: "/parpanet/MatariTheMorningAfter.html", parpanetPick: true, image: "/parpanet/games/matari.jpg", icon: "/parpanet/icons/matari.svg" },
      { name: "Ring-Ding Dyno", description: "Mopon moottori-, pakoputki- ja äänisimulaattori 3D:nä", url: "/parpanet/RingDingDyno.html", parpanetPick: true, image: "/parpanet/games/ringdingdyno.jpg", icon: "/parpanet/icons/ringdingdyno.svg" },
      { name: "Flash Workshop", description: "Rakenna paukkuja fysiikkasimulla: jauha, kaada, tampaa, sulje ja testaa", url: "/parpanet/FlashWorkshop.html", parpanetPick: true, image: "/parpanet/games/flashworkshop.jpg", icon: "/parpanet/icons/flashworkshop.svg" },
      { name: "Makkarasota", description: "Ruokajoukkueiden 3D-sota, tekijä Jir. Moninpeli kaverin kanssa", url: "/parpanet/Makkarasota.html", parpanetPick: true, image: "/parpanet/games/makkarasota.jpg", onlineVS: true, icon: "/parpanet/icons/makkarasota.svg" },
      { name: "Mexebox", description: "MexeGeneralin peli itch.io:ssa", url: "https://mexegeneral.itch.io/mexebox", parpanetPick: true, image: "/parpanet/games/mexebox.jpg", icon: "https://img.itch.zone/aW1nLzMxNzg0NjE2LnBuZw==/32x32%23/eQFMJY.png" },
      { name: "Realshot", description: "Lezmoxin peli itch.io:ssa", url: "https://lezmox.itch.io/realshot", parpanetPick: true, image: "/parpanet/games/realshot.jpg", icon: "https://img.itch.zone/aW1nLzMxOTc0MDQ2LnBuZw==/32x32%23/MEMuoK.png" },
      { name: "Korpi", description: "Lezmoxin peli itch.io:ssa", url: "https://lezmox.itch.io/korpi", parpanetPick: true, image: "/parpanet/games/korpi.jpg", icon: "https://img.itch.zone/aW1nLzMyMzA0Mzc5LnBuZw==/32x32%23/pGFuv%2F.png" },
      { name: "ArmorPhysX", description: "Lezmoxin peli itch.io:ssa", url: "https://lezmox.itch.io/armorphysx", parpanetPick: true, image: "/parpanet/games/armorphysx.jpg", icon: "https://img.itch.zone/aW1nLzMyNjgzNTM2LnBuZw==/32x32%23/DiveZ8.png" },
    ],
  },
  {
    name: "Eston kierto, myös sivuja",
    emoji: "🌀",
    games: [
      { name: "YouTube Unblocked", description: "Unblocked YouTube; Eston kierto", url: "https://www.youtubeunblocked.live/" },
      { name: "Outred Games", description: "Blocked sites bypass", url: "https://outred.org/g/index.html" },
      { name: "Saltyspamz Games", description: "Blocked sites bypass", url: "https://suite.saltyspamz.xyz/games/",  },
    ],
  },
];

export const siteCategories: SiteCategory[] = [
  {
    name: "Hauskat sivustot",
    emoji: "🎉",
    sites: [
      { name: "Neal Fun", description: "Hauskoja minipelejä", url: "https://neal.fun/", parpanetPick: true, popular: true },
      { name: "Rivestream", description: "Leffat ja sarjat", url: "https://www.rivestream.app/", parpanetPick: true },
      { name: "Openguessr", description: "Free Geoguessr", url: "https://openguessr.com/", parpanetPick: true, popular: true },
      { name: "Timeguessr", description: "Timeguessr", url: "https://timeguessr.com/", parpanetPick: true, popular: true },
      { name: "Autoguessr", description: "Autoguessr", url: "https://autoguessr.com/", parpanetPick: true, popular: true },
      { name: "Foodguessr", description: "Foodguessr", url: "https://foodguessr.com/", parpanetPick: true, popular: true },
      { name: "WorldGuessr", description: "Ilmainen Geoguessr, myös moninpeli", url: "https://www.worldguessr.com/", popular: true, onlineVS: true },
      { name: "WhenTaken", description: "Arvaa paikka ja vuosi kuvasta", url: "https://whentaken.com/", popular: true },
      { name: "City Guesser", description: "Arvaa kaupunki kävelyvideosta", url: "https://virtualvacation.us/guess", onlineVS: true },
      { name: "Worldle", description: "Arvaa maa sen muodosta", url: "https://worldledaily.com/", popular: true },
      { name: "Globle", description: "Arvaa salainen maa maapallolta", url: "https://globle-game.com/", popular: true },
      { name: "Travle", description: "Matkusta maasta toiseen naapurimaiden kautta", url: "https://travle.earth/" },
      { name: "Bandle", description: "Arvaa biisi soitin kerrallaan", url: "https://bandle.app/" },
      { name: "Metazooa", description: "Arvaa salainen eläin", url: "https://metazooa.com/" },
      { name: "Higher Lower", description: "Kumpaa haetaan Googlesta enemmän?", url: "https://www.higherlowergame.com/", popular: true },
      { name: "Krillion", description: "Keksi harvinaisin oikea vastaus. Kavereille Puffer Party", url: "https://krillion.io/", popular: true, onlineVS: true },
      { name: "Size It Up", description: "Arvaa asioiden oikea koko", url: "https://magnitudle.com/size-it-up", popular: true },
      { name: "Dialed: Sound", description: "Toista kuulemasi äänet muistista", url: "https://dialed.gg/sound", popular: true, onlineVS: true },
      { name: "MapTap", description: "Etsi viisi paikkaa maapallolta", url: "https://maptap.gg/", popular: true },
      { name: "Crowdle", description: "Arvaa mitä muut vastasi", url: "https://www.dictionary.com/games/crowdle", popular: true },
      { name: "YTCH", description: "YouTube telkkarikanavina", url: "https://ytch.tv/", popular: true },
      { name: "Wikitrivia", description: "Laita tapahtumat aikajärjestykseen", url: "https://wikitrivia.tomjwatson.com/" },
      { name: "What Beats Rock", description: "Keksi mikä voittaa edellisen", url: "https://www.whatbeatsrock.com/", popular: true },
      { name: "Draw A Fish", description: "Piirrä kala yhteiseen akvaarioon", url: "https://drawafish.com/", popular: true },
      { name: "Rankdle", description: "Arvaa pelaajan rank klipistä", url: "https://rankdle.com/", popular: true },
      { name: "Catfishing", description: "Arvaa Wikipedia-artikkeli kategorioista", url: "https://catfishing.net/", popular: true },
      { name: "Stuff by Kris Temmerman", description: "Stuff by Kris Temmerman", url: "https://neuroproductions.be/", parpanetPick: true, },
      { name: "YourAISlopBoresMe", description: "Ihmiset tekoälynä", url: "https://youraislopbores.me/", parpanetPick: true, popular: true },
      { name: "Make Me Happy", description: "Oot tekoäly, pidä yks tyyppi onnellisena", url: "https://makemehappy.io/" },
      { name: "Frost Fury", description: "Hakkaa jäätä kunnes käsi kramppaa", url: "https://frostfury.robertborghesi.is/" },
      { name: "Geocaching", description: "Geokätköily", url: "https://www.geocaching.com/", popular: true },
      { name: "WikiSpeedruns", description: "Speedrun Wikipedia", url: "https://wikispeedruns.com/", parpanetPick: true, popular: true,  },
      { name: "Six Degrees of Wikipedia", description: "Yhteys wikipedia-artikkelien välillä", url: "https://www.sixdegreesofwikipedia.com/", },
      { name: "MichaelBach Optical Illusions", description: "Optiset illuusiot", url: "https://michaelbach.de/ot/", },
      { name: "Monkeytype", description: "Kirjoitusnopeus-testi", url: "https://monkeytype.com/", popular: true },
      { name: "Reddit r/piracy", description: "🏴‍☠️🦜", url: "https://reddit.com/r/piracy", parpanetPick: true, popular: true },
      { name: "Craiyon", description: "AI image generator", url: "https://www.craiyon.com/en", popular: true },
      { name: "Dezgo", description: "AI image generator", url: "https://dezgo.com/" },
      { name: "Windows Simulaattori", description: "Windows 11 simulaattori", url: "https://dustinbrett.com/" },
      { name: "Windows 98", description: "Retro OS", url: "https://98.js.org/" },
      { name: "Retro TV", description: "Nostalgic TV", url: "https://www.myretrotvs.com/" },
      { name: "Screen Toys", description: "Gavin Shapiron 3D-leluja ja animaatioita", url: "https://screen.toys/" },
    ],
    subsection: [
      {
        name: "Earth 🌍",
        sites: [
          { name: "PetrolPrices", description: "Polttoaineiden hinta maailmalla", url: "https://www.globalpetrolprices.com/gasoline_prices/", parpanetPick: true },
          { name: "Päivän pituus", description: "Auringonvalo", url: "https://paivanpituus.fi/", parpanetPick: true },
          { name: "Windy", description: "Sää maailmankartalla", url: "https://www.windy.com/", popular: true },
          { name: "Meteopool", description: "Sää maailmankartalla", url: "https://www.meteopool.org/en/livemap#60.324604/25.246525/7.6741739113325576/0", popular: true },
          { name: "Earth Weather Map", description: "Sää maailmankartalla", url: "https://earth.nullschool.net/", popular: true },
          { name: "Random Streetview", description: "Satunnainen katunäkymä maapallolta", url: "https://randomstreetview.com/", popular: true },
          { name: "Radio Garden", description: "Live Radiota maailmalta", url: "https://radio.garden/listen/", popular: true },
          { name: "Scale of Universe", description: "Maailmankaikkeuden koko", url: "https://scaleofuniverse.com/en", popular: true },
        ]
      },
      {
        name: "Tracking ✈️🚢",
        sites: [
          { name: "Marinetraffic", description: "Laivojen seuranta", url: "https://www.marinetraffic.com/en/", popular: true },
          { name: "Flightradar", description: "Lentojen seuranta", url: "https://www.flightradar24.com/", popular: true },
          { name: "SatFleet Live", description: "Satelliittien seuranta", url: "https://satfleetlive.com/", popular: true },
          { name: "Sentinel", description: "Live world conflict info", url: "https://sentinel.axonia.us/",  },
        ]
      },
      {
        name: "Huumori 😆",
        sites: [
          { name: "Hikipedia", description: "Hikipedia", url: "https://hikipedia.org/", popular: true, },
          { name: "Meemi.Info", description: "Wiki/Hikipedia meemeistä", url: "https://meemi.info/w/Etusivu", },
          { name: "Diktaattoripörssi", description: "Tietoa diktaattoreista", url: "https://www.diktaattoriporssi.com/", popular: true },
        ]
      },
      {
        name: "Folio 🫡",
        sites: [
          { name: "Psykoosimedia", description: "Psykoosimedia", url: "https://pt-media.org/", },
          { name: "Murkut.org", description: "Kerää uutiset yhteen kaikista viha- ja valemedioista", url: "https://murkut.org/", },
          { name: "Suomen Perusta", description: "Foliojirp", url: "https://www.suomenperusta.fi/", },
          { name: "MagneettiMedia", description: "Folio", url: "https://magneettimedia.com/", },
          { name: "MVLehti", description: "Folio", url: "https://mvlehti.net/", },
        ]
      },
      {
        name: "Magameme",
        sites: [
          { name: "ChernobylGuy", description: "Sivusto, joka kertoo chernobylissa olevasta tyypistä.", url: "https://chernobylguy.carrd.co/",  },
        ]
      }
      
    ]

  },
  {
    name: "Työkalut",
    emoji: "🛠️",
    sites: [
      { name: "Brave", description: "Browser", url: "https://brave.com/", parpanetPick: true, popular: true },
      { name: "Firefox", description: "Browser", url: "https://firefox.com/", parpanetPick: true, popular: true },
      { name: "Cloudflare Speedtest", description: "Network speed test", url: "https://speed.cloudflare.com/", parpanetPick: true, popular: true },
      { name: "WolframAlpha", description: "Hyödyllinen matematiikkatyökalu", url: "https://www.wolframalpha.com/", popular: true },
      { name: "Powertoys", description: "Windows 11/10", url: "https://learn.microsoft.com/en-us/windows/powertoys/", popular: true },
      { name: "Juliadata", description: "Junainfo ja aikataulut", url: "https://juliadata.fi/map", parpanetPick: true },
      { name: "OpenRailwayMap", description: "Ratainfra, tulevat radat ja paljon muuta", url: "https://www.openrailwaymap.org/", },
    ],
    subsection: [
      {
        name: "Ad-Blocking and Safety 🧱",
        sites: [
          { name: "uBlock Origin", description: "Best adblocker; open-source", url: "https://ublockorigin.com/", parpanetPick: true, popular: true },
          { name: "uBlock Origin Lite", description: "For Chrome", url: "https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh", parpanetPick: true, popular: true },
          { name: "ProtonVPN Extension", description: "Free, needs sign-up", url: "https://chromewebstore.google.com/detail/proton-vpn-fast-secure/jplgfhpmjnbigmhklmmbgecoobifkmpa", parpanetPick: true, popular: true },
          { name: "Sponsorblock", description: "Skips sponsored segments on Youtube", url: "https://sponsor.ajay.app/", popular: true },
          { name: "DeArrow", description: "Anti-Clickbait, free 6-hour trials, fun to try", url: "https://dearrow.ajay.app/", },
        ]
      },
      {
        name: "Website tools 🧑‍🔧",
        sites: [
          { name: "Web Archive", description: "Internetin historiaa", url: "https://web.archive.org/", popular: true },
          { name: "Online VM", description: "Virtual machine", url: "https://www.onworks.net/programs/vm-online" },
          { name: "bypass.vip", description: "Ad-Link bypasser", url: "https://bypass.vip/" },
          { name: "spoo.me", description: "URL shortener", url: "https://spoo.me/" },
          { name: "Smail tempmail", description: "Temporary email", url: "https://smailpro.com/temporary-email", parpanetPick: true },
          { name: "DownDetector", description: "Check website status", url: "https://downdetector.com/", popular: true },
          { name: "Three.js", description: "3D-kirjasto selaimeen, paljon siistejä demoja", url: "https://threejs.org/", popular: true },
        ]
      },

      {
        name: "Media tools 🎬",
        sites: [
          { name: "Pixlr E", description: "Kuvaeditori", url: "https://pixlr.com/editor/", popular: true },
          { name: "Vert.sh Convert", description: "Convert any file to any file", url: "https://vert.sh/convert/", parpanetPick: true },
          { name: "Yoink.tools", description: "Media ripper", url: "https://yoink.tools/", parpanetPick: true },
          { name: "Convert to it!", description: "Force convert files, e.g: png -> mp3 😧", url: "https://p2r3.github.io/convert/",  },
        ]
      },
      {
        name: "Gree... 😋",
        sites: [
          { name: "FMHY.net", description: "Recommended", url: "https://fmhy.net/", parpanetPick: true },
          { name: "FMHY Safeguard", description: "Useful for safe pirating", url: "https://chromewebstore.google.com/detail/fmhy-safeguard/ihcppnlmkfeclmehgdhjkglkbmiemnmp", },
            { name: "YarrList", description: "Linkkilista: leffat, anime, pelit, musiikki ym.", url: "https://yarrlist.net/" },
          { name: "Ankergames.NET", description: "Gree", url: "https://www.ankergames.net/", parpanetPick: true, popular: true },
          { name: "Steamrip", description: "Gree", url: "https://www.steamrip.com/", parpanetPick: true, popular: true },
          { name: "Virgil Search", description: "Search software, games and APK", url: "https://virgil.samidy.com/",  },
          { name: "massgrave.dev", description: "MAS", url: "https://massgrave.dev/", }
        ]
      }
    ]
  },
];

// Shown with cover pictures on /parpagames/ and at the top of Parpanet, with a 640x360 image as the cover
export const parpaGames = gameCategories.find((c) => c.name === "ParpaGames")!.games;
