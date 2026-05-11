// ===========================================
// API SERVICE - TaskManager Frontend
// ===========================================

const API_BASE_URL = 'http://localhost:8080/api';

class ApiService {
    constructor() {
        this.token = localStorage.getItem('token');
        this.refreshToken = localStorage.getItem('refreshToken');
        this.user = JSON.parse(localStorage.getItem('user') || '{}');
    }

    // Métodos genéricos para peticiones HTTP
    async request(endpoint, options = {}) {
        const url = `${API_BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        // Agregar token si existe
        if (this.token) {
            config.headers.Authorization = `Bearer ${this.token}`;
        }

        try {
            const response = await fetch(url, config);
            
            // Manejar token expirado
            if (response.status === 401) {
                await this.refreshAccessToken();
                // Reintentar la petición con nuevo token
                config.headers.Authorization = `Bearer ${this.token}`;
                return fetch(url, config);
            }

            return response;
        } catch (error) {
            console.error('Error en petición API:', error);
            throw error;
        }
    }

    async get(endpoint) {
        const response = await this.request(endpoint);
        return response.json();
    }

    async post(endpoint, data) {
        const response = await this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
        return response.json();
    }

    async put(endpoint, data) {
        const response = await this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
        return response.json();
    }

    async delete(endpoint) {
        const response = await this.request(endpoint, {
            method: 'DELETE'
        });
        return response;
    }

    // Refrescar token de acceso
    async refreshAccessToken() {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ refreshToken: this.refreshToken })
            });

            if (response.ok) {
                const data = await response.json();
                this.token = data.token;
                localStorage.setItem('token', data.token);
                return true;
            }
        } catch (error) {
            console.error('Error refrescando token:', error);
            this.logout();
            return false;
        }
    }

    // Guardar tokens y usuario
    setAuthData(token, refreshToken, user) {
        this.token = token;
        this.refreshToken = refreshToken;
        this.user = user;
        
        localStorage.setItem('token', token);
        localStorage.setItem('refreshToken', refreshToken);
        localStorage.setItem('user', JSON.stringify(user));
    }

    // Limpiar datos de autenticación
    clearAuthData() {
        this.token = null;
        this.refreshToken = null;
        this.user = {};
        
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
    }

    // Logout
    async logout() {
        try {
            if (this.refreshToken) {
                await fetch(`${API_BASE_URL}/auth/logout`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ refreshToken: this.refreshToken })
                });
            }
        } catch (error) {
            console.error('Error en logout:', error);
        } finally {
            this.clearAuthData();
            window.location.reload();
        }
    }

    // Verificar si está autenticado
    isAuthenticated() {
        return !!this.token;
    }

    // Obtener usuario actual
    getCurrentUser() {
        return this.user;
    }

    // Verificar si es administrador
    isAdmin() {
        return this.user.rol === 'ADMIN';
    }

    // Verificar si es usuario normal
    isUser() {
        return this.user.rol === 'USER';
    }

    // ===========================================
    // MÉTODOS DE AUTENTICACIÓN
    // ===========================================

    async login(correo, password) {
        const data = await this.post('/auth/login', { correo, password });
        this.setAuthData(data.token, data.refreshToken, {
            id: data.id,
            nombreCompleto: data.nombreCompleto,
            correo: data.correo,
            rol: data.rol
        });
        return data;
    }

    async register(userData) {
        const data = await this.post('/auth/register', userData);
        this.setAuthData(data.token, data.refreshToken, {
            id: data.id,
            nombreCompleto: data.nombreCompleto,
            correo: data.correo,
            rol: data.rol
        });
        return data;
    }

    // ===========================================
    // MÉTODOS DE USUARIOS
    // ===========================================

    async getUsuarios() {
        return this.get('/usuarios');
    }

    async getUsuario(id) {
        return this.get(`/usuarios/${id}`);
    }

    async createUsuario(userData) {
        return this.post('/usuarios', userData);
    }

    async updateUsuario(id, userData) {
        return this.put(`/usuarios/${id}`, userData);
    }

    async deleteUsuario(id) {
        return this.delete(`/usuarios/${id}`);
    }

    async activateUsuario(id) {
        return this.post(`/usuarios/${id}/activate`);
    }

    async getUsuariosByRol(rol) {
        return this.get(`/usuarios/rol/${rol}`);
    }

    async buscarUsuarios(termino) {
        return this.get(`/usuarios/buscar?termino=${encodeURIComponent(termino)}`);
    }

    async getUsuarioStats() {
        return this.get('/usuarios/stats');
    }

    // ===========================================
    // MÉTODOS DE TAREAS
    // ===========================================

    async getTareas() {
        return this.get('/tareas');
    }

    async getTarea(id) {
        return this.get(`/tareas/${id}`);
    }

    async createTarea(taskData) {
        return this.post('/tareas', taskData);
    }

    async updateTarea(id, taskData) {
        return this.put(`/tareas/${id}`, taskData);
    }

    async deleteTarea(id) {
        return this.delete(`/tareas/${id}`);
    }

    async updateEstadoTarea(id, estado) {
        return this.put(`/tareas/${id}/estado`, estado);
    }

    async getMisTareas() {
        return this.get('/tareas/mis-tareas');
    }

    async getTareasCreadasPorMi() {
        return this.get('/tareas/creadas-por-mi');
    }

    async getTareasByEstado(estado) {
        return this.get(`/tareas/estado/${estado}`);
    }

    async getTareasByPrioridad(prioridad) {
        return this.get(`/tareas/prioridad/${prioridad}`);
    }

    async buscarTareas(termino) {
        return this.get(`/tareas/buscar?termino=${encodeURIComponent(termino)}`);
    }

    async getTareasUrgentes() {
        return this.get('/tareas/urgentes');
    }

    async getTareasVencidas() {
        return this.get('/tareas/vencidas');
    }

    async asignarTareaAutomaticamente(id, rol) {
        return this.post(`/tareas/${id}/asignar-automaticamente?rol=${rol}`);
    }

    async getDashboardStats() {
        return this.get('/tareas/dashboard/stats');
    }

    // ===========================================
    // MÉTODOS UTILITARIOS
    // ===========================================

    // Formatear fecha
    formatDate(dateString) {
        if (!dateString) return 'No especificada';
        
        const date = new Date(dateString);
        const options = {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        };
        return date.toLocaleDateString('es-ES', options);
    }

    // Formatear fecha para input datetime-local
    formatDateTimeForInput(dateString) {
        if (!dateString) return '';
        
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    }

    // Calcular días restantes
    calcularDiasRestantes(fechaLimite) {
        if (!fechaLimite) return null;
        
        const ahora = new Date();
        const limite = new Date(fechaLimite);
        const diferencia = limite - ahora;
        
        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        return dias;
    }

    // Obtener clase CSS para prioridad
    getPrioridadClass(prioridad) {
        const clases = {
            'BAJA': 'priority-baja',
            'MEDIA': 'priority-media',
            'ALTA': 'priority-alta',
            'URGENTE': 'priority-urgente'
        };
        return clases[prioridad] || 'priority-media';
    }

    // Obtener clase CSS para estado
    getEstadoClass(estado) {
        const clases = {
            'PENDIENTE': 'status-pendiente',
            'EN_PROGRESO': 'status-en-progreso',
            'COMPLETADA': 'status-completada',
            'CANCELADA': 'status-cancelada'
        };
        return clases[estado] || 'status-pendiente';
    }

    // Mostrar notificación toast
    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        const toastIcon = toast.querySelector('.toast-icon');
        
        // Configurar mensaje
        toastMessage.textContent = message;
        
        // Configurar icono según tipo
        toastIcon.className = 'fas toast-icon';
        if (type === 'success') {
            toastIcon.classList.add('fa-check-circle');
            toastIcon.style.color = 'var(--success-color)';
        } else if (type === 'error') {
            toastIcon.classList.add('fa-exclamation-circle');
            toastIcon.style.color = 'var(--danger-color)';
        } else if (type === 'warning') {
            toastIcon.classList.add('fa-exclamation-triangle');
            toastIcon.style.color = 'var(--warning-color)';
        } else if (type === 'info') {
            toastIcon.classList.add('fa-info-circle');
            toastIcon.style.color = 'var(--info-color)';
        }
        
        // Mostrar toast
        toast.classList.add('show');
        
        // Ocultar automáticamente
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Mostrar/ocultar loading
    showLoading() {
        document.getElementById('loadingOverlay').style.display = 'flex';
    }

    hideLoading() {
        document.getElementById('loadingOverlay').style.display = 'none';
    }

    // Validar formulario
    validateForm(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('error');
                isValid = false;
            } else {
                input.classList.remove('error');
            }
        });
        
        return isValid;
    }

    // Limpiar formulario
    clearForm(form) {
        form.reset();
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => input.classList.remove('error'));
    }
}

// Crear instancia global del servicio API
const api = new ApiService();

// Exportar para uso en otros archivos
window.api = api;
