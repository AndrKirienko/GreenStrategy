export function initPubs() {
    const deleteButtons = document.querySelectorAll('.action-button--delete');

    deleteButtons.forEach(button => {
        button.addEventListener('click', async (e) => {
            e.preventDefault();

            const id = button.dataset.id;
            const token = localStorage.getItem('authToken');
            if (!confirm(`Ви впевнені, що хочете видалити елемент з ID ${id}?`)) return;

            try {
                const resp = await fetch(`/api/buttons/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                        'Accept': 'application/json'
                    }
                });

                if (resp.ok) {
                    const item = document.querySelector(`.publication-item[data-id="${id}"]`);
                    if (item) item.remove();
                } else {
                    console.error('Delete failed:', await resp.text());
                    alert('Помилка при видаленні.');
                }
            } catch (err) {
                console.error('Delete error:', err);
                alert('Сталася помилка при зʼєднанні.');
            }
        });
    });
}
