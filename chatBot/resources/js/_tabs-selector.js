export function initTabsSelector() {
  const tabs = document.querySelectorAll('.publications__tab')
  const items = document.querySelectorAll('.publication-item')
  const filtersWrapper = document.querySelector('.publications__filters-wrapper')
  const tagSelect = document.getElementById('tag-filter')
  const searchInput = document.getElementById('search-filter')
  if (!tabs || !items || !filtersWrapper || !tagSelect || !searchInput) return;

  function applyFilters(category) {
    const term = searchInput.value.trim().toLowerCase()
    const tag = tagSelect.value
    items.forEach(item => {
      const cat = item.dataset.category
      const title = item.querySelector('.publication-item__title').textContent.trim().toLowerCase()
      const tagMatch = tag === 'all' || cat === tag
      const textMatch = !term || title.includes(term)
      item.style.display = (category === 'all' || cat === category) && tagMatch && textMatch ? '' : 'none'
    })
    filtersWrapper.style.display = category === 'Академ. ресурси' ? '' : 'none'
    if (category !== 'Академ. ресурси') {
      tagSelect.value = 'all'
      searchInput.value = ''
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('publications__tab--active'))
      tab.classList.add('publications__tab--active')
      applyFilters(tab.dataset.filter)
    })
  })

  tagSelect.addEventListener('change', () => {
    const active = document.querySelector('.publications__tab--active').dataset.filter
    applyFilters(active)
  })
  searchInput.addEventListener('input', () => {
    const active = document.querySelector('.publications__tab--active').dataset.filter
    applyFilters(active)
  })

  const start = document.querySelector('.publications__tab--active').dataset.filter
  applyFilters(start)
}
