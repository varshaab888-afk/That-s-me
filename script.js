// 1. DATA MATRIX STORAGE
const profileData = [
    { 
        id: "origin",
        icon: "📍",
        title: "Roots & Education",
        summary: "Born and brought up in Chennai, pursued engineering.",
        details: "I was born and raised in the vibrant coastal city of Chennai. I did my undergraduation in computer science engineering in Amrita University."

    },

    {

        id: "mindset",
        icon: "🧠",
        title: "The Mindset",
        summary: "Analytical, highly logical, and curious.",
        details: "I look at problems as puzzles waiting to be dismantled—whether that means finding efficient software algorithms or untangling complex real-world logic patterns."
    },
    {
        id: "hobbies",
        icon: "✍️",
        title: "Leisure Hobbies",
        summary: "Diving into narrative world-building and character arcs.",
        details: "For leisure, i spend more time with thriller novels and movies and involve myself in various sporting activities."
    },
    {
        id: "values",
        icon: "🌱",
        title: "Lifestyle & Advocacy",
        summary: "I just love animals duh!",
        details: "I follow a vegetarian lifestyle. Outside of school, I dedicate real personal time to supporting, caring for, and adopting street cats in my locality."
    },
    {
        id: "quest",
        icon: "🚀",
        title: "Current Objective",
        summary: "Crushing complex technical and competitive milestones.",
        details: "Right now, since I have already acquired technical knowledge, I want to challenge myself with developing my managerial skills and thus have started pursuing my MBA."
    }
];

// 2. INITIALIZE & GENERATE CARDS DYNAMICALLY
const vaultGrid = document.getElementById('vault-grid');

function renderCards() {
    vaultGrid.innerHTML = profileData.map(card => `
        <div class="vault-card p-6 rounded-xl border border-glass cursor-pointer" data-id="${card.id}">
            <div class="flex justify-between items-start mb-2">
                <h3 class="text-lg font-bold">${card.icon} ${card.title}</h3>
                <span class="toggle-indicator font-mono text-xs text-slate-500">[ + ]</span>
            </div>
            <p class="summary-text text-sm text-slate-400">${card.summary}</p>
            <div class="detail-text hidden text-sm text-slate-300 mt-3 pt-3 border-t border-glass space-y-2">
                <p>${card.details}</p>
            </div>
        </div>
    `).join('');
}
renderCards();

// 3. INTERACTIVE CLICK MANAGER (EXPAND DETAILS)
vaultGrid.addEventListener('click', (e) => {
    const cardElement = e.target.closest('.vault-card');
    if (!cardElement) return;

    const detailDiv = cardElement.querySelector('.detail-text');
    const indicator = cardElement.querySelector('.toggle-indicator');
    const isHidden = detailDiv.classList.contains('hidden');

    // Toggle states smooth
    if (isHidden) {
        detailDiv.classList.remove('hidden');
        indicator.textContent = '[ - ]';
    } else {
        detailDiv.classList.add('hidden');
        indicator.textContent = '[ + ]';
    }
});

// 4. THEME SWITCHER LOGIC
const body = document.body;
const btnViolet = document.getElementById('btn-violet');
const btnEmerald = document.getElementById('btn-emerald');

btnViolet.addEventListener('click', () => {
    body.className = "theme-violet bg-space text-slate-100 font-sans min-h-screen transition-colors duration-500";
    btnViolet.classList.add('active');
    btnEmerald.classList.remove('active');
});

btnEmerald.addEventListener('click', () => {
    body.className = "theme-emerald bg-space text-zinc-100 font-sans min-h-screen transition-colors duration-500";
    btnEmerald.classList.add('active');
    btnViolet.classList.remove('active');
});

// 5. TERMINAL TYPEWRITER EFFECT
const mottoText = "Designing crisp digital architecture, analyzing deep logic sequences, and compiling clean solutions.";
let index = 0;

function typeTerminal() {
    if (index < mottoText.length) {
        document.getElementById('terminal-text').innerHTML += mottoText.charAt(index);
        index++;
        setTimeout(typeTerminal, 40); // speed controls the vibe
    }
}
window.onload = typeTerminal;