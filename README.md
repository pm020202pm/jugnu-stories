# Jugnu landing page

A single static page (`index.html` plus `assets/`), with no build step. It contains the demo video, three benefits, how it works, the story library, a waitlist form and an FAQ.

## 1. Connect the waitlist form (about 5 minutes)
Out of the box the form runs in **preview mode**: it shows the thank-you message but doesn't send sign-ups anywhere. To collect real sign-ups:
1. Create a free form at [formspree.io](https://formspree.io), or use any service that accepts a JSON POST.
2. Copy its endpoint URL, for example `https://formspree.io/f/abcdwxyz`.
3. In `index.html`, set `const WAITLIST_ENDPOINT = "https://formspree.io/f/abcdwxyz";`

Each sign-up includes:
- email
- languages
- child's age
- country
- what price feels fair
- which ad or post it came from: `utm_source`, `utm_campaign` and `utm_content` read from the link

## 2. Put it online (free)
Any static host works:
- **Netlify:** drag the `landing` folder onto app.netlify.com/drop.
- **Cloudflare Pages** or **Vercel:** create a new project from this folder.
- **GitHub Pages:** push the folder to a repo and enable Pages.

Buy a short domain later. The name "Jugnu Stories" had no app-store clash in a quick search; do a trademark check before buying a domain.

## 3. Drive traffic and measure
- **Use a different link for every channel, so you can see which one works:**
  - `…/?utm_source=facebook_group&utm_campaign=bay_area_desi_moms`
  - `…/?utm_source=instagram&utm_campaign=reel1&utm_content=crow_video`
- **Post the demo video** (`assets/demo_hi.mp4`, 9:16, 42 s) as a Reel or Short with a link to the page.
- **Go / no-go:** build the app if **at least 5% of visitors join the waitlist** from cold traffic. Also check the price answers: if most say "only if free", rethink pricing before building.
- **Before running paid ads,** add a privacy policy page and a simple analytics tool, such as Plausible, or the Meta pixel if you advertise on Meta.

## Regenerating the demo video
From `experiments/story_prototype`:
1. `flutter build web`
2. `python3 tool/record_server.py`
3. Open `http://localhost:8767/?record=1&lang=hi&fps=30&ratio=2` with the browser window set to 540×960.
4. When the recording finishes, run `python3 tool/make_video.py`.
5. Copy `build/demo_hi.mp4` and `build/demo_hi.jpg` into `assets/`.
