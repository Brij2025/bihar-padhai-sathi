# Roadmap — Bihar Padhai Sathi

Free padhai website for Bihar students, class 6 to 10. Hamesha free rahegi (free static hosting).

## Tay hua plan
- **Classes:** 6, 7, 8, 9, 10 — har class ke saare subjects (Science, Maths, Social Science, Hindi, English, Sanskrit).
- **Books:** NCERT aur BSEB (Bihar Board) ki official site ka link. PDF khud host nahi karenge.
- **Har chapter me:** simple Hindi notes (English toggle ke saath), "Yaad rakhein" point, YouTube video (chhota, simple Hindi), MCQ test with explanation.
- **Tests:** chapter MCQ, PYQ (pichhle saal ke prashn), model papers.
- **Current Affairs:** date-wise news (data/ca-2026-MM.js, renderer data/ca-view.js): 16 categories, month + category filter, monthly compilation + quiz. Add news with CAM(month,[ [day,cats,hiHead,enHead,hiText,enText] ],[Q...]); bump CA_UPDATED.
- **Language:** Hindi + English toggle. Mobile-first.
- **Hosting:** free (GitHub Pages / Netlify / Vercel). Koi server ya database nahi chahiye abhi.

## Status
- [x] v1 site: Home → Class → Subject → Chapter, Current Affairs page, Hindi/English
- [x] Class 10 Science: 13/13 chapters (upgraded: examples + 11 MCQ each)
- [x] Class 10 Maths: 14/14 chapters (upgraded: solved examples + 10-11 MCQ each)
- [x] Class 10 Social Science: 22/22 (upgraded: examples + 10 MCQ each)
- [x] Class 10 Hindi (6), English (5), Sanskrit (4): board grammar topics (upgraded: examples + 10 MCQ each)
- [x] Upgrade: har chapter me simple examples + kam se kam 10 MCQ (Class 10 done; naye chapters isi standard se)
- [ ] Class 9, 8, 7, 6 — chapter lists + notes + MCQ
- [ ] Real YouTube video IDs per chapter (`yt:'ID'`)
- [ ] PYQ section (BSEB matric pichhle saal)
- [ ] Model papers
- [x] Current Affairs: Jan–Nov 2026 date-wise (256 news, 84 Bihar); keep adding new months

## Code kaise bana hai
- `index.html` — poora app (design + pages). Koi build step nahi.
- `data/init.js` — `CH` object banata hai.
- `data/c10-<subject>.js` — har chapter: `CH['10-science-2']={notes, key, quiz, yt?}`.
  - `notes`: `[hindi, english]` points ki list
  - `quiz`: `Q([q_hi,q_en],[[opts_hi],[opts_en]], sahi_index, [explain_hi, explain_en])`
- Naya data file banao to `index.html` me `<script src="data/...">` jodna mat bhoolna.
