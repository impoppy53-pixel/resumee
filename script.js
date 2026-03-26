document.addEventListener('DOMContentLoaded', () => {
    // Select all elements that need formatting
    const animatedElements = document.querySelectorAll('.slide-up');

    // Create an Intersection Observer
    const observer = new IntersectionObserver((entries, ob) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add class to trigger animation when visible
                entry.target.classList.add('visible');
                // Unobserve after animating once
                ob.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15 // Triggers when 15% of the item is visible
    });

    // Observe each element
    animatedElements.forEach(el => observer.observe(el));
});
