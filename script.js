const characters = [
    'ana', 'anran', 'ashe', 'baptiste', 'bastion', 'brigitte', 'cassidy',
    'domina', 'doomfist', 'dva', 'echo', 'emre', 'freja', 'genji', 'hanzo',
    'hazard', 'illari', 'jetpack_cat', 'junker_queen', 'junkrat', 'juno',
    'kiriko', 'lifeweaver', 'lucio', 'mauga', 'mei', 'mercy', 'mizuki',
    'moira', 'orisa', 'pharah', 'ramattra', 'reaper', 'reinhardt', 'roadhog',
    'sierra', 'sigma', 'sojourn', 'soldier_76', 'sombra', 'symmetra',
    'torbjorn', 'tracer', 'vendetta', 'venture', 'widowmaker', 'winston',
    'wrecking_ball', 'wuyang', 'zarya', 'zenyatta'
];

let secretCharacter = '';
let discardedCharacters = new Set();

function formatName(name) {
    return name.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

function initGame() {
    secretCharacter = characters[Math.floor(Math.random() * characters.length)];
    discardedCharacters.clear();

    showPlayerCharacter();

    loadCharacters();

    console.log('Tu personaje:', secretCharacter);
}

function showPlayerCharacter() {
    const secretDiv = document.getElementById('secretCharacter');
    const display = document.getElementById('secretDisplay');

    display.innerHTML = `
        <div class="secret-card">
            <img src="owagents/${secretCharacter}.png" alt="${formatName(secretCharacter)}">
            <p>${formatName(secretCharacter)}</p>
        </div>
    `;

    secretDiv.classList.remove('hidden');
}

function loadCharacters() {
    const grid = document.getElementById('charactersGrid');
    grid.innerHTML = '';

    characters.forEach(character => {
        const card = document.createElement('div');
        card.className = 'character-card';
        card.dataset.character = character;

        const img = document.createElement('img');
        img.src = `owagents/${character}.png`;
        img.alt = formatName(character);
        img.onerror = function() {
            this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect fill="%23ccc" width="100" height="100"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%23666">?</text></svg>';
        };

        const name = document.createElement('p');
        name.textContent = formatName(character);

        card.appendChild(img);
        card.appendChild(name);

        card.addEventListener('click', () => handleCardClick(card, character));

        grid.appendChild(card);
    });
}

function handleCardClick(card, character) {
    if (discardedCharacters.has(character)) {
        discardedCharacters.delete(character);
        card.classList.remove('discarded');
    } else {
        discardedCharacters.add(character);
        card.classList.add('discarded');
    }
}

document.getElementById('resetBtn').addEventListener('click', initGame);

initGame();
