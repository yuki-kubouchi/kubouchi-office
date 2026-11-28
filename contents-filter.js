(function () {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const contentItems = document.querySelectorAll('.content-item');
    const noResults = document.getElementById('noResults');

    if (!searchInput || !categoryFilter || !noResults) return;

    function filterContent() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value;
        let visibleCount = 0;

        contentItems.forEach((item) => {
            const heading = item.querySelector('h3');
            if (!heading) return;

            const title = heading.textContent.toLowerCase();
            const category = item.getAttribute('data-category');
            const matchesSearch = searchTerm === '' || title.includes(searchTerm);
            const matchesCategory = selectedCategory === '' || category === selectedCategory;

            if (matchesSearch && matchesCategory) {
                item.hidden = false;
                item.style.setProperty('display', 'block', 'important');
                visibleCount++;
            } else {
                item.hidden = true;
                item.style.setProperty('display', 'none', 'important');
            }
        });

        noResults.classList.toggle('hidden', visibleCount !== 0);
    }

    window.filterContent = filterContent;
    window.resetFilters = function () {
        searchInput.value = '';
        categoryFilter.value = '';
        filterContent();
    };

    searchInput.addEventListener('input', filterContent);
    categoryFilter.addEventListener('change', filterContent);
    filterContent();
})();
