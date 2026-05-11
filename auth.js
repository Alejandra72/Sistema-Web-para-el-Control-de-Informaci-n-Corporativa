// ===========================================
// AUTHENTICATION CONTROLLER
// ===========================================

class AuthController {
    constructor() {
        this.initEventListeners();
        this.checkAuthStatus();
    }

    initEventListeners() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Register form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegister();
            });
        }

        // Forgot password form
        const forgotForm = document.getElementById('forgotForm');
        if (forgotForm) {
            forgotForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleForgotPassword();
            });
        }

        // Navigation between screens
        const showRegister = document.getElementById('showRegister');
        if (showRegister) {
            showRegister.addEventListener('click', () => {
                this.showRegisterModal();
            });
        }

        const showLogin = document.getElementById('showLogin');
        if (showLogin) {
            showLogin.addEventListener('click', () => {
                this.hideRegisterModal();
            });
        }

        const showForgot = document.getElementById('showForgot');
        if (showForgot) {
            showForgot.addEventListener('click', () => {
                this.showScreen('forgotScreen');
            });
        }

        const backToLogin = document.getElementById('backToLogin');
        if (backToLogin) {
            backToLogin.addEventListener('click', () => {
                this.showScreen('loginScreen');
            });
        }

        // Modal close button
        const closeRegisterModal = document.getElementById('closeRegisterModal');
        if (closeRegisterModal) {
            closeRegisterModal.addEventListener('click', () => {
                this.hideRegisterModal();
            });
        }
    }

    // Mostrar pantalla específica
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }
    }

    // Mostrar modal de registro
    showRegisterModal() {
        const modal = document.getElementById('registerModal');
        if (modal) {
            modal.classList.add('active');
        }
    }

    // Ocultar modal de registro
    hideRegisterModal() {
        const modal = document.getElementById('registerModal');
        if (modal) {
            modal.classList.remove('active');
        }
    }

    // Manejar login
    async handleLogin() {
        const form = document.getElementById('loginForm');
        
        if (!api.validateForm(form)) {
            api.showToast('Por favor completa todos los campos requeridos', 'error');
            return;
        }

        const formData = new FormData(form);
        const loginData = {
            correo: formData.get('email'),
            password: formData.get('password')
        };

        try {
            api.showLoading();
            const response = await api.login(loginData.correo, loginData.password);
            
            api.showToast('¡Bienvenido! Inicio de sesión exitoso', 'success');
            
            // Redirigir según el rol
            setTimeout(() => {
                if (api.isAdmin()) {
                    this.showAdminScreen();
                } else {
                    this.showUserScreen();
                }
            }, 1000);
            
        } catch (error) {
            console.error('Error en login:', error);
            api.showToast('Error al iniciar sesión. Verifica tus credenciales', 'error');
        } finally {
            api.hideLoading();
        }
    }

    // Manejar registro
    async handleRegister() {
        const form = document.getElementById('registerForm');
        
        if (!api.validateForm(form)) {
            api.showToast('Por favor completa todos los campos requeridos', 'error');
            return;
        }

        const formData = new FormData(form);
        const registerData = {
            nombreCompleto: formData.get('nombreCompleto'),
            cedula: formData.get('cedula'),
            correo: formData.get('email'),
            password: formData.get('password'),
            telefono: formData.get('telefono'),
            direccion: formData.get('direccion'),
            area: formData.get('area')
        };

        try {
            api.showLoading();
            const response = await api.register(registerData);
            
            api.showToast('¡Registro exitoso! Bienvenido a TaskManager', 'success');
            
            // Limpiar formulario y volver al login
            api.clearForm(form);
            setTimeout(() => {
                this.showScreen('loginScreen');
            }, 2000);
            
        } catch (error) {
            console.error('Error en registro:', error);
            api.showToast('Error al registrar. El email podría ya existir', 'error');
        } finally {
            api.hideLoading();
        }
    }

    // Manejar recuperación de contraseña
    async handleForgotPassword() {
        const form = document.getElementById('forgotForm');
        
        if (!api.validateForm(form)) {
            api.showToast('Por favor ingresa tu email', 'error');
            return;
        }

        const formData = new FormData(form);
        const email = formData.get('email');

        try {
            api.showLoading();
            
            // Simular envío de email de recuperación
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            api.showToast(`Se han enviado instrucciones de recuperación a ${email}`, 'info');
            
            // Limpiar formulario y volver al login
            api.clearForm(form);
            setTimeout(() => {
                this.showScreen('loginScreen');
            }, 2000);
            
        } catch (error) {
            console.error('Error en recuperación:', error);
            api.showToast('Error al enviar instrucciones de recuperación', 'error');
        } finally {
            api.hideLoading();
        }
    }

    // Verificar estado de autenticación
    checkAuthStatus() {
        // Don't redirect if we're on the login page
        if (window.location.pathname.includes('login.html') || 
            document.body.classList.contains('login-page')) {
            return;
        }
        
        if (api.isAuthenticated()) {
            const user = api.getCurrentUser();
            if (api.isAdmin()) {
                this.showAdminScreen();
            } else {
                this.showUserScreen();
            }
        }
    }

    // Mostrar pantalla de administrador
    showAdminScreen() {
        this.showScreen('adminScreen');
        this.updateAdminUserInfo();
        
        // Cargar datos iniciales
        if (typeof loadAdminDashboard === 'function') {
            loadAdminDashboard();
        }
    }

    // Mostrar pantalla de usuario
    showUserScreen() {
        this.showScreen('userScreen');
        this.updateUserInfo();
        
        // Cargar datos iniciales
        if (typeof loadUserDashboard === 'function') {
            loadUserDashboard();
        }
    }

    // Actualizar información del admin en la UI
    updateAdminUserInfo() {
        const user = api.getCurrentUser();
        if (user && document.getElementById('adminName')) {
            document.getElementById('adminName').textContent = user.nombreCompleto;
            document.getElementById('adminEmail').textContent = user.correo;
        }
    }

    // Actualizar información del usuario en la UI
    updateUserInfo() {
        const user = api.getCurrentUser();
        if (user && document.getElementById('userName')) {
            document.getElementById('userName').textContent = user.nombreCompleto;
            document.getElementById('userEmail').textContent = user.correo;
        }
    }

    // Logout
    async logout() {
        try {
            api.showLoading();
            await api.logout();
        } catch (error) {
            console.error('Error en logout:', error);
            // Forzar logout incluso si hay error
            api.clearAuthData();
            location.reload();
        }
    }
}

// ===========================================
// INICIALIZACIÓN
// ===========================================

// Crear instancia del controlador de autenticación
const authController = new AuthController();

// Event listeners globales de logout
document.addEventListener('DOMContentLoaded', () => {
    // Botón de logout para admin
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
                authController.logout();
            }
        });
    }

    // Botón de logout para usuario
    const logoutUserBtn = document.getElementById('logoutUserBtn');
    if (logoutUserBtn) {
        logoutUserBtn.addEventListener('click', () => {
            if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
                authController.logout();
            }
        });
    }
});

// Exportar para uso global
window.authController = authController;
