/* =========================================================
   GoûtAfricain — script commun à toutes les pages
   (en-tête, pied de page, apparitions au scroll, notifications)
   ========================================================= */

/* ---------- Icônes (SVG en ligne, sans bibliothèque) ---------- */
const ICONS = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
};

function icon(name, cls = 'icon') {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
}

// Remplace chaque <i data-icon="…"></i> par son icône
function hydrateIcons(root = document) {
    root.querySelectorAll('i[data-icon]').forEach(el => {
        el.outerHTML = icon(el.dataset.icon, el.className || 'icon');
    });
}

/* ---------- En-tête et pied de page partagés ---------- */
const NAV = [
    ['index.html', 'Accueil'],
    ['menu.html', 'La carte'],
    ['a_propos.html', 'La maison'],
    ['contact.html', 'Contact'],
];

const BRAND = '<span>Goût</span><em>Africain</em><span class="brand__dot" aria-hidden="true"></span>';

function renderLayout() {
    const page = document.body.dataset.page;
    const links = NAV.map(([href, label]) =>
        `<a href="${href}" class="nav__link${href.startsWith(page) ? ' is-active' : ''}"${href.startsWith(page) ? ' aria-current="page"' : ''}>${label}</a>`
    ).join('');

    document.body.insertAdjacentHTML('afterbegin', `
        <header class="header">
            <div class="container">
                <a href="index.html" class="brand" aria-label="GoûtAfricain, accueil">${BRAND}</a>
                <nav class="nav" aria-label="Navigation principale">
                    ${links}
                    <a href="reservation.html" class="btn btn--accent btn--sm">Réserver une table</a>
                </nav>
                <button class="burger" aria-label="Ouvrir le menu" aria-expanded="false"><span></span><span></span></button>
            </div>
        </header>`);

    document.body.insertAdjacentHTML('beforeend', `
        <footer class="footer">
            <div class="container">
                <div class="footer__top">
                    <div>
                        <a href="index.html" class="brand">${BRAND}</a>
                        <p class="footer__tagline">Une table pour toute l'Afrique : des recettes de famille, du Maroc à l'Afrique du Sud.</p>
                    </div>
                    <div>
                        <h4>Le restaurant</h4>
                        <ul>
                            <li><a href="menu.html">La carte</a></li>
                            <li><a href="reservation.html">Réserver une table</a></li>
                            <li><a href="a_propos.html">La maison</a></li>
                            <li><a href="contact.html">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Nous trouver</h4>
                        <ul>
                            <li>Randa Bakwai, Zinder, Niger</li>
                            <li><a href="tel:+22796931275">+227 96 93 12 75</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Horaires</h4>
                        <div class="hours">
                            <div><span>Lun – Ven</span><span class="num">12h – 23h</span></div>
                            <div><span>Samedi</span><span class="num">12h – 00h</span></div>
                            <div><span>Dimanche</span><span class="num">12h – 22h</span></div>
                        </div>
                    </div>
                </div>
                <p class="footer__academic">
                    <span class="badge">Projet académique</span>
                    <span>Site réalisé en deuxième année d'études. Les réservations et les paiements sont simulés : rien n'est enregistré ni débité.</span>
                </p>
                <div class="footer__bottom">
                    <span>© ${new Date().getFullYear()} GoûtAfricain · Conception et développement : Hamissou Nomao Anas</span>
                    <a href="politique_conditions.html">Confidentialité et conditions</a>
                </div>
            </div>
        </footer>
        <div class="toast" role="status" aria-live="polite">${icon('check')}<span></span></div>`);
}

/* ---------- En-tête : bordure au scroll + menu mobile ---------- */
function initHeader() {
    const header = document.querySelector('.header');
    const burger = document.querySelector('.burger');
    const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setOpen = open => {
        document.body.classList.toggle('menu-open', open);
        burger.setAttribute('aria-expanded', open);
        burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    };
    burger.addEventListener('click', () => setOpen(!document.body.classList.contains('menu-open')));
    document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
}

/* ---------- Apparition au scroll ---------- */
function initReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('is-visible')); return; }
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
        });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
}

/* ---------- Formulaire de contact (démonstration, sans envoi) ---------- */
function initContactForm() {
    const form = document.querySelector('#contact-form');
    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        form.reset();
        toast('Merci ! Ce site est une démonstration : votre message n\'a pas été envoyé.');
    });
}

/* ---------- Notification ---------- */
function toast(message) {
    const el = document.querySelector('.toast');
    el.querySelector('span').textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove('is-visible'), 4000);
}

renderLayout();
hydrateIcons();
initHeader();
initReveal();
initContactForm();
