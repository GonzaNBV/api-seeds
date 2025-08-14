document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            if (!response.ok) {
                throw new Error('Credenciales incorrectas. Por favor, inténtelo de nuevo.');
            }

            const data = await response.json();
            sessionStorage.setItem('authToken', data.token);
            
            alert('¡Inicio de sesión exitoso!');
            window.location.href = '/';

        } catch (error) {
            console.error('Error al iniciar sesión:', error);
            alert(error.message);
        }
    });
});