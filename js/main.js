// Sticky header shadow on scroll
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 10
    ? '0 4px 20px rgba(0,0,0,0.15)'
    : '0 2px 8px rgba(0,0,0,0.1)';
});

// Search toggle
document.getElementById('searchToggle').addEventListener('click', () => {
  document.getElementById('searchBar').classList.toggle('open');
});

// Mobile hamburger
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Load More button
const extraArticles = [
  {
    img: 'card-img-ai', cat: 'ai', catLabel: 'AI News',
    title: 'Google Gemini Ultra 2.0 Scores 95% on PhD-Level Reasoning Benchmark',
    excerpt: 'The new model from Google DeepMind sets a record on GPQA, surpassing human expert performance...',
    author: 'Anna Lee', date: 'June 10, 2026'
  },
  {
    img: 'card-img-tech', cat: 'tech', catLabel: 'Technology',
    title: 'Samsung Unveils 2nm AI Chips That Will Power Next-Gen Smartphones in 2027',
    excerpt: 'The Korean giant's new Exynos chip delivers 30% better performance per watt for on-device AI...',
    author: 'Kevin Park', date: 'June 10, 2026'
  },
  {
    img: 'card-img-sci', cat: 'science', catLabel: 'Science',
    title: 'AI Robot Performs Successful Surgery Without Human Assistance for the First Time',
    excerpt: 'A Johns Hopkins-developed surgical robot completed a laparoscopic procedure autonomously...',
    author: 'Dr. Ben Walsh', date: 'June 9, 2026'
  }
];

let loaded = false;
const btn = document.getElementById('loadMoreBtn');
if (btn) {
  btn.addEventListener('click', () => {
    if (loaded) return;
    const grid = document.getElementById('latestGrid');
    extraArticles.forEach(a => {
      const card = document.createElement('article');
      card.className = 'article-card';
      card.innerHTML = `
        <div class="card-img ${a.img}"></div>
        <div class="card-body">
          <span class="cat-badge ${a.cat}">${a.catLabel}</span>
          <h3><a href="article.html">${a.title}</a></h3>
          <p>${a.excerpt}</p>
          <div class="meta"><span>${a.author}</span><span>${a.date}</span></div>
        </div>`;
      grid.appendChild(card);
    });
    btn.textContent = 'No More Articles';
    btn.disabled = true;
    btn.style.opacity = '0.5';
    loaded = true;
  });
}
