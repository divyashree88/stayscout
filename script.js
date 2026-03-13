/* script.js */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if(menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Hamburger Animation
            const spans = menuToggle.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans.forEach(s => s.style = '');
            });
        });
    }

    // 2. Sticky Navbar Effect on Scroll
    const navbar = document.querySelector('.navbar');
    if(navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 3. Lazy Loading Fade-In Effect via Intersection Observer
    const lazyImages = document.querySelectorAll('.lazy-image');
    
    if('IntersectionObserver' in window && lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // Add fade-in styles
                    img.style.opacity = 0;
                    img.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                    
                    if (img.complete) {
                        img.style.opacity = 1;
                    } else {
                        img.addEventListener('load', () => {
                            img.style.opacity = 1;
                        });
                    }
                    
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '0px 0px 50px 0px' });

        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }

    // 4. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                // Account for fixed header height
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Enhance Search Button Interaction
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.querySelector('.search-box input');
    const typeSelect = document.querySelector('.search-box select');
    const listingsContainer = document.querySelector('.grid-container');
    
        const renderProperties = (properties) => {
        if (!listingsContainer) return;
        listingsContainer.innerHTML = '';
        
        if (properties.length === 0) {
            listingsContainer.innerHTML = '<p class="no-results" style="text-align: center; grid-column: 1 / -1; padding: 2rem;">No properties found. Try adjusting your search.</p>';
            return;
        }

        properties.forEach(prop => {
            const badgesHtml = prop.badges.map(b => {
                const badgeClass = b.includes('Verified') ? 'badge-verified' : 
                                  b.includes('Premium') ? 'badge-premium' : 'badge-featured';
                return `<span class="badge ${badgeClass}">${b}</span>`;
            }).join('');
            
            const amenitiesHtml = prop.amenities.map(a => `<span>${a}</span>`).join('');
            
            const html = `<article class="listing-card">
                    <div class="card-image-wrapper">
                        <img src="${prop.image}" alt="${prop.name}" class="lazy-image" loading="lazy" style="opacity: 1;">
                        ${badgesHtml}
                    </div>
                    <div class="card-content">
                        <div class="card-header">
                            <h3>${prop.name}</h3>
                            <span class="rating">★ ${prop.rating}</span>
                        </div>
                        <p class="location">${prop.location}</p>
                        <p class="room-type">${prop.type}</p>
                        <div class="amenities">
                            ${amenitiesHtml}
                        </div>
                        <div class="card-footer">
                            <span class="price">₹${prop.price.toLocaleString('en-IN')}<span class="period">/mo</span></span>
                            <a href="#" class="btn btn-outline">View Details</a>
                        </div>
                    </div>
                </article>`;
            listingsContainer.insertAdjacentHTML('beforeend', html);
        });
    };

    if(searchBtn && searchInput && typeSelect) {
        // Load properties on initial load
        fetch('http://localhost:3000/api/properties').then(res => res.json()).then(data => renderProperties(data));

        searchBtn.addEventListener('click', async () => {
            const query = searchInput.value;
            const typeValue = typeSelect.value;
            
            const originalText = searchBtn.textContent;
            searchBtn.textContent = 'Searching...';
            searchBtn.disabled = true;
            searchBtn.style.opacity = '0.7';
            
            try {
                let url = 'http://localhost:3000/api/properties?';
                if (query) url += `q=${encodeURIComponent(query)}&`;
                if (typeValue) url += `type=${encodeURIComponent(typeValue)}`;
                
                const response = await fetch(url);
                const properties = await response.json();
                
                renderProperties(properties);
                
                const listingsSection = document.getElementById('listings');
                if(listingsSection) {
                    const headerOffset = 80;
                    const elementPosition = listingsSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
            } catch(error) {
                console.error("Failed fetch:", error);
            } finally {
                searchBtn.textContent = originalText;
                searchBtn.disabled = false;
                searchBtn.style.opacity = '1';
            }
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') searchBtn.click();
        });
    }
});
