document.addEventListener('DOMContentLoaded', function () {
    // ==========================================
    // ١. کۆدی دروستکردنی لێستی پۆلێنەکان (Dropdown)
    // ==========================================
    const categoriesDropdown = document.querySelector('.categories-dropdown');
    const categoriesBtn = document.getElementById('categoriesBtn');

    if (categoriesBtn && categoriesDropdown) {
        // لەکاتی کلیک لەسەر دوگمەی پۆلێنەکان
        categoriesBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            categoriesDropdown.classList.toggle('open');
        });

        // بە کلیک لە دەرەوەی لێستەکە دایدەخاتەوە
        document.addEventListener('click', function (e) {
            if (!categoriesDropdown.contains(e.target)) {
                categoriesDropdown.classList.remove('open');
            }
        });
    }

    // ==========================================
    // ٢. کۆدی ئیشپێکردنی گەڕان (Search System)
    // ==========================================
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const productCards = document.querySelectorAll('.product-card');

    function filterProducts() {
        const query = searchInput.value.toLowerCase().trim();

        productCards.forEach(card => {
            const title = card.querySelector('.product-title') ? card.querySelector('.product-title').innerText.toLowerCase() : '';
            const category = card.querySelector('.category') ? card.querySelector('.category').innerText.toLowerCase() : '';

            // ئەگەر ناونیشان یان بەشی بەرهەمەکە لە گەڕانەکەدا هەبوو، نیشانی بدە
            if (title.includes(query) || category.includes(query)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // گەڕان لەکاتی داگرتنی دوگمەی "گەڕان"
    if (searchBtn) {
        searchBtn.addEventListener('click', function (e) {
            e.preventDefault();
            filterProducts();
        });
    }

    // گەڕانی خێرا لەکاتی تایپکردن لەناو input
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }
});