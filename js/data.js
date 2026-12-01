/* Au Pestacle ce soir — Chargement des spectacles
   Source : data/spectacles.json (modifiable dans Pages CMS).
   window.apcsSpectacles : promesse de la liste des spectacles visibles,
   dans l'ordre du fichier (le plus ancien en premier). */
window.apcsSpectacles = fetch('data/spectacles.json', { cache: 'no-cache' })
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(list => (Array.isArray(list) ? list : [])
    .filter(s => s && s.id && s.titre && s.actif !== false)
    .map(s => ({
      ...s,
      note: s.note === '' || s.note == null ? null : Number(s.note),
      photo: s.photo || s.photo_url || '', /* photo envoyée, sinon adresse web */
    })));

/* Échappe un texte avant insertion dans du HTML */
window.apcsEsc = s => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
