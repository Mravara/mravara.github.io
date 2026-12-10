/* ===== Project Data ===== */
const projects = [
    {
        title: 'UFO ROBOT GRENDIZER \u2013 The Feast of the Wolves',
        thumbnail: 'res/img/Grendizer/Grendizer_00.png',
        media: [
            { type: 'image', src: 'res/img/Grendizer/Grendizer_01.png' },
            { type: 'image', src: 'res/img/Grendizer/Grendizer_02.png' },
            { type: 'image', src: 'res/img/Grendizer/Grendizer_03.png' },
            { type: 'image', src: 'res/img/Grendizer/Grendizer_04.png' },
            { type: 'image', src: 'res/img/Grendizer/Grendizer_05.png' }
        ],
        platforms: [
            { name: 'Steam', icon: 'fa fa-steam', url: 'https://store.steampowered.com/app/2295970/UFO_ROBOT_GRENDIZER__The_Feast_of_the_Wolves/' },
            { name: 'PlayStation 4 & 5', icon: 'fab fa-playstation', url: 'https://store.playstation.com/en-us/concept/10007629' },
            { name: 'Xbox One & Series X', icon: 'fa-brands fa-xbox', url: 'https://www.xbox.com/en-US/games/store/ufo-robot-grendizer-the-feast-of-the-wolves/9P0ZTJDML54K' },
            { name: 'Nintendo Switch', icon: 'fa-brands fa-nintendoswitch', url: 'https://www.nintendo.com/us/store/products/ufo-robot-grendizer-the-feast-of-the-wolves-switch/' },
            { name: 'Epic Games', icon: '', url: 'https://store.epicgames.com/en-US/p/goldorak-d90cf1' }
        ],
        description: 'An interesting action/adventure game adapted from the cult animated series, requiring creative solutions and critical thinking. I led a brilliant team of six professionals over 18 months to achieve this wonder.',
        contributions: [
            'Optimized memory usage by 75% by implementing addressables system.',
            'Boosted CPU performance by 600% on PC and Gen 9.',
            'Boosted CPU performance by additional 300% on Gen 8.',
            'Finally, increased the performances on Nintendo Switch by additional 2000%.'
        ],
        tech: ['Unity', 'C#', 'Burst', 'Jobs', 'Multithreading', 'Custom ECS', 'Custom Rendering', 'Addressable Asset System']
    },
    {
        title: 'I Hate Running Backwards',
        thumbnail: 'res/img/IHRB/IHRB_00.png',
        media: [
            { type: 'video', src: 'https://www.youtube.com/embed/c2AdNqV1zKk?si=H83sbb6bbo3dm8pS' },
            { type: 'image', src: 'res/img/IHRB/IHRB_01.png' },
            { type: 'image', src: 'res/img/IHRB/IHRB_02.png' },
            { type: 'image', src: 'res/img/IHRB/IHRB_03.png' },
            { type: 'image', src: 'res/img/IHRB/IHRB_04.png' },
            { type: 'image', src: 'res/img/IHRB/IHRB_05.png' }
        ],
        platforms: [
            { name: 'Steam', icon: 'fa fa-steam', url: 'https://store.steampowered.com/app/575820/I_Hate_Running_Backwards/' },
            { name: 'PlayStation 4', icon: 'fab fa-playstation', url: 'https://store.playstation.com/en-us/product/UP3643-CUSA12259_00-000000000000IHRB' },
            { name: 'Xbox One', icon: 'fa-brands fa-xbox', url: 'https://www.xbox.com/en-US/games/store/i-hate-running-backwards/C3Z4C9CNSLRJ' },
            { name: 'Nintendo Switch', icon: 'fa-brands fa-nintendoswitch', url: 'https://www.nintendo.com/us/store/products/i-hate-running-backwards-switch/' }
        ],
        description: "I Hate Running Backwards is a never-ending adrenaline packed shoot'em down roguelite that puts the emphasis on destruction and fighting never ending waves of enemies while time traveling through procedurally generated worlds!",
        contributions: [
            'Entire game logic.',
            'Procedural world generation.',
            '12 playable characters.',
            'A lot of enemies and bosses.',
            "I don't even know how many weapons.",
            'Environment destruction.',
            'Leveling and progression.',
            'Achievements.',
            'Leaderboards.',
            'Perks.'
        ],
        tech: ['Unity', 'C#', 'Addressable Asset System', 'FMOD']
    },
    {
        title: 'Survival Game #1',
        thumbnail: 'res/img/Survival_01/Survival01_00.png',
        media: [
            { type: 'image', src: 'res/img/Survival_01/Survival01_01.png' },
            { type: 'image', src: 'res/img/Survival_01/Survival01_02.png' },
            { type: 'image', src: 'res/img/Survival_01/Survival01_03.png' },
            { type: 'image', src: 'res/img/Survival_01/Survival01_04.png' },
            { type: 'image', src: 'res/img/Survival_01/Survival01_05.png' },
            { type: 'image', src: 'res/img/Survival_01/Survival01_06.png' }
        ],
        platforms: [],
        description: 'A multiplayer science-fantasy survival first-person shooter set in a unique world full of danger.',
        contributions: [
            'World Streaming',
            'Client-side prediction',
            'Crafting system',
            'Player Controller',
            'Base building',
            'Harvesting',
            'Stat-altering buffs',
            'Quest System',
            'Enemies and bosses'
        ],
        tech: ['Unity', 'C#', 'Unity Addressable Asset System', 'GitLab CI/CD', 'PowerShell', 'SQLite', 'MLAPI', 'Photon Bolt']
    },
    {
        title: 'Survival Game #2',
        thumbnail: 'res/img/Survival_02/Survival02_00.png',
        media: [
            { type: 'image', src: 'res/img/Survival_02/Survival02_01.png' },
            { type: 'image', src: 'res/img/Survival_02/Survival02_02.png' },
            { type: 'image', src: 'res/img/Survival_02/Survival02_03.png' },
            { type: 'image', src: 'res/img/Survival_02/Survival02_04.png' },
            { type: 'image', src: 'res/img/Survival_02/Survival02_05.png' }
        ],
        platforms: [],
        description: 'A survival game with a quirky twist! Step into a funky world where nothing is as it seems. Complete quests to build your reputation with various organizations and unlock unique perks to set yourself apart. Take part in global events that can impact the entire server, keeping the adventure fresh and full of surprises.',
        contributions: [
            'Client-side prediction.',
            'Weapon system.',
            'Weapon attachments system.',
            'Bullet physics and logic.',
            'Addressable asset system.',
            'Crafting.',
            'Quests.',
            'Reputation system.',
            'Global loot manager.',
            'Spatial partitioning.',
            'CPU Optimizations.'
        ],
        tech: ['Unity', 'C#', 'MLAPI', 'JSON']
    },
    {
        title: 'RPG Project #1',
        thumbnail: 'res/img/RPG_01/RPG1_00.png',
        media: [
            { type: 'image', src: 'res/img/RPG_01/RPG1_00.png' },
            { type: 'image', src: 'res/img/RPG_01/RPG1_01.png' }
        ],
        platforms: [],
        description: 'A 3D isometric role-playing game which blends classic gameplay mechanics with innovative twists within a distinctive world. Here the biggest challenge was managing thousands of ragdoll enemies rushing towards the player.',
        contributions: [
            'Entire game logic.',
            'Level generation.',
            'Enemy spawn mechanic.',
            'Abilities and attacks.',
            'Enemies and Bosses.',
            'Leveling and progression.',
            'Vertex animations.',
            'Quests.',
            'Perks.'
        ],
        tech: ['Unity', 'C#']
    },
    {
        title: 'RPG Project #2',
        thumbnail: 'res/img/RPG_02/RPG_00.png',
        media: [
            { type: 'image', src: 'res/img/RPG_02/RPG_01.png' },
            { type: 'image', src: 'res/img/RPG_02/RPG_02.png' }
        ],
        platforms: [],
        description: 'This 3D isometric RPG is set in a unique, otherworldly realm, blending souls-like combat with innovative mechanics. Combat requires precise attention to animations, as specific segments can block actions like movement, dodging, or additional attacks. The flexible system allows designers to fine-tune these settings without the need for a programmer.<br><br>In addition to its dynamic combat, the game features a unique dimension-jumping mechanic. Players can shift between red, green, and blue dimensions, each affecting the world differently. Enemies come equipped with weapons, shields, and abilities, each tied to a specific color. Jumping to the matching dimension removes that color\u2014strategically executed, this mechanic can render enemies powerless.',
        contributions: [
            'Dimension-jumping mechanic.',
            'Player Controller.',
            { text: 'Souls-like Combat system:', sub: ['Combat mechanics', 'Animation frame based attack states', 'Blocking animations', 'Animation canceling'] }
        ],
        tech: ['Unreal Engine', 'C++', 'Blueprints Visual Scripting']
    },
    {
        title: 'Phageborn',
        thumbnail: 'res/img/Phageborn/Phageborn_00.png',
        media: [
            { type: 'image', src: 'res/img/Phageborn/Phageborn_00.png' },
            { type: 'image', src: 'res/img/Phageborn/Phageborn_01.png' },
            { type: 'image', src: 'res/img/Phageborn/Phageborn_02.png' }
        ],
        platforms: [
            { name: 'Steam', icon: 'fa fa-steam', url: 'https://store.steampowered.com/app/1037990/PHAGEBORN_Online_Card_Game/' }
        ],
        description: 'An immersive online card game that combines rich and engaging lore, with deep and strategic gameplay.',
        contributions: [
            'Consulting.',
            'In-engine deck builder tool.',
            'Hand and card management.',
            'AI'
        ],
        tech: ['Unity', 'C#', 'Entitas']
    },
    {
        title: 'Monster Loops',
        thumbnail: 'res/img/MonsterLoops/MonsterLoops_00.png',
        media: [
            { type: 'image', src: 'res/img/MonsterLoops/MonsterLoops_00.png' },
            { type: 'video', src: 'https://www.youtube.com/embed/arW6aq8ZA28?si=02J8A8NNzt_msTmP' }
        ],
        platforms: [
            { name: 'iOS', icon: 'fa fa-apple' }
        ],
        description: 'Monster Loops is a break-neck arcade puzzle game for mobile platforms. The goal is to get the best score possible. By collecting more monster, you increase your score multiplier. By trapping other monsters within your selection, you gain even bigger multiplier and special powerups.',
        contributions: [
            'Entire game logic.',
            'Spawn and connection logic.',
            'Implemented SFX and VFX.',
            'Implemented powerups.',
            'Implemented leaderboards.'
        ],
        tech: ['Unity', 'C#']
    },
    {
        title: "Don't Be Afraid",
        thumbnail: 'res/img/DontBeAfraid/DBA_00.png',
        media: [
            { type: 'image', src: 'res/img/DontBeAfraid/DBA_01.png' },
            { type: 'video', src: 'https://www.youtube.com/embed/dhRVWKzmCo4?si=Rlwwj5wnHqNfatuW&start=15' }
        ],
        platforms: [
            { name: 'PC', icon: 'fa fa-laptop' }
        ],
        description: "Don't Be Afraid is a squad-based puzzle platformer that won first place at the Nordeus Hackathon in 2015.<br><br>The goal is to collect lost cubes and guide them to safety through portals. Players can switch between an angel and a devil, transforming both the world and their relationship with the cubes. As an angel, the cubes are drawn to you and follow wherever you go. As a devil, they flee in fear.<br><br>Mastering this push-and-pull mechanic is the key to solving puzzles and overcoming obstacles.",
        contributions: [
            'Entire game logic.'
        ],
        tech: ['Unity', 'C#']
    },
    {
        title: 'The Forgotten Echos',
        thumbnail: 'res/img/TheForgottenEchos/TFE_00.png',
        media: [
            { type: 'image', src: 'res/img/TheForgottenEchos/TFE_01.png' },
            { type: 'image', src: 'res/img/TheForgottenEchos/TFE_02.png' },
            { type: 'image', src: 'res/img/TheForgottenEchos/TFE_03.png' },
            { type: 'image', src: 'res/img/TheForgottenEchos/TFE_04.png' },
            { type: 'image', src: 'res/img/TheForgottenEchos/TFE_05.png' },
            { type: 'image', src: 'res/img/TheForgottenEchos/TFE_06.png' }
        ],
        platforms: [
            { name: 'PC', icon: 'fa fa-laptop' },
            { name: 'iOS', icon: 'fa fa-apple' },
            { name: 'Android', icon: 'fa fa-android' }
        ],
        description: 'The Forgotten Echos is a visual novel set in space. It features rich dialogue and intricate puzzles. This was done in an in-house framework for visual novels. The entire game\'s logic was completed in just a few weeks.',
        contributions: [
            'Entire game logic.',
            'Visual novel framework.',
            'Scripting support.',
            'Save/Load system.',
            'Ink integration.',
            'Service locator pattern.',
            'Event bus pattern.'
        ],
        tech: ['Unity', 'C#', 'Inky']
    },
    {
        title: 'Freelancer',
        thumbnail: 'res/img/Freelancer/Freelancer_00.png',
        media: [
            { type: 'image', src: 'res/img/Freelancer/Freelancer_00.png' }
        ],
        platforms: [
            { name: 'PC', icon: 'fa fa-laptop' }
        ],
        description: 'A fun project where I recreated some of the systems from one of my favorite games. I implemented all the ship-related features, just as they are in the original game.',
        contributions: [
            'Physics-based spaceship controller.',
            'Targeting system.',
            'Engine kill feature.',
            'Cruise system.',
            'Inertia in space.',
            'Weapons and bullet logic.'
        ],
        tech: ['Python', 'Kivy']
    },
    {
        title: 'Point the way, Josh!',
        thumbnail: 'res/img/PTWJ/PTWJ_00.png',
        media: [
            { type: 'image', src: 'res/img/PTWJ/PTWJ_00.png' }
        ],
        platforms: [
            { name: 'PC', icon: 'fa fa-laptop' },
            { name: 'iOS', icon: 'fa fa-apple' },
            { name: 'Android', icon: 'fa fa-android' }
        ],
        description: 'Point the way, Josh! is a relaxing puzzle game where the goal is to help Josh to find his way home. A player draws a path which a rocket follows, then regulates the thruster to avoid hazards.',
        contributions: [
            'Entire game logic.'
        ],
        tech: ['Unity', 'C#']
    },
    {
        title: 'Swing Game',
        thumbnail: 'res/img/Swing/Swing_00.png',
        media: [
            { type: 'image', src: 'res/img/Swing/Swing_00.png' }
        ],
        platforms: [
            { name: 'iOS', icon: 'fa fa-apple' },
            { name: 'Android', icon: 'fa fa-android' }
        ],
        description: 'Hypercasual game about jumping through the city on swinging platforms.',
        contributions: [
            'Entire game logic.'
        ],
        tech: ['Unity', 'C#']
    },
    {
        title: 'Follow The Leader',
        thumbnail: 'res/img/FollowTheLeader/FTL_00.png',
        media: [
            { type: 'image', src: 'res/img/FollowTheLeader/FTL_00.png' }
        ],
        platforms: [
            { name: 'PC', icon: 'fa fa-laptop' }
        ],
        description: 'A narrative-based game about a brave heroes who saved the world. The environment is changing in real-time as the narrator addresses certain features.',
        contributions: [
            'Entire game logic.'
        ],
        tech: ['Unity', 'C#']
    },
    {
        title: 'Dotnnection',
        thumbnail: 'res/img/Dotnnection/Dotnnection_00.png',
        media: [
            { type: 'image', src: 'res/img/Dotnnection/Dotnnection_00.png' }
        ],
        platforms: [
            { name: 'iOS', icon: 'fa fa-apple' },
            { name: 'Android', icon: 'fa fa-android' },
            { name: 'Windows Phone', icon: 'fa fa-windows' }
        ],
        description: 'Fast-paced reflex game where the goal is to collect dots on the screen as fast as possible.',
        contributions: [
            'Entire game logic.'
        ],
        tech: ['Unity', 'C#']
    },
    {
        title: 'Deadman',
        thumbnail: 'res/img/Deadman/Deadman_00.png',
        media: [
            { type: 'image', src: 'res/img/Deadman/Deadman_00.png' }
        ],
        platforms: [
            { name: 'Linux', icon: 'fa fa-linux' }
        ],
        description: 'A text-based game written in a custom engine. I used Kivy framework to display the images, highlight keywords and play sound effects.',
        contributions: [
            'Entire engine and game logic.'
        ],
        tech: ['Python', 'Kivy']
    }
];

/* ===== State ===== */
let currentSlide = 0;
let currentProject = null;

/* ===== DOM ===== */
document.addEventListener('DOMContentLoaded', () => {
    renderPortfolio();
    updateYear();
    initScrollAnimations();
    initModalEvents();
    initScrollHint();
});

/* ===== Scroll Hint ===== */
function initScrollHint() {
    const hint = document.getElementById('scroll-hint');
    const grid = document.getElementById('portfolio-grid');

    // Hide once the bottom of the last card row is on screen.
    const update = () => {
        const moreBelow = grid.getBoundingClientRect().bottom > window.innerHeight + 20;
        hint.classList.toggle('visible', moreBelow);
    };

    hint.addEventListener('click', () => {
        window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' });
    });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
}

/* ===== Render Portfolio ===== */
function renderPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    grid.innerHTML = projects.map((p, i) => `
        <div class="card fade-in" data-index="${i}">
            <div class="card-image-wrapper">
                <img class="card-image" src="${p.thumbnail}" alt="${escapeHtml(p.title)}" loading="lazy">
                <div class="card-overlay"></div>
            </div>
            <div class="card-info">
                <div class="card-title">${escapeHtml(p.title)}</div>
                <div class="card-tech">${p.tech.slice(0, 4).map(t => `<span>${escapeHtml(t)}</span>`).join('')}</div>
            </div>
        </div>
    `).join('');

    grid.querySelectorAll('.card').forEach(card => {
        card.addEventListener('click', () => openModal(parseInt(card.dataset.index)));
    });
}

/* ===== Modal ===== */
function openModal(index) {
    currentProject = projects[index];
    currentSlide = 0;

    // Build carousel
    const carousel = document.getElementById('carousel');
    carousel.innerHTML = currentProject.media.map(m => {
        if (m.type === 'video') {
            return `<div class="carousel-slide"><iframe src="${m.src}" title="${escapeHtml(currentProject.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`;
        }
        return `<div class="carousel-slide"><img src="${m.src}" alt="${escapeHtml(currentProject.title)}"></div>`;
    }).join('');

    // Dots
    const dots = document.getElementById('carousel-dots');
    if (currentProject.media.length > 1) {
        dots.innerHTML = currentProject.media.map((_, i) =>
            `<button class="carousel-dot${i === 0 ? ' active' : ''}" data-slide="${i}"></button>`
        ).join('');
        dots.querySelectorAll('.carousel-dot').forEach(dot => {
            dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.slide)));
        });
    } else {
        dots.innerHTML = '';
    }

    updateCarouselButtons();

    // Build body
    const body = document.getElementById('modal-body');
    let html = `<h3 class="modal-project-title">${escapeHtml(currentProject.title)}</h3>`;

    // Platforms
    if (currentProject.platforms.length > 0) {
        html += '<div class="modal-platforms">';
        currentProject.platforms.forEach(p => {
            const icon = p.icon ? `<i class="${p.icon}"></i> ` : '';
            if (p.url) {
                html += `<a href="${p.url}" target="_blank" rel="noopener">${icon}${escapeHtml(p.name)}</a>`;
            } else {
                html += `<span>${icon}${escapeHtml(p.name)}</span>`;
            }
        });
        html += '</div>';
    }

    // Description
    html += `<div class="modal-description">${currentProject.description}</div>`;

    // Contributions
    if (currentProject.contributions.length > 0) {
        html += '<p class="modal-contributions-title">Contributions</p><ul class="modal-contributions">';
        currentProject.contributions.forEach(c => {
            if (typeof c === 'object' && c.sub) {
                html += `<li>${escapeHtml(c.text)}<ul>${c.sub.map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ul></li>`;
            } else {
                html += `<li>${escapeHtml(c)}</li>`;
            }
        });
        html += '</ul>';
    }

    // Tech
    html += '<p class="modal-tech-label">Tech Stack</p><div class="modal-tech">';
    currentProject.tech.forEach(t => { html += `<span>${escapeHtml(t)}</span>`; });
    html += '</div>';

    body.innerHTML = html;

    // Show
    document.getElementById('modal-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.remove('active');
    document.body.style.overflow = '';

    // Stop videos
    setTimeout(() => {
        document.querySelectorAll('#carousel iframe').forEach(iframe => {
            iframe.src = '';
        });
    }, 300);
}

function goToSlide(index) {
    if (!currentProject) return;
    currentSlide = Math.max(0, Math.min(index, currentProject.media.length - 1));
    document.getElementById('carousel').style.transform = `translateX(-${currentSlide * 100}%)`;

    document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });

    updateCarouselButtons();
}

function updateCarouselButtons() {
    if (!currentProject) return;
    const len = currentProject.media.length;
    document.getElementById('carousel-prev').classList.toggle('hidden', len <= 1);
    document.getElementById('carousel-next').classList.toggle('hidden', len <= 1);
}

/* ===== Events ===== */
function initModalEvents() {
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', e => {
        if (e.target === e.currentTarget) closeModal();
    });
    document.getElementById('carousel-prev').addEventListener('click', e => {
        e.stopPropagation();
        if (currentProject) goToSlide((currentSlide - 1 + currentProject.media.length) % currentProject.media.length);
    });
    document.getElementById('carousel-next').addEventListener('click', e => {
        e.stopPropagation();
        if (currentProject) goToSlide((currentSlide + 1) % currentProject.media.length);
    });
    document.addEventListener('keydown', e => {
        if (!document.getElementById('modal-overlay').classList.contains('active')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft' && currentProject) goToSlide((currentSlide - 1 + currentProject.media.length) % currentProject.media.length);
        if (e.key === 'ArrowRight' && currentProject) goToSlide((currentSlide + 1) % currentProject.media.length);
    });
}

/* ===== Scroll Animations ===== */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ===== Utilities ===== */
function updateYear() {
    const el = document.getElementById('year');
    if (el) el.textContent = new Date().getFullYear();
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
