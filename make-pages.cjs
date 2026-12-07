const fs = require('node:fs');

const pages = { Home: '/', Menu: '/menu/', About: '/about/', Contact: '/contact/' };
const hours = '<dl class="hours"><div><dt>Sunday–Thursday</dt><dd data-assumed>8 am–10 pm</dd></div><div><dt>Friday–Saturday</dt><dd data-assumed>9 am–11 pm</dd></div></dl>';
const area = 'https://www.google.com/maps/search/?api=1&amp;query=Cairo%2C+Egypt';
const button = (url, label) => `<a class="btn action" href="${url}">${label}<span aria-hidden="true">↗</span></a>`;
const photo = (name, alt, hero = false) => `<img class="${hero ? 'hero__bg' : 'feature-photo'}" src="/assets/img/${name}.webp" alt="${alt}" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const hero = (location, heading, description, image, alt, action) => `<section class="hero hero--place" data-enter aria-labelledby="title">
  ${photo(image, alt, true)}
  <div class="wrap hero-grid">
    <div class="hero__text"><p class="location">${location}</p><h1 id="title">${heading}</h1></div>
    <div class="hero-aside"><p class="hero__lead">${description}</p>${action}</div>
  </div>
</section>`;
const statement = (heading, copy) => `<section class="section statement" data-moment="word-highlight" aria-labelledby="statement-title">
  <div class="wrap"><h2 class="section-label" id="statement-title">${heading}</h2><p class="mo-wh__text">${copy}</p></div>
</section>`;
const map = `<iframe title="Google Maps showing Cairo, Egypt" src="https://maps.google.com/maps?q=Cairo%2C%20Egypt&amp;z=11&amp;output=embed" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
const visit = `<section class="section visit" id="visit" aria-labelledby="visit-title">
  <div class="wrap"><h2 id="visit-title">Visit Roast &amp; Co</h2>
    <div class="split">
      <div><p class="district">Cairo, Egypt</p><h3>Opening hours</h3>${hours}${button(area, 'See the area')}</div>
      ${map}
    </div>
  </div>
</section>`;

const menu = [
  ['Espresso bar', [['Espresso', 75], ['Americano', 85], ['Cappuccino', 110], ['Flat white', 115], ['Latte', 120]]],
  ['Filter coffee', [['Batch brew', 95], ['V60 pour-over', 140]]],
  ['Cold coffee', [['Iced americano', 90], ['Iced latte', 125], ['Cold brew', 135]]],
  ['Pastries', [['Butter croissant', 85], ['Pain au chocolat', 105], ['Banana bread', 95]]],
];
const menuSection = `<section class="section" id="prices" aria-labelledby="menu-title">
  <div class="wrap"><h2 id="menu-title">Drinks &amp; pastries</h2><p class="price-note">Prices in Egyptian pounds (EGP)</p>
    <div class="menu-grid">${menu.map(([name, items]) => `<div class="menu-category"><h3>${name}</h3><dl>${items.map(([item, price]) => `<div><dt>${item}</dt><dd data-assumed>${price} EGP</dd></div>`).join('')}</dl></div>`).join('')}</div>
  </div>
</section>`;

const content = {
  Home: hero('Cairo, Egypt', 'Specialty coffee in Cairo', 'Espresso, pour-overs and something from the pastry counter.', 'espresso', 'Espresso flowing into a small white cup', button('/menu/', 'See the menu')) + visit + statement('From the coffee bar', 'A short <strong>espresso</strong> at the bar, a pour-over at the table, or a cold brew to take with you.'),
  Menu: hero('Roast &amp; Co', 'Specialty coffee menu', 'From a double espresso to a cold brew. All prices in Egyptian pounds.', 'bar', 'Hands tamping coffee grounds at an espresso bar', button('#prices', 'See the prices')) + menuSection + statement('Filter coffee', 'Order a <strong>pour-over</strong> when you have time to sit with a cup. For a quicker stop, ask for a batch brew.'),
  About: hero('Roast &amp; Co', 'A coffee bar in Cairo', 'Roast &amp; Co is a Cairo specialty coffee shop built around espresso and filter coffee.', 'roast', 'A metal sampler holding roasted coffee beans', button('/contact/', 'Plan a visit')) + `<section class="section" aria-labelledby="brewing"><div class="wrap"><h2 id="brewing">Espresso &amp; filter</h2><div class="split"><div><p class="district">Two ways to brew</p><p>Espresso is the base of our flat whites and iced lattes. For black coffee with a lighter body, try the V60.</p>${button('/menu/', 'See the menu')}</div>${photo('bar', 'Tamping coffee grounds into a portafilter')}</div></div></section>` + statement('At the counter', 'If you usually order a latte, try a <strong>flat white</strong> for a smaller cup with a stronger coffee taste.'),
  Contact: hero('Roast &amp; Co', 'Visit our Cairo coffee shop', 'Find the opening hours and see the Cairo area on Google Maps.', 'bar', 'An espresso bar with a barista tamping ground coffee', button('#visit', 'See opening hours')) + visit + `<section class="section statement" data-moment="word-highlight" aria-labelledby="contact-title"><div class="wrap"><h2 id="contact-title">WhatsApp</h2><p class="mo-wh__text">Have a question about the <strong>menu</strong> or opening hours?</p><p class="contact-note">A shop WhatsApp number hasn’t been added yet. You can open a draft in WhatsApp.</p>${button('https://wa.me/?text=Hi%2C%20I%20have%20a%20question%20about%20Roast%20%26%20Co.', 'Open WhatsApp')}</div></section>`,
};

for (const [page, path] of Object.entries(pages)) {
  const nav = Object.entries(pages).map(([label, href]) => `<a href="${href}"${page === label ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const title = page === 'Home' ? 'Roast & Co | Specialty coffee in Cairo' : `${page} | Roast & Co Cairo`;
  const folder = path === '/' ? '.' : '.' + path;
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(`${folder}/index.html`, `<!doctype html>
<html lang="en" data-type="place" data-radius="sharp" data-buttons="block" data-motion>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="page-type" content="place"><meta name="page-kind" content="place"><meta name="site-kind" content="other">
  <title>${title.replaceAll('&', '&amp;')}</title>
  <meta name="description" content="Roast &amp; Co specialty coffee in Cairo, Egypt.">
  <meta name="theme-color" content="#ebe5e3">
  <meta property="og:title" content="${title.replaceAll('&', '&amp;')}"><meta property="og:description" content="Specialty coffee in Cairo, Egypt."><meta property="og:type" content="website"><meta property="og:image" content="/assets/img/espresso.webp">
  <link rel="icon" href="/assets/mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/system.css"><link rel="stylesheet" href="/assets/motion/motion.css"><link rel="stylesheet" href="/style.css">
  <link rel="modulepreload" href="/assets/moments/moments.js"><link rel="modulepreload" href="/assets/moments/lib.js"><link rel="modulepreload" href="/assets/moments/word-highlight/moment.js">
  <script>document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)</script>
</head>
<body>
  <!-- Place. Rose grey and green, Bricolage and Figtree, place hero, word highlight. -->
  <header class="site-header"><div class="wrap header-grid">
    <a class="skip-link" href="#main">Skip to content</a>
    <a class="brand" href="/" aria-label="Roast &amp; Co home"><span class="brand-mark" aria-hidden="true"></span>Roast &amp; Co</a>
    <nav class="site-links" aria-label="Main navigation">${nav}</nav>
    <a class="visit-link" href="/contact/#visit">Plan a visit <span aria-hidden="true">↗</span></a>
  </div></header>
  <main id="main" tabindex="-1">${content[page]}</main>
  <footer class="site-footer"><div class="wrap footer-grid">
    <a class="brand" href="/">Roast &amp; Co</a>
    <div><p>Cairo, Egypt</p><a href="/contact/#visit">Opening hours</a></div>
    <div><a href="/menu/">Menu</a><br><a href="/contact/">Contact</a></div>
    <p class="credits"><a href="/credits.html">Photographs via Wikimedia Commons</a></p>
  </div></footer>
  <script type="module" src="/assets/motion/motion.js"></script><script type="module" src="/assets/moments/moments.js"></script>
</body>
</html>`);
}

