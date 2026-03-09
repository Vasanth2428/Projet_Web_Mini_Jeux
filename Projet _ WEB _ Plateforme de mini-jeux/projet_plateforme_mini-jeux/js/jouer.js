/* ═══════════════════════════════════════════════
   PIXELZONE — jouer.js
   Logic for game rules, rankings, and modal
   ═══════════════════════════════════════════════ */

// Mock Data for Games
const gamesData = {
  'snake': {
    name: 'Snake Fever',
    rules: [
      'Utilise les flèches directionnelles pour te déplacer.',
      'Mange les pommes pour grandir et gagner des points.',
      'Évite de te prendre les murs ou ta propre queue.',
      'La vitesse augmente tous les 500 points.'
    ],
    rankings: [
      { rank: 1, name: 'NeonFox99', score: '94,830', avatar: '🦊' },
      { rank: 2, name: 'DragonByte', score: '87,410', avatar: '🐉' },
      { rank: 3, name: 'PixelWolf', score: '76,220', avatar: '🐺' },
      { rank: 4, name: 'GamerZX', score: '71,050', avatar: '🎮' },
      { rank: 5, name: 'MoonRunner', score: '68,990', avatar: '🌙' },
      { rank: 6, name: 'ZapKing', score: '61,340', avatar: '⚡' },
      { rank: 7, name: 'HotPixel', score: '57,800', avatar: '🔥' },
      { rank: 8, name: 'CyberKnight', score: '54,210', avatar: '⚔️' },
      { rank: 9, name: 'VoidWalker', score: '49,870', avatar: '🌌' },
      { rank: 10, name: 'AlphaPlayer', score: '45,600', avatar: '🥇' }
    ]
  },
  'block': {
    name: 'Block Rush',
    rules: [
      'Empile les blocs avec précision.',
      'Ne laisse pas la pile atteindre le haut de l\'écran.',
      'Chaque ligne complétée rapporte des points bonus.',
      'Plus tu joues, plus les blocs tombent vite.'
    ],
    rankings: [
       { rank: 1, name: 'DragonByte', score: '87,410', avatar: '🐉' },
       { rank: 2, name: 'GamerZX', score: '71,050', avatar: '🎮' },
       { rank: 3, name: 'NeonFox99', score: '65,200', avatar: '🦊' },
       { rank: 4, name: 'PixelWolf', score: '58,400', avatar: '🐺' },
       { rank: 5, name: 'ZapKing', score: '52,100', avatar: '⚡' },
       { rank: 6, name: 'MoonRunner', score: '48,900', avatar: '🌙' },
       { rank: 7, name: 'HotPixel', score: '41,800', avatar: '🔥' },
       { rank: 8, name: 'CyberKnight', score: '37,200', avatar: '⚔️' },
       { rank: 9, name: 'VoidWalker', score: '31,800', avatar: '🌌' },
       { rank: 10, name: 'AlphaPlayer', score: '28,600', avatar: '🥇' }
    ]
  },
  'space': {
    name: 'Space Dodge',
    rules: [
      'Survis le plus longtemps possible.',
      'Esquive les astéroïdes en déplaçant ton vaisseau.',
      'Collecte les power-ups pour un bouclier temporaire.',
      'Ton score augmente chaque seconde de survie.'
    ],
    rankings: [
      { rank: 1, name: 'PixelWolf', score: '76,220', avatar: '🐺' },
      { rank: 2, name: 'ZapKing', score: '61,340', avatar: '⚡' },
      { rank: 3, name: 'NeonFox99', score: '54,800', avatar: '🦊' },
      { rank: 4, name: 'DragonByte', score: '49,200', avatar: '🐉' },
      { rank: 5, name: 'GamerZX', score: '42,100', avatar: '🎮' },
      { rank: 6, name: 'MoonRunner', score: '38,900', avatar: '🌙' },
      { rank: 7, name: 'HotPixel', score: '31,800', avatar: '🔥' },
      { rank: 8, name: 'CyberKnight', score: '27,200', avatar: '⚔️' },
      { rank: 9, name: 'VoidWalker', score: '21,800', avatar: '🌌' },
      { rank: 10, name: 'AlphaPlayer', score: '18,600', avatar: '🥇' }
    ]
  }
};

// Main execution
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const gameKey = params.get('game') || 'snake';
  const game = gamesData[gameKey] || gamesData['snake'];

  // Update Page Content
  document.getElementById('gameNamePlaceholder').textContent = `BIENVENUE DANS ${game.name.toUpperCase()}`;
  document.getElementById('modalGameTitle').textContent = game.name.toUpperCase();

  // Populate Rules
  const rulesList = document.getElementById('modalRulesList');
  rulesList.innerHTML = '';
  game.rules.forEach(rule => {
    const li = document.createElement('li');
    li.textContent = rule;
    rulesList.appendChild(li);
  });

  // Populate Rankings
  const rankingsContainer = document.getElementById('rankingList');
  rankingsContainer.innerHTML = '';
  game.rankings.forEach(item => {
    const div = document.createElement('div');
    div.className = `ranking-item ${item.rank <= 3 ? 'ranking-item--top' : ''}`;
    div.innerHTML = `
      <span class="ranking-rank">${String(item.rank).padStart(2, '0')}</span>
      <span class="ranking-avatar">${item.avatar}</span>
      <span class="ranking-name">${item.name}</span>
      <span class="ranking-score">${item.score}</span>
    `;
    rankingsContainer.appendChild(div);
  });

  // Modal Logic
  const modal = document.getElementById('rulesModal');
  const btnSkip = document.getElementById('btnSkip');
  const btnPlayNow = document.getElementById('btnPlayNow');

  // Show modal on load
  setTimeout(() => {
    modal.classList.add('active');
  }, 500);

  const closeModal = () => {
    modal.classList.remove('active');
    // Here we would trigger the game start logic
    console.log(`Game started: ${game.name}`);
  };

  btnSkip.addEventListener('click', closeModal);
  btnPlayNow.addEventListener('click', closeModal);
});
