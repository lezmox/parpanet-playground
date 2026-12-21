// News shown on the Parpanet home page, newest first.
// To add one, copy a line to the top of the list. Links in content: [teksti](https://...)
// image and tag can be left out.

export interface NewsItem {
  date: string;
  title: string;
  content: string;
  image?: string;
  tag?: string;
}

export const news: NewsItem[] = [
  { date: "2026-12-21", title: "Uusia sivuja ja pelejä", content: "Krillion, OpenFront, What Beats Rock, Draw A Fish, Rankdle ja paljon muuta", tag: "Parpanet" },
  { date: "2026-08-17", title: "Parpanet Kelikamerat", content: "[Kelikamerat](/parpanet/kelikamerat/)", tag: "Parpanet", image: "https://images.stockcake.com/public/c/3/0/c30862e7-ed06-4eca-9f36-1ad9ecf72ad5_medium/security-camera-active-stockcake.jpg" },
  { date: "2026-04-01", title: "Parpanet päivittyy", content: "Parpanet päivittyy, parpanettiin on lisätty uusia sivuja ja etusivua on paranneltu", tag: "Parpanet" },
];
