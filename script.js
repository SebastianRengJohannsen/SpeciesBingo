<script>
// Grounded species dataset (backtick template literals for all strings)
const SPECIES_DATA = [
  {
    id: `harvestman`,
    name: `Harvestman`,
    danish: `Majer`,
    latin: `Opiliones`,
    primaryRole: `Pest Control`,
    roles: [`Pest Control`, `Soil Health`],
    ewwMyth: `Long, spindly legs look like a venomous spider lurking in damp corners.`,
    ahaReality: `Not a spider at all—harvestmen have zero venom glands and spin no webs. In Charlottekvarteret, a child's "Ew!" flipped to fascination upon learning what they eat.`,
    powers: `Patrols tall grass, stone piles, and brushwood at dusk, hunting aphids, mites, and small slugs while cleaning up decaying plant scraps.`,
    habitat: `Brushwood fences (kvashegn), damp leaf litter, stone piles, and unmown estate borders.`,
    months: [0, 0, 0, 0, 1, 2, 2, 2, 2, 2, 0, 0]
  },
  {
    id: `shieldbug`,
    name: `Shield Bug`,
    danish: `Bispetæge`,
    latin: `Pentatomidae`,
    primaryRole: `Bird Food`,
    roles: [`Bird Food`, `Pest Control`],
    ewwMyth: `Armored, flat-backed "stink bug" that seems like a garden invader.`,
    ahaReality: `Its mild scent is purely defense against predators—meanwhile predatory species hunt caterpillars, and all shield bugs provide protein-rich meals for songbirds.`,
    powers: `Feeds garden birds during chick-rearing season while predatory shield bugs keep leaf-eating beetle larvae in check.`,
    habitat: `Hawthorn shrubs, stinging nettles, hedgerows, and unpruned sunlit meadow edges.`,
    months: [0, 0, 0, 1, 2, 2, 2, 2, 2, 1, 0, 0]
  },
  {
    id: `cardinalbeetle`,
    name: `Red-Headed Cardinal Beetle`,
    danish: `Sorthovedet kardinalbille`,
    latin: `Pyrochroa serraticornis`,
    primaryRole: `Pollination`,
    roles: [`Pollination`, `Soil Health`],
    ewwMyth: `Fiery crimson wing-cases look like a warning signal of a biting or crop-eating pest.`,
    ahaReality: `Gentofte's 2050 Biodiversity Strategy spotlights this beetle as proof that species need mosaic landscapes: nectar flowers for adults and deadwood bark for larvae.`,
    powers: `Adults visit hawthorn and umbellifers for nectar, while flat larvae live under dead deciduous bark—hunting sub-bark insects and aiding deadwood breakdown.`,
    habitat: `Requires linked habitats: hawthorn (hvidtjørn) and umbellifers (skærmplanter) near fallen or standing dead deciduous trees.`,
    months: [0, 0, 0, 1, 2, 2, 2, 1, 1, 0, 0, 0]
  },
  {
    id: `bumblebee`,
    name: `Bumblebee`,
    danish: `Humlebi`,
    latin: `Bombus spp.`,
    primaryRole: `Pollination`,
    roles: [`Pollination`],
    ewwMyth: `Big, loud, buzzing flier that kids often fear will chase and sting them.`,
    ahaReality: `Gentle and focused on nectar—teaching children that bumblebees aren't dangerous turns fear into stewardship. They even pollinate in cool Nordic breezes.`,
    powers: `Performs "buzz pollination," vibrating flowers at high frequency to release stubborn pollen on native pea-family plants.`,
    habitat: `Tufted vetch (musevikke), common bird's-foot trefoil (almindelig kællingetand), and undisturbed grassy tussocks for nesting.`,
    months: [0, 0, 1, 1, 2, 2, 2, 2, 1, 0, 0, 0]
  },
  {
    id: `solitarybee`,
    name: `Solitary Bee`,
    danish: `Enlig bi (Maskebi m.fl.)`,
    latin: `Hylaeus & Megachile`,
    primaryRole: `Pollination`,
    roles: [`Pollination`],
    ewwMyth: `Looks like a swarm of wasps moving into bamboo tubes or wooden posts.`,
    ahaReality: `Without a queen or honey hoard to guard, solitary bees rarely sting. Masked bees (maskebier) quietly raise one larva per hollow stem or insect-hotel tunnel.`,
    powers: `Hyper-efficient native pollinators; specialists like long-horned bees (langhornsbi) rely strictly on native pea-family wildflowers.`,
    habitat: `Hollow bramble (brombær) stems, homemade bamboo insect hotels, sandy soil patches, and late-blooming ivy (vedbend).`,
    months: [0, 0, 0, 1, 2, 2, 2, 2, 1, 0, 0, 0]
  },
  {
    id: `earthworm`,
    name: `Earthworm`,
    danish: `Regnorm`,
    latin: `Lumbricidae`,
    primaryRole: `Soil Health`,
    roles: [`Soil Health`, `Bird Food`],
    ewwMyth: `Slimy subterranean squiggler only noticed when stranded on wet sidewalks.`,
    ahaReality: `Urban soil engineers—by pulling dead leaves underground, they build porous topsoil that drinks in heavy street rain instead of flooding.`,
    powers: `Aerates compacted lawn turf, recycles autumn leaves into rich humus, and feeds blackbirds, hedgehogs, and amphibians.`,
    habitat: `Pesticide-free gardens where autumn leaves are left in place, plus rain beds and loamy borders.`,
    months: [0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 0]
  },
  {
    id: `woodlouse`,
    name: `Woodlouse`,
    danish: `Bænkebider`,
    latin: `Oniscidea`,
    primaryRole: `Soil Health`,
    roles: [`Soil Health`],
    ewwMyth: `Segmented "roly-poly" bug that looks like a damp cellar pest.`,
    ahaReality: `Not an insect at all—it is a land-dwelling crustacean related to crabs! It ignores healthy living plants and quietly composts rotting wood.`,
    powers: `Shreds decaying bark, fungi, and fallen leaves into fine particles so microbes and soil fungi can return nutrients to wildflowers.`,
    habitat: `Shaded undersides of stone piles (stenbunker), rotting logs, and damp bases of brushwood fences.`,
    months: [0, 0, 1, 2, 2, 2, 2, 2, 2, 2, 1, 0]
  },
  {
    id: `commonblue`,
    name: `Common Blue Butterfly`,
    danish: `Almindelig blåfugl`,
    latin: `Polyommatus icarus`,
    primaryRole: `Pollination`,
    roles: [`Pollination`, `Bird Food`],
    ewwMyth: `Assumed to be an accidental visitor blown in from countryside fields.`,
    ahaReality: `It can breed right inside housing estates and parks—if its larval host plant, common bird's-foot trefoil, is allowed to bloom instead of being mowed weekly.`,
    powers: `Pollinates open sunlit meadows while its caterpillars and adults support songbirds and spider webs along urban green corridors.`,
    habitat: `Nutrient-poor sunny grassland patches (such as Vild med Vilje Lystrup) mowed 1–2 times a year with clippings raked off.`,
    months: [0, 0, 0, 0, 1, 2, 2, 2, 1, 0, 0, 0]
  },
  {
    id: `hoverfly`,
    name: `Hoverfly`,
    danish: `Svirreflue`,
    latin: `Syrphidae`,
    primaryRole: `Pest Control`,
    roles: [`Pest Control`, `Pollination`],
    ewwMyth: `Striped wasp imposter hovering suspiciously near summer drinks.`,
    ahaReality: `Completely stingless! Yellow-and-black stripes are clever camouflage. Adults pollinate late ivy blooms while many larvae devour hundreds of aphids.`,
    powers: `Double-duty urban ally: adult flies rank among Europe's top non-bee pollinators, and larvae act as organic aphid control.`,
    habitat: `Common knapweed (almindelig knopurt), wild marjoram (merian), and late-flowering ivy (vedbend) hedges.`,
    months: [0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 0, 0]
  }
];

const CHECKLIST_STEPS = [
  {
    id: `step-spot`,
    title: `1. Pick a visible, low-traffic patch`,
    desc: `Skip football turf and main walkways. Choose a sunny lawn edge, courtyard corner, or balcony box where life can settle undisturbed.`
  },
  {
    id: `step-mow`,
    title: `2. Cut mowing to 1–2× a year & rake the clippings`,
    desc: `Removing cut grass gradually lowers soil nutrients, stopping coarse grasses from crowding out native wildflowers.`
  },
  {
    id: `step-shelter`,
    title: `3. Build one microhabitat shelter`,
    desc: `Stack a small brushwood fence (kvashegn), leave a dead deciduous log for beetle larvae, add a stone pile, or hang a bamboo bee hotel.`
  },
  {
    id: `step-native`,
    title: `4. Plant native Danish host species`,
    desc: `Sow almindelig kællingetand, musevikke, blåhat, or knopurt—and leave autumn ivy and nettles so larvae have food as well as nectar.`
  },
  {
    id: `step-cues`,
    title: `5. Add a wooden sign & mown path ("cues to care")`,
    desc: `A crisp mown edge or hand-lettered sign signals to neighbors that wildness is intentional design—inviting curiosity instead of complaints.`
  }
];

const BINGO_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

const MONTH_LETTERS = [`J`, `F`, `M`, `A`, `M`, `J`, `J`, `A`, `S`, `O`, `N`, `D`];

// App state
let appState = {
  selectedId: `harvestman`,
  roleFilter: `all`,
  spottedIds: [],
  wildness: 65,
  completedSteps: []
};

// Render bespoke SVG artwork using Canopy CSS tokens (no raw hex in body)
function getSpeciesSvg(id, sizePx) {
  const s = sizePx || 72;
  switch (id) {
    case `harvestman`:
      return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M36 37 Q16 14 8 28 M38 38 Q12 34 6 52 M39 40 Q18 54 14 70 M40 42 Q28 60 28 74" stroke="var(--soil-dark)" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M44 37 Q64 14 72 28 M42 38 Q68 34 74 52 M41 40 Q62 54 66 70 M40 42 Q52 60 52 74" stroke="var(--soil-dark)" stroke-width="2" fill="none" stroke-linecap="round"/>
        <ellipse cx="40" cy="40" rx="8" ry="10" fill="var(--tertiary)"/>
        <ellipse cx="40" cy="39" rx="4" ry="5" fill="var(--tertiary-container)"/>
        <circle cx="38" cy="34" r="1.5" fill="var(--on-surface)"/>
        <circle cx="42" cy="34" r="1.5" fill="var(--on-surface)"/>
      </svg>`;
    case `shieldbug`:
      return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M26 28 L15 20 M54 28 L65 20 M24 42 L13 44 M56 42 L67 44 M28 54 L18 64 M52 54 L62 64" stroke="var(--soil-dark)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M35 19 L29 10 M45 19 L51 10" stroke="var(--soil-dark)" stroke-width="2" stroke-linecap="round"/>
        <polygon points="40,18 58,32 52,58 40,66 28,58 22,32" fill="var(--primary)"/>
        <polygon points="40,24 51,33 40,46 29,33" fill="var(--primary-container)"/>
        <line x1="40" y1="46" x2="40" y2="66" stroke="var(--on-primary-container)" stroke-width="2"/>
        <circle cx="40" cy="20" r="5" fill="var(--on-primary-container)"/>
      </svg>`;
    case `cardinalbeetle`:
      return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M36 18 Q28 10 22 14 M44 18 Q52 10 58 14" stroke="var(--on-surface)" stroke-width="2" fill="none" stroke-linecap="round"/>
        <path d="M28 32 L16 26 M52 32 L64 26 M27 44 L15 46 M53 44 L65 46 M29 56 L18 66 M51 56 L62 66" stroke="var(--on-surface)" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="27" y="29" width="26" height="36" rx="11" fill="var(--cardinal-red)"/>
        <line x1="40" y1="30" x2="40" y2="65" stroke="var(--soil-dark)" stroke-width="1.8"/>
        <ellipse cx="40" cy="26" rx="10" ry="6" fill="var(--cardinal-red)"/>
        <circle cx="40" cy="19" r="5.5" fill="var(--on-surface)"/>
      </svg>`;
    case `bumblebee`:
      return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="29" cy="28" rx="14" ry="8" transform="rotate(-25 29 28)" fill="var(--primary-container)" stroke="var(--secondary)" stroke-width="1.5"/>
        <ellipse cx="51" cy="28" rx="14" ry="8" transform="rotate(25 51 28)" fill="var(--primary-container)" stroke="var(--secondary)" stroke-width="1.5"/>
        <ellipse cx="40" cy="46" rx="16" ry="20" fill="var(--petal-gold)"/>
        <path d="M25 40 Q40 44 55 40" stroke="var(--on-surface)" stroke-width="7" fill="none"/>
        <path d="M27 53 Q40 57 53 53" stroke="var(--on-surface)" stroke-width="6" fill="none"/>
        <ellipse cx="40" cy="61" rx="8" ry="5" fill="var(--background)"/>
        <circle cx="40" cy="25" r="7" fill="var(--on-surface)"/>
        <path d="M37 20 L31 12 M43 20 L49 12" stroke="var(--on-surface)" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case `solitarybee`:
      return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="30" cy="30" rx="12" ry="6" transform="rotate(-30 30 30)" fill="var(--primary-container)" stroke="var(--secondary)" stroke-width="1.5"/>
        <ellipse cx="50" cy="30" rx="12" ry="6" transform="rotate(30 50 30)" fill="var(--primary-container)" stroke="var(--secondary)" stroke-width="1.5"/>
        <ellipse cx="40" cy="48" rx="10" ry="17" fill="var(--soil-dark)"/>
        <path d="M31 44 L49 44 M32 51 L48 51 M34 58 L46 58" stroke="var(--tertiary-container)" stroke-width="3"/>
        <circle cx="40" cy="27" r="6" fill="var(--on-surface)"/>
        <circle cx="38" cy="26" r="1.8" fill="var(--tertiary-container)"/>
        <circle cx="42" cy="26" r="1.8" fill="var(--tertiary-container)"/>
        <path d="M37 22 L32 14 M43 22 L48 14" stroke="var(--on-surface)" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    case `earthworm`:
      return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M10 56 Q22 30 36 46 T64 32 Q70 28 72 34" stroke="var(--data-3)" stroke-width="10" fill="none" stroke-linecap="round"/>
        <path d="M29 40 Q33 44 37 46" stroke="var(--tertiary-container)" stroke-width="10.5" fill="none" stroke-linecap="round"/>
        <path d="M16 58 L68 58" stroke="var(--soil-mid)" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/>
      </svg>`;
    case `woodlouse`:
      return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M26 30 L18 28 M54 30 L62 28 M24 38 L16 38 M56 38 L64 38 M24 46 L16 48 M56 46 L64 48 M26 54 L18 58 M54 54 L62 58" stroke="var(--secondary)" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="40" cy="42" rx="15" ry="21" fill="var(--data-4)"/>
        <path d="M27 32 Q40 35 53 32 M25 40 Q40 43 55 40 M25 48 Q40 51 55 48 M28 56 Q40 58 52 56" stroke="var(--background)" stroke-width="1.6" fill="none"/>
        <path d="M36 22 L29 14 M44 22 L51 14" stroke="var(--data-4)" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case `commonblue`:
      return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="26" cy="34" rx="16" ry="12" transform="rotate(-18 26 34)" fill="var(--petal-blue)" stroke="var(--background)" stroke-width="2"/>
        <ellipse cx="54" cy="34" rx="16" ry="12" transform="rotate(18 54 34)" fill="var(--petal-blue)" stroke="var(--background)" stroke-width="2"/>
        <ellipse cx="29" cy="50" rx="12" ry="10" transform="rotate(15 29 50)" fill="var(--data-4)" stroke="var(--background)" stroke-width="2"/>
        <ellipse cx="51" cy="50" rx="12" ry="10" transform="rotate(-15 51 50)" fill="var(--data-4)" stroke="var(--background)" stroke-width="2"/>
        <rect x="38" y="24" width="4" height="32" rx="2" fill="var(--on-surface)"/>
        <path d="M39 24 Q33 14 29 15 M41 24 Q47 14 51 15" stroke="var(--on-surface)" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </svg>`;
    case `hoverfly`:
      return `<svg width="${s}" height="${s}" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="25" cy="32" rx="15" ry="6" transform="rotate(-22 25 32)" fill="var(--primary-container)" stroke="var(--secondary)" stroke-width="1.5"/>
        <ellipse cx="55" cy="32" rx="15" ry="6" transform="rotate(22 55 32)" fill="var(--primary-container)" stroke="var(--secondary)" stroke-width="1.5"/>
        <ellipse cx="40" cy="48" rx="9" ry="18" fill="var(--petal-gold)"/>
        <path d="M32 42 L48 42 M31 49 L49 49 M33 56 L47 56" stroke="var(--on-surface)" stroke-width="3.5"/>
        <circle cx="40" cy="26" r="6.5" fill="var(--data-3)"/>
        <path d="M38 20 L36 16 M42 20 L44 16" stroke="var(--on-surface)" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    default:
      return ``;
  }
}

// Persist state cleanly via notebookAppApi
async function saveState() {
  if (window.notebookAppApi && typeof window.notebookAppApi.setAppState === `function`) {
    try {
      await window.notebookAppApi.setAppState({
        selectedId: appState.selectedId,
        roleFilter: appState.roleFilter,
        spottedIds: appState.spottedIds,
        wildness: appState.wildness,
        completedSteps: appState.completedSteps
      });
    } catch (e) {
      // Safe fallback in standalone preview
    }
  }
}

function getCompletedBingoLines() {
  const spottedSet = new Set(appState.spottedIds);
  const winningIndices = new Set();
  let lineCount = 0;
  for (let i = 0; i < BINGO_LINES.length; i++) {
    const line = BINGO_LINES[i];
    const a = SPECIES_DATA[line[0]].id;
    const b = SPECIES_DATA[line[1]].id;
    const c = SPECIES_DATA[line[2]].id;
    if (spottedSet.has(a) && spottedSet.has(b) && spottedSet.has(c)) {
      lineCount++;
      winningIndices.add(line[0]);
      winningIndices.add(line[1]);
      winningIndices.add(line[2]);
    }
  }
  return { lineCount: lineCount, winningIndices: winningIndices };
}

function renderBingoGrid() {
  const grid = document.getElementById(`bingo-grid`);
  if (!grid) return;

  const { lineCount, winningIndices } = getCompletedBingoLines();
  const spottedSet = new Set(appState.spottedIds);

  let html = ``;
  for (let i = 0; i < SPECIES_DATA.length; i++) {
    const sp = SPECIES_DATA[i];
    const isSelected = appState.selectedId === sp.id;
    const isSpotted = spottedSet.has(sp.id);
    const isBingoLine = winningIndices.has(i);
    const matchesFilter = appState.roleFilter === `all` || sp.roles.indexOf(appState.roleFilter) !== -1;

    const tileClasses = [
      `bingo-tile`,
      isSelected ? `is-selected` : ``,
      isSpotted ? `is-spotted` : ``,
      isBingoLine ? `is-bingo-line` : ``,
      !matchesFilter ? `is-dimmed` : ``
    ].filter(Boolean).join(` `);

    const spotClasses = isSpotted ? `bingo-spot-btn is-spotted` : `bingo-spot-btn`;
    const spotLabel = isSpotted ? `Spotted ✓` : `Spot`;

    html += `
      <div class="${tileClasses}" role="gridcell">
        <button type="button" class="bingo-tile-select" onclick="selectSpecies('${sp.id}')" aria-pressed="${isSelected}" aria-label="Inspect ${sp.name} (${sp.danish})">
          <div class="bingo-art">${getSpeciesSvg(sp.id, 68)}</div>
          <span class="bingo-name">${sp.name}</span>
          <span class="bingo-danish">${sp.danish}</span>
        </button>
        <button type="button" class="${spotClasses}" onclick="toggleSpotted('${sp.id}')" aria-pressed="${isSpotted}" aria-label="Mark ${sp.name} as spotted">
          ${spotLabel}
        </button>
      </div>
    `;
  }
  grid.innerHTML = html;

  const countPill = document.getElementById(`bingo-count-pill`);
  if (countPill) {
    countPill.textContent = `${appState.spottedIds.length} / 9 spotted`;
  }

  const linesPill = document.getElementById(`bingo-lines-pill`);
  if (linesPill) {
    linesPill.textContent = `${lineCount} ${lineCount === 1 ? `Bingo line` : `Bingo lines`}`;
    if (lineCount > 0) {
      linesPill.classList.add(`has-bingo`);
    } else {
      linesPill.classList.remove(`has-bingo`);
    }
  }

  const celeb = document.getElementById(`bingo-celebration`);
  const celebText = document.getElementById(`bingo-celebration-text`);
  if (celeb && celebText) {
    if (lineCount > 0) {
      celeb.classList.add(`is-visible`);
      celebText.textContent = appState.spottedIds.length === 9
        ? `Full Wild House! You spotted all 9 urban ecological superheroes.`
        : `Bingo! ${lineCount} connected biodiversity ${lineCount === 1 ? `corridor` : `corridors`} completed.`;
    } else {
      celeb.classList.remove(`is-visible`);
    }
  }

  refreshIcons();
}

function renderHeroProfile() {
  const card = document.getElementById(`hero-profile-card`);
  if (!card) return;

  let sp = SPECIES_DATA[0];
  for (let i = 0; i < SPECIES_DATA.length; i++) {
    if (SPECIES_DATA[i].id === appState.selectedId) {
      sp = SPECIES_DATA[i];
      break;
    }
  }

  const isSpotted = appState.spottedIds.indexOf(sp.id) !== -1;

  let roleBadges = ``;
  for (let r = 0; r < sp.roles.length; r++) {
    const cls = r === 0 ? `role-tag is-green` : `role-tag`;
    roleBadges += `<span class="${cls}">${sp.roles[r]}</span>`;
  }

  let monthCells = ``;
  for (let m = 0; m < 12; m++) {
    const level = sp.months[m];
    const cls = level === 2 ? `season-cell is-peak` : (level === 1 ? `season-cell is-prep` : `season-cell`);
    monthCells += `<span class="${cls}">${MONTH_LETTERS[m]}</span>`;
  }

  const spotBtnClass = isSpotted ? `btn-primary` : `btn-ochre`;
  const spotBtnText = isSpotted ? `Spotted in the Wild ✓` : `Mark as Spotted in the Wild`;

  card.innerHTML = `
    <div class="hero-card-top">
      <div class="hero-card-identity">
        <div class="hero-portrait">${getSpeciesSvg(sp.id, 78)}</div>
        <div class="hero-names">
          <span class="kicker">Ecological Superhero Dossier</span>
          <h3>${sp.name} <span style="font-weight:400; color:var(--secondary);">(${sp.danish})</span></h3>
          <span class="hero-latin">${sp.latin}</span>
          <div class="role-tags">${roleBadges}</div>
        </div>
      </div>
    </div>

    <div class="eww-aha-grid">
      <div class="eww-box">
        <span class="mono-label">The &ldquo;Eww&rdquo; Myth</span>
        <p>${sp.ewwMyth}</p>
      </div>
      <div class="aha-box">
        <span class="mono-label">The &ldquo;Aha!&rdquo; Reality</span>
        <p>${sp.ahaReality}</p>
      </div>
    </div>

    <div class="hero-details-grid">
      <div class="detail-well">
        <span class="mono-label">Superhero Powers</span>
        <p>${sp.powers}</p>
      </div>
      <div class="detail-well">
        <span class="mono-label">Urban Habitat &amp; Host Plants</span>
        <p>${sp.habitat}</p>
      </div>
    </div>

    <div class="season-strip" style="background-color: var(--background);" aria-label="Active months for ${sp.name}">
      <span class="mono-label">Active Season</span>
      <div class="season-cells" aria-hidden="true">${monthCells}</div>
    </div>

    <div class="hero-card-footer">
      <span class="mono-label">Urban Species Bingo Entry</span>
      <button type="button" class="${spotBtnClass}" onclick="toggleSpotted('${sp.id}')">
        <span>${spotBtnText}</span>
      </button>
    </div>
  `;
}

function selectSpecies(id) {
  appState.selectedId = id;
  renderBingoGrid();
  renderHeroProfile();
  saveState();
}

function toggleSpotted(id) {
  const idx = appState.spottedIds.indexOf(id);
  if (idx === -1) {
    appState.spottedIds.push(id);
  } else {
    appState.spottedIds.splice(idx, 1);
  }
  appState.selectedId = id;
  renderBingoGrid();
  renderHeroProfile();
  saveState();
}

function setRoleFilter(role) {
  appState.roleFilter = role;
  const pills = document.querySelectorAll(`.filter-pill`);
  for (let i = 0; i < pills.length; i++) {
    const p = pills[i];
    if (p.dataset.role === role) {
      p.classList.add(`is-active`);
    } else {
      p.classList.remove(`is-active`);
    }
  }
  renderBingoGrid();
  saveState();
}

function resetBingo(btn) {
  if (!btn) return;
  if (btn.dataset.armed !== `true`) {
    btn.dataset.armed = `true`;
    btn.textContent = `Click again to reset`;
    return;
  }
  btn.dataset.armed = `false`;
  btn.innerHTML = `<i data-lucide="rotate-ccw" aria-hidden="true" style="width:16px;height:16px;"></i><span>Reset Bingo</span>`;
  appState.spottedIds = [];
  appState.roleFilter = `all`;
  setRoleFilter(`all`);
  renderHeroProfile();
  saveState();
}

// Lawn vs Wild Perspective Slider
function applyWildnessVisuals(val) {
  const v = Math.max(0, Math.min(100, Number(val)));
  appState.wildness = v;

  const slider = document.getElementById(`wildness-slider`);
  if (slider && Number(slider.value) !== v) {
    slider.value = String(v);
  }

  const readout = document.getElementById(`wildness-readout`);
  if (readout) {
    readout.textContent = `${v}% Wildness`;
  }

  // Smooth SVG layer opacities
  const mower = document.getElementById(`mower-group`);
  if (mower) mower.setAttribute(`opacity`, String(Math.max(0, 1 - v / 35)));

  const cues = document.getElementById(`cues-layer`);
  if (cues) cues.setAttribute(`opacity`, String(Math.min(1, Math.max(0, (v - 15) / 25))));

  const meadow = document.getElementById(`meadow-layer`);
  if (meadow) meadow.setAttribute(`opacity`, String(Math.min(1, Math.max(0, (v - 30) / 35))));

  const sanctuary = document.getElementById(`sanctuary-layer`);
  if (sanctuary) sanctuary.setAttribute(`opacity`, String(Math.min(1, Math.max(0, (v - 60) / 35))));

  // Titles & Metrics
  const titleEl = document.getElementById(`diorama-stage-title`);
  const subEl = document.getElementById(`diorama-stage-subtitle`);
  const mowVal = document.getElementById(`stat-mowing`);
  const mowNote = document.getElementById(`stat-mowing-note`);
  const foodVal = document.getElementById(`stat-food`);
  const foodNote = document.getElementById(`stat-food-note`);
  const shVal = document.getElementById(`stat-shelter`);
  const shNote = document.getElementById(`stat-shelter-note`);
  const cueVal = document.getElementById(`stat-cue`);
  const cueNote = document.getElementById(`stat-cue-note`);

  const mMow = document.getElementById(`meter-mowing`);
  const mFood = document.getElementById(`meter-food`);
  const mSh = document.getElementById(`meter-shelter`);
  const mCue = document.getElementById(`meter-cue`);

  if (v < 25) {
    if (titleEl) titleEl.textContent = `Manicured Lawn: "A Green Desert with Excellent PR"`;
    if (subEl) subEl.textContent = `Weekly cuts, straight edges, and zero leftover leaves starve pollinators.`;
    if (mowVal) mowVal.textContent = `24–30× / year`;
    if (mowNote) mowNote.textContent = `Constant cutting blocks flowers from ever blooming.`;
    if (foodVal) foodVal.textContent = `Near zero nectar`;
    if (foodNote) foodNote.textContent = `No native host plants for caterpillars or solitary bees.`;
    if (shVal) shVal.textContent = `Exposed turf`;
    if (shNote) shNote.textContent = `No dead wood, hollow stems, or overwintering cover.`;
    if (cueVal) cueVal.textContent = `Conventional neatness`;
    if (cueNote) cueNote.textContent = `High energy and fuel input purely for visual tidiness.`;
    if (mMow) mMow.style.width = `12%`;
    if (mFood) mFood.style.width = `8%`;
    if (mSh) mSh.style.width = `6%`;
    if (mCue) mCue.style.width = `90%`;
  } else if (v < 70) {
    if (titleEl) titleEl.textContent = `Orderly Frame: Stepping Stone Habitat`;
    if (subEl) subEl.textContent = `Mown paths & wooden signs frame taller meadow grass as intentional care.`;
    if (mowVal) mowVal.textContent = `4–6× / yr (paths only)`;
    if (mowNote) mowNote.textContent = `Play lawns stay short while corners grow tall and flower.`;
    if (foodVal) foodVal.textContent = `3–5 native species`;
    if (foodNote) foodNote.textContent = `Bird's-foot trefoil and knapweed start drawing bees.`;
    if (shVal) shVal.textContent = `Stones & tall grass`;
    if (shNote) shNote.textContent = `Early cover for harvestmen, spiders, and ground beetles.`;
    if (cueVal) cueVal.textContent = `Clear "cues to care"`;
    if (cueNote) cueNote.textContent = `Neighbors see deliberate design rather than neglect.`;
    if (mMow) mMow.style.width = `62%`;
    if (mFood) mFood.style.width = `58%`;
    if (mSh) mSh.style.width = `52%`;
    if (mCue) mCue.style.width = `88%`;
  } else {
    if (titleEl) titleEl.textContent = `Wild on Purpose: "5-Star Nordic Spa with Pollen Buffet"`;
    if (subEl) subEl.textContent = `1–2 annual scythe cuts, dead wood, kvashegn, and native blooms sustain entire life cycles.`;
    if (mowVal) mowVal.textContent = `1–2× / yr (hay cut)`;
    if (mowNote) mowNote.textContent = `Raking clippings keeps soil lean so wildflowers thrive.`;
    if (foodVal) foodVal.textContent = `Rich native food web`;
    if (foodNote) foodNote.textContent = `Supports picky larvae and adult bees from spring to ivy bloom.`;
    if (shVal) shVal.textContent = `Full 3D microhabitats`;
    if (shNote) shNote.textContent = `Dead deciduous wood, kvashegn, insect hotels & aerated soil.`;
    if (cueVal) cueVal.textContent = `Living neighborhood pride`;
    if (cueNote) cueNote.textContent = `Mown edges + signage spark curiosity and shared stewardship.`;
    if (mMow) mMow.style.width = `96%`;
    if (mFood) mFood.style.width = `98%`;
    if (mSh) mSh.style.width = `96%`;
    if (mCue) mCue.style.width = `92%`;
  }
}

function updateWildnessSlider(val) {
  applyWildnessVisuals(val);
  saveState();
}

function setWildnessPreset(val) {
  applyWildnessVisuals(val);
  saveState();
}

// Quiet Activism Checklist
function renderChecklist() {
  const container = document.getElementById(`checklist-items`);
  if (!container) return;

  const doneSet = new Set(appState.completedSteps);
  let html = ``;
  for (let i = 0; i < CHECKLIST_STEPS.length; i++) {
    const step = CHECKLIST_STEPS[i];
    const isDone = doneSet.has(step.id);
    const cls = isDone ? `check-item is-done` : `check-item`;
    const checkMark = isDone ? `<i data-lucide="check" aria-hidden="true" style="width:16px;height:16px;"></i>` : ``;
    html += `
      <button type="button" class="${cls}" onclick="toggleChecklistStep('${step.id}')" aria-pressed="${isDone}">
        <span class="check-box" aria-hidden="true">${checkMark}</span>
        <span class="check-text">
          <span class="check-title">${step.title}</span>
          <span class="check-desc">${step.desc}</span>
        </span>
      </button>
    `;
  }
  container.innerHTML = html;

  const pill = document.getElementById(`checklist-progress-pill`);
  if (pill) {
    pill.textContent = `${appState.completedSteps.length} / 5 steps planned`;
    if (appState.completedSteps.length === 5) {
      pill.classList.add(`has-bingo`);
    } else {
      pill.classList.remove(`has-bingo`);
    }
  }
  refreshIcons();
}

function toggleChecklistStep(stepId) {
  const idx = appState.completedSteps.indexOf(stepId);
  if (idx === -1) {
    appState.completedSteps.push(stepId);
  } else {
    appState.completedSteps.splice(idx, 1);
  }
  renderChecklist();
  saveState();
}

function resetChecklist(btn) {
  if (!btn) return;
  if (btn.dataset.armed !== `true`) {
    btn.dataset.armed = `true`;
    btn.textContent = `Click again to reset`;
    return;
  }
  btn.dataset.armed = `false`;
  btn.innerHTML = `<i data-lucide="rotate-ccw" aria-hidden="true" style="width:16px;height:16px;"></i><span>Reset Steps</span>`;
  appState.completedSteps = [];
  renderChecklist();
  saveState();
}

function exportFieldLog() {
  const rows = [`Type,Item,Danish / Detail,Status`];
  const spottedSet = new Set(appState.spottedIds);
  for (let i = 0; i < SPECIES_DATA.length; i++) {
    const sp = SPECIES_DATA[i];
    const st = spottedSet.has(sp.id) ? `Spotted` : `Not yet spotted`;
    rows.push(`Species,"${sp.name}","${sp.danish} (${sp.primaryRole})",${st}`);
  }
  const doneSet = new Set(appState.completedSteps);
  for (let j = 0; j < CHECKLIST_STEPS.length; j++) {
    const step = CHECKLIST_STEPS[j];
    const st = doneSet.has(step.id) ? `Planned/Done` : `Pending`;
    rows.push(`Action Step,"${step.title}","Habitat Wildness: ${appState.wildness}%",${st}`);
  }
  const csvContent = rows.join(`\n`);

  const feedback = document.getElementById(`action-feedback`);
  if (window.notebookAppApi && typeof window.notebookAppApi.triggerFileDownload === `function`) {
    window.notebookAppApi.triggerFileDownload({
      content: csvContent,
      contentType: `text/csv`,
      encoding: `UTF-8`,
      filename: `urban-species-bingo-field-log.csv`
    });
    if (feedback) feedback.textContent = `Field log CSV downloaded (${appState.spottedIds.length}/9 species spotted).`;
  } else {
    const blob = new Blob([csvContent], { type: `text/csv;charset=utf-8;` });
    const url = URL.createObjectURL(blob);
    const link = document.createElement(`a`);
    link.href = url;
    link.download = `urban-species-bingo-field-log.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    if (feedback) feedback.textContent = `Field log CSV exported (${appState.spottedIds.length}/9 species spotted).`;
  }
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === `function`) {
    window.lucide.createIcons();
  }
}

async function initApp() {
  if (window.notebookAppApi && typeof window.notebookAppApi.getAppState === `function`) {
    try {
      const saved = await window.notebookAppApi.getAppState();
      if (saved && typeof saved === `object`) {
        if (typeof saved.selectedId === `string`) appState.selectedId = saved.selectedId;
        if (typeof saved.roleFilter === `string`) appState.roleFilter = saved.roleFilter;
        if (Array.isArray(saved.spottedIds)) appState.spottedIds = saved.spottedIds;
        if (typeof saved.wildness === `number`) appState.wildness = saved.wildness;
        if (Array.isArray(saved.completedSteps)) appState.completedSteps = saved.completedSteps;
      }
    } catch (e) {
      // Proceed with defaults
    }
  }

  // Sync active filter pill
  const pills = document.querySelectorAll(`.filter-pill`);
  for (let i = 0; i < pills.length; i++) {
    if (pills[i].dataset.role === appState.roleFilter) {
      pills[i].classList.add(`is-active`);
    } else {
      pills[i].classList.remove(`is-active`);
    }
  }

  renderBingoGrid();
  renderHeroProfile();
  applyWildnessVisuals(appState.wildness);
  renderChecklist();
  refreshIcons();

  if (window.notebookAppApi && typeof window.notebookAppApi.notifyAppReady === `function`) {
    window.notebookAppApi.notifyAppReady();
  }
}

document.addEventListener(`DOMContentLoaded`, initApp);
</script>