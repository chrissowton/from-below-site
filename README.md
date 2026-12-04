# From Below — an atlas of radical history

An interactive world map of radical history told from the bottom up. Each point on the map opens a story with the same ten-part structure:

1. What is the background to this event?
2. Who were the key people?
3. What happened? *(every claim footnoted to a numbered source)*
4. What happened next?
5. What do others say? *(views at the time, historians' debates, uncomfortable questions)*
6. The evidence *(what sources survive, and whose voices are missing)*
7. How is it remembered?
8. Why does it matter? *(followed by "Questions to think about")*
9. What other events are like this?
10. Where can I find out more?

## Features

- **Map** with one colour per theme (theme colours are set in `COLOURS` at the top of `assets/js/app.js`).
- **Search**: matches key content words (title, place, country, people, summary) and ignores filler words; if nothing matches, it searches the full text.
- **Filters** by theme, country and period, a **Reset all** button, and **Share this view**, which copies a link with the current filters (e.g. `?t=queer&from=1960&to=1999`).
- **Timeline**: a coloured overview you can drag across to choose a period (red flags mark the Moments), and a vertical list of every story grouped by period.
- **Moments** (`data/moments.js`): years when change spread from place to place — 1780–1816, 1848, 1917–21, 1968, 1989 and 2011. Each has a page (`#moment/1848`) and can be played on the map, story by story, with lines showing the order.
- **Threads** (`data/threads.js`): chains of stories linked by influence or direct connection, each link sourced (`#thread/nonviolence`).
- **Pathways** (`data/pathways.js`): guided routes of six or seven stories for learners, with a "Look for" question for each (`#path/vote`). While following a pathway, a bar on each story shows the step and the next story.
- **People A–Z** (`#people`): everyone named in the stories, searchable, plus groups and communities.
- **Whose history is here?** (`#coverage`): what the atlas covers by region, theme and period, and the countries still missing.
- **On this day**: on the front page, stories that began on today's date, or in the coming week.
- **On every story**: Quick read (key sections only, larger text), Listen (reads the story aloud using the browser's voice), Print (a clean printable copy), Share, "Look closely at a source" questions, a "Facts last checked" date where one has been recorded, and "Report an error" (once `repo` or `email` is set in `data/site.js`).
- **Story pages**: `node tools/build.js` writes a separate page for every story in `stories/`, which search engines and social media can read.
- **Language menu**: uses the Google Translate website widget. It works on an ordinary web host such as GitHub Pages; where a host blocks Google's script, the menu offers a link to Google Translate instead. Machine translation can be inaccurate.
- **Primary sources** (`data/primary-1.js`): on many stories, "The evidence" shows a source made at the time — a poster, petition, photograph, pamphlet or print — with what it is, who made it, and questions to ask of it. Stories without one show general "Look closely at a source" questions.
- **In their own words**: short, sourced quotations from people who were there, under "Who were the key people?".
- **Sources and voices** (`#sources`): every primary source and quotation on one page.
- **Fact-checking** (`data/reviews.js`): checked stories show "Facts last checked" with the date. See *Fact-checking* below.
- **Dates** use BCE and CE.
- **Support** button (top bar, Explore section and footer), shown once you add your Ko-fi or other page in `data/site.js`.
- **Back to top** button.

## Settings

Open `data/site.js` and fill in:

- `url` — the address of the published site, e.g. `https://yourname.github.io/from-below`. Used for share links, social previews and the sitemap.
- `repo` — your GitHub repository, e.g. `https://github.com/yourname/from-below`. "Suggest a story" and "Report an error" then open a ready-filled GitHub issue.
- `email` — used instead, if you don't want to use GitHub issues.
- `support` — your Ko-fi (or other) page, e.g. `url: "https://ko-fi.com/frombelow"`. The Support buttons stay hidden until this is set.

## Tools (need Node.js)

Run these from the site folder:

- `node tools/check.js` — checks the data for mistakes: duplicate stories, missing images, broken "similar" links, footnotes without a source, and Moments, Threads or Pathways that point to stories that don't exist. **Run it after every change.**
- `node tools/build.js` — rebuilds the separate story pages in `stories/` (and `sitemap.xml` and `robots.txt` once `url` is set). **Run it after adding or changing stories.**
- `node tools/linkcheck.js` — visits every source link and lists any that fail (needs Node 18 or later and an internet connection).
- `node tools/review.js` — writes `REVIEW-NEXT.md`, a checklist of the next 10 stories to fact-check (`node tools/review.js 20` for 20, or `node tools/review.js peterloo` for one story).

You don't need to run `check.js` or `build.js` yourself if you use automatic publishing (below) — GitHub runs them for you every time you push.

## Automatic checks and publishing

The file `.github/workflows/publish.yml` tells GitHub to check the stories, rebuild the story pages and sitemap, and publish the site every time you push. If the check finds an error, the site is **not** updated, and you get an email and a red ✗ on the Actions tab saying what is wrong — so a mistake can never break the live site.

**One-time setup:** on GitHub, open the repository, go to **Settings → Pages**, and under *Build and deployment* change **Source** to **GitHub Actions**. That's all.

To see what happened after a push, open the **Actions** tab: a green ✓ means the site is live; a red ✗ means there's a mistake — click it, then click *build*, to see the message from `check.js`.

The `.github` folder starts with a dot, so a Mac hides it in Finder (press **Cmd + Shift + .** to show hidden files). Make sure it is copied into your repository folder.

## Fact-checking

Aim to check a batch of stories each week, starting with those used in Pathways, Moments and Threads, which are read most.

1. Run `node tools/review.js` (or ask Claude for the next batch). It writes `REVIEW-NEXT.md`, listing each story's sources and every sentence with a date or number.
2. For each story, open the sources and check each claim, the names and roles of the key people, every quotation, and who killed whom (with the range of estimates). Correct or remove anything the sources don't support.
3. Add the story to `data/reviews.js` with the date and a short note, e.g. `peterloo: { date: "2026-11-20", note: "Dates and figures checked against the cited sources." },`
4. Push. The story now shows "Facts last checked" with the date.

## Adding a primary source or a quotation

In `data/primary-1.js` (or a new `data/primary-2.js`, listed in `tools/scripts.txt` after `primary-1.js`), add an entry under the story's id:

```js
peterloo: {
  primary: { media: "peterlooPoster", kind: "Official notice", made: "Manchester magistrates, 17 August 1819",
    about: "What the source is, who made it and why.",
    questions: ["A question about this source", "Another question"] },
  voices: [{ q: "The exact words.", who: "Who said or wrote them", when: "When and where", src: ["Where the words come from", "https://…"] }]
}
```

`media` must be an image key from a `data/media-*.js` file. Use only images made at the time, and only words you have checked against a source; keep quotations short, and prefer words from before 1929, which are out of copyright.

## Running it

It is a static site. `node tools/build.js` builds the story pages and bundles the data files listed in `tools/scripts.txt` into two files in `assets/bundle/`: a small *core* file (everything the map and home page need) that loads first, and a *full* file (the stories' full text, the Library and the deep dives) that loads in the background. Pages other than the home map wait for the full file. The GitHub workflow runs the build on every push; run it yourself after editing data if you want to view the site locally. Open `index.html` in a browser, or publish with **GitHub Pages**:

1. Upload the **contents** of this folder (so that `index.html` is at the top level of the repository, not inside a subfolder).
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions** (see *Automatic checks and publishing* above). If you prefer, *Deploy from a branch* (`main`, `/ (root)`) also works, but then you must run `node tools/build.js` yourself after changing stories.
3. Your site will appear at `https://<username>.github.io/<repo>/`.
4. Put that address in `data/site.js` and push again.

Each story has its own link, e.g. `…/#peterloo`, and its own page, e.g. `…/stories/peterloo.html`. Moments, Threads and Pathways have links such as `…/#moment/1848`.

## Adding a Moment, Thread or Pathway

Copy an existing entry in `data/moments.js`, `data/threads.js` or `data/pathways.js`. Each refers to stories by their `id`. In a Moment, `d` is the date used to order the map animation (`YYYY-MM-DD`). In a Thread, `link` explains — with a footnote to the thread's sources — how each story connects to the one before. Then run `node tools/check.js`.

## Adding a new event

Add an object to one of the files in `data/` (or create a new `data/events-90.js` and add a line for it to `tools/scripts.txt`). New images go in `data/media-38.js` (or a new media file). Copy an existing event as a template. Fields:

| Field | What it is |
|---|---|
| `id` | short unique id, used in the URL (`#id`) |
| `title`, `place`, `date`, `year`, `teaser` | basics; `year` sets the order |
| `lat`, `lon` | map position |
| `theme` | one of `labour`, `vote`, `freedom`, `civil`, `queer`, `earth`, `rights`, `language`, `thought`, `disability`, `housing`, `peace` |
| `hero` | key of an image in `data/media.js` |
| `background`, `happened`, `next`, `why` | HTML (paragraphs, `<ul>` lists, `<blockquote>…<cite>…</cite></blockquote>`) |
| `people` | list of `{ n: name, r: description, img: optional media key }` |
| `sources` | list of `[citation HTML, url or ""]`. In `happened`, write `[1]`, `[2]` … to link to them |
| `gallery`, `video` | lists of media keys shown under *What happened?* |
| `debates`, `evidence`, `memory` | HTML for sections 5–7 (may use `<h3>` subheadings) |
| `questions` | list of 3–4 discussion questions |
| `similar` | `{ id: "other-event-id" }` for events on this site, or `{ name, text, url }` for others |
| `more` | list of `[type, label, url]` where type is `read`, `online`, `visit`, `watch` or `listen` |
| `checked` | optional date the facts were last checked against the sources, e.g. `"2026-11-15"`; shown on the story |

## Images and video

All media are hotlinked from **Wikimedia Commons** via `Special:FilePath`, and each file's creator and licence are recorded in `data/media.js`. They are credited under every image and listed in full on the `#credits` page. To add an image, find it on Commons, check its licence, and add an entry with the exact file name, caption, creator and licence.

## Licences

* **Text** (event write-ups, page copy): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Quotations remain the words of the people quoted, reproduced with attribution.
* **Code** (`index.html`, `assets/css`, `assets/js/`, `tools/`): MIT.
* **Images/video**: individual licences as listed on the Credits page (public domain or Creative Commons).
* **Map data**: Natural Earth via [world-atlas](https://github.com/topojson/world-atlas) (public domain). **Libraries**: [D3](https://d3js.org) and [topojson-client](https://github.com/topojson/topojson-client) (ISC), loaded from the jsDelivr CDN.

## Recent history and the "ongoing situation" box

Stories about recent events may be added once the main events are at least six months old. Use cautious language about impact and outcomes, give ranges or named sources for casualty figures, and note where accounts differ.

A story about a situation that is not yet resolved can carry an optional `ongoing` field:

```js
ongoing: {
  asOf: "16 November 2026",          // date the box was last reviewed
  text: `<p>Short summary of where things stand, with footnotes.[3]</p>`,
  watch: ["Open question 1", "Open question 2"]   // optional
}
```

The box appears under the story header (in the atlas and on the static story pages), and the story is tagged "Recent history". Review these boxes regularly and update `asOf` each time; remove the field once the situation is settled.

## Glossary

Key words are defined in `data/glossary.js`. Each entry has a term, a short plain-English definition (`d`) and the word forms to look for in stories (`m`, case-sensitive). The first use of each word in a story is gently underlined, with the definition shown on hover, tap or keyboard focus; the full A–Z list is at `#glossary`. Keep definitions short and neutral, and avoid word forms that often appear in names (for example "Union" in "Soviet Union").
