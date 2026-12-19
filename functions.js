/* =======================
   1. SUBMISSION FORM
   ======================= */
const recForm = document.getElementById('community-rec-form');
const statusBox = document.getElementById('form-status');

if (recForm) {
  recForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const nameInput = document.getElementById('sender-name');
    const destInput = document.getElementById('rec-destination');
    const categoryInput = document.getElementById('rec-category');
    const featureInput = document.getElementById('rec-feature');
    const tipInput = document.getElementById('rec-tip');
    const gearInput = document.getElementById('rec-gear');

    const name = nameInput.value.trim().slice(0, 50);
    const destination = destInput.value.trim().slice(0, 60);
    const category = categoryInput ? categoryInput.value.trim().slice(0, 30) : '';
    const feature = featureInput ? featureInput.value.trim().slice(0, 40) : '';
    const tip = tipInput.value.trim().slice(0, 280);
    const gear = (gearInput.value.trim() || 'Comfortable walking shoes').slice(0, 80);

    if (!name) {
      statusBox.textContent = 'Please enter your name before submitting.';
      statusBox.className = 'status-message error';
      nameInput.focus();
      return;
    }
    if (!destination) {
      statusBox.textContent = 'Please enter a destination before submitting.';
      statusBox.className = 'status-message error';
      destInput.focus();
      return;
    }
    if (!tip) {
      statusBox.textContent = 'Please share a travel tip or recommendation before submitting.';
      statusBox.className = 'status-message error';
      tipInput.focus();
      return;
    }

    let savedPosts = [];
    try {
      const raw = JSON.parse(localStorage.getItem('travelCommunityPosts'));
      if (Array.isArray(raw)) savedPosts = raw;
    } catch (e) {
      savedPosts = [];
    }

    savedPosts.unshift({
      name,
      destination,
      category,
      feature,
      tip,
      gear,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()
    });
    savedPosts = savedPosts.slice(0, 50);

    localStorage.setItem('travelCommunityPosts', JSON.stringify(savedPosts));
    window.location.href = 'com_board.html';
  });
}

/* =======================
   2. GUESTBOOK 
   ======================= */
const feedContainer = document.getElementById('community-feed');

if (feedContainer && !recForm) {
  let savedPosts = [];
  try {
    const raw = JSON.parse(localStorage.getItem('travelCommunityPosts'));
    if (Array.isArray(raw)) savedPosts = raw;
  } catch (e) {
    savedPosts = [];
  }

  savedPosts.forEach((post) => {
    if (!post || typeof post.destination !== 'string') return;

    const article = document.createElement('article');
    article.className = 'passport-stamp';

    const header = document.createElement('div');
    header.className = 'stamp-header';

    const titleGroup = document.createElement('div');
    const heading = document.createElement('h4');
    heading.textContent = post.destination;

    const tagLine = document.createElement('div');
    tagLine.className = 'tag-group';

    if (post.feature) {
      const featTag = document.createElement('span');
      featTag.className = 'type-tag';
      featTag.textContent = post.feature;
      tagLine.appendChild(featTag);
    }
    if (post.category) {
      const catTag = document.createElement('span');
      catTag.className = 'vibe-tag';
      catTag.textContent = ` • ${post.category}`;
      tagLine.appendChild(catTag);
    }

    titleGroup.appendChild(heading);
    titleGroup.appendChild(tagLine);

    const dateBadge = document.createElement('span');
    dateBadge.className = 'stamp-date';
    dateBadge.textContent = post.date || '';

    header.appendChild(titleGroup);
    header.appendChild(dateBadge);

    const tipPara = document.createElement('p');
    tipPara.className = 'stamp-tip';
    tipPara.textContent = `"${post.tip}"`;

    const metaPara = document.createElement('p');
    metaPara.className = 'rec-meta';
    const strong = document.createElement('strong');
    strong.textContent = 'Travel Essential: ';
    const authorEm = document.createElement('em');
    authorEm.textContent = `Stamped by ${post.name}`;

    metaPara.appendChild(strong);
    metaPara.appendChild(document.createTextNode(`${post.gear} • `));
    metaPara.appendChild(authorEm);

    article.appendChild(header);
    article.appendChild(tipPara);
    article.appendChild(metaPara);

    feedContainer.prepend(article);
  });
}

/* =======================
   3. KEYBOARD SHORTCUTS 
   ======================= */
const filmStrips = Array.from(document.querySelectorAll('.film-strip'));
const scrollStep = 256;
let hoveredStrip = null;

filmStrips.forEach((strip) => {
    strip.addEventListener('mouseenter', () => { hoveredStrip = strip; });
    strip.addEventListener('mouseleave', () => { hoveredStrip = null; });
});
function getMostVisibleStrip() {
    if (hoveredStrip) return hoveredStrip;
    let bestStrip = null;
    let maxVisiblePixels = 0;
    filmStrips.forEach((strip) => {
        const rect = strip.getBoundingClientRect();
        const visibleTop = Math.max(0, rect.top);
        const visibleBottom = Math.min(window.innerHeight, rect.bottom);
        const visiblePixels = Math.max(0, visibleBottom - visibleTop);

        if (visiblePixels > maxVisiblePixels) {
            maxVisiblePixels = visiblePixels;
            bestStrip = strip;
        }
    });
    return bestStrip;
}
document.addEventListener('keydown', (event) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        return;
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        const targetStrip = getMostVisibleStrip();
        if (!targetStrip) return;

        event.preventDefault();
        const direction = event.key === 'ArrowRight' ? scrollStep : -scrollStep;
        targetStrip.scrollBy({
            left: direction,
            behavior: 'smooth'
        });
    }
});
