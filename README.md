# Parpanet Playground

Parpanetin kopio, jota saa muokata vapaasti. Kaikki muutokset näkyvät osoitteessa **https://parpanet.vercel.app** noin minuutin päästä.

Oikea Parpanet on erikseen osoitteessa parpa.tech, joten et voi rikkoa sitä täältä.

## Muokkaa selaimessa

Et tarvitse muuta kuin GitHub-tunnuksen ja kutsun tähän repoon.

1. Avaa tiedosto GitHubissa ja paina kynää.
2. Tee muutos.
3. Paina **Commit changes**, valitse **Commit directly to the `main` branch** ja paina uudestaan **Commit changes**.
4. Odota minuutti ja päivitä sivu.

Jos haluat muokata montaa tiedostoa kerralla, paina repon etusivulla näppäintä `.` (piste). Selaimeen aukeaa VS Code.

## Mistä löytyy mitä

| Haluan muuttaa | Tiedosto |
|---|---|
| Sivut ja pelit | `data/sites.ts` |
| Uutiset | `data/news.ts` |
| Ylävalikko | `components/navbar.tsx` |
| Etusivu | `app/parpanet/page.tsx` |
| Värit ja animaatiot | `app/globals.css` |
| Kuvat ja HTML-pelit | `public/parpanet/` |

### Lisää sivu tai peli

Lisää rivi oikean kategorian alle tiedostoon `data/sites.ts`:

```ts
{ name: "Nimi", description: "Lyhyt kuvaus", url: "https://esimerkki.fi/", popular: true },
```

Tagit: `parpanetPick`, `popular`, `coop`, `localVS`, `onlineVS`. Muista pilkku rivin loppuun.

### Lisää oma HTML-peli

1. Mene kansioon `public/parpanet/` ja valitse **Add file → Upload files**.
2. Lataa esimerkiksi `OmaPeli.html`. Se aukeaa osoitteessa `https://parpanet.vercel.app/parpanet/OmaPeli.html`.
3. Lisää peli listaan tiedostossa `data/sites.ts` osoitteella `/parpanet/OmaPeli.html`.
4. Jos peli on ParpaGames-listalla, sille voi lisätä kansikuvan: lataa 640x360-kuva kansioon `public/parpanet/games/` ja lisää riville `image: "/parpanet/games/omapeli.jpg"`.

### Tee uusi sivu

Luo tiedosto `app/parpanet/omasivu/page.tsx`:

```tsx
export default function OmaSivu() {
  return <main className="min-h-screen bg-gray-900 text-white p-8">Moi!</main>;
}
```

Sivu aukeaa osoitteessa `https://parpanet.vercel.app/parpanet/omasivu/`.

## Muokkaa omalla koneella

Tarvitset [Gitin](https://git-scm.com/) ja [Node.js:n](https://nodejs.org/) (LTS-versio).

```
git clone https://github.com/lezmox/parpanet-playground.git
cd parpanet-playground
npm install
npm run dev
```

Avaa http://localhost:3000. Windowsissa voit myös tuplaklikata tiedostoa `test-site.cmd`.

Kun olet valmis:

```
git pull
git add .
git commit -m "Mitä muutit"
git push
```

## Jos jokin hajoaa

- **Muutos ei näy:** koodissa on luultavasti virhe. Sivulla pysyy silloin viimeisin toimiva versio. Commitin vieressä näkyy punainen rasti. Tarkista varsinkin pilkut ja sulut, tai aja `npm run build` omalla koneella.
- **Haluat perua muutoksen:** avaa tiedosto, paina **History**, avaa vanha versio ja kopioi se takaisin. Vanhat versiot ovat aina tallessa.

## Säännöt

- Repo on julkinen. Älä laita tänne salasanoja, API-avaimia, osoitteita tai muiden kuvia ilman lupaa.
- Älä poista toisten juttuja kysymättä.
