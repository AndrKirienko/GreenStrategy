export function initSignIn(){
  const form = document.querySelector('.login-form');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  if (!form) return;
  if (!emailInput) return;
  if (!passwordInput) return;

  function showError(input, message) {
    const formGroup = input.parentElement;
    formGroup.classList.add('error');
    let error = formGroup.querySelector('small');
    if (!error) {
      error = document.createElement('small');
      formGroup.appendChild(error);
    }
    error.textContent = message;
  }

  function clearError(input) {
    const formGroup = input.parentElement;
    formGroup.classList.remove('error');
    const error = formGroup.querySelector('small');
    if (error) formGroup.removeChild(error);
  }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        clearError(emailInput);
        clearError(passwordInput);

        let isValid = true;
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value.trim();
        const emailRegex = /^\S+@\S+\.\S+$/;

        if (!emailRegex.test(emailValue)) {
            showError(emailInput, 'Введіть коректну електронну адресу');
            isValid = false;
        }

        if (passwordValue.length < 6) {
            showError(passwordInput, 'Пароль має містити щонайменше 6 символів');
            isValid = false;
        }

        if (!isValid) return;

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    email: emailValue,
                    password: passwordValue
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                alert(errorData.message || 'Помилка входу');
                return;
            }

            const data = await response.json();

            localStorage.setItem('authToken', data.token);
            window.location.href = '/admin/pubs';

        } catch (err) {
            console.error(err);
            alert('Сервер недоступний або сталася помилка');
        }
    });
}
