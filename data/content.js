// Single source of truth for every design direction.
// Sources: résumés in OneDrive/Documents/Resume (newest: B&H, Dec 2026),
// LinkedIn profile (read Dec 12 2026), RepoContextDocs project briefs,
// Updated Work Samples (April 2026), SeniorDesignWebsite repo (team wing specs).
// Images in assets/img: CPU figures from the work samples; demo screenshots are
// of the public fabricated-data demos (the work-sample screenshots show real names).
// Keep it factual: if a number isn't in a source, it doesn't go here.
window.PORTFOLIO = {
  name: "Soterios Homenides",
  short: "Soterios",
  pitch: "I've modeled a naval reactor transient at the Naval Nuclear Laboratory, led a NASA-funded air-quality field campaign in New York, cleaned traffic data for a Texas toll authority, and led my team's Formula SAE front wing.\nI solve real-world problems for the people who struggle with them.",
  plain: "Mechanical engineer (nuclear concentration) with a record of taking on very different real-world problems, from reactor safety analysis to field operations and small-business systems.",
  seeking: "Forward-deployed and deployment strategy roles where the problems are varied, hands-on and out in the field.",
  location: "New York City",
  clearance: "Active Security Clearance",
  links: {
    email: "shomenides@gmail.com",
    linkedin: "https://www.linkedin.com/in/soterios-homenides/",
    github: "https://github.com/soteri820"
  },
  education: {
    school: "The City College of New York (CUNY), Grove School of Engineering",
    degree: "B.E. Mechanical Engineering, concentration in Nuclear Engineering",
    when: "Completed Fall 2026",
    gpa: "3.65",
    coursework: ["Reactor Physics", "Thermal Hydraulics", "Nuclear Reactor Design", "Operations & Safety"],
    courses: [
      { name: "Thermal Hydraulics", when: "Fall 2025", text: "Fluid dynamics and heat transfer behind reactor operation: void coefficients and stability, pump curves, convective cooling across flow regimes, pool boiling, critical heat flux and Leidenfrost conditions." },
      { name: "Reactor Safety and Design", when: "Spring 2026", text: "PWR and BWR operation, Gen III/III+ passive safety, Gen IV fast and molten-salt concepts, ECCS and loss-of-coolant accidents, criticality and control-rod design, fuel assemblies, enrichment and supply chain. Case studies: CANDU, RBMK, Three Mile Island." },
      { name: "Reactor Physics", when: "Fall 2026", text: "How neutrons sustain a chain reaction: neutron interactions and cross sections, fission and the neutron life cycle, criticality and the six-factor formula, one-group diffusion theory, point reactor kinetics with delayed neutrons, and reactivity feedback from fuel and moderator temperature." }
    ]
  },

  // The through-line, stated as evidence.
  proof: [
    { k: "Asked for a spreadsheet", v: "Shipped a live operations dashboard for a NASA-funded field campaign, shown at NASA's quarterly grant-program meeting." },
    { k: "Asked to “get the records digital”", v: "Deployed a self-hosted bookkeeping platform for a family business. It saves hours on administrative work and turns the sales records into business insights." },
    { k: "Asked for rigor", v: "Wrote a reactor-protection technical report to Naval Nuclear Propulsion Program standards, published in a DOE document library." }
  ],

  // One picture per item. `credit` is shown wherever the picture is.
  covers: {
    nnl: { src: "assets/img/li-banner-sub.jpg", alt: "USS Nautilus, the first nuclear-powered submarine, running on the surface through dark blue water", credit: "USS Nautilus (SSN-571), the first nuclear-powered submarine. U.S. Navy photo, public domain; from my LinkedIn banner." },
    enaact: { src: "assets/img/li-enaact-3.jpg", alt: "Sensor backpack and bike on a New York sidewalk during a collection walk", credit: "A collection walk: sensor backpack on a Manhattan corner. From my LinkedIn." },
    athenian: { src: "assets/img/li-athenian-truck.jpg", alt: "Athenian Ice Cream delivery truck on a New York street", credit: "The delivery truck. From my LinkedIn." },
    stantec: { src: "assets/img/li-stantec-desk.jpg", alt: "Workstation at Stantec with traffic data on screen", credit: "My desk at Stantec. From my LinkedIn." },
    makerspace: { src: "assets/img/my-ccny-shepard.webp", alt: "Shepard Hall's towers at City College of New York at dusk", credit: "Shepard Hall, City College of New York. My photo." },
    fsae: { src: "assets/img/wing-b1_3d_m-loft-single-element-wake-velocity.jpg", alt: "3D CFD velocity field behind the front wing", credit: "3D CFD of the wing wake (ANSYS Fluent)." },
    openmc: { src: "assets/img/openmc-triso.jpg", alt: "Cross-section of a TRISO fuel particle", credit: "TRISO fuel particle. U.S. Department of Energy, public domain." },
    cpu: { src: "assets/img/cpu-thermal-camera.jpg", alt: "Thermal camera image of the CPU cooler under load", credit: "Thermal camera image from our test rig." },
    icorps: { src: "assets/img/icorps-boiler.jpg", alt: "Gas-fired boiler in a building basement", credit: "The kind of building boiler a hydrogen retrofit targets. HABS photo, public domain." },
    biodesign: { src: "assets/img/li-biodesign-prototype.jpg", alt: "3D-printed gear-driven tooth-brushing aid prototype", credit: "Our 3D-printed prototype. From my LinkedIn." },
    coursework: { src: "assets/img/course-atr.jpg", alt: "Blue Cherenkov glow in the core of the Advanced Test Reactor", credit: "Advanced Test Reactor core, Idaho National Laboratory. Public domain." }
  },

  // How work is grouped on the sites. `ref` points at a job or project id;
  // `glance` is the one-line version shown on overview boards.
  sections: [
    { name: "Internships", items: [
      { ref: "nnl", glance: "Modeled a naval reactor plant transient; the report was published in a DOE document library." },
      { ref: "stantec", glance: "Cleaned and analyzed 20,000+ traffic records for a Texas toll authority's model." }
    ] },
    { name: "Engineering", items: [
      { ref: "fsae", glance: "Team lead on a three-element, CFD-designed front wing; led the carbon-fiber build." },
      { ref: "enaact", glance: "Leads street-level air quality collection used as ground truth for NASA's TEMPO satellite." },
      { ref: "cpu", glance: "Test rig plus ANSYS models comparing two CPU coolers." },
      { ref: "openmc", glance: "OpenMC neutronics models of PWR pin-cell and TRISO fuel." },
      { ref: "makerspace", glance: "Kept the shop's printers, laser cutters and CNC mills running; trained peers in SolidWorks." },
      { ref: "biodesign", glance: "Weekend sprint on a gear-driven tooth-brushing aid for people with Parkinson's." },
      { ref: "icorps", glance: "20+ customer interviews testing demand for a hydrogen boiler retrofit." },
      { ref: "coursework", glance: "Reactor physics, thermal hydraulics, reactor design, operations and safety." }
    ] },
    { name: "Tools I Built", items: [
      { ref: "enaact", glance: "Asked for a spreadsheet; shipped a live operations dashboard for 19 routes and about 10 collectors." },
      { ref: "athenian", glance: "Built and self-hosted a bookkeeping platform for the family business; saves hours on admin work and surfaces business insights." },
      { ref: "fsae", view: "Team site", title: "Front wing 3D site", sub: "Senior design team site", glance: "Built the team's interactive 3D walkthrough of the wing and its CFD." }
    ] }

  ],

  jobs: [
    {
      id: "nnl",
      org: "Naval Nuclear Laboratory",
      role: "Reactor Protection Analysis Intern",
      when: "Jun – Aug 2026",
      start: 2026.4,
      where: "Pittsburgh, PA (Bettis site)",
      environment: "Classified naval-reactor program, under DOE security protocols",
      problem: "How a next-generation fast-attack submarine's reactor plant responds to an operational transient specific to naval reactors.",
      did: [
        "Modeled plant response to the transient, quantifying power continuity and thermal safety margins",
        "Strengthened the analysis with an on-site test lab tour",
        "Wrote the R&D technical report to Naval Nuclear Propulsion Program standards, where every claim is cited and every assumption justified",
        "Presented results to four levels of senior management in formal technical reviews"
      ],
      outcome: "The report was published in a DOE document library.",
      software: false,
      tags: ["Reactor safety", "Transient analysis", "Technical writing", "Active Security Clearance"]
    },
    {
      id: "enaact",
      org: "NASA EnAACT field campaign, City College of New York",
      orgShort: "NASA EnAACT (CCNY)",
      role: "Undergraduate Researcher & Field Campaign Lead",
      when: "Jan 2026 – present",
      start: 2026.0,
      where: "New York City, on foot and by bike",
      environment: "City streets in four boroughs, students in sensor backpacks, at the mercy of weather and satellite overpasses",
      problem: "About 10 student collectors, 2 shared sensor backpacks and 19 walking routes collect PM2.5, ozone and GPS data as ground truth for NASA's TEMPO satellite. Coordinating them was a logistics problem. The team asked for a spreadsheet.",
      did: [
        "Designed and shipped the Field Campaign Data Desk, a live operations dashboard, instead of the spreadsheet",
        "One place for field staff to track route progress on a map, weather, availability, equipment and calibration",
        "Built the original scheduler: it weighs weather forecasts, collector availability, walk history and subway travel times, and uses the Claude API to read class-schedule PDFs",
        "Automated data intake from Google Drive and Sheets; deployed on Google Cloud Run with GitHub Actions CI/CD",
        "Two halves: a Campaign Monitor (route map colored by completion; who collected what and when) and Scheduling (calendar with bad-weather no-go blocks; availability heatmap for manual reassignment)",
        "Leads data collection in the field (by bike, as it happens)",
        "Built with AI-assisted development (Claude Code); about 190 of ~230 commits are his. A teammate later led the self-scheduling feature"
      ],
      outcome: "The dashboard was shown as the project's status display at NASA's quarterly grant-program meeting.",
      software: true,
      demo: { label: "Live demo (fabricated data)", url: "https://enaact-data-desk.fly.dev" },
      media: [
        { src: "assets/img/shot-enaact.png", alt: "Field Campaign Data Desk: map of NYC with walking routes colored by how complete each one is", caption: "Campaign Monitor: every route on one map, colored by completion. Public demo, made-up data." }
      ],
      tags: ["Python", "Google Cloud Run", "Leaflet maps", "Claude API", "Field operations"]
    },
    {
      id: "athenian",
      org: "Athenian Ice Cream Co.",
      role: "Fill-in Operator; built its analytics platform",
      when: "Summers 2018 – present",
      start: 2018.5,
      where: "NYC metro area, from the truck",
      environment: "A family wholesale business founded in 1970: early-morning deliveries, frozen product, diners across the city, paper invoice books",
      problem: "The business ran on carbon-copy invoices, hand-written checks and a 1980s desk calculator. Commercial software was too complicated and spreadsheets too clunky.",
      did: [
        "Ran the whole operation for about three weeks in 2024: deliveries, inventory, truck maintenance, checks, customer accounts, 12–15 hour days",
        "Interviewed the owner about how the business really works and kept a written decision record",
        "Designed and deployed a data-capture and analytics platform for his workflow: route-ordered sales entry, payments, who-owes-what aging, profit trends",
        "Shipped the smallest useful version first, then iterated from watching him use it",
        "Self-hosted on a Raspberry Pi with no public exposure (Tailscale), encrypted backups, auto-rollback deploys and an audit trail",
        "Built with AI-assisted development (Claude Code); published a public demo generated entirely from fake data"
      ],
      outcome: "Invoicing and analytics are automated, saving hours on administrative tasks and generating business insights. 118 customers on 8 routes moved off paper.",
      software: true,
      demo: { label: "Public demo (fake data)", url: "https://athenianicecream-demo.fly.dev" },
      media: [
        { src: "assets/img/shot-ath.png", alt: "Athenian analytics page showing weekly and monthly sales, gross and net profit", caption: "Analytics: sales and profit by week and month with year-over-year comparison. Public demo, fictional numbers." }
      ],
      tags: ["Python", "FastAPI", "SQLite", "Raspberry Pi", "CI/CD", "Operations"]
    },
    {
      id: "stantec",
      org: "Stantec",
      role: "Traffic Engineering Intern (Data Heavy)",
      when: "Jan – Jul 2024",
      start: 2024.0,
      where: "New York, NY",
      environment: "Multi-engineer consulting team delivering to a public toll authority",
      problem: "The Central Texas Regional Mobility Authority needed a traffic model of Austin, TX to verify traffic patterns and toll revenue on live tolling infrastructure.",
      did: [
        "Cleaned, analyzed and visualized 20,000+ records from 700+ count sites and 3,000+ road miles in Excel and Power BI",
        "Balanced on/off-ramp volumes against mainline counts over a 30-mile highway segment to check data accuracy",
        "Modeled construction options for I-95 in Stamford, CT from road geometry and traffic data",
        "Turned the analysis into client-facing deliverables and kept work in sync across engineering teams"
      ],
      outcome: "Deliverables went directly to the client to support decision-making.",
      software: false,
      tags: ["Excel", "Power BI", "Cube Voyager", "Client deliverables"]
    },
    {
      id: "makerspace",
      org: "CCNY Makerspace, Grove School of Engineering",
      role: "Student Leader",
      when: "Sep 2023 – Jun 2025",
      start: 2023.7,
      where: "New York, NY",
      environment: "A shared shop of 3D printers, laser cutters, CNC mills and wood and metal tools",
      problem: "Keep the machines running and the students safe.",
      did: [
        "Trained peers in SolidWorks and in turning CAD into machinable prototypes",
        "Maintained and repaired 3D printers, laser cutters and CNC mills using root-cause analysis",
        "Installed a CCTV system on his own to monitor resource use and safety incidents"
      ],
      outcome: "",
      software: false,
      tags: ["SolidWorks", "Fabrication", "Maintenance", "Teaching"]
    }
  ],

  projects: [
    {
      id: "fsae",
      name: "Formula SAE front wing",
      context: "ME473 Senior Design, City College Formula Racing · Team Lead & Outreach Coordinator",
      when: "2026",
      summary: "A six-person team designed a three-element front wing from 2D airfoil screening through full 3D CFD in ANSYS Fluent, sized to hit a downforce target while minimizing drag and carrying its own pressure loads.",
      detail: [
        "15 airfoils screened in 2D (SST k-omega, 305 mm chord); E423 chosen for the main element, S1223 for the flaps",
        "An M-shaped center splits the wake into two arches that steer air around the front tires; endplates keep tip vortices off the wheels",
        "Cleaned SolidWorks geometry in CAD and in ANSYS to remove singularities and keep mesh quality",
        "CFD pressure results fed the structural FEA",
        "I led manufacturing, including the carbon-fiber layup, and secured materials through suppliers, sponsors and university contacts"
      ],
      specs: [["Span", "1372 mm"], ["Elements", "3"], ["Downforce (CFD)", "215 N"], ["Peak stress (FEA)", "30 MPa"], ["Max deflection", "7 mm"]],
      extra: "I also built the team's site: a scroll-driven 3D walkthrough of the design and the CFD behind each change.",
      links: [
        { label: "Team site (3D walkthrough)", url: "https://ccfr-front-wing.fly.dev" },
        { label: "Site source", url: "https://github.com/soteri820/SeniorDesignWebsite" }
      ],
      link: { label: "Team site (3D walkthrough)", url: "https://ccfr-front-wing.fly.dev" },
      media: [
        { src: "assets/img/shot-wing-site.png", alt: "3D model of the three-element front wing with endplates and an M-shaped center", caption: "The team site's 3D wing model, with the M-shaped center between the endplates." },
        { src: "assets/img/wing-b1_3d_m-loft-single-element-wake-velocity.jpg", alt: "CFD velocity iso-surface showing the wake splitting into two arches", caption: "CFD: the M-loft splits the wake into two arches around the tires." },
        { src: "assets/img/wing-b8_3d_endplate-tip-vortex-velocity.jpg", alt: "CFD velocity field around a tip vortex leaving the endplate", caption: "CFD: the tip vortex curling off an endplate." }
      ],
      tags: ["ANSYS Fluent", "CFD", "SolidWorks", "Carbon fiber", "Supplier relations", "Three.js"]
    },
    {
      id: "openmc",
      name: "Neutronics of PWR pincell and TRISO fuel",
      context: "Independent study · OpenMC (Python)",
      when: "Oct 2026",
      summary: "Modeled a traditional PWR pincell and explicit TRISO particle fuel in OpenMC and calculated k-eff and neutron absorption and production rates to compare the two fuel types.",
      extra: "Next step: a quarter-core microreactor model sweeping control-drum angles.",
      link: { label: "Source", url: "https://github.com/soteri820/Homenides_OpenMC-Triso-Core" },
      tags: ["OpenMC", "Reactor physics", "Python"]
    },
    {
      id: "cpu",
      name: "CPU cooler heatsink design: testing and FEA",
      context: "ME 433 design project, with a classmate",
      when: "May 2025",
      summary: "Compared a stock all-aluminum circular cooler with a copper heat-pipe tower cooler by pairing a physical test rig with steady-state ANSYS thermal models.",
      detail: [
        "Ran a constant all-core computational load while logging CPU temperature and power; read fin temperatures with a thermal camera (black ink applied for a known 0.95 emissivity)",
        "Measured both coolers with calipers and rebuilt them in Fusion 360",
        "Modeled both in ANSYS and back-calculated the passive convection coefficients (about 10–12 W/m²K) from the test data",
        "Result: the copper heat-pipe cooler ran cooler in both the experiment and the simulation"
      ],
      reflection: "The project was the centerpiece of my Naval Nuclear Laboratory interview. A year later I wrote a self-assessment: refine and verify the mesh, run one long test to true steady state, model forced convection with CFD, and treat the thermal interface (often 30–50% of the temperature drop) properly.",
      extra: "",
      link: null,
      media: [
        { src: "assets/img/cpu-rig.jpg", alt: "Test bench with the thermal camera, the open test computer and the tower heatsink", caption: "The test rig: thermal camera, open test computer and the heat-pipe cooler." },
        { src: "assets/img/cpu-thermal-camera.jpg", alt: "Thermal camera image of the circular heatsink's radial fins under load", caption: "Thermal camera view of the circular cooler under load." },
        { src: "assets/img/cpu-ansys-rectangular.jpg", alt: "ANSYS temperature distribution through the stacked fins of the heat-pipe cooler", caption: "ANSYS: temperature through the heat-pipe cooler's fin stack." },
        { src: "assets/img/cpu-ansys-circular.jpg", alt: "ANSYS temperature distribution across the circular cooler", caption: "ANSYS: temperature across the circular cooler." }
      ],
      tags: ["ANSYS", "Thermal testing", "Fusion 360", "Technical report"]
    },
    {
      id: "icorps",
      name: "Hydrogen boiler retrofit: customer discovery",
      context: "Columbia University NSF I-Corps",
      when: "",
      summary: "Ran 20+ customer discovery interviews and market research to test demand for a hydrogen fuel-mixing boiler retrofit, connecting efficiency and emissions gains to what building owners actually need.",
      extra: "",
      link: null,
      tags: ["Customer discovery", "Decarbonization"]
    },
    {
      id: "biodesign",
      name: "Assistive tooth-brushing device",
      context: "BMES Biodesign Challenge",
      when: "",
      summary: "Led a weekend design sprint for a gear-driven tooth-brushing aid for people with Parkinson's, prototyped with 3D-printed and laser-cut parts, coordinating a team who hadn't worked together before.",
      extra: "",
      link: null,
      tags: ["Rapid prototyping", "Team lead"]
    }
  ],

  skills: {
    "Software & data": ["Python", "SQL", "APIs", "FastAPI", "Google Cloud Run", "GitHub Actions", "Excel", "Power BI", "Claude Code (AI-assisted development)"],
    "Engineering": ["ANSYS (Fluent, thermal)", "SolidWorks (CAD/FEA)", "Inventor", "OpenMC", "Composite layup", "3D printing"],
    "Languages": ["English (native)", "Greek (proficient)", "Spanish (working)"]
  }
};
