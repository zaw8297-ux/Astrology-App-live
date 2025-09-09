// Performance monitoring and optimization
(function() {
    'use strict';
    
    // Critical resource loading optimization
    function optimizeLoading() {
        // Preload critical resources
        const criticalResources = [
            { href: 'tailwind.min.css', as: 'style' },
            { href: 'styles.css', as: 'style' }
        ];
        
        criticalResources.forEach(resource => {
            if (!document.querySelector(`link[href="${resource.href}"]`)) {
                const link = document.createElement('link');
                link.rel = 'preload';
                link.href = resource.href;
                link.as = resource.as;
                document.head.appendChild(link);
            }
        });
    }
    
    // Performance metrics collection
    function collectPerformanceMetrics() {
        if ('performance' in window) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const perfData = performance.getEntriesByType('navigation')[0];
                    const metrics = {
                        domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                        loadComplete: perfData.loadEventEnd - perfData.loadEventStart,
                        firstPaint: performance.getEntriesByName('first-paint')[0]?.startTime || 0,
                        firstContentfulPaint: performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0,
                        resourcesLoaded: performance.getEntriesByType('resource').length
                    };
                    
                    // Log metrics (in production, send to analytics)
                    console.log('Performance Metrics:', metrics);
                    
                    // Store for potential analytics
                    window.perfMetrics = metrics;
                }, 0);
            });
        }
    }
    
    // Optimize images and lazy loading
    function optimizeImages() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
    
    // Optimize CSS animations for better performance
    function optimizeAnimations() {
        const cards = document.querySelectorAll('.card-hover');
        
        // Use transform3d for hardware acceleration
        cards.forEach(card => {
            card.style.transform = 'translate3d(0,0,0)';
            card.style.willChange = 'transform';
        });
        
        // Reduce motion for users who prefer it
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const style = document.createElement('style');
            style.textContent = `
                *, *::before, *::after {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Critical CSS inlining for above-the-fold content
    function inlineCriticalCSS() {
        const criticalCSS = `
            .bg-cosmic-gradient{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%)}
            .header{position:sticky;top:0;z-index:50;background:rgba(255,255,255,0.1);backdrop-filter:blur(12px)}
            .container{max-width:1200px;margin:0 auto;padding:0 1rem}
        `;
        
        const style = document.createElement('style');
        style.textContent = criticalCSS;
        document.head.insertBefore(style, document.head.firstChild);
    }
    
    // Resource hints for next page navigation
    function addResourceHints() {
        const navLinks = document.querySelectorAll('nav a[href$=".html"]');
        navLinks.forEach(link => {
            const prefetchLink = document.createElement('link');
            prefetchLink.rel = 'prefetch';
            prefetchLink.href = link.href;
            document.head.appendChild(prefetchLink);
        });
    }
    
    // Initialize optimizations
    function init() {
        // Run immediately
        optimizeLoading();
        inlineCriticalCSS();
        
        // Run when DOM is ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                optimizeImages();
                optimizeAnimations();
                addResourceHints();
                collectPerformanceMetrics();
            });
        } else {
            optimizeImages();
            optimizeAnimations();
            addResourceHints();
            collectPerformanceMetrics();
        }
    }
    
    // Start optimization
    init();
})();