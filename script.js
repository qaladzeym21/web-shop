document.addEventListener('DOMContentLoaded', function () {
    const categoriesDropdown = document.querySelector('.categories-dropdown');
    const categoriesBtn = document.getElementById('categoriesBtn');

    // لیدانی دەست لە دوگمەی پۆلێن بێت
    categoriesBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        categoriesDropdown.classList.toggle('open');
    });

    // بە لیدانی دەست لە دەرەوەی لیستەکە دایبخاتەوە
    document.addEventListener('click', function (e) {
        if (!categoriesDropdown.contains(e.target)) {
            categoriesDropdown.classList.remove('open');
        }
    });
});