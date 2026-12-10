const speciesNotes = {
	1: {
		name: 'Mejer', subtitle: 'Harvestman · Arachnid', icon: '🕷️',
		eww: 'Those long, delicate legs can make a harvestman look more alarming than it is.',
		aha: 'Harvestmen are harmless to people. They feed on a varied menu of tiny invertebrates and decaying material, helping life cycle through the garden.',
		tip: 'Leave leaf litter and a few sheltered, undisturbed corners where small ground-dwellers can hide.'
	},
	2: {
		name: 'Bispetæge', subtitle: 'Shield bug · True bug', icon: '🐞',
		eww: 'Its shield-shaped body and strong scent can be surprising when one is disturbed.',
		aha: 'Shield bugs are part of the food web: birds and other predators eat them, while the bugs feed on plants and seeds.',
		tip: 'Keep a mix of native plants and shrubs, and avoid using broad-spectrum pesticides.'
	},
	3: {
		name: 'Jordhumle', subtitle: 'Buff-tailed bumblebee · Pollinator', icon: '🐝',
		eww: 'A large, buzzing bee can feel intimidating when it flies close by.',
		aha: 'Bumblebees pollinate many flowering plants as they collect nectar and pollen. They are generally focused on foraging, not people.',
		tip: 'Grow a succession of flowers from spring to autumn, and leave a quiet patch where nests may be undisturbed.'
	},
	4: {
		name: 'Kardinalbille', subtitle: 'Cardinal beetle', icon: '🪲',
		eww: 'Bright red beetles are easy to mistake for trouble in a garden.',
		aha: 'Cardinal beetle larvae live in dead and decaying wood, where they hunt other small invertebrates.',
		tip: 'Leave some fallen branches or a log in a safe spot instead of clearing every piece of deadwood.'
	},
	5: {
		name: 'Højt græs', subtitle: 'Meadow habitat', icon: '🌾',
		eww: 'Long grass can read as neglected when a lawn is expected to look uniformly short.',
		aha: 'Taller grass offers food plants, seeds, and cover for insects and other small wildlife through the seasons.',
		tip: 'Mow a clear path or edge, then leave a patch to flower. Cut it later in the season and remove the clippings.'
	},
	6: {
		name: 'Regnorm', subtitle: 'Earthworm · Soil engineer', icon: '🪱',
		eww: 'A damp earthworm appearing on a path may not be everyone’s favorite encounter.',
		aha: 'Earthworms consume and mix organic matter, helping create channels and structure in many garden soils.',
		tip: 'Keep soil covered with leaves or compost, and avoid digging or compacting it more than necessary.'
	},
	7: {
		name: 'Mælkebøtte', subtitle: 'Dandelion · Early flower', icon: '🌼',
		eww: 'Dandelions are often called weeds when a lawn is expected to be flower-free.',
		aha: 'Their open flowers can provide nectar and pollen to insects, especially when few other flowers are available.',
		tip: 'Let a few dandelions flower in spring before mowing, and leave nearby patches of other native blooms.'
	},
	8: {
		name: 'Bænkebider', subtitle: 'Woodlouse · Land crustacean', icon: '🪳',
		eww: 'A woodlouse may look like a tiny armoured insect, especially when it curls up.',
		aha: 'Woodlice are crustaceans that feed on dead plant material, helping return nutrients to the soil.',
		tip: 'Keep a little damp leaf litter or decaying wood under shrubs as a cool, sheltered home.'
	},
	9: {
		name: 'Pindsvin', subtitle: 'Hedgehog · Nocturnal visitor', icon: '🦔',
		eww: 'A hedgehog’s spines and nighttime rustling can be startling in a quiet garden.',
		aha: 'Hedgehogs forage for invertebrates and need connected gardens with safe places to shelter and nest.',
		tip: 'Leave a small passage under a fence, check long grass before mowing, and keep netting off the ground.'
	},
	10: {
		name: 'Syvplettet mariehøne', subtitle: 'Seven-spot ladybird · Beetle', icon: '🐞',
		eww: 'A bright red beetle may look like a pest among garden plants.',
		aha: 'Both adult ladybirds and their larvae eat aphids, making them familiar allies in gardens and allotments.',
		tip: 'Avoid broad-spectrum pesticides and grow a variety of plants to support beneficial insects.'
	},
	11: {
		name: 'Dagpåfugleøje', subtitle: 'European peacock · Butterfly', icon: '🦋',
		eww: 'Its dramatic eye-spots can look startling when the butterfly opens its wings.',
		aha: 'Adults visit flowers for nectar. The caterpillars feed on nettles, an important host plant for this butterfly.',
		tip: 'Allow a small sunny nettle patch at the edge of the garden and keep nectar-rich flowers blooming.'
	},
	12: {
		name: 'Løbebille', subtitle: 'Ground beetle · Night hunter', icon: '🪲',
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
	document.getElementById('modalIcon').textContent = note.icon;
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

const compareCard = document.getElementById('compareCard');
const compareText = {
	lawn: {
		eyebrow: 'The familiar default',
		title: 'Conventional lawn',
		description: 'A short lawn can feel tidy and controlled. With little food or cover, it offers fewer places for local wildlife to feed and shelter.',
		visual: '⛳', label: 'SHORT & TIDY',
		stats: [
			'Often mowed frequently through the growing season',
			'Few flowering plants left to feed pollinators',
			'Little cover for insects and other small wildlife'
		]
	},
	wild: {
		eyebrow: 'A little room for nature',
		title: 'Wild by intent',
		description: 'A few deliberate changes can add flowers, shelter, and seasonal food while clear paths and edges keep the space welcoming.',
		visual: '🌼', label: 'FLOWERS & COVER',
		stats: [
			'Mow paths and selected edges; let other areas grow',
			'Flowers offer nectar, pollen, and seeds in season',
			'Long grass and woody corners add places to shelter'
		]
	}
};

document.querySelectorAll('[data-view]').forEach((button) => {
	button.addEventListener('click', () => {
		const view = button.dataset.view;
		const content = compareText[view];

		document.querySelectorAll('[data-view]').forEach((viewButton) => {
			const isActive = viewButton === button;
			viewButton.classList.toggle('active', isActive);
			viewButton.setAttribute('aria-pressed', String(isActive));
		});

		compareCard.dataset.view = view;
		document.getElementById('compareEyebrow').textContent = content.eyebrow;
		document.getElementById('compareTitle').textContent = content.title;
		document.getElementById('compareDesc').textContent = content.description;
		document.getElementById('compareVisual').classList.toggle('wild', view === 'wild');
		document.querySelector('#compareVisual span').textContent = content.visual;
		document.querySelector('#compareVisual small').textContent = content.label;

		const stats = document.getElementById('compareStats');
		stats.replaceChildren(...content.stats.map((item) => {
			const listItem = document.createElement('li');
			listItem.textContent = item;
			return listItem;
		}));
	});
});

const signNameInput = document.getElementById('signNameInput');
const signMessageSelect = document.getElementById('signMessageSelect');

function updateSign() {
	document.getElementById('signNamePreview').textContent = signNameInput.value.trim() || 'Your garden name';
	document.getElementById('signMessagePreview').textContent = signMessageSelect.value;
}

signNameInput.addEventListener('input', updateSign);
signMessageSelect.addEventListener('change', updateSign);
document.getElementById('printSign').addEventListener('click', () => window.print());
