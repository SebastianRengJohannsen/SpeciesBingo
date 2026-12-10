document.addEventListener('DOMContentLoaded', () => {
	const cards = document.querySelectorAll('.card');
	const scoreElement = document.getElementById('score');
	const modal = document.getElementById('infoModal');
	const modalTitle = document.getElementById('modalTitle');
	const modalRole = document.getElementById('modalRole');
	const closeModal = document.getElementById('closeModal');
	let foundCount = 0;

	cards.forEach((card) => {
		const checkBtn = card.querySelector('.check-btn');

		// Toggle the found status when clicking the button.
		checkBtn.addEventListener('click', (event) => {
			event.stopPropagation();

			if (!card.classList.contains('found')) {
				card.classList.add('found');
				checkBtn.textContent = 'Found! ✓';
				foundCount++;
			} else {
				card.classList.remove('found');
				checkBtn.textContent = 'Mark Found';
				foundCount--;
			}

			scoreElement.textContent = foundCount;
		});

		// Open the info modal when clicking elsewhere on the card.
		card.addEventListener('click', () => {
			const name = card.getAttribute('data-name');
			const role = card.getAttribute('data-role');

			modalTitle.textContent = name;
			modalRole.textContent = role;
			modal.style.display = 'flex';
		});
	});

	// Close the modal when clicking the close button.
	closeModal.addEventListener('click', () => {
		modal.style.display = 'none';
	});

	// Close the modal when clicking outside the content box.
	window.addEventListener('click', (event) => {
		if (event.target === modal) {
			modal.style.display = 'none';
		}
	});
});
