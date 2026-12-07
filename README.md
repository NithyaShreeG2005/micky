# A little birthday surprise for Kaushi ♡

A personal, responsive birthday microsite built with React and Vite. It includes a welcome, birthday note, scrapbook gallery with lightbox, animated letter, interactive candles, gift reveal, confetti, and optional background music.

## Run it locally

1. Install Node.js (LTS).
2. In this folder, run `npm install`.
3. Run `npm run dev` and open the local URL Vite prints.
4. Run `npm run build` to create the deployable `dist` folder.

## Make it yours

Open `src/config.js` and edit `friendName`, `yourName`, `birthdayMessage`, `letter`, photo captions, and `surprise`. The photos are loaded from `src/image/`; replace those files or update the photo entries there. Each photo has a `caption` and optional `rotate` angle.

The song is loaded from `src/song/`. Replace that file and update `musicSrc` in `src/config.js` if its name or format changes. Use a browser-supported audio format such as MP3 for the widest compatibility. The player starts only after the visitor clicks it and handles missing audio gracefully.

## Publish a shareable link

To connect this folder to your own GitHub repository, create an empty repository on GitHub, then run:

```bash
git init
git add .
git commit -m "Create Kaushi birthday surprise"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

**Vercel:** Push the project to a Git repository, import it at vercel.com, and deploy with the default Vite settings (`npm run build`, output folder `dist`). Vercel gives you a public URL.

**Netlify:** Push the project to a Git repository and import it at netlify.com, using build command `npm run build` and publish directory `dist`. Netlify provides a public URL. You can also drag the built `dist` folder into Netlify Drop.

The project is a standard static Vite app and needs no server-side configuration. Google Fonts and the sample image URLs require an internet connection; the layout and interactions work without the optional music file.
