# Bihar Padhai Sathi

Bihar ke class 6 se 10 ke chhatron ke liye free padhai website: aasaan notes, YouTube video, har chapter ka MCQ test, NCERT/BSEB book links aur Current Affairs (Bihar Special, Bharat, International). Hindi aur English dono me.

## Kaise chalaye
Koi build step nahi hai. `index.html` ko browser me kholo, ya kisi bhi free static hosting (Netlify, Vercel, GitHub Pages) par daal do.

## Naya content kaise jode
`index.html` ke andar `<script>` me ye data objects hain:
- `C10` — class 10 ke har subject ke chapters ki list
- `FULL` — chapter ke notes + MCQ, key jaise `science-1` (subject-chapter number)
- `CA` — current affairs (bihar / india / world) ke tathya aur quiz

Chapter me video lagane ke liye `FULL` entry me `yt:'YOUTUBE_VIDEO_ID'` jodo.
