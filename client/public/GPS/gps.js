
document.addEventListener("DOMContentLoaded", function() {
    var map = L.map('map').setView([20.5937, 78.9629], 20); // Centered on India

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);

    // Example marker (remove or update as needed)
    L.marker([20.5937, 78.9629]).addTo(map)
      .bindPopup('Rocket Location')
      .openPopup();
  });
document.addEventListener("DOMContentLoaded", function() {
    const navLinks = document.querySelectorAll('.nav-btn');
    const currentPath = window.location.pathname;

    navLinks.forEach(link => {
        link.classList.remove('active');
        // Use startsWith for partial match (for subpages)
        if (
            link.getAttribute('href') === currentPath ||
            (link.getAttribute('href') !== "/" && currentPath.startsWith(link.getAttribute('href')))
        ) {
            link.classList.add('active');
        }
        // Special case for home
        if (link.getAttribute('href') === "/" && currentPath === "/") {
            link.classList.add('active');
        }
    });
});