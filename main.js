document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.section-card');

    cards.forEach(card => {
        card.addEventListener('click', () => {
            const section = card.dataset.section;
            const targetView = document.getElementById(`${section}-view`);
            if (targetView) {
                targetView.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Close buttons for any view
    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.closest('.content-view').classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeView = document.querySelector('.content-view.active');
            if (activeView) {
                activeView.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }
    });
    
    // ==========================================
    // LÓGICA DE SOLUCIONES (PRÁCTICAS)
    // ==========================================
    const btnShowSolutions = document.getElementById('btn-show-solutions');
    const passwordModal = document.getElementById('password-modal');
    const solutionsModal = document.getElementById('solutions-modal');
    const btnCancelPass = document.getElementById('btn-cancel-pass');
    const btnSubmitPass = document.getElementById('btn-submit-pass');
    const btnCloseSolutions = document.getElementById('btn-close-solutions');
    const inputPass = document.getElementById('input-solution-pass');
    const passErrorMsg = document.getElementById('pass-error-msg');

    const CORRECT_PASS = "2026Hort";

    if (btnShowSolutions) {
        btnShowSolutions.addEventListener('click', () => {
            passwordModal.classList.add('active');
            inputPass.value = '';
            inputPass.focus();
        });
    }

    if (btnCancelPass) {
        btnCancelPass.addEventListener('click', () => {
            passwordModal.classList.remove('active');
        });
    }

    if (btnSubmitPass) {
        btnSubmitPass.addEventListener('click', () => {
            if (inputPass.value === CORRECT_PASS) {
                passwordModal.classList.remove('active');
                solutionsModal.classList.add('active');
            } else {
                // Incorrect: Disable button and show error
                passErrorMsg.style.display = 'block';
                btnSubmitPass.disabled = true;
                btnCancelPass.textContent = "Cerrar";
                
                // Disable the main button permanently for this session
                if (btnShowSolutions) {
                    btnShowSolutions.disabled = true;
                    btnShowSolutions.title = "Acceso bloqueado por intento fallido";
                }

                setTimeout(() => {
                    passwordModal.classList.remove('active');
                }, 2000);
            }
        });
    }

    if (btnCloseSolutions) {
        btnCloseSolutions.addEventListener('click', () => {
            solutionsModal.classList.remove('active');
        });
    }

    // Close modals on overlay click
    window.addEventListener('click', (e) => {
        if (e.target === passwordModal) passwordModal.classList.remove('active');
        if (e.target === solutionsModal) solutionsModal.classList.remove('active');
    });

});
