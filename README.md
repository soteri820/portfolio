# Soterios Homenides: portfolio

Personal portfolio site. Mechanical engineer (B.E., nuclear concentration, City College of New York, completed Fall 2026) with an Active Security Clearance, who builds and deploys software for real-world operations.

The page opens on my name, my clearance and a New York photo I took. Below that, everything I've worked on sits on one board in three columns: **Internships**, **Engineering** and **Tools I Built**. Select any item to open a side panel with its live demo, 3D model, photos and full write-up.

## What's on it

| Item | What the panel shows |
|---|---|
| Naval Nuclear Laboratory | Reactor protection analysis internship (summer 2026) |
| NASA EnAACT field campaign | The live Field Campaign Data Desk I built and deployed, plus field photos |
| Athenian Ice Cream Co. | The live demo of the bookkeeping platform I built for the family business (fictional data) |
| Formula SAE front wing | The team's real CAD model, rotatable in 3D, with CFD figures and the team site |
| CPU cooler design project | Test rig photos, thermal camera image and ANSYS results |
| OpenMC fuel models, Stantec, makerspace, I-Corps, Biodesign, coursework | Summaries, key figures and photos |

Live demos (fictional data):
- NASA EnAACT Data Desk: https://enaact-data-desk.fly.dev
- Athenian Ice Cream platform: https://athenianicecream-demo.fly.dev
- Front wing team site: https://ccfr-front-wing.fly.dev

## How it's built

Plain static HTML, CSS and JavaScript, with no build step and no framework. 3D views use [three.js](https://threejs.org) loaded from a CDN. Built with AI-assisted development (Claude Code).

```
index.html                 forwards to the site
sites/01-workbench/        the site itself (layout, styles, 3D viewers)
data/content.js            all the words: jobs, projects, sections, picture credits
assets/img/                photos, screenshots, CFD and test figures
assets/models/wing.glb     front wing CAD model
make-deploy.ps1            builds a clean deploy/ folder
```

All text lives in `data/content.js`. Change a job, a date or a picture there and the page picks it up; the layout file holds no copy.

## Run it locally

Any static file server works. From the repo root:

```powershell
python -m http.server 4321
```

Then open http://localhost:4321.

## Deploy

```powershell
.\make-deploy.ps1
```

This rebuilds `deploy/` with the site at the top level and only the images it uses (about 5 MB). Upload the contents of `deploy/` to any static host.

Alternatively, GitHub Pages can serve this repo as-is: the root `index.html` forwards to the site.

## Picture credits

- New York photos (the Concorde at the Intrepid Museum, me on the Lower Manhattan waterfront, Central Park Reservoir, Shepard Hall), LinkedIn post photos and project figures: my own.
- USS Nautilus (SSN-571): U.S. Navy photo, public domain.
- TRISO fuel particle: U.S. Department of Energy, public domain.
- Advanced Test Reactor core: Idaho National Laboratory, public domain.
- Gas-fired boiler: Historic American Buildings Survey, public domain.

## Contact

shomenides@gmail.com · [LinkedIn](https://www.linkedin.com/in/soterios-homenides/) · [GitHub](https://github.com/soteri820)
