# Roadmap — Bihar Padhai Sathi

Free padhai website for Bihar students, class 6 to 10. Hamesha free rahegi (free static hosting).

## Tay hua plan
- **Classes:** 6, 7, 8, 9, 10 — har class ke saare subjects (Science, Maths, Social Science, Hindi, English, Sanskrit).
- **Books:** NCERT aur BSEB (Bihar Board) ki official site ka link. PDF khud host nahi karenge.
- **Har chapter me:** simple Hindi notes (English toggle ke saath), "Yaad rakhein" point, YouTube video (chhota, simple Hindi), MCQ test with explanation.
- **Tests:** chapter MCQ, PYQ (pichhle saal ke prashn), model papers.
- **Current Affairs:** Bihar Special, India, International — daily / weekly / monthly + quiz.
- **Language:** Hindi + English toggle. Mobile-first.
- **Hosting:** free (GitHub Pages / Netlify / Vercel). Koi server ya database nahi chahiye abhi.

## Status
- [x] v1 site: Home → Class → Subject → Chapter, Current Affairs page, Hindi/English
- [x] Class 10 Science: 13/13 chapters
- [x] Class 10 Maths: 14/14 chapters
- [ ] Class 10 Social Science (History 1/5, Geography 0/7, Civics 0/5, Economics 0/5)
- [ ] Class 10 Hindi, English, Sanskrit (BSEB books)
- [ ] Class 9, 8, 7, 6 — chapter lists + notes + MCQ
- [ ] Real YouTube video IDs per chapter (`yt:'ID'`)
- [ ] PYQ section (BSEB matric pichhle saal)
- [ ] Model papers
- [ ] Current Affairs: asli daily/weekly/monthly entries

## Code kaise bana hai
- `index.html` — poora app (design + pages). Koi build step nahi.
- `data/init.js` — `CH` object banata hai.
- `data/c10-<subject>.js` — har chapter: `CH['10-science-2']={notes, key, quiz, yt?}`.
  - `notes`: `[hindi, english]` points ki list
  - `quiz`: `Q([q_hi,q_en],[[opts_hi],[opts_en]], sahi_index, [explain_hi, explain_en])`
- Naya data file banao to `index.html` me `<script src="data/...">` jodna mat bhoolna.
