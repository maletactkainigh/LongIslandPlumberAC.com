

// Year
(function () {
  const y = document.getElementById('yr');
  if (y) y.textContent = new Date().getFullYear();
})();

// Products (icon-based circles)
(function () {
  const products = [
    { label: 'Leak Detection', icon: 'bi-droplet-fill' },
    { label: 'Water Heater Installation', icon: 'bi-droplet-half' },
    { label: 'Fixture Installation', icon: 'bi-water' },
    { label: 'COMMERCIAL Services', icon: 'bi-building' }
  ];
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = products.map(p => `
    <div class="col-6 col-md-3">
      <a href="#" class="product-card">
        <div class="product-circle"><i class="bi ${p.icon}"></i></div>
        <div class="product-label">${p.label}</div>
      </a>
    </div>
  `).join('');
})();

// Petite bathtubs grid
(function () {
  const petites = [
    { label: 'BRIGITTE PETITE', img: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&q=80&auto=format&fit=crop' },
    { label: 'AVA PETITE', img: 'https://images.unsplash.com/photo-1564540586988-aa4e53c3d799?w=600&q=80&auto=format&fit=crop' }
  ];
  const grid = document.getElementById('petiteGrid');
  if (!grid) return;
  grid.innerHTML = petites.map(p => `
    <div class="col-md-5 col-lg-4">
      <a href="#new" class="petite-card">
        <div class="petite-img-wrap"><img src="${p.img}" alt="${p.label}" loading="lazy" /></div>
        <div class="petite-label">${p.label}</div>
      </a>
    </div>
  `).join('');
})();

// Whitley collection grid
(function () {
  const whitley = [
    { label: 'AVA™', img: 'https://images.unsplash.com/photo-1564540586988-aa4e53c3d799?w=600&q=80&auto=format&fit=crop' },
    { label: 'GRETA™', img: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600&q=80&auto=format&fit=crop' },
    { label: 'JAYNE™', img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80&auto=format&fit=crop' },
    { label: 'BRIGITTE™', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&q=80&auto=format&fit=crop' },
    { label: 'LANA™', img: 'https://images.unsplash.com/photo-1604147495798-57beb5d6af73?w=600&q=80&auto=format&fit=crop' },
    { label: 'INGRID™', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80&auto=format&fit=crop' }
  ];
  const grid = document.getElementById('whitleyGrid');
  if (!grid) return;
  grid.innerHTML = whitley.map(w => `
    <div class="col-6 col-md-4 col-lg-2">
      <a href="#whitley" class="whitley-card">
        <div class="whitley-img-wrap"><img src="${w.img}" alt="${w.label}" loading="lazy" /></div>
        <div class="whitley-label">${w.label}</div>
      </a>
    </div>
  `).join('');
})();

// Close mobile menu on link click
(function () {
  const links = document.querySelectorAll('.main-link');
  links.forEach(link => link.addEventListener('click', () => {
    const collapse = document.getElementById('mainMenu');
    if (collapse && collapse.classList.contains('show')) {
      const bs = bootstrap.Collapse.getInstance(collapse) || new bootstrap.Collapse(collapse, { toggle: false });
      bs.hide();
    }
  }));
})();
