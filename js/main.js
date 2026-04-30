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
            
            if (username && password) {
                const submitBtn = this.querySelector('.submit-btn');
                
                const isValid = username === 'aisyah@compareless.com' && password === 'aisyah2024';
                
                submitBtn.textContent = 'Memproses...';
                submitBtn.style.opacity = '0.7';
                submitBtn.disabled = true;
                
                setTimeout(() => {
                    if (isValid) {
                        submitBtn.textContent = '✓ Berhasil!';
                        submitBtn.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';
                        localStorage.setItem('siswaEmail', username);
                        setTimeout(() => {
                            window.location.href = 'dashboard-siswa.html';
                        }, 500);
                    } else {
                        submitBtn.textContent = 'Masuk';
                        submitBtn.style.opacity = '1';
                        submitBtn.disabled = false;
                        
                        const existingError = loginForm.querySelector('.error-message');
                        if (existingError) existingError.remove();
                        
                        const errorMsg = document.createElement('div');
                        errorMsg.style.cssText = 'background:#FEE;color:#C33;padding:12px;border-radius:8px;margin-top:16px;text-align:center;font-size:14px;';
                        errorMsg.textContent = '❌ Email atau password salah!';
                        errorMsg.className = 'error-message';
                        loginForm.appendChild(errorMsg);
                        setTimeout(() => errorMsg.remove(), 3000);
                    }
                }, 1000);
            }
        });
    }

    const lupaPassword = document.getElementById('lupaPassword');
    if (lupaPassword) {
        lupaPassword.addEventListener('click', function(e) {
            e.preventDefault();
            
            const overlay = document.createElement('div');
            overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:999;animation:fadeIn 0.3s ease;';
            
            overlay.innerHTML = `
                <div style="background:white;border-radius:20px;padding:32px 24px;max-width:320px;width:90%;text-align:center;animation:fadeInUp 0.3s ease;">
                    <div style="width:56px;height:56px;border-radius:50%;background:#EDE9FF;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#5B3FE8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                        </svg>
                    </div>
                    <h3 style="font-size:18px;font-weight:700;color:#1A1A2E;margin-bottom:10px;">Lupa Password?</h3>
                    <p style="font-size:14px;color:#6B7280;line-height:1.6;margin-bottom:20px;">Hubungi konselor atau guru BK kamu untuk mereset password akun Siswa.</p>
                    <p style="font-size:13px;color:#9CA3AF;margin-bottom:24px;">Atau login dengan akun demo:<br><strong style="color:#5B3FE8;">aisyah@compareless.com</strong><br><strong style="color:#5B3FE8;">Password: aisyah2024</strong></p>
                    <button id="closeModal" style="width:100%;padding:14px;background:linear-gradient(135deg,#5B3FE8,#7B5FE8);color:white;border:none;border-radius:12px;font-size:15px;font-weight:700;cursor:pointer;">Mengerti</button>
                </div>
            `;
            
            document.body.appendChild(overlay);
            
            document.getElementById('closeModal').addEventListener('click', () => overlay.remove());
            overlay.addEventListener('click', function(e) {
                if (e.target === overlay) overlay.remove();
            });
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
