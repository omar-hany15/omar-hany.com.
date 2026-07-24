document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    // فتح وإغلاق قائمة الموبايل عند الضغط على الهومبرجر
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // إغلاق القائمة تلقائياً عند الضغط على أي رابط
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
});