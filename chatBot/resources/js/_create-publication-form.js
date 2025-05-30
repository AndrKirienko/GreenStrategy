export function initCreatePublicationForm() {
  const categorySelect     = document.getElementById('category');
  const tagGroup           = document.getElementById('tag-group');

  const linkToggle         = document.getElementById('show-link-settings');
  const linkGroup          = document.getElementById('link-url-group');
  const parentGroup        = document.getElementById('parent-id-group');

  const descToggle         = document.getElementById('show-description');
  const descGroupUk = document.getElementById('description-group-uk');
  const descGroupEn = document.getElementById('description-group-en');

  const btnToggle          = document.getElementById('show-button-settings');
  const btnTextGroup       = document.getElementById('button-text-group');
  const btnUrlGroup        = document.getElementById('button-url-group');

  if (!categorySelect || !tagGroup
    || !linkToggle || !linkGroup || !parentGroup
    || !descToggle || !descGroupUk || !descGroupEn
    || !btnToggle || !btnTextGroup || !btnUrlGroup) {
    return;
  }

  function updateByCategory() {
    const v = categorySelect.value;
    if (v === 'resources') {
      tagGroup.classList.remove('hidden');
      linkToggle.closest('.form-group').classList.add('hidden');
      descToggle.closest('.form-group').classList.remove('hidden');
      btnToggle.closest('.form-group').classList.remove('hidden');
    } else if (v === 'faq') {
      tagGroup.classList.add('hidden');
      linkToggle.closest('.form-group').classList.remove('hidden');
      descToggle.closest('.form-group').classList.add('hidden');
      btnToggle.closest('.form-group').classList.add('hidden');
    } else {
      tagGroup.classList.add('hidden');
      linkToggle.closest('.form-group').classList.add('hidden');
      descToggle.closest('.form-group').classList.remove('hidden');
      btnToggle.closest('.form-group').classList.remove('hidden');
    }

    linkToggle.checked = false;
    linkGroup.classList.add('hidden');
    parentGroup.classList.add('hidden');

    descToggle.checked = false;
    descGroupUk.classList.add('hidden');
    descGroupEn.classList.add('hidden');

    btnToggle.checked = false;
    btnTextGroup.classList.add('hidden');
    btnUrlGroup.classList.add('hidden');
  }

  function updateLinkFields() {
    if (linkToggle.checked) {
      linkGroup.classList.remove('hidden');
      parentGroup.classList.remove('hidden');
    } else {
      linkGroup.classList.add('hidden');
      parentGroup.classList.add('hidden');
    }
  }

  function updateDescFields() {
    if (descToggle.checked) {
      descGroupUk.classList.remove('hidden');
      descGroupEn.classList.remove('hidden');
    } else {
      descGroupUk.classList.add('hidden');
      descGroupEn.classList.add('hidden');
    }
  }

  function updateButtonFields() {
    if (btnToggle.checked) {
      btnTextGroup.classList.remove('hidden');
      btnUrlGroup.classList.remove('hidden');
    } else {
      btnTextGroup.classList.add('hidden');
      btnUrlGroup.classList.add('hidden');
    }
  }

  categorySelect.addEventListener('change', updateByCategory);
  linkToggle.addEventListener('change', updateLinkFields);
  descToggle.addEventListener('change', updateDescFields);
  btnToggle.addEventListener('change', updateButtonFields);

  updateByCategory();
}
