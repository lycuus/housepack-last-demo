// ============================================
// HERO SLIDER - UTAMA (ImageSlider)
// ============================================

class HeroSlider {
    constructor() {
        this.slider = document.querySelector('.hero-slider');
        this.slides = document.querySelectorAll('.slide');
        this.dots = document.querySelectorAll('.slider-dot');
        this.prevBtn = document.querySelector('.slider-arrow.prev');
        this.nextBtn = document.querySelector('.slider-arrow.next');
        
        this.currentSlide = 0;
        this.totalSlides = this.slides.length;
        this.isAnimating = false;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000; // 5 detik
        
        this.init();
    }
    
    init() {
        // Inisialisasi slider pertama
        this.showSlide(this.currentSlide);
        
        // Event listeners untuk tombol
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        // Event listeners untuk dots
        if (this.dots.length > 0) {
            this.dots.forEach(dot => {
                dot.addEventListener('click', (e) => {
                    const slideIndex = parseInt(e.target.dataset.slide);
                    this.goToSlide(slideIndex);
                });
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });
        
        // Auto play
        this.startAutoPlay();
        
        // Pause auto play saat hover
        if (this.slider) {
            this.slider.addEventListener('mouseenter', () => this.stopAutoPlay());
            this.slider.addEventListener('mouseleave', () => this.startAutoPlay());
        }
        
        // Touch/swipe support untuk mobile
        this.setupTouchEvents();
        
        // Tunggu semua gambar load untuk atur ukuran
        this.waitForImages();
    }
    
    // Tunggu semua gambar load
    waitForImages() {
        const images = document.querySelectorAll('.slide-image');
        let loadedCount = 0;
        const totalImages = images.length;
        
        if (totalImages === 0) return;
        
        images.forEach(img => {
            if (img.complete) {
                loadedCount++;
                this.adjustImageSize(img);
            } else {
                img.addEventListener('load', () => {
                    loadedCount++;
                    this.adjustImageSize(img);
                });
            }
            
            img.addEventListener('error', () => {
                console.warn('Gambar gagal dimuat:', img.src);
                loadedCount++;
            });
        });
    }
    
    // Penanganan gambar responsif kini sepenuhnya ditangani CSS (aspect-ratio 16/9 + object-fit: cover)
    adjustImageSize() {}
    
    showSlide(index) {
        if (this.isAnimating) return;
        
        this.isAnimating = true;
        
        // Sembunyikan semua slide
        this.slides.forEach(slide => {
            slide.classList.remove('active');
            slide.style.transitionDelay = '0s';
        });
        
        // Non-aktifkan semua dots
        if (this.dots.length > 0) {
            this.dots.forEach(dot => {
                dot.classList.remove('active');
            });
        }
        
        // Tampilkan slide baru
        const newSlide = this.slides[index];
        const newDot = this.dots[index];
        
        // Delay untuk transisi yang lebih smooth
        setTimeout(() => {
            newSlide.classList.add('active');
            if (newDot) newDot.classList.add('active');
            
            // Adjust image size untuk slide aktif
            const img = newSlide.querySelector('.slide-image');
            if (img && img.complete) {
                this.adjustImageSize(img);
            }
            
            // Reset animating flag setelah transisi selesai
            setTimeout(() => {
                this.isAnimating = false;
            }, 800);
        }, 50);
        
        this.currentSlide = index;
    }
    
    nextSlide() {
        if (this.isAnimating) return;
        
        const nextIndex = (this.currentSlide + 1) % this.totalSlides;
        this.goToSlide(nextIndex);
    }
    
    prevSlide() {
        if (this.isAnimating) return;
        
        const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.goToSlide(prevIndex);
    }
    
    goToSlide(index) {
        if (this.isAnimating || index === this.currentSlide) return;
        
        this.showSlide(index);
        
        // Reset auto play timer
        this.resetAutoPlay();
    }
    
    startAutoPlay() {
        this.stopAutoPlay(); // Hentikan yang lama jika ada
        
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
    
    resetAutoPlay() {
        this.stopAutoPlay();
        this.startAutoPlay();
    }
    
    setupTouchEvents() {
        if (!this.slider) return;
        
        let touchStartX = 0;
        let touchEndX = 0;
        
        this.slider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        this.slider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        }, { passive: true });
    }
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const difference = startX - endX;
        
        if (Math.abs(difference) > swipeThreshold) {
            if (difference > 0) {
                // Swipe kiri = next
                this.nextSlide();
            } else {
                // Swipe kanan = prev
                this.prevSlide();
            }
        }
    }
    
    // Method untuk mendapatkan slide saat ini
    getCurrentSlide() {
        return this.currentSlide;
    }
    
    // Method untuk mendapatkan total slide
    getTotalSlides() {
        return this.totalSlides;
    }
}

// ============================================
// MOBILE NAVIGATION
// ============================================

// ============================================
// MOBILE FLOATING GLASS DOCK & ACTIVE NAVIGATION
// ============================================

const mobileDockItems = document.querySelectorAll('.mobile-dock-item');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLinks(sectionId) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });

    // Untuk dock mobile (5 ikon), section #about dipetakan ke #home agar pil tetap aktif
    const dockTargetId = sectionId === 'about' ? 'home' : sectionId;
    mobileDockItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && href.startsWith('#')) {
            item.classList.toggle('active', href === `#${dockTargetId}`);
        }
    });
}

mobileDockItems.forEach(item => {
    item.addEventListener('click', () => {
        const href = item.getAttribute('href');
        if (href && href.startsWith('#')) {
            mobileDockItems.forEach(el => el.classList.remove('active'));
            item.classList.add('active');
        }
    });
});

// ============================================
// SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// ACTIVE NAVIGATION LINK ON SCROLL
// ============================================

if (sections.length > 0 && (navLinks.length > 0 || mobileDockItems.length > 0)) {
    window.addEventListener('scroll', () => {
        let current = 'home';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if(scrollY >= (sectionTop - 120)) {
                current = section.getAttribute('id') || current;
            }
        });
        
        updateActiveLinks(current);
    });
}

// ============================================
// FORM HANDLING
// ============================================

const messageForm = document.getElementById('messageForm');
const newsletterForm = document.getElementById('newsletterForm');

if(messageForm) {
    messageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name')?.value;
        const email = document.getElementById('email')?.value;
        const subject = document.getElementById('subject')?.value;
        const message = document.getElementById('message')?.value;
        
        // In a real application, you would send this data to a server
        // For this demo, we'll just show an alert
        alert(`Terima kasih ${name}! Pesan Anda telah berhasil dikirim. Kami akan menghubungi Anda di ${email} segera.`);
        
        // Reset form
        messageForm.reset();
    });
}

if(newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]')?.value;
        
        if (email) {
            // In a real application, you would send this data to a server
            // For this demo, we'll just show an alert
            alert(`Terima kasih telah berlangganan newsletter kami dengan email: ${email}`);
            
            // Reset form
            newsletterForm.reset();
        }
    });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================

window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if(header) {
        if(window.scrollY > 50) {
            header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
    }
});

// ============================================
// RESIZE HANDLER UNTUK IMAGE SLIDER
// ============================================

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        const slider = document.querySelector('.hero-slider');
        if (slider) {
            const images = slider.querySelectorAll('.slide-image');
            images.forEach(img => {
                if (img.complete && window.heroSlider && typeof window.heroSlider.adjustImageSize === 'function') {
                    window.heroSlider.adjustImageSize(img);
                }
            });
        }
    }, 250); // Debounce 250ms
});

// ============================================
// INITIALIZE EVERYTHING WHEN DOM IS READY
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Hero Slider
    if (document.querySelector('.hero-slider')) {
        const slider = new HeroSlider();
        
        // Expose slider instance ke window untuk debugging
        window.heroSlider = slider;
        
        console.log('Hero Slider initialized with', slider.getTotalSlides(), 'slides');
    }
    
    // Initialize other components if needed
    console.log('Website initialized successfully!');
});

// ============================================
// FALLBACK: Jika ada gambar error
// ============================================

document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG' && e.target.classList.contains('slide-image')) {
        console.error('Image failed to load:', e.target.src);
        // Bisa tambahkan fallback image atau styling di sini
        e.target.style.backgroundColor = '#333';
    }
}, true);

// Brand Trust Section - Enhanced JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const brandSliderTrack = document.querySelector('.brand-slider-track');
    const brandSliderContainer = document.querySelector('.brand-slider-container');
    
    // Clone logos untuk infinite scroll yang mulus
    function cloneLogosForInfiniteScroll() {
        const logos = brandSliderTrack.querySelectorAll('.brand-logo');
        const totalWidth = Array.from(logos).reduce((total, logo) => {
            return total + logo.offsetWidth + 30; // 30px adalah gap
        }, 0);
        
        // Clone logos jika belum ada duplikat
        if (logos.length <= 12) {
            logos.forEach(logo => {
                const clone = logo.cloneNode(true);
                brandSliderTrack.appendChild(clone);
            });
        }
    }
    
    // Fungsi untuk mengontrol kecepatan berdasarkan ukuran layar
    function updateAnimationSpeed() {
        const screenWidth = window.innerWidth;
        let animationDuration = 40; // default untuk desktop
        
        if (screenWidth < 992) {
            animationDuration = 50;
        }
        if (screenWidth < 768) {
            animationDuration = 60;
        }
        if (screenWidth < 576) {
            animationDuration = 70;
        }
        
        // Update animation duration
        brandSliderTrack.style.animationDuration = `${animationDuration}s`;
    }
    
    // Tambahkan efek hover yang lebih smooth
    brandSliderContainer.addEventListener('mouseenter', function() {
        brandSliderTrack.style.animationPlayState = 'paused';
        
        // Tambahkan efek blur ringan saat hover
        this.style.filter = 'blur(1px)';
        setTimeout(() => {
            this.style.filter = 'blur(0)';
        }, 300);
    });
    
    brandSliderContainer.addEventListener('mouseleave', function() {
        brandSliderTrack.style.animationPlayState = 'running';
    });
    
    // Update saat resize
    window.addEventListener('resize', function() {
        updateAnimationSpeed();
    });
    
    // Update awal
    cloneLogosForInfiniteScroll();
    updateAnimationSpeed();
    
    // Auto pause saat tidak terlihat di viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                brandSliderTrack.style.animationPlayState = 'paused';
            } else {
                brandSliderTrack.style.animationPlayState = 'running';
            }
        });
    }, { threshold: 0.1 });
    
    observer.observe(brandSliderContainer);
    
    // Tambahkan efek klik pada logo (untuk mobile)
    document.querySelectorAll('.brand-logo').forEach(logo => {
        logo.addEventListener('click', function() {
            if (window.innerWidth < 768) {
                this.classList.toggle('active');
                
                // Reset others
                document.querySelectorAll('.brand-logo').forEach(otherLogo => {
                    if (otherLogo !== this) {
                        otherLogo.classList.remove('active');
                    }
                });
            }
        });
    });
});


// Data produk Kardus (tanpa harga dan kapasitas)
const productsData = [
    {
        id: 1,
        name: "Mailer Corrugated Box",
        category: "Standard",
        description: "Kardus dengan lapisan bergelombang ganda untuk perlindungan ekstra. Ideal untuk pengiriman barang-barang berat dan produk yang membutuhkan perlindungan maksimal.",
        unit: "pcs",
        badge: "Best Seller",
        features: [
            "Ketebalan sampai dengan 5mm untuk perlindungan maksimal",
            "Kapasitas muat hingga 20kg",
            "Tersedia dalam berbagai ukuran",
            "Ramah lingkungan dan dapat didaur ulang"
        ],
        img: "https://res.cloudinary.com/dzebttvyi/image/upload/v1766645066/box1_gzsx1f.png",
        details: "Kardus Bergelombang Ganda adalah solusi pengemasan terbaik untuk barang-barang berat dan rentan rusak. Dengan struktur bergelombang ganda, kardus ini memberikan perlindungan maksimal terhadap benturan dan tekanan selama proses pengiriman. Materialnya yang kuat namun ringan membuatnya ideal untuk berbagai kebutuhan pengiriman logistik.",
        specs: {
            material: "Kertas Kraft Bergelombang",
            thickness: "3-5 mm",
            sizes: "Berbagai ukuran tersedia"
        }
    },
    {
        id: 2,
        name: "Mailer Box Sepatu/Sendal",
        category: "Ekonomis",
        description: "Kardus berkualitas dengan harga terjangkau, untuk pengemasan alas kaki seperti sepatu dan sendal",
        unit: "pcs",
        badge: "Hemat",
        features: [
            "Ketebalan sampai dengan 3mm",
            "Kapasitas muat hingga 10kg",
            "Desain simple dan mudah dirakit",
            "Cocok untuk produk ringan hingga sedang"
        ],
        img: "https://res.cloudinary.com/dzebttvyi/image/upload/v1766645692/Desain_tanpa_judul_2_duuysp.png",
        details: "Kardus Ekonomis Premium menawarkan keseimbangan sempurna antara kualitas dan harga. Dirancang khusus untuk usaha kecil dan menengah, kardus ini memiliki ketahanan yang baik untuk produk-produk dengan berat sedang. Desainnya yang sederhana memudahkan proses perakitan dan pengemasan, menghemat waktu dan tenaga kerja.",
        specs: {
            material: "Kertas Kraft Standar",
            thickness: "3 mm",
            sizes: "Standar S/M/L"
        }
    },
    {
        id: 3,
        name: "Kustom full print ataupun ukuran",
        category: "Kustom",
        description: "Kardus dengan desain dan printing sesuai permintaan. Perkuat brand identity dengan kemasan yang menarik dan profesional.",
        unit: "pcs",
        badge: "Kustom",
        features: [
            "Desain sesuai permintaan pelanggan",
            "Full color printing berkualitas tinggi",
            "Finishing doff/glossy sesuai kebutuhan",
            "Minimum order 3000 pcs"
        ],
        img: "https://res.cloudinary.com/dzebttvyi/image/upload/v1766645062/box2_kov5ly.png",
        details: "Kardus Kustom Printing adalah solusi untuk bisnis yang ingin menonjolkan identitas merek melalui kemasan produk. Dengan teknologi printing terbaru, kami dapat mencetak desain sesuai keinginan Anda dengan kualitas warna yang tajam dan tahan lama. Pilih berbagai opsi finishing seperti doff atau glossy untuk menambah kesan premium pada kemasan produk Anda.",
        specs: {
            material: "Kertas Kraft Premium",
            thickness: "3-5 mm (disesuaikan)",
            sizes: "Custom sesuai permintaan"
        }
    },
];

// Generate product cards
function generateProductCards() {
    const productsContainer = document.getElementById('products-container');
    
    productsData.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // Format features list
        const featuresList = product.features.map(feature => 
            `<li><i class="fas fa-check-circle"></i> ${feature}</li>`
        ).join('');
        
        productCard.innerHTML = `
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            
            <div class="product-img">
                <img src="${product.img}" alt="${product.name}" loading="lazy">
            </div>
            
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <ul class="product-features">
                    ${featuresList}
                </ul>
                
                <div class="product-footer">
                    <button class="btn-product view-details" data-id="${product.id}">
                        <i class="fas fa-info-circle"></i> Lihat Detail Produk
                    </button>
                </div>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });
    
    // Add event listeners to detail buttons
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            openProductModal(productId);
        });
    });
}

// Open product modal
function openProductModal(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modal-body');
    
    // Format features list for modal
    const featuresList = product.features.map(feature => 
        `<li><i class="fas fa-check"></i> ${feature}</li>`
    ).join('');
    
    // Format specs for modal
    const specsList = product.specs ? 
        Object.entries(product.specs).map(([key, value]) => 
            `<li><strong>${formatSpecKey(key)}:</strong> ${value}</li>`
        ).join('') : '';
    
    modalBody.innerHTML = `
        <div class="modal-product-content">
            <div class="modal-product-img">
                <img src="${product.img}" alt="${product.name}">
            </div>
            
            <div class="modal-product-info">
                <h2>${product.name}</h2>
                <span class="modal-product-category">${product.category}</span>
                
                <p class="modal-product-description">${product.description}</p>
                
                <h3>Fitur Utama:</h3>
                <ul class="modal-product-features">
                    ${featuresList}
                </ul>
                
                ${specsList ? `
                <div class="specs-box">
                    <h3>Spesifikasi Teknis:</h3>
                    <ul class="modal-specs-list">
                        ${specsList}
                    </ul>
                </div>
                ` : ''}
                
                <div class="modal-product-details">
                    <h3>Detail Produk</h3>
                    <p>${product.details}</p>
                </div>
                
                <div class="modal-footer">
                    <a href="#contact" class="modal-action-btn close-and-contact">
                        <i class="fas fa-envelope"></i> Konsultasi Sekarang
                    </a>
                </div>
            </div>
        </div>
    `;
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Add event listener to close modal button
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', closeProductModal);
    
    // Add event listener to close and contact button
    const contactBtn = modal.querySelector('.close-and-contact');
    contactBtn.addEventListener('click', function() {
        closeProductModal();
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeProductModal();
        }
    });
}

// Helper function to format spec keys
function formatSpecKey(key) {
    const keyMap = {
        material: 'Material',
        thickness: 'Ketebalan',
        sizes: 'Ukuran Tersedia',
        capacity: 'Kapasitas'
    };
    return keyMap[key] || key.charAt(0).toUpperCase() + key.slice(1);
}

// Close product modal
function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    generateProductCards();
    
    // Add keyboard event to close modal with ESC key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeProductModal();
        }
    });
});

// Data testimoni untuk Housepack.id
const testimonialsData = [
    {
        id: 1,
        name: "Dhea",
        role: "CEO PT. Maju Jaya Abadi",
        company: "Perusahaan E-commerce",
        rating: 5,
        text: "Housepack.id telah menjadi partner terpercaya kami dalam penyediaan kardus packaging selama 2 tahun terakhir. Kualitas produk yang konsisten dan layanan pengiriman tepat waktu membuat proses bisnis kami lebih efisien. Terima kasih Housepack!",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
    },
    {
        id: 2,
        name: "Sari Dewi",
        role: "Owner",
        company: "Toko Online SariRasa",
        rating: 5,
        text: "Sebagai pelaku UMKM, saya sangat terbantu dengan layanan Housepack.id. Mereka tidak hanya menyediakan kardus berkualitas, tapi juga memberikan konsultasi packaging gratis. Hasilnya, produk saya sampai ke customer dalam kondisi prima. Highly recommended!",
        avatar: "https://res.cloudinary.com/dzebttvyi/image/upload/v1766645024/main-sample.png"
    },
    {
        id: 3,
        name: "Naufal",
        role: "Logistics Manager",
        company: "CV. Sejahtera Bersama",
        rating: 4,
        text: "Kami menggunakan kardus dari Housepack.id untuk distribusi produk ke seluruh Indonesia. Ketahanan kardus terhadap tekanan dan kelembaban sangat baik, sehingga mengurangi risiko kerusakan selama pengiriman. Harga yang kompetitif dengan kualitas premium.",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
    },
    {
        id: 4,
        name: "Ibnu",
        role: "Purchasing Head",
        company: "PT. Global Distribusi",
        rating: 5,
        text: "Housepack.id tidak hanya menjual kardus, tapi memberikan solusi packaging lengkap. Tim mereka membantu kami mendesain kardus custom dengan branding perusahaan. Hasilnya sangat profesional dan meningkatkan citra merek kami di mata klien.",
        avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
    },
    {
        id: 5,
        name: "Tamam",
        role: "Operations Director",
        company: "Startup Fintech",
        rating: 5,
        text: "Sebagai startup yang berkembang cepat, kami butuh supplier yang fleksibel. Housepack.id memenuhi kebutuhan kami dengan menyediakan kardus dalam berbagai ukuran dan jumlah, sesuai dengan fluktuasi permintaan. Layanan customer service mereka juga sangat responsif.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80"
    }
];

// Variabel global untuk slider
let currentSlide = 0;
let autoSlideInterval;
let isMobile = false;

// Fungsi untuk menampilkan rating bintang
function renderRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Fungsi untuk membuat slide testimoni
function createTestimonialSlide(testimonial, index) {
    const isActive = index === currentSlide;
    return `
        <div class="testimonial-slide ${isActive ? 'active' : ''}" data-slide="${index}">
            <div class="testimonial-content">
                <div class="testimonial-quote">"</div>
                <p class="testimonial-text">${testimonial.text}</p>
            </div>
            <div class="testimonial-author">
                <div class="author-avatar">
                    <img src="${testimonial.avatar}" alt="${testimonial.name}" loading="lazy">
                </div>
                <div class="author-info">
                    <h4>${testimonial.name}</h4>
                    <p>${testimonial.role} - ${testimonial.company}</p>
                    <div class="rating">
                        ${renderRating(testimonial.rating)}
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Fungsi untuk membuat dot indicator
function createSliderDot(index) {
    const isActive = index === currentSlide;
    return `<div class="slider-dot ${isActive ? 'active' : ''}" data-dot="${index}" 
            aria-label="Slide ${index + 1}"></div>`;
}

// Fungsi untuk merender slider testimoni
function renderTestimonialSlider() {
    const slider = document.getElementById('testimonial-slider');
    const dotsContainer = document.getElementById('slider-dots');
    
    if (!slider || !dotsContainer) return;
    
    // Reset konten
    slider.innerHTML = '';
    dotsContainer.innerHTML = '';
    
    // Buat slide untuk setiap testimonial
    testimonialsData.forEach((testimonial, index) => {
        slider.innerHTML += createTestimonialSlide(testimonial, index);
    });
    
    // Buat dots
    testimonialsData.forEach((_, index) => {
        dotsContainer.innerHTML += createSliderDot(index);
    });
}

// Fungsi untuk menampilkan slide tertentu
function showSlide(slideIndex) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dot');
    
    // Validasi indeks slide
    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }
    if (slideIndex < 0) {
        slideIndex = slides.length - 1;
    }
    
    // Update currentSlide
    currentSlide = slideIndex;
    
    // Update semua slide dan dots
    slides.forEach((slide, index) => {
        if (index === slideIndex) {
            slide.classList.add('active');
            slide.style.display = 'flex';
        } else {
            slide.classList.remove('active');
            slide.style.display = 'none';
        }
    });
    
    dots.forEach((dot, index) => {
        if (index === slideIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Fungsi untuk slide berikutnya
function nextSlide() {
    const slides = document.querySelectorAll('.testimonial-slide');
    showSlide((currentSlide + 1) % slides.length);
}

// Fungsi untuk slide sebelumnya
function prevSlide() {
    const slides = document.querySelectorAll('.testimonial-slide');
    showSlide((currentSlide - 1 + slides.length) % slides.length);
}

// Fungsi untuk mulai auto slide
function startAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
    }
    autoSlideInterval = setInterval(nextSlide, 5000);
}

// Fungsi untuk berhenti auto slide
function stopAutoSlide() {
    if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
    }
}

// Fungsi untuk reset auto slide
function resetAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
}

// Fungsi untuk update stats dengan animasi
function animateCounter(element, targetValue, duration = 2000) {
    if (!element) return;
    
    const startValue = 0;
    const increment = targetValue / (duration / 16);
    let currentValue = startValue;
    const isRating = element.id === 'rating-average';
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            element.textContent = isRating ? targetValue.toFixed(1) : targetValue + '+';
            clearInterval(timer);
        } else {
            element.textContent = isRating 
                ? Math.floor(currentValue * 10) / 10 
                : Math.floor(currentValue) + '+';
        }
    }, 16);
}

// Fungsi untuk inisialisasi testimonial stats
function initTestimonialStats() {
    const clientCount = document.getElementById('client-count');
    const projectCount = document.getElementById('project-count');
    const ratingAverage = document.getElementById('rating-average');
    
    if (!clientCount || !projectCount || !ratingAverage) return;
    
    // Hitung rata-rata rating
    const totalRating = testimonialsData.reduce((sum, testimonial) => sum + testimonial.rating, 0);
    const averageRating = totalRating / testimonialsData.length;
    
    // Animasikan counter
    setTimeout(() => animateCounter(clientCount, 500), 300);
    setTimeout(() => animateCounter(projectCount, 1200), 600);
    setTimeout(() => animateCounter(ratingAverage, averageRating), 900);
}

// Fungsi untuk setup touch/swipe events
function setupTouchEvents() {
    const slider = document.getElementById('testimonial-slider');
    if (!slider) return;
    
    let touchStartX = 0;
    let touchEndX = 0;
    const swipeThreshold = 50;
    
    slider.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoSlide();
    }, { passive: true });
    
    slider.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
        resetAutoSlide();
    }, { passive: true });
}

// Fungsi untuk setup event listeners
function setupEventListeners() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const dotsContainer = document.getElementById('slider-dots');
    const slider = document.getElementById('testimonial-slider');
    
    // Tombol next
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            nextSlide();
            resetAutoSlide();
        });
    }
    
    // Tombol prev
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            prevSlide();
            resetAutoSlide();
        });
    }
    
    // Dots
    if (dotsContainer) {
        dotsContainer.addEventListener('click', function(e) {
            if (e.target.classList.contains('slider-dot')) {
                const slideIndex = parseInt(e.target.getAttribute('data-dot'));
                if (!isNaN(slideIndex)) {
                    showSlide(slideIndex);
                    resetAutoSlide();
                }
            }
        });
    }
    
    // Hover events
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoSlide);
        slider.addEventListener('mouseleave', startAutoSlide);
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Skip jika ada input yang aktif
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
            return;
        }
        
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoSlide();
        }
    });
}

// Fungsi untuk mendeteksi mobile
function checkMobile() {
    isMobile = window.innerWidth <= 768;
    return isMobile;
}

// Fungsi untuk setup resize handler
function setupResizeHandler() {
    let resizeTimer;
    
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            checkMobile();
        }, 250);
    });
}

// Fungsi untuk menambahkan animasi CSS
function addSlideAnimation() {
    if (document.getElementById('slider-animation-style')) return;
    
    const style = document.createElement('style');
    style.id = 'slider-animation-style';
    style.textContent = `
        .testimonial-slide {
            transition: opacity 0.5s ease, transform 0.5s ease;
        }
        
        .testimonial-slide:not(.active) {
            opacity: 0;
            transform: translateX(20px);
            pointer-events: none;
        }
        
        .testimonial-slide.active {
            opacity: 1;
            transform: translateX(0);
        }
        
        .slider-dot {
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}

// Fungsi untuk setup intersection observer (pause saat tidak terlihat)
function setupIntersectionObserver() {
    if ('IntersectionObserver' in window) {
        const sliderSection = document.querySelector('.testimonial-section');
        if (!sliderSection) return;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startAutoSlide();
                } else {
                    stopAutoSlide();
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(sliderSection);
    }
}

// Fungsi utama untuk inisialisasi
function initTestimonialSlider() {
    // Tambahkan animasi CSS
    addSlideAnimation();
    
    // Render slider
    renderTestimonialSlider();
    
    // Inisialisasi stats
    initTestimonialStats();
    
    // Setup event listeners
    setupEventListeners();
    setupTouchEvents();
    setupResizeHandler();
    setupIntersectionObserver();
    
    // Mulai auto slide
    startAutoSlide();
}

// Event listener saat DOM siap
document.addEventListener('DOMContentLoaded', initTestimonialSlider);

// Export untuk debugging (opsional)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        testimonialsData,
        nextSlide,
        prevSlide,
        showSlide,
        startAutoSlide,
        stopAutoSlide,
        initTestimonialSlider
    };
}


// Simple JavaScript untuk Footer
document.addEventListener('DOMContentLoaded', function() {
    // Back to Top Button Functionality
    const backToTopButton = document.getElementById('backToTop');
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });
    
    // Scroll to top when clicked
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Update copyright year
    function updateCopyrightYear() {
        const copyrightElement = document.querySelector('.copyright');
        if (copyrightElement) {
            const currentYear = new Date().getFullYear();
            copyrightElement.textContent = `© 2019 - ${currentYear} PT Boxup Digital Indonesia. All Rights Reserved`;
        }
    }
    
    updateCopyrightYear();
    
    // Add hover effects to footer links
    const footerLinks = document.querySelectorAll('.footer-link, .bottom-link');
    
    footerLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.color = 'var(--primary-light)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.color = '';
        });
    });
    
    // Add animation to payment icons
    const paymentIcons = document.querySelectorAll('.payment-icon');
    paymentIcons.forEach((icon, index) => {
        icon.style.transitionDelay = `${index * 0.05}s`;
    });
    
    // Add animation to delivery methods
    const deliveryMethods = document.querySelectorAll('.delivery-method');
    deliveryMethods.forEach((method, index) => {
        method.style.transitionDelay = `${index * 0.1}s`;
    });
    
    // Mobile menu toggle for footer columns (optional for small screens)
    function initMobileFooterMenu() {
        if (window.innerWidth <= 768) {
            const footerColTitles = document.querySelectorAll('.footer-col-title');
            
            footerColTitles.forEach(title => {
                title.style.cursor = 'pointer';
                
                title.addEventListener('click', function() {
                    const linksList = this.nextElementSibling;
                    if (linksList && linksList.classList.contains('footer-links-list')) {
                        linksList.classList.toggle('active');
                        this.classList.toggle('active');
                    }
                });
            });
            
            // Add CSS for mobile dropdown
            const style = document.createElement('style');
            style.textContent = `
                @media (max-width: 768px) {
                    .footer-links-list {
                        max-height: 0;
                        overflow: hidden;
                        transition: max-height 0.3s ease;
                    }
                    
                    .footer-links-list.active {
                        max-height: 500px;
                    }
                    
                    .footer-col-title {
                        position: relative;
                        padding-right: 25px;
                    }
                    
                    .footer-col-title::before {
                        content: '+';
                        position: absolute;
                        right: 0;
                        top: 50%;
                        transform: translateY(-50%);
                        font-size: 1.3rem;
                        color: var(--primary-light);
                    }
                    
                    .footer-col-title.active::before {
                        content: '-';
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    initMobileFooterMenu();
    
    // Re-initialize on window resize
    window.addEventListener('resize', initMobileFooterMenu);
});
