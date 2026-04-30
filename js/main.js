document.addEventListener('DOMContentLoaded', function() {
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const loginForm = document.getElementById('loginForm');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function() {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            
            const icon = this.querySelector('svg');
            if (type === 'text') {
                icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
            } else {
                icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
            }
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            const validCredentials = {
                'siswa@example.com': 'siswa123',
                'aisyah@compareless.com': 'aisyah2024',
                'student@test.com': 'password123'
            };
            
            if (username && password) {
                const submitBtn = this.querySelector('.submit-btn');
                submitBtn.textContent = 'Memproses...';
                submitBtn.style.opacity = '0.7';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    if (validCredentials[username] && validCredentials[username] === password) {
                        submitBtn.textContent = '✓ Berhasil!';
                        submitBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
                        
                        setTimeout(() => {
                            window.location.href = 'dashboard-siswa.html';
                        }, 500);
                    } else {
                        submitBtn.textContent = 'Masuk';
                        submitBtn.style.opacity = '1';
                        submitBtn.disabled = false;
                        
                        const errorMsg = document.createElement('div');
                        errorMsg.style.cssText = 'background: #fee; color: #c33; padding: 12px; border-radius: 8px; margin-top: 16px; text-align: center; font-size: 14px; animation: fadeIn 0.3s ease;';
                        errorMsg.textContent = '❌ Email atau password salah!';
                        
                        const existingError = loginForm.querySelector('.error-message');
                        if (existingError) existingError.remove();
                        
                        errorMsg.className = 'error-message';
                        loginForm.appendChild(errorMsg);
                        
                        setTimeout(() => errorMsg.remove(), 3000);
                    }
                }, 1000);
            }
        });
    }

    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
});
