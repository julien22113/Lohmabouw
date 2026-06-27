const fs = require('fs');
const path = require('path');

// ─── Shared navbar ────────────────────────────────────────────────────────────
const navbar = `    <header id="navbar" class="scrolled">
        <div class="logo-container">
            <a href="index.html" class="logo-box">
                <svg class="logo-house" width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 9.5L12 3L21 9.5V20C21 20.5523 20.5523 21 20 21H15V15H9V21H4C3.44772 21 3 20.5523 3 20V9.5Z" fill="white" fill-opacity="0.95"/>
                    <path d="M9 21V15H15V21" stroke="rgba(74,143,231,0.6)" stroke-width="1.5"/>
                </svg>
                <span class="logo-name">Lohman Bouw</span>
            </a>
        </div>
        <nav class="nav-links">
            <ul>
                <li><a href="index.html">Home</a></li>
                <li class="dropdown">
                    <a href="portfolio.html">Portfolio <span class="arrow">&#9662;</span></a>
                    <ul class="dropdown-menu">
                        <li><a href="bedrijfsruimtes.html">Bedrijfsruimtes</a></li>
                        <li><a href="slaapkamers.html">Slaapkamers</a></li>
                        <li><a href="badkamers.html">Badkamers</a></li>
                        <li><a href="dakkapellen.html">Dakkapellen</a></li>
                    </ul>
                </li>
                <li class="dropdown">
                    <a href="specialisaties.html">Specialisaties <span class="arrow">&#9662;</span></a>
                    <ul class="dropdown-menu">
                        <li><a href="nieuwbouw.html">Nieuwbouw</a></li>
                        <li><a href="uitbreiding.html">Uitbreiding</a></li>
                        <li><a href="timmerwerken.html">Timmerwerken</a></li>
                        <li><a href="onderhoud.html">Onderhoud en Renovatie</a></li>
                    </ul>
                </li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </nav>
        <div class="hamburger" id="hamburger"><span></span><span></span><span></span></div>
    </header>`;

// ─── Shared footer (no logo block, just text) ─────────────────────────────────
const footer = `    <footer>
        <div class="footer-inner container">
            <div class="footer-col">
                <p class="footer-brand">Lohman Bouw</p>
                <p class="footer-desc">Dynamisch bouwbedrijf breed inzetbaar voor alle bouw-, verbouw- of onderhoudswerkzaamheden op en rond uw onroerend goed.</p>
            </div>
            <div class="footer-col">
                <h4>Navigatie</h4>
                <ul class="footer-links">
                    <li><a href="index.html">Home</a></li>
                    <li><a href="portfolio.html">Portfolio</a></li>
                    <li><a href="specialisaties.html">Specialisaties</a></li>
                    <li><a href="contact.html">Contact</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h4>Contact</h4>
                <p class="footer-desc">Essenburg 7<br>2402 KR Alphen aan den Rijn<br><br>
                    <a href="tel:0172432762">(0172) 432 762</a><br>
                    <a href="tel:0621287340">(06) 21 28 73 40</a>
                </p>
            </div>
        </div>
        <div class="footer-bottom"><p>&copy; 2026 Lohman Bouw. Alle rechten voorbehouden.</p></div>
    </footer>
    <script src="js/main.js"></script>
</body>
</html>`;

// ─── Page head ────────────────────────────────────────────────────────────────
function makeHead(title, desc) {
    return `<!DOCTYPE html>
<html lang="nl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | Lohman Bouw</title>
    <meta name="description" content="${desc}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&family=Inter:wght@400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>`;
}

// ─── Gallery page generator ───────────────────────────────────────────────────
function generateGalleryPage(filename, title, folderName, description, breadcrumbExtra) {
    const dirPath = path.join(__dirname, "Foto's", folderName);
    let images = [];
    if (fs.existsSync(dirPath)) {
        images = fs.readdirSync(dirPath).filter(f => /\.(jpg|jpeg|png|gif)$/i.test(f));
    }

    const breadcrumbs = `U bent hier: <a href="index.html">Home</a> &gt; <a href="portfolio.html">Portfolio</a> &gt; ${title}`;

    const galleryItems = images.map(img => {
        // Encode the filename but keep forward slashes intact
        const imgPath = `Foto's/${folderName}/${img}`.replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/ /g, '%20');
        return `                    <div class="gallery-item">
                        <img src="${imgPath}" alt="${title}" loading="lazy">
                    </div>`;
    }).join('\n');

    const content = `
    <main>
        <section class="page-header">
            <div class="container">
                <h1>${title}</h1>
                <div class="breadcrumbs">${breadcrumbs}</div>
            </div>
        </section>
        <section class="section-padding bg-light">
            <div class="container reveal">
                <p style="color:var(--muted); margin-bottom:1.5rem;">${description}</p>
                <div class="gallery-grid">
${galleryItems}
                </div>
                <div style="text-align:center; margin-top:3rem;">
                    <a href="portfolio.html" class="return-link">&larr; Terug naar portfolio</a>
                </div>
            </div>
        </section>
    </main>`;

    fs.writeFileSync(filename, makeHead(title, description) + '\n' + navbar + '\n' + content + '\n' + footer);
    console.log(`✓  ${filename}  (${images.length} foto's)`);
}

// ─── Text page generator ──────────────────────────────────────────────────────
function generateTextPage(filename, title, metaDesc, breadcrumbs, bodyHtml) {
    const content = `
    <main>
        <section class="page-header">
            <div class="container">
                <h1>${title}</h1>
                <div class="breadcrumbs">${breadcrumbs}</div>
            </div>
        </section>
        <section class="section-padding bg-light">
            <div class="container reveal">
                ${bodyHtml}
            </div>
        </section>
    </main>`;

    fs.writeFileSync(filename, makeHead(title, metaDesc) + '\n' + navbar + '\n' + content + '\n' + footer);
    console.log(`✓  ${filename}`);
}

// ════════════════════════════════════════════════════════════════
//  PORTFOLIO GALLERY PAGES  — real photos from correct folders
// ════════════════════════════════════════════════════════════════
generateGalleryPage('bedrijfsruimtes.html', 'Bedrijfsruimtes', 'Bedrijfsruimtes',
    'Hieronder een overzicht van door ons gerealiseerde bedrijfsruimtes.', true);

generateGalleryPage('slaapkamers.html', 'Slaapkamers', 'Slaapkamers',
    'Hieronder een overzicht van door ons gerealiseerde slaapkamers.', true);

generateGalleryPage('badkamers.html', 'Badkamers', 'Badkamers',
    'Hieronder een overzicht van door ons gerealiseerde badkamers.', true);

generateGalleryPage('dakkapellen.html', 'Dakkapellen', 'Dakkapellen',
    'Hieronder een overzicht van door ons gerealiseerde dakkapellen.', true);

// ════════════════════════════════════════════════════════════════
//  PORTFOLIO OVERVIEW — uses first photo from each real folder
// ════════════════════════════════════════════════════════════════
function getFirstPhoto(folderName) {
    const dirPath = path.join(__dirname, "Foto's", folderName);
    if (!fs.existsSync(dirPath)) return '';
    const files = fs.readdirSync(dirPath).filter(f => /\.(jpg|jpeg|png|gif)$/i.test(f));
    if (!files.length) return '';
    return `Foto's/${folderName}/${files[0]}`.replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/ /g, '%20');
}

const portfolioBody = `
<p class="section-subtitle" style="text-align:left; margin-bottom:2.5rem;">Hieronder vindt u een overzicht van onze projecten.</p>
<div class="portfolio-grid">
    <a href="bedrijfsruimtes.html" class="portfolio-card">
        <div class="portfolio-card-img">
            <img src="${getFirstPhoto('Bedrijfsruimtes')}" alt="Bedrijfsruimtes" loading="lazy">
            <div class="portfolio-card-overlay"><span>Bekijk projecten &rarr;</span></div>
        </div>
        <div class="portfolio-card-body"><h3>Bedrijfsruimtes</h3><p>Professionele bedrijfsruimtes op maat</p></div>
    </a>
    <a href="slaapkamers.html" class="portfolio-card">
        <div class="portfolio-card-img">
            <img src="${getFirstPhoto('Slaapkamers')}" alt="Slaapkamers" loading="lazy">
            <div class="portfolio-card-overlay"><span>Bekijk projecten &rarr;</span></div>
        </div>
        <div class="portfolio-card-body"><h3>Slaapkamers</h3><p>Stijlvolle slaapkamers & zolderindelingen</p></div>
    </a>
    <a href="badkamers.html" class="portfolio-card">
        <div class="portfolio-card-img">
            <img src="${getFirstPhoto('Badkamers')}" alt="Badkamers" loading="lazy">
            <div class="portfolio-card-overlay"><span>Bekijk projecten &rarr;</span></div>
        </div>
        <div class="portfolio-card-body"><h3>Badkamers</h3><p>Complete badkamers van slopen tot opbouwen</p></div>
    </a>
    <a href="dakkapellen.html" class="portfolio-card">
        <div class="portfolio-card-img">
            <img src="${getFirstPhoto('Dakkapellen')}" alt="Dakkapellen" loading="lazy">
            <div class="portfolio-card-overlay"><span>Bekijk projecten &rarr;</span></div>
        </div>
        <div class="portfolio-card-body"><h3>Dakkapellen</h3><p>Dakkapellen & kozijnen vakkundig geplaatst</p></div>
    </a>
</div>`;

generateTextPage('portfolio.html', 'Portfolio',
    'Bekijk het portfolio van Lohman Bouw: bedrijfsruimtes, slaapkamers, badkamers en dakkapellen.',
    'U bent hier: <a href="index.html">Home</a> &gt; Portfolio',
    portfolioBody);

// ════════════════════════════════════════════════════════════════
//  SPECIALISATIES PAGES
// ════════════════════════════════════════════════════════════════
const specCrumb = t => `U bent hier: <a href="index.html">Home</a> &gt; <a href="specialisaties.html">Specialisaties</a> &gt; ${t}`;
const specCTA   = `<div style="text-align:center; margin-top:2.5rem;"><a href="contact.html" class="btn primary-btn">Offerte Aanvragen</a></div>`;

generateTextPage('nieuwbouw.html', 'Nieuwbouw',
    'Lohman Bouw adviseert en bouwt uw nieuwbouwwoning volledig naar eigen wensen.',
    specCrumb('Nieuwbouw'),
    `<div style="max-width:750px; margin:0 auto;">
        <p style="font-size:1.05rem; color:var(--muted); margin-bottom:1.5rem;">U heeft zelf een huis te laten bouwen op een gekochte kavel, of een nieuwbouwwoning gekocht. Nieuwbouw heeft natuurlijk zijn voordelen. Je kan je huis helemaal naar eigen wensen ontwerpen en bouwen. Maar ook bij nieuwbouw heb je te maken met een aantal zaken (milieuverordeningen, bouwvoorschriften etc.) waarmee rekening gehouden moet worden. Het kan dus voorkomen dat niet alles precies door kan gaan zoals je graag zou willen. Hierin kunnen wij adviseren en tot een goede oplossing komen zodat uw wensen zo goed mogelijk nageleefd worden.</p>
        ${specCTA}
    </div>`);

generateTextPage('uitbreiding.html', 'Uitbreiding',
    'Lohman Bouw realiseert uitbreidingen van bestaande bouw, zoals op- en aanbouw.',
    specCrumb('Uitbreiding'),
    `<div style="max-width:750px; margin:0 auto;">
        <p style="font-size:1.05rem; color:var(--muted); margin-bottom:1.5rem;">Wilt u meer ruimte in uw woning of bedrijfspand? Lohman Bouw realiseert uitbreidingen van bestaande bouw, zoals op- en aanbouw. Wij zorgen voor een professionele en nette uitvoering die perfect aansluit bij uw bestaande situatie en wensen.</p>
        ${specCTA}
    </div>`);

generateTextPage('timmerwerken.html', 'Timmerwerken',
    'Fijn en grof timmerwerk door Lohman Bouw met oog voor detail en kwaliteit.',
    specCrumb('Timmerwerken'),
    `<div style="max-width:750px; margin:0 auto;">
        <p style="font-size:1.05rem; color:var(--muted); margin-bottom:1.5rem;">Lohman Bouw is uw specialist voor diverse timmerwerken, zowel fijn als grof. Of het nu gaat om het plaatsen van kozijnen, dakkapellen, houten gevelpanelen of het aanbrengen van dakramen: wij draaien onze hand er niet voor om. Elk werk wordt netjes en vakkundig afgeleverd.</p>
        ${specCTA}
    </div>`);

generateTextPage('onderhoud.html', 'Onderhoud & Renovatie',
    'Lohman Bouw voor al uw onderhoud- en renovatiewerkzaamheden aan woning of bedrijfspand.',
    specCrumb('Onderhoud & Renovatie'),
    `<div style="max-width:750px; margin:0 auto;">
        <p style="font-size:1.05rem; color:var(--muted); margin-bottom:1.5rem;">Uw bestaande woning of bedrijfspand moderniseren, onderhouden of compleet renoveren? Lohman Bouw verzorgt al het onderhoud en renovatiewerk vakkundig en keurig. Wij komen onze afspraken na en zorgen elke dag voor een schone werkplek.</p>
        ${specCTA}
    </div>`);

// Specialisaties overview
const specOverviewBody = `
<p class="spec-page-intro">Kies hieronder een van onze specialisaties voor meer informatie.</p>
<div class="services-grid">
    <a href="nieuwbouw.html" class="service-card">
        <div class="icon-wrapper"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></div>
        <h3>Nieuwbouw</h3>
        <p>Uw huis volledig naar eigen wensen ontworpen en gebouwd.</p>
    </a>
    <a href="uitbreiding.html" class="service-card">
        <div class="icon-wrapper"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg></div>
        <h3>Uitbreiding</h3>
        <p>Professionele op- en aanbouw voor meer woon- of werkruimte.</p>
    </a>
    <a href="timmerwerken.html" class="service-card">
        <div class="icon-wrapper"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg></div>
        <h3>Timmerwerken</h3>
        <p>Fijn en grof timmerwerk met oog voor detail en kwaliteit.</p>
    </a>
    <a href="onderhoud.html" class="service-card">
        <div class="icon-wrapper"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></div>
        <h3>Onderhoud & Renovatie</h3>
        <p>Uw bestaande pand moderniseren, onderhouden of renoveren.</p>
    </a>
</div>`;

generateTextPage('specialisaties.html', 'Specialisaties',
    'Lohman Bouw is gespecialiseerd in nieuwbouw, uitbreiding, timmerwerken, onderhoud en renovatie.',
    'U bent hier: <a href="index.html">Home</a> &gt; Specialisaties',
    specOverviewBody);

console.log('\n✅ Alle paginas zijn gegenereerd.');
