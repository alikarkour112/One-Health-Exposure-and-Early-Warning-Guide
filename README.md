# One Health Exposure and Early-Warning Guide

A free, static website about infections shared by people, animals and the environment. It helps farmers, families, health workers and vets know what to do after an animal exposure, what to watch for before an outbreak, and how to protect animals without relying on routine antibiotics.

No server, no database, no build step, no tracking. It is plain HTML, CSS and JavaScript.

> **Educational use only.** This guide does not replace a doctor or a vet. The content must be reviewed by medical, veterinary and environmental professionals before public release.

## Features

| Tab | What it does |
|---|---|
| **By animal** | Pick an animal and an exposure type (dropdowns) to see possible infections, urgency, and what to do now. Includes safety tips and a "copy summary for my doctor" button. |
| **Diseases A to Z** | Searchable, filterable library of all diseases (cause, spread, incubation, animal signs, diagnosis, treatment, prevention, higher-risk groups). |
| **Early warning** | Tick risk drivers (environment, animals, people) from three checkbox dropdowns; infections are ranked by match percentage. A screening heuristic, not a forecast. |
| **Transmission pathways** | How pathogens move between people, animals and the environment, with early signals and where to break the chain. |
| **Protect animals** | Evidence-rated, antibiotic-free prevention measures per animal group, each with why/how/when/mistakes/how to tell it works. |

Current content: 45 diseases, 16 animal groups, 19 risk drivers, 14 pathways, 9 protection groups. Every list uses collapsible dropdowns with Expand all / Collapse all.

## Project structure

```
animal-exposure-guide/
├── index.html              # page layout, Guide section, tabs
├── README.md
└── assets/
    ├── css/
    │   ├── style.css       # base styles, colors, dark mode variables
    │   ├── onehealth.css   # header, stats, cards, About styles
    │   └── dropdowns.css   # select lists, collapsible cards, checkbox dropdowns
    └── js/
        ├── data.js         # core: EXPOSURES, URG, DIS (diseases), ANIMALS
        ├── details.js      # extra disease details, more diseases/animals, TIPS
        ├── onehealth.js    # DRV (risk drivers), DR (disease -> drivers), PATHS, STRATS
        ├── coverage.js     # gap-filling pack: more diseases, animal links, groups
        ├── protection.js   # full detail cards for each protection measure
        ├── extras.js       # latest additions (7 diseases, 3 animals, 4 pathways, food group)
        ├── app.js          # "By animal" and "Diseases A to Z" tabs, doctor summary
        ├── ohui.js         # Early warning, Pathways, Protect tabs, header stats
        └── dropdowns.js    # turns button groups into selects and cards into dropdowns
```

**Load order matters** (set at the bottom of `index.html`): data files first, then `app.js` and `ohui.js`, then `dropdowns.js` last. Each data file adds to the objects created by the earlier ones.

## How it works (Python analogy)

- The data files are like Python module-level dicts and lists: `DIS` is a `dict` of diseases, `ANIMALS` is a `list` of `dict`s. Later files call the equivalent of `DIS.update(...)` and `ANIMALS.append(...)`.
- `app.js` and `ohui.js` are the "views": they read the data, build HTML strings and put them in the page (like rendering a Jinja template).
- `dropdowns.js` is a presentation layer. Selects simply click the hidden original buttons, and a `MutationObserver` wraps newly rendered cards in `<details>` dropdowns, so the original logic keeps working.

## Run locally

Python is enough:

```bash
cd animal-exposure-guide
python -m http.server 8000
```

Then open <http://localhost:8000>. (Double-clicking `index.html` also works in most browsers.)

## Data model

**Disease** (in `DIS`, key = id):

```js
{
  n: "Rabies", p: "Rabies virus (virus)",
  u: "emergency",            // emergency | soon | watch
  spread, fx,                // how it spreads, what can happen
  do: ["step 1", "step 2"],  // what to do now
  inc, as, dx, tx, pv, rk    // incubation, animal signs, diagnosis,
                             // treatment, prevention, higher-risk people
}
```

**Animal** (in `ANIMALS`): `{ id, n, d: [[diseaseId, [exposureRoutes]], ...] }`
Exposure routes: `bite, mucous, touch, waste, birth, food, air, carcass, vector, water`.

**Risk drivers**: `DRV = [id, label, sector, weight 1-3]`, sector is `env | animal | human`. `DR[diseaseId] = [driverIds]` links diseases to drivers. The match score is the weight of ticked drivers divided by the total weight of that disease's drivers.

**Pathways** (`PATHS`): `{ n, chain, env, sig, brk }`.
**Protection** (`STRATS`): `{ group: { n, s: [[title, text, "strong|moderate|limited"], ...] } }`; full detail cards live in `protection.js`, keyed `"group:Measure title"`.

## How to modify

**Add a disease** in `assets/js/extras.js`:

1. Call `N("id", name, cause, urgency, spread, effects, [do...], incubation, animalSigns, diagnosis, treatment, prevention, risk)`.
2. Add its risk drivers to the driver string, e.g. `"newid:rain,mosq,ppe"`.
3. Link it to animals in the `[animal, disease, "routes"]` list.

**Add an animal**: push `{ id, n, d: [] }` into `ANIMALS`, link diseases as above, and add an entry to `TIPS`.

**Add a pathway**: push an object into `PATHS`.
**Add a protection measure**: add a row to a group in `STRATS`, and optionally a `P("group:Title", ...)` detail block in `protection.js` (the title must match exactly).
**Change colors**: edit the CSS variables at the top of `style.css` (light and dark).

Some animal and exposure combinations are intentionally empty because there is no real route; the app shows a clear "no linked infection" message.

## Deploy (free)

The site is static, so any static host works.

- **Netlify Drop**: go to app.netlify.com/drop and drag the whole folder in. You get a public link instantly.
- **GitHub Pages**: push the files (with `index.html` in the root), then Settings, Pages, deploy from branch `main` / root.
- **Cloudflare Pages / Vercel**: connect the repo or upload the folder; no build command needed.

Keep the folder structure unchanged, or the CSS and JS paths will break.

## Roadmap

- Official source links (WHO, WOAH, CDC, FAO) for every disease
- Professional review of all medical and veterinary content
- Arabic interface and translated content
- Region-specific data (which infections occur where)

## Disclaimer

Educational summaries only. Which infections occur depends on your region. For any bite, severe illness, difficulty breathing, confusion, heavy bleeding or high fever, get medical care immediately. Treat sick animals under a vet's diagnosis and use antibiotics only when prescribed.

---

## ملخص بالعربي

موقع ثابت (HTML/CSS/JS) عن الأمراض المشتركة بين الإنسان والحيوان والبيئة (الصحة الواحدة). يوضح ماذا تفعل بعد التعرض لحيوان، وما العلامات التحذيرية قبل حدوث تفشٍّ، وكيف تحمي الحيوانات بدون الاعتماد على المضادات الحيوية.

- **للتشغيل:** افتح الفولدر في الطرفية وشغّل `python -m http.server 8000` ثم افتح `http://localhost:8000`.
- **للتعديل:** البيانات كلها في ملفات `assets/js` (أحدث الإضافات في `extras.js`). أضف مرضاً أو حيواناً بنفس النمط الموضح أعلاه.
- **للنشر المجاني:** اسحب الفولدر على Netlify Drop أو استخدم GitHub Pages.
- **تنبيه:** المحتوى تعليمي فقط ولا يغني عن الطبيب أو الطبيب البيطري، ويجب مراجعته مهنياً قبل النشر العام.
