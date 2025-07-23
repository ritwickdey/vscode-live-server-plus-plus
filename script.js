// المنتجات المتاحة في المتجر
const products = [
    {
        id: 1,
        name: "جهاز كمبيوتر محمول",
        description: "جهاز كمبيوتر محمول عالي الأداء مناسب للعمل والألعاب",
        price: 3500,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "هاتف ذكي",
        description: "هاتف ذكي متطور بكاميرا عالية الدقة وبطارية طويلة المدى",
        price: 2200,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "سماعات لاسلكية",
        description: "سماعات لاسلكية بتقنية إلغاء الضوضاء وجودة صوت ممتازة",
        price: 450,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "ساعة ذكية",
        description: "ساعة ذكية لمتابعة اللياقة البدنية والإشعارات",
        price: 800,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "كاميرا رقمية",
        description: "كاميرا رقمية احترافية لالتقاط أفضل الصور",
        price: 4200,
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "جهاز تابلت",
        description: "جهاز تابلت للعمل والترفيه بشاشة عالية الدقة",
        price: 1800,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    }
];

// سلة التسوق
let cart = [];

// تحديث عداد سلة التسوق
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    cartCount.textContent = cart.length;
}

// عرض المنتجات
function displayProducts() {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">${product.price} ريال</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> أضف للسلة
                </button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// إضافة منتج إلى سلة التسوق
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCount();
        showNotification('تم إضافة المنتج إلى سلة التسوق!');
        saveCartToLocalStorage();
    }
}

// حفظ سلة التسوق في التخزين المحلي
function saveCartToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// استرداد سلة التسوق من التخزين المحلي
function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// عرض إشعار
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        z-index: 3000;
        box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
        animation: slideInRight 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// إضافة الأنيميشن للإشعارات
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// عرض سلة التسوق
function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');
    
    cartItems.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">سلة التسوق فارغة</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div style="display: flex; align-items: center;">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <h4>${item.name}</h4>
                        <p>${item.price} ريال</p>
                    </div>
                </div>
                <button onclick="removeFromCart(${index})" style="background: #dc3545; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItems.appendChild(cartItem);
        });
    }

    totalAmount.textContent = total;
}

// إزالة منتج من سلة التسوق
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    displayCart();
    saveCartToLocalStorage();
    showNotification('تم إزالة المنتج من سلة التسوق');
}

// التنقل السلس
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// إعداد أحداث النقر
function setupEventListeners() {
    // فتح سلة التسوق
    const cartIcon = document.querySelector('.cart-icon');
    const cartModal = document.getElementById('cartModal');
    const closeModal = document.querySelector('.close');

    cartIcon.addEventListener('click', () => {
        displayCart();
        cartModal.style.display = 'block';
    });

    // إغلاق سلة التسوق
    closeModal.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    // إغلاق سلة التسوق عند النقر خارجها
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // زر تسوق الآن
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', () => {
        document.querySelector('#products').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // إرسال نموذج الاتصال
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً');
        contactForm.reset();
    });

    // زر إتمام الشراء
    const checkoutBtn = document.querySelector('.checkout-btn');
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            showNotification('سلة التسوق فارغة!');
            return;
        }
        
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        showNotification(`تم إتمام الشراء بنجاح! المجموع: ${total} ريال`);
        cart = [];
        updateCartCount();
        displayCart();
        saveCartToLocalStorage();
        cartModal.style.display = 'none';
    });
}

// إضافة تأثيرات التمرير
function setupScrollEffects() {
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.95) 0%, rgba(118, 75, 162, 0.95) 100%)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            header.style.backdropFilter = 'none';
        }
    });
}

// إعداد تأثيرات الظهور عند التمرير
function setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.product-card, .about-content, .contact-content').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// البحث في المنتجات
function setupSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'البحث في المنتجات...';
    searchInput.style.cssText = `
        padding: 10px 15px;
        border: 2px solid #667eea;
        border-radius: 25px;
        font-family: 'Cairo', Arial, sans-serif;
        font-size: 1rem;
        width: 300px;
        margin-bottom: 2rem;
    `;

    const productsSection = document.querySelector('.products .container');
    const sectionTitle = productsSection.querySelector('.section-title');
    sectionTitle.after(searchInput);

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
        displayFilteredProducts(filteredProducts);
    });
}

// عرض المنتجات المفلترة
function displayFilteredProducts(filteredProducts) {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1/-1;">لم يتم العثور على منتجات</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">${product.price} ريال</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> أضف للسلة
                </button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// تشغيل التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromLocalStorage();
    displayProducts();
    setupEventListeners();
    setupSmoothScrolling();
    setupScrollEffects();
    setupIntersectionObserver();
    setupSearch();
    
    // إضافة تأثير التحميل
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// إضافة تأثير التحميل الأولي
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.3s ease';