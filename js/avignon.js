/* Au Pestacle ce soir — Pages Avignon
   Les cartes viennent de data/avignon-XXXX.json (modifiable dans Pages CMS).
   Usage : <div id="avignon-sections" data-src="data/avignon-2026.json"></div> */
(function () {
  const root = document.getElementById('avignon-sections');
  if (!root) return;

  const SECTIONS = [
    { note: 3, id: 'section-hhh', titre: 'Coup de cœur absolu' },
    { note: 2, id: 'section-hh',  titre: 'Très recommandé' },
    { note: 1, id: 'section-h',   titre: 'Recommandé' },
    { note: 0, id: 'section-bof', titre: 'Bof' },
  ];
  const STYLES = ['theatre', 'danse', 'cirque', 'vivant'];

  const esc = s => String(s ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const safeUrl = u => {
    u = String(u ?? '').trim();
    return /^(https?:\/\/|\/|assets\/|data\/)/i.test(u) ? u : '';
  };

  function hMarkup(n) {
    return Array.from({ length: 3 }, (_, i) =>
      `<span style="color:${i < n ? 'var(--accent)' : '#D8D8D8'};letter-spacing:2px;">H</span>`
    ).join('');
  }

  function card(s) {
    const note   = Number(s.note) || 0;
    const style  = STYLES.includes(s.style) ? s.style : 'theatre';
    const photo  = safeUrl(s.photo || s.photo_url); /* envoyée, sinon adresse web */
    const lien   = safeUrl(s.lien);
    const photoHTML = photo
      ? `<div class="avi-card__photo"><img src="${esc(photo)}" alt="${esc(s.titre)}" loading="lazy"></div>`
      : `<div class="avi-card__photo avi-card__photo--theatre"><div class="avi-card__photo-placeholder" aria-hidden="true">🎭</div></div>`;
    const footer = lien
      ? `<a href="${esc(lien)}" class="avi-card__link" target="_blank" rel="noopener">${esc(s.texte_lien || 'Voir →')}</a>`
      : (s.mention ? `<span style="font-size:0.7rem;color:var(--gris);">${esc(s.mention)}</span>` : '');
    return `
          <article class="avi-card reveal${s.complet ? ' avi-card--sold-out' : ''}">
            <div class="avi-card__topbar">
              <span class="avi-card__h">${hMarkup(note)}</span>
              <div class="avi-card__right">${s.badge ? `<span class="avi-card__badge-deja">${esc(s.badge)}</span>` : ''}${s.genre ? `<span class="avi-card__genre avi-card__genre--${style}">${esc(s.genre)}</span>` : ''}</div>
            </div>
            ${photoHTML}
            <div class="avi-card__body">
              <h3 class="avi-card__title">${esc(s.titre)}${s.sous_titre ? ` <span style="font-weight:400;font-size:0.78rem;color:var(--gris);">${esc(s.sous_titre)}</span>` : ''}</h3>
              ${s.compagnie ? `<p class="avi-card__company">${esc(s.compagnie)}</p>` : ''}
              ${s.remarque ? `<p class="avi-card__company" style="font-style:normal;color:var(--accent);font-weight:600;">${esc(s.remarque)}</p>` : ''}
              ${s.lieu ? `<p class="avi-card__venue">${/^\p{L}/u.test(s.lieu) ? '📍 ' : ''}${esc(s.lieu)}</p>` : ''}
            </div>
            <div class="avi-card__footer">${footer}</div>
          </article>`;
  }

  function render(list) {
    const items = (Array.isArray(list) ? list : []).filter(s => s && s.titre && s.masque !== true);
    root.innerHTML = SECTIONS.map(sec => {
      const cards = items.filter(s => (Number(s.note) || 0) === sec.note);
      if (!cards.length) return '';
      return `
      <section class="avignon-section" aria-labelledby="${sec.id}">
        <div class="avignon-section__header">
          <span class="avignon-section__h">${hMarkup(sec.note)}</span>
          <h2 class="avignon-section__title" id="${sec.id}">${sec.titre}</h2>
          <span class="avignon-section__count">${cards.length} spectacle${cards.length > 1 ? 's' : ''}</span>
        </div>
        <div class="avignon-grid">${cards.map(card).join('')}
        </div>
      </section>`;
    }).join('');

    const total = document.getElementById('avignon-total');
    if (total) total.textContent = items.length;

    if (typeof window.apcsReveal === 'function') window.apcsReveal(root.querySelectorAll('.reveal'));
  }

  fetch(root.dataset.src, { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(render)
    .catch(() => {
      root.innerHTML = '<p style="padding:40px 0;color:var(--gris)">Erreur de chargement de la sélection.</p>';
    });
})();
