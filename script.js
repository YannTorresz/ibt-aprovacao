// Variáveis globais
let isMenuOpen = false;

// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('Site IBT TELECOM carregado!');
    
    // Inicializa funcionalidades
    initScrollEffect();
    initSmoothScroll();
    initAnimations();
    initCarousel();
});

// Efeito de scroll no header
function initScrollEffect() {
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Scroll suave entre seções
function initSmoothScroll() {
    // Adiciona comportamento suave ao scroll
    document.documentElement.style.scrollBehavior = 'smooth';
}

// Função para scroll até seção específica - CORRIGIDA PARA MOBILE
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        // Calcula offset do header fixo
        const headerHeight = document.getElementById('header').offsetHeight;
        const elementPosition = element.offsetTop - headerHeight - 20;
        
        // Scroll suave para mobile e desktop
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
        
        // Fecha o menu mobile se estiver aberto
        if (isMenuOpen) {
            toggleMenu();
        }
    }
}

// Toggle do menu mobile - MELHORADO
function toggleMenu() {
    const navMobile = document.getElementById('nav-mobile');
    const menuIcon = document.getElementById('menu-icon');
    
    isMenuOpen = !isMenuOpen;
    
    if (isMenuOpen) {
        navMobile.style.display = 'block';
        menuIcon.className = 'fas fa-times';
        // Previne scroll do body quando menu está aberto
        document.body.style.overflow = 'hidden';
    } else {
        navMobile.style.display = 'none';
        menuIcon.className = 'fas fa-bars';
        // Restaura scroll do body
        document.body.style.overflow = 'auto';
    }
}

// Função para WhatsApp geral
function handleWhatsApp() {
    const message = 'Olá! Tenho interesse em contratar um plano de internet da IBT Telecom.';
    const whatsappUrl = `https://wa.me/558521806971?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Função para WhatsApp com plano específico
function handleWhatsAppPlan(planName) {
    const message = `Olá! Tenho interesse no plano de ${planName} da IBT TELECOM.`;
    const whatsappUrl = `https://wa.me/558521806971?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Função para WhatsApp com interesse geral nos aplicativos
function handleWhatsAppAppsGeral() {
    // Mensagem genérica sobre a contratação dos apps/streamings
    const message = `Olá! Tenho interesse em saber mais sobre os aplicativos e streamings disponíveis para contratação junto com meu plano da IBT Telecom.`;
    const whatsappUrl = `https://wa.me/558521806971?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Função para WhatsApp com especialista
function handleWhatsAppSpecialist() {
    const message = 'Olá! Gostaria de falar com um especialista sobre os planos de internet da IBT TELECOM.';
    const whatsappUrl = `https://wa.me/558521806971?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Inicializa animações e efeitos
function initAnimations() {
    // Intersection Observer para animações ao entrar na viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observa elementos para animação
    const animatedElements = document.querySelectorAll('.benefit-card, .plan-card, .contact-card, .app-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Efeitos de hover nos cards
document.addEventListener('DOMContentLoaded', function() {
    // Cards de benefícios
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
        });
    });

    // Cards de planos (incluindo o popular)
    const planCards = document.querySelectorAll('.plan-card');
    planCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (card.classList.contains('popular')) {
                this.style.transform = 'scale(1.07)';
                this.style.boxShadow = '0 25px 50px rgba(255, 204, 41, 0.3)';
            } else {
                this.style.transform = 'scale(1.05)';
                this.style.boxShadow = '0 20px 40px rgba(14, 106, 231, 0.2)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (card.classList.contains('popular')) {
                this.style.transform = 'scale(1.02)';
                this.style.boxShadow = 'none';
            } else {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = 'none';
            }
        });
    });

    // Cards de contato
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05) translateY(-5px)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
});

// Função para detectar clique fora do menu mobile
document.addEventListener('click', function(event) {
    const navMobile = document.getElementById('nav-mobile');
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (isMenuOpen && !navMobile.contains(event.target) && !menuToggle.contains(event.target)) {
        toggleMenu();
    }
});

// Fecha menu mobile ao redimensionar tela
window.addEventListener('resize', function() {
    if (window.innerWidth > 1024 && isMenuOpen) {
        toggleMenu();
    }
    // Reinicializa carrossel no resize
    initCarousel();
});

// Efeito parallax sutil no hero - OTIMIZADO PARA MOBILE
window.addEventListener('scroll', function() {
    // Só aplica parallax em telas maiores para melhor performance mobile
    if (window.innerWidth > 768) {
        const scrolled = window.pageYOffset;
        const heroVisual = document.querySelector('.hero-visual');
        
        if (heroVisual) {
            const rate = scrolled * -0.3;
            heroVisual.style.transform = `translateY(${rate}px)`;
        }
    }
});

// Contador animado para estatísticas
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
        const duration = 2000; // 2 segundos
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Mantém o formato original (com texto)
            const originalText = counter.textContent;
            const newText = originalText.replace(/\d+/, Math.floor(current));
            counter.textContent = newText;
        }, 16);
    });
}

// Ativa contador quando a seção hero fica visível
const heroObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', function() {
    const heroSection = document.getElementById('inicio');
    if (heroSection) {
        heroObserver.observe(heroSection);
    }
});

// Função para adicionar efeito de ondulação nos botões
function addRippleEffect() {
    const buttons = document.querySelectorAll('button, .btn-primary, .btn-secondary, .btn-plan, .btn-promo, .btn-specialist');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// CSS para efeito ripple
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Inicializa efeito ripple
document.addEventListener('DOMContentLoaded', addRippleEffect);

// Função para mostrar/ocultar botão de voltar ao topo
function initBackToTop() {
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopButton.className = 'back-to-top';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #0e6ae7, #1e40af);
        color: white;
        border: none;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(14, 106, 231, 0.3);
    `;
    
    document.body.appendChild(backToTopButton);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTopButton.style.opacity = '1';
            backToTopButton.style.visibility = 'visible';
        } else {
            backToTopButton.style.opacity = '0';
            backToTopButton.style.visibility = 'hidden';
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Inicializa botão de voltar ao topo
document.addEventListener('DOMContentLoaded', initBackToTop);

// Performance: debounce para eventos de scroll
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== Carrossel de Aplicativos (CORRIGIDO) =====
let currentSlide = 0;
let totalSlides = 0;
let cardsPerView = 1;

function initCarousel() {
    const wrapper = document.querySelector('.carousel-wrapper');
    const track = document.getElementById('carousel-track');
    const cards = Array.from(document.querySelectorAll('.app-card'));
    const indicatorsContainer = document.getElementById('carousel-indicators');

    if (!wrapper || !track || cards.length === 0 || !indicatorsContainer) return;

    // Define quantos cards mostrar por vez baseado na largura da tela
    const w = window.innerWidth;
    if (w >= 1280) cardsPerView = 4;
    else if (w >= 1024) cardsPerView = 3;
    else if (w >= 768) cardsPerView = 2;
    else cardsPerView = 1;

    // Pega gap do CSS
    const trackStyle = getComputedStyle(track);
    const gapPx = parseInt(trackStyle.gap) || 32;

    // Calcula largura de cada card
    const wrapperWidth = wrapper.clientWidth;
    const totalGap = gapPx * (cardsPerView - 1);
    const cardWidth = Math.max(0, Math.floor((wrapperWidth - totalGap) / cardsPerView));

    // Define largura dos cards
    cards.forEach(card => {
        card.style.width = cardWidth + 'px';
        card.style.flex = '0 0 auto';
    });

    // Calcula número total de slides
    totalSlides = Math.max(1, cards.length - cardsPerView + 1);
    
    // Garante slide atual válido
    if (currentSlide > totalSlides - 1) currentSlide = totalSlides - 1;
    if (currentSlide < 0) currentSlide = 0;

    // Recria indicadores
    indicatorsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.classList.add('indicator');
        dot.addEventListener('click', () => goToSlide(i));
        indicatorsContainer.appendChild(dot);
    }

    // Posiciona carrossel
    updateCarouselPosition(false);
    updateIndicators();

    // Adiciona suporte a toque/arraste
    addDragSupport(wrapper, track, cards);
}

function updateCarouselPosition(smooth = true) {
    const wrapper = document.querySelector('.carousel-wrapper');
    const track = document.querySelector('.carousel-track');
    const cards = document.querySelectorAll('.app-card');

    if (cards.length === 0 || !wrapper) return;

    const wrapperWidth = wrapper.clientWidth;
    const cardWidth = cards[0].offsetWidth;
    const cardGap = parseFloat(window.getComputedStyle(track).gap) || 0;
    
    // Calcula posição para alinhar à esquerda
    const leftAlignOffset = currentSlide * (cardWidth + cardGap);
    
    // Offset para centralizar (se necessário)
    const centeringOffset = 0; // Mantém alinhado à esquerda
    
    const translateX = -(leftAlignOffset - centeringOffset);

    if (smooth) {
        track.style.transition = 'transform 0.35s ease';
    } else {
        track.style.transition = 'none';
    }

    track.style.transform = `translateX(${translateX}px)`;
    updateIndicators();
}

function moveCarousel(direction) {
    if (totalSlides <= 1) return;
    currentSlide += direction;
    if (currentSlide < 0) currentSlide = totalSlides - 1;
    if (currentSlide >= totalSlides) currentSlide = 0;
    updateCarouselPosition(true);
    updateIndicators();
}

function goToSlide(index) {
    currentSlide = Math.max(0, Math.min(index, totalSlides - 1));
    updateCarouselPosition(true);
    updateIndicators();
}

function updateIndicators() {
    const dots = document.querySelectorAll('#carousel-indicators .indicator');
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
    });
}

// Suporte a arraste/toque CORRIGIDO
function addDragSupport(wrapper, track, cards) {
    if (!wrapper || !track || !cards || cards.length === 0) return;

    // Remove listeners antigos
    if (wrapper._dragListeners) {
        Object.entries(wrapper._dragListeners).forEach(([evt, fn]) => {
            wrapper.removeEventListener(evt, fn);
        });
    }
    wrapper._dragListeners = {};

    let pointerId = null;
    let startX = 0;
    let currentX = 0;
    let isDown = false;
    let raf = null;

    const getCardWidth = () => (cards[0] ? cards[0].offsetWidth : wrapper.clientWidth);
    const getGap = () => parseFloat(window.getComputedStyle(track).gap) || 0;

    function getBaseX() {
        const wrapperWidth = wrapper.clientWidth;
        const cardWidth = getCardWidth();
        const centering = 0; // Mantém alinhado à esquerda
        const leftAlignOffset = currentSlide * (cardWidth + getGap());
        return -(leftAlignOffset - centering);
    }

    function onPointerDown(e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        pointerId = e.pointerId;
        try { wrapper.setPointerCapture(pointerId); } catch (err) {}
        startX = e.clientX;
        currentX = startX;
        isDown = true;
        track.style.transition = 'none';
        track.classList.add('is-dragging');
        if (e.cancelable) e.preventDefault();
    }

    function onPointerMove(e) {
        if (!isDown || (pointerId !== null && e.pointerId !== pointerId)) return;
        currentX = e.clientX;
        const dx = currentX - startX;
        const x = getBaseX() + dx;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
            track.style.transform = `translateX(${x}px)`;
        });
    }

    function endDrag(e) {
        if (!isDown) return;
        isDown = false;
        track.classList.remove('is-dragging');
        try { if (pointerId) wrapper.releasePointerCapture(pointerId); } catch (err) {}
        const dx = currentX - startX;
        const threshold = (getCardWidth() + getGap()) * 0.2; // 20%

        track.style.transition = 'transform 0.35s ease';

        if (dx > threshold) {
            moveCarousel(-1);
        } else if (dx < -threshold) {
            moveCarousel(1);
        } else {
            updateCarouselPosition(true);
        }

        pointerId = null;
    }

    function cancelDrag() {
        if (!isDown) return;
        isDown = false;
        track.classList.remove('is-dragging');
        try { if (pointerId) wrapper.releasePointerCapture(pointerId); } catch (err) {}
        updateCarouselPosition(true);
        pointerId = null;
    }

    // Registra listeners
    wrapper._dragListeners.pointerdown = onPointerDown;
    wrapper._dragListeners.pointermove = onPointerMove;
    wrapper._dragListeners.pointerup = endDrag;
    wrapper._dragListeners.pointercancel = cancelDrag;
    wrapper._dragListeners.pointerleave = cancelDrag;

    wrapper.addEventListener('pointerdown', onPointerDown, { passive: false });
    wrapper.addEventListener('pointermove', onPointerMove, { passive: true });
    wrapper.addEventListener('pointerup', endDrag);
    wrapper.addEventListener('pointercancel', cancelDrag);
    wrapper.addEventListener('pointerleave', cancelDrag);

    // Fallback para mouse events
    function onMouseDown(e) { 
        if (e.button !== 0) return; 
        onPointerDown(e); 
        document.addEventListener('mousemove', onPointerMove); 
        document.addEventListener('mouseup', onMouseUp); 
    }
    function onMouseUp(e) { 
        document.removeEventListener('mousemove', onPointerMove); 
        document.removeEventListener('mouseup', onMouseUp); 
        endDrag(e); 
    }

    wrapper._dragListeners.mousedown = onMouseDown;
    wrapper.addEventListener('mousedown', onMouseDown);
}

console.log('🚀 Site IBT TELECOM - Todos os scripts carregados com sucesso!');