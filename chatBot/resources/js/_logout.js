export function initLogOut() {
  const btn = document.querySelector('.dashboard-header__logout');
  btn.addEventListener('click', async (e) => {
    e.preventDefault();  // чтобы не было перезагрузки
    try {
      const resp = await fetch('/api/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-Token': window.csrfToken
        },
        body: JSON.stringify({})
      });
      if (resp.ok) {
        window.location.replace('/admin');
      } else {
        console.error('Logout failed', await resp.text());
      }
    } catch (err) {
      console.error(err);
    }
  });
}
