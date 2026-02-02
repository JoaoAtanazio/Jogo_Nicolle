document.addEventListener('DOMContentLoaded', () => {
	const obstaculo = document.getElementById("obs");
	const obstaculo2 = document.getElementById("obs_baixo");
	const obstaculo3 = document.getElementById("dobra");
	const obstaculo4 = document.getElementById("quina");
	const obstaculo5 = document.getElementById("dobra2");
	const obstaculo6 = document.getElementById("quina2");
	const obstaculo7 = document.getElementById("quinabaixo");
	const obstaculo8 = document.getElementById("quinabaixo2");
	const final = document.getElementById("final");
	const final2 = document.getElementById("final2");
	const finalbaixo = document.getElementById("finalbaixo");
	const finalbaixo2 = document.getElementById("finalbaixo2");

	function redirectToGameOver() {
		window.location.href = "game_over.html";
	}

	const obstáculos = [
		obstaculo,
		obstaculo2,
		obstaculo3,
		obstaculo4,
		obstaculo5,
		obstaculo6,
		obstaculo7,
		obstaculo8,
		final,
		final2,
		finalbaixo,
		finalbaixo2
	];

	function wrapAsterisksInTextNode(textNode) {
		const text = textNode.nodeValue;
		if (!text.includes('*')) return null;
		const frag = document.createDocumentFragment();
		for (let i = 0; i < text.length; i++) {
			const ch = text[i];
			if (ch === '*') {
				const span = document.createElement('span');
				span.className = 'hit';
				span.textContent = '*';
				frag.appendChild(span);
			} else {
				frag.appendChild(document.createTextNode(ch));
			}
		}
		return frag;
	}

	function wrapAsterisks(element) {
		const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null, false);
		const textNodes = [];
		while (walker.nextNode()) textNodes.push(walker.currentNode);
		textNodes.forEach(tn => {
			if (tn.parentNode && tn.nodeValue && tn.nodeValue.includes('*')) {
				const frag = wrapAsterisksInTextNode(tn);
				if (frag) tn.parentNode.replaceChild(frag, tn);
			}
		});
	}

	obstáculos.forEach(el => {
		if (!el) return;
		wrapAsterisks(el);
		const hits = el.querySelectorAll('.hit');
		hits.forEach(h => {
			h.addEventListener('mouseover', redirectToGameOver);
			h.addEventListener('touchstart', redirectToGameOver);
		});
		console.log('Event listeners added to', el.id || el, 'hits:', hits.length);
		if (hits.length === 0) console.warn('No hits found for', el.id || el);
	});
});

function game_over(event) {
    event.preventDefault(); // impede o submit do form
    window.location.href = "inicio.html";
    return true;
}