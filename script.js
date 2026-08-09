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
            categoriesDropdown.classList.toggle('active'); // گۆڕدرا لە open بۆ active
        });

        // بە کلیک لە دەرەوەی لێستەکە دایدەخاتەوە
        document.addEventListener('click', function (e) {
            if (!categoriesDropdown.contains(e.target)) {
                categoriesDropdown.classList.remove('active'); // گۆڕدرا لە open بۆ active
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
            const titleElement = card.querySelector('.product-title');
            const categoryElement = card.querySelector('.category');

            const title = titleElement ? titleElement.innerText.toLowerCase() : '';
            const category = categoryElement ? categoryElement.innerText.toLowerCase() : '';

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