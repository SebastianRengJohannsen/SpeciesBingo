const speciesNotes = {
	1: {
		name: 'Mejer', subtitle: 'Harvestman · Arachnid',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/774076006/square.jpg', href: 'https://www.inaturalist.org/photos/774076006', alt: 'Common harvestman', credit: 'Coryn Fox Corvus · CC BY' },
		eww: 'Those long, delicate legs can make a harvestman look more alarming than it is.',
		aha: 'Harvestmen are harmless to people. They feed on a varied menu of tiny invertebrates and decaying material, helping life cycle through the garden.',
		tip: 'Leave leaf litter and a few sheltered, undisturbed corners where small ground-dwellers can hide.'
	},
	2: {
		name: 'Bispetæge', subtitle: 'Shield bug · True bug',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/558104784/medium.jpg', href: 'https://www.inaturalist.org/photos/558104784', alt: 'Green shield bug', credit: 'Christian Sørensen · CC BY-NC' },
		eww: 'Its shield-shaped body and strong scent can be surprising when one is disturbed.',
		aha: 'Shield bugs are part of the food web: birds and other predators eat them, while the bugs feed on plants and seeds.',
		tip: 'Keep a mix of native plants and shrubs, and avoid using broad-spectrum pesticides.'
	},
	3: {
		name: 'Jordhumle', subtitle: 'Buff-tailed bumblebee · Pollinator',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/346252775/medium.jpg', href: 'https://www.inaturalist.org/photos/346252775', alt: 'Buff-tailed bumblebee', credit: 'Thijs Valkenburg · CC BY-NC' },
		eww: 'A large, buzzing bee can feel intimidating when it flies close by.',
		aha: 'Bumblebees pollinate many flowering plants as they collect nectar and pollen. They are generally focused on foraging, not people.',
		tip: 'Grow a succession of flowers from spring to autumn, and leave a quiet patch where nests may be undisturbed.'
	},
	4: {
		name: 'Kardinalbille', subtitle: 'Cardinal beetle',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/128871435/medium.jpeg', href: 'https://www.inaturalist.org/photos/128871435', alt: 'Cardinal beetle', credit: 'Corinna Herr · CC BY-NC' },
		eww: 'Bright red beetles are easy to mistake for trouble in a garden.',
		aha: 'Cardinal beetle larvae live in dead and decaying wood, where they hunt other small invertebrates.',
		tip: 'Leave some fallen branches or a log in a safe spot instead of clearing every piece of deadwood.'
	},
	5: {
		name: 'Højt græs', subtitle: 'Meadow habitat',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/76692662/medium.jpg', href: 'https://www.inaturalist.org/photos/76692662', alt: 'Tall grasses', credit: 'Konstantin Romanov · CC BY-NC' },
		eww: 'Long grass can read as neglected when a lawn is expected to look uniformly short.',
		aha: 'Taller grass offers food plants, seeds, and cover for insects and other small wildlife through the seasons.',
		tip: 'Mow a clear path or edge, then leave a patch to flower. Cut it later in the season and remove the clippings.'
	},
	6: {
		name: 'Regnorm', subtitle: 'Earthworm · Soil engineer',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/774209088/square.jpg', href: 'https://www.inaturalist.org/photos/774209088', alt: 'Common earthworm', credit: 'JD DANIELS · CC BY' },
		eww: 'A damp earthworm appearing on a path may not be everyone’s favorite encounter.',
		aha: 'Earthworms consume and mix organic matter, helping create channels and structure in many garden soils.',
		tip: 'Keep soil covered with leaves or compost, and avoid digging or compacting it more than necessary.'
	},
	7: {
		name: 'Mælkebøtte', subtitle: 'Dandelion · Early flower',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/23575133/medium.jpg', href: 'https://www.inaturalist.org/photos/23575133', alt: 'Common dandelion', credit: 'Paul Reeves · CC BY-NC-SA' },
		eww: 'Dandelions are often called weeds when a lawn is expected to be flower-free.',
		aha: 'Their open flowers can provide nectar and pollen to insects, especially when few other flowers are available.',
		tip: 'Let a few dandelions flower in spring before mowing, and leave nearby patches of other native blooms.'
	},
	8: {
		name: 'Bænkebider', subtitle: 'Woodlouse · Land crustacean',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/355369366/medium.jpg', href: 'https://www.inaturalist.org/photos/355369366', alt: 'Common rough woodlouse', credit: 'Julian Fuchs · CC BY-NC' },
		eww: 'A woodlouse may look like a tiny armoured insect, especially when it curls up.',
		aha: 'Woodlice are crustaceans that feed on dead plant material, helping return nutrients to the soil.',
		tip: 'Keep a little damp leaf litter or decaying wood under shrubs as a cool, sheltered home.'
	},
	9: {
		name: 'Pindsvin', subtitle: 'Hedgehog · Nocturnal visitor',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/132296376/medium.jpg', href: 'https://www.inaturalist.org/photos/132296376', alt: 'European hedgehog', credit: 'Michael Gäbler · CC BY-SA' },
		eww: 'A hedgehog’s spines and nighttime rustling can be startling in a quiet garden.',
		aha: 'Hedgehogs forage for invertebrates and need connected gardens with safe places to shelter and nest.',
		tip: 'Leave a small passage under a fence, check long grass before mowing, and keep netting off the ground.'
	},
	10: {
		name: 'Syvplettet mariehøne', subtitle: 'Seven-spot ladybird · Beetle',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/267168450/medium.jpg', href: 'https://www.inaturalist.org/photos/267168450', alt: 'Seven-spot ladybird', credit: 'Thomas Shahan · CC BY-NC' },
		eww: 'A bright red beetle may look like a pest among garden plants.',
		aha: 'Both adult ladybirds and their larvae eat aphids, making them familiar allies in gardens and allotments.',
		tip: 'Avoid broad-spectrum pesticides and grow a variety of plants to support beneficial insects.'
	},
	11: {
		name: 'Dagpåfugleøje', subtitle: 'European peacock · Butterfly',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/4710619/medium.jpg', href: 'https://www.inaturalist.org/photos/4710619', alt: 'European peacock butterfly', credit: 'S. Rae · CC BY' },
		eww: 'Its dramatic eye-spots can look startling when the butterfly opens its wings.',
		aha: 'Adults visit flowers for nectar. The caterpillars feed on nettles, an important host plant for this butterfly.',
		tip: 'Allow a small sunny nettle patch at the edge of the garden and keep nectar-rich flowers blooming.'
	},
	12: {
		name: 'Løbebille', subtitle: 'Ground beetle · Night hunter',
		photo: { src: 'https://inaturalist-open-data.s3.amazonaws.com/photos/774494291/square.jpg', href: 'https://www.inaturalist.org/photos/774494291', alt: 'Ground beetle', credit: 'Matt B · CC BY' },
		eww: 'Ground beetles are quick, shiny, and often appear unexpectedly under a pot or stone.',
		aha: 'Many ground beetles hunt other invertebrates, including some garden pests, while sheltering in cool ground cover.',
		tip: 'Leave a few stones, logs, or leaf-covered edges undisturbed for daytime shelter.'
	}
};

const totalSpecies = Object.keys(speciesNotes).length;
const foundSpecies = new Set();
const tabButtons = document.querySelectorAll('[data-tab]');
const tabPanels = document.querySelectorAll('[role="tabpanel"]');
const bingoGrid = document.getElementById('bingoGrid');
const score = document.getElementById('score');
const progressFill = document.getElementById('progressFill');
const progressBar = document.getElementById('progressBar');
const scoreHint = document.getElementById('scoreHint');
const scoreTotal = document.getElementById('scoreTotal');
const speciesModal = document.getElementById('speciesModal');

scoreTotal.textContent = totalSpecies;
progressBar.setAttribute('aria-valuemax', String(totalSpecies));

document.querySelectorAll('.card').forEach((card) => {
	const photo = speciesNotes[Number(card.dataset.id)].photo;
	const image = card.querySelector('.card-photo');
	image.src = photo.src;
	image.alt = photo.alt;
	const credit = card.querySelector('.photo-credit');
	credit.href = photo.href;
	credit.textContent = `Photo: ${photo.credit}`;
});

tabButtons.forEach((button) => {
	button.addEventListener('click', () => {
		const activePanelId = button.dataset.tab;

		tabButtons.forEach((tab) => {
			const isActive = tab === button;
			tab.classList.toggle('active', isActive);
			tab.setAttribute('aria-selected', String(isActive));
			tab.tabIndex = isActive ? 0 : -1;
		});

		tabPanels.forEach((panel) => {
			const isActive = panel.id === activePanelId;
			panel.hidden = !isActive;
			panel.classList.toggle('active', isActive);
		});
	});
});

bingoGrid.addEventListener('click', (event) => {
	const actionButton = event.target.closest('button[data-action]');
	if (!actionButton) return;

	const card = actionButton.closest('.card');
	const id = Number(card.dataset.id);
	if (actionButton.dataset.action === 'find') {
		toggleFind(id, card, actionButton);
	} else {
		openModal(id);
	}
});

function toggleFind(id, card, button) {
	if (foundSpecies.has(id)) {
		foundSpecies.delete(id);
	} else {
		foundSpecies.add(id);
	}

	const isFound = foundSpecies.has(id);
	card.classList.toggle('found', isFound);
	button.textContent = isFound ? 'Found ✓' : 'Mark Found';
	button.setAttribute('aria-pressed', String(isFound));
	score.textContent = foundSpecies.size;
	progressFill.style.width = `${(foundSpecies.size / totalSpecies) * 100}%`;
	progressBar.setAttribute('aria-valuenow', String(foundSpecies.size));

	if (foundSpecies.size === totalSpecies) {
		scoreHint.textContent = 'Field guide complete. What will you notice next?';
	} else if (foundSpecies.size === 0) {
		scoreHint.textContent = 'Your first discovery is waiting.';
	} else {
		const remainingFinds = totalSpecies - foundSpecies.size;
		scoreHint.textContent = `${remainingFinds} more ${remainingFinds === 1 ? 'find' : 'finds'} to go.`;
	}
}

function openModal(id) {
	const note = speciesNotes[id];
	if (!note) return;

	document.getElementById('modalNumber').textContent = String(id).padStart(2, '0');
	document.getElementById('modalPhoto').src = note.photo.src;
	document.getElementById('modalPhoto').alt = note.photo.alt;
	document.getElementById('modalPhotoCredit').href = note.photo.href;
	document.getElementById('modalPhotoCredit').textContent = `Photo: ${note.photo.credit}`;
	document.getElementById('modalTitle').textContent = note.name;
	document.getElementById('modalSubtitle').textContent = note.subtitle;
	document.getElementById('mEww').textContent = note.eww;
	document.getElementById('mAha').textContent = note.aha;
	document.getElementById('mTip').textContent = note.tip;
	speciesModal.showModal();
}

document.getElementById('closeModal').addEventListener('click', () => speciesModal.close());
speciesModal.addEventListener('click', (event) => {
	if (event.target === speciesModal) speciesModal.close();
});

const habitatStages = [
	{
		percent: 0,
		eyebrow: 'Stage 01 · Frequently cut',
		title: 'A tidy lawn, a sparse habitat',
		description: 'Frequent mowing keeps grass short and removes flowers before they can feed pollinators. Few stems or leafy corners remain for small wildlife to shelter in.',
		caption: 'SHORT & TIDY',
		facts: ['Few flowers for nectar and pollen', 'Repeated cutting disrupts flowering cycles', 'Little cover for insects and other small wildlife'],
		note: 'Start small: leave one sunny corner uncut for a few weeks.'
	},
	{
		percent: 25,
		eyebrow: 'Stage 02 · Edges left to grow',
		title: 'Shelter begins at the edges',
		description: 'A longer margin gives small invertebrates cover and lets low-growing flowers open. A mown path keeps the space welcoming and easy to navigate.',
		caption: 'ROOM AT THE EDGES',
		facts: ['More hiding places near boundaries', 'Early flowers offer a first forage stop', 'Mown paths keep access clear'],
		note: 'Keep paths and sightlines neat while easing back on mowing at the edges.'
	},
	{
		percent: 50,
		eyebrow: 'Stage 03 · Flowers in bloom',
		title: 'Flowers bring the visitors',
		description: 'When plants are allowed to flower, bees, hoverflies, and butterflies can find nectar and pollen. More flower types can extend food availability across the season.',
		caption: 'FLOWERS & FORAGERS',
		facts: ['Nectar and pollen feed visiting insects', 'Different bloom times stretch the food supply', 'Insects draw birds and other wildlife to forage'],
		note: 'Choose a mix of locally suitable flowers with staggered bloom times.'
	},
	{
		percent: 75,
		eyebrow: 'Stage 04 · Meadow structure',
		title: 'Stems become places to live',
		description: 'Taller, varied vegetation creates layers: leaves for caterpillars, seed heads for birds, and cool spaces at ground level. Less frequent cutting lets these structures persist.',
		caption: 'TALL GRASS & SEED',
		facts: ['Leaves can host caterpillars and other larvae', 'Seed heads provide food later in the year', 'Dense cover gives small animals places to hide'],
		note: 'Cut in sections and leave some stems standing through winter.'
	},
	{
		percent: 100,
		eyebrow: 'Stage 05 · A wilder patch',
		title: 'A patch becomes a small refuge',
		description: 'Flowers, standing stems, and undisturbed ground offer a richer mix of food and shelter. Wildlife benefits most when these patches connect with other green spaces nearby.',
		caption: 'A LIVING REFUGE',
		facts: ['More varied plants support more life stages', 'Leaf litter and stems provide overwintering places', 'Connected gardens help wildlife move through the neighborhood'],
		note: 'Keep a few clear edges, and leave the rest to change with the seasons.'
	}
];

const wildnessSlider = document.getElementById('wildnessSlider');
const wildnessReadout = document.getElementById('wildnessReadout');
const compareVisual = document.getElementById('compareVisual');
const compareStats = document.getElementById('compareStats');

function updateHabitat() {
	const percent = Number(wildnessSlider.value);
	const stageIndex = Math.round(percent / 25);
	const stage = habitatStages[stageIndex];

	wildnessReadout.value = `${percent}% wild`;
	wildnessSlider.setAttribute('aria-valuetext', `${percent} percent wild`);
	wildnessSlider.style.setProperty('--range-progress', `${percent}%`);
	compareVisual.style.setProperty('--wildness', String(percent / 100));
	compareVisual.dataset.stage = String(stageIndex);
	document.getElementById('visualCaption').textContent = stage.caption;
	document.getElementById('compareEyebrow').textContent = stage.eyebrow;
	document.getElementById('compareTitle').textContent = stage.title;
	document.getElementById('compareDesc').textContent = stage.description;
	document.getElementById('compareNote').lastChild.textContent = ` ${stage.note}`;
	compareStats.replaceChildren(...stage.facts.map((fact) => {
		const listItem = document.createElement('li');
		listItem.textContent = fact;
		return listItem;
	}));
}

wildnessSlider.addEventListener('input', updateHabitat);
updateHabitat();

const signNameInput = document.getElementById('signNameInput');
const signMessageSelect = document.getElementById('signMessageSelect');

function updateSign() {
	document.getElementById('signNamePreview').textContent = signNameInput.value.trim() || 'Your garden name';
	document.getElementById('signMessagePreview').textContent = signMessageSelect.value;
}

signNameInput.addEventListener('input', updateSign);
signMessageSelect.addEventListener('change', updateSign);
document.getElementById('printSign').addEventListener('click', () => window.print());
