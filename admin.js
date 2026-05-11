// ===========================================
// ADMIN CONTROLLER
// ===========================================

class AdminController {
    constructor() {
        this.currentPage = 'dashboard';
        this.usuarios = [];
        this.tareas = [];
        this.dashboardStats = null;
        this.initEventListeners();
    }

    initEventListeners() {
        // Navegación del sidebar
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.closest('.menu-item').dataset.page;
                this.showPage(page);
            });
        });

        // Botón nuevo usuario
        const addUserBtn = document.getElementById('addUserBtn');
        if (addUserBtn) {
            addUserBtn.addEventListener('click', () => {
                this.showUserModal();
            });
        }

        // Botón nueva tarea
        const addTaskBtn = document.getElementById('addTaskBtn');
        if (addTaskBtn) {
            addTaskBtn.addEventListener('click', () => {
                this.showTaskModal();
            });
        }

        // Formularios de modales
        const taskForm = document.getElementById('taskForm');
        if (taskForm) {
            taskForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleTaskSubmit();
            });
        }

        const userForm = document.getElementById('userForm');
        if (userForm) {
            userForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleUserSubmit();
            });
        }

        // Cerrar modales
        const closeTaskModal = document.getElementById('closeTaskModal');
        if (closeTaskModal) {
            closeTaskModal.addEventListener('click', () => {
                this.closeTaskModal();
            });
        }

        const closeUserModal = document.getElementById('closeUserModal');
        if (closeUserModal) {
            closeUserModal.addEventListener('click', () => {
                this.closeUserModal();
            });
        }

        const cancelTaskBtn = document.getElementById('cancelTaskBtn');
        if (cancelTaskBtn) {
            cancelTaskBtn.addEventListener('click', () => {
                this.closeTaskModal();
            });
        }

        const cancelUserBtn = document.getElementById('cancelUserBtn');
        if (cancelUserBtn) {
            cancelUserBtn.addEventListener('click', () => {
                this.closeUserModal();
            });
        }

        // Búsqueda
        const searchUsuarios = document.getElementById('searchUsuarios');
        if (searchUsuarios) {
            searchUsuarios.addEventListener('input', (e) => {
                this.searchUsuarios(e.target.value);
            });
        }

        const searchTareas = document.getElementById('searchTareas');
        if (searchTareas) {
            searchTareas.addEventListener('input', (e) => {
                this.searchTareas(e.target.value);
            });
        }

        // Filtros
        const filtroEstado = document.getElementById('filtroEstado');
        if (filtroEstado) {
            filtroEstado.addEventListener('change', () => {
                this.loadTareas();
            });
        }

        const filtroPrioridad = document.getElementById('filtroPrioridad');
        if (filtroPrioridad) {
            filtroPrioridad.addEventListener('change', () => {
                this.loadTareas();
            });
        }
    }

    // ===========================================
    // NAVEGACIÓN DE PÁGINAS
    // ===========================================

    showPage(pageName) {
        // Actualizar menú activo
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

        // Ocultar todas las páginas
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Mostrar página seleccionada
        const pageElement = document.getElementById(`${pageName}Page`);
        if (pageElement) {
            pageElement.classList.add('active');
        }

        this.currentPage = pageName;

        // Cargar datos según página
        switch (pageName) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'usuarios':
                this.loadUsuarios();
                break;
            case 'tareas':
                this.loadTareas();
                break;
            case 'estadisticas':
                this.loadEstadisticas();
                break;
        }
    }

    // ===========================================
    // DASHBOARD
    // ===========================================

    async loadDashboard() {
        try {
            api.showLoading();
            const stats = await api.getDashboardStats();
            this.dashboardStats = stats;
            this.updateDashboardUI(stats);
        } catch (error) {
            console.error('Error cargando dashboard:', error);
            api.showToast('Error al cargar el dashboard', 'error');
        } finally {
            api.hideLoading();
        }
    }

    updateDashboardUI(stats) {
        // Actualizar tarjetas de estadísticas
        document.getElementById('totalUsuarios').textContent = stats.totalUsuarios || 0;
        document.getElementById('totalTareas').textContent = stats.totalTareas || 0;
        document.getElementById('tareasPendientes').textContent = stats.tareasPendientes || 0;
        document.getElementById('tareasUrgentes').textContent = stats.tareasUrgentes || 0;

        // Actualizar barras de progreso
        const progressCompletadas = document.getElementById('progressCompletadas');
        const progressEnProgreso = document.getElementById('progressEnProgreso');
        const progressPendientes = document.getElementById('progressPendientes');

        if (progressCompletadas) {
            progressCompletadas.style.width = `${stats.porcentajeCompletadas || 0}%`;
        }
        if (progressEnProgreso) {
            progressEnProgreso.style.width = `${stats.porcentajeEnProgreso || 0}%`;
        }
        if (progressPendientes) {
            progressPendientes.style.width = `${stats.porcentajePendientes || 0}%`;
        }

        // Actualizar porcentajes
        document.getElementById('porcCompletadas').textContent = `${Math.round(stats.porcentajeCompletadas || 0)}%`;
        document.getElementById('porcEnProgreso').textContent = `${Math.round(stats.porcentajeEnProgreso || 0)}%`;
        document.getElementById('porcPendientes').textContent = `${Math.round(stats.porcentajePendientes || 0)}%`;
    }

    // ===========================================
    // USUARIOS
    // ===========================================

    async loadUsuarios() {
        try {
            api.showLoading();
            this.usuarios = await api.getUsuarios();
            this.renderUsuariosTable(this.usuarios);
        } catch (error) {
            console.error('Error cargando usuarios:', error);
            api.showToast('Error al cargar los usuarios', 'error');
        } finally {
            api.hideLoading();
        }
    }

    renderUsuariosTable(usuarios) {
        const tbody = document.getElementById('usuariosTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';

        usuarios.forEach(usuario => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${usuario.id}</td>
                <td>${usuario.nombre} ${usuario.apellido}</td>
                <td>${usuario.email}</td>
                <td>
                    <span class="task-status ${usuario.activo ? 'status-completada' : 'status-cancelada'}">
                        ${usuario.rol}
                    </span>
                </td>
                <td>
                    <span class="task-status ${usuario.activo ? 'status-completada' : 'status-cancelada'}">
                        ${usuario.activo ? 'Activo' : 'Inactivo'}
                    </span>
                </td>
                <td>
                    <button class="btn-secondary" onclick="adminController.editUsuario(${usuario.id})" style="margin-right: 5px;">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-secondary" onclick="adminController.deleteUsuario(${usuario.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }

    async searchUsuarios(termino) {
        if (!termino) {
            this.renderUsuariosTable(this.usuarios);
            return;
        }

        try {
            const resultados = await api.buscarUsuarios(termino);
            this.renderUsuariosTable(resultados);
        } catch (error) {
            console.error('Error buscando usuarios:', error);
            api.showToast('Error en la búsqueda', 'error');
        }
    }

    showUserModal(usuario = null) {
        const modal = document.getElementById('userModal');
        const form = document.getElementById('userForm');
        
        if (usuario) {
            // Editar usuario
            document.getElementById('userModalTitle').textContent = 'Editar Usuario';
            document.getElementById('userNombre').value = usuario.nombre;
            document.getElementById('userApellido').value = usuario.apellido;
            document.getElementById('userEmail').value = usuario.email;
            document.getElementById('userTelefono').value = usuario.telefono || '';
            document.getElementById('userDireccion').value = usuario.direccion || '';
            document.getElementById('userRol').value = usuario.rol;
            form.dataset.userId = usuario.id;
        } else {
            // Nuevo usuario
            document.getElementById('userModalTitle').textContent = 'Nuevo Usuario';
            api.clearForm(form);
            delete form.dataset.userId;
        }

        modal.style.display = 'block';
    }

    closeUserModal() {
        document.getElementById('userModal').style.display = 'none';
    }

    async handleUserSubmit() {
        const form = document.getElementById('userForm');
        
        if (!api.validateForm(form)) {
            api.showToast('Por favor completa todos los campos requeridos', 'error');
            return;
        }

        const formData = new FormData(form);
        const userData = {
            nombre: formData.get('nombre'),
            apellido: formData.get('apellido'),
            email: formData.get('email'),
            password: formData.get('password'),
            telefono: formData.get('telefono'),
            direccion: formData.get('direccion'),
            rol: formData.get('rol')
        };

        try {
            api.showLoading();
            
            if (form.dataset.userId) {
                // Actualizar usuario
                await api.updateUsuario(form.dataset.userId, userData);
                api.showToast('Usuario actualizado exitosamente', 'success');
            } else {
                // Crear usuario
                await api.createUsuario(userData);
                api.showToast('Usuario creado exitosamente', 'success');
            }

            this.closeUserModal();
            this.loadUsuarios();
            
        } catch (error) {
            console.error('Error guardando usuario:', error);
            api.showToast('Error al guardar el usuario', 'error');
        } finally {
            api.hideLoading();
        }
    }

    editUsuario(id) {
        const usuario = this.usuarios.find(u => u.id === id);
        if (usuario) {
            this.showUserModal(usuario);
        }
    }

    async deleteUsuario(id) {
        if (!confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
            return;
        }

        try {
            api.showLoading();
            await api.deleteUsuario(id);
            api.showToast('Usuario eliminado exitosamente', 'success');
            this.loadUsuarios();
        } catch (error) {
            console.error('Error eliminando usuario:', error);
            api.showToast('Error al eliminar el usuario', 'error');
        } finally {
            api.hideLoading();
        }
    }

    // ===========================================
    // TAREAS
    // ===========================================

    async loadTareas() {
        try {
            api.showLoading();
            
            // Obtener filtros
            const estado = document.getElementById('filtroEstado').value;
            const prioridad = document.getElementById('filtroPrioridad').value;
            
            let tareas;
            if (estado) {
                tareas = await api.getTareasByEstado(estado);
            } else if (prioridad) {
                tareas = await api.getTareasByPrioridad(prioridad);
            } else {
                tareas = await api.getTareas();
            }
            
            this.tareas = tareas;
            this.renderTareasTable(tareas);
            
        } catch (error) {
            console.error('Error cargando tareas:', error);
            api.showToast('Error al cargar las tareas', 'error');
        } finally {
            api.hideLoading();
        }
    }

    renderTareasTable(tareas) {
        const tbody = document.getElementById('tareasTableBody');
        if (!tbody) return;

        tbody.innerHTML = '';

        tareas.forEach(tarea => {
            const row = document.createElement('tr');
            
            const diasRestantes = api.calcularDiasRestantes(tarea.fechaLimite);
            const claseDias = diasRestantes !== null && diasRestantes < 0 ? 'text-danger' : '';
            
            row.innerHTML = `
                <td>${tarea.id}</td>
                <td>${tarea.titulo}</td>
                <td>${tarea.asignadoA ? `${tarea.asignadoA.nombre} ${tarea.asignadoA.apellido}` : 'Sin asignar'}</td>
                <td>
                    <span class="task-status ${api.getEstadoClass(tarea.estado)}">
                        ${tarea.estado.replace('_', ' ')}
                    </span>
                </td>
                <td>
                    <span class="task-priority ${api.getPrioridadClass(tarea.prioridad)}">
                        ${tarea.prioridad}
                    </span>
                </td>
                <td class="${claseDias}">
                    ${tarea.fechaLimite ? api.formatDate(tarea.fechaLimite) : 'Sin límite'}
                </td>
                <td>
                    <button class="btn-secondary" onclick="adminController.editTarea(${tarea.id})" style="margin-right: 5px;">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-secondary" onclick="adminController.deleteTarea(${tarea.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }

    async searchTareas(termino) {
        if (!termino) {
            this.renderTareasTable(this.tareas);
            return;
        }

        try {
            const resultados = await api.buscarTareas(termino);
            this.renderTareasTable(resultados);
        } catch (error) {
            console.error('Error buscando tareas:', error);
            api.showToast('Error en la búsqueda', 'error');
        }
    }

    showTaskModal(tarea = null) {
        const modal = document.getElementById('taskModal');
        const form = document.getElementById('taskForm');
        
        // Cargar usuarios para asignar
        this.loadUsuariosForTask();
        
        if (tarea) {
            // Editar tarea
            document.getElementById('taskModalTitle').textContent = 'Editar Tarea';
            document.getElementById('taskTitle').value = tarea.titulo;
            document.getElementById('taskDescription').value = tarea.descripcion || '';
            document.getElementById('taskPriority').value = tarea.prioridad;
            document.getElementById('taskAssignedTo').value = tarea.asignadoA ? tarea.asignadoA.id : '';
            document.getElementById('taskDeadline').value = api.formatDateTimeForInput(tarea.fechaLimite);
            form.dataset.taskId = tarea.id;
        } else {
            // Nueva tarea
            document.getElementById('taskModalTitle').textContent = 'Nueva Tarea';
            api.clearForm(form);
            delete form.dataset.taskId;
        }

        modal.style.display = 'block';
    }

    closeTaskModal() {
        document.getElementById('taskModal').style.display = 'none';
    }

    async loadUsuariosForTask() {
        try {
            const usuarios = await api.getUsuariosByRol('USER');
            const select = document.getElementById('taskAssignedTo');
            
            select.innerHTML = '<option value="">Sin asignar</option>';
            usuarios.forEach(usuario => {
                const option = document.createElement('option');
                option.value = usuario.id;
                option.textContent = `${usuario.nombre} ${usuario.apellido}`;
                select.appendChild(option);
            });
        } catch (error) {
            console.error('Error cargando usuarios:', error);
        }
    }

    async handleTaskSubmit() {
        const form = document.getElementById('taskForm');
        
        if (!api.validateForm(form)) {
            api.showToast('Por favor completa todos los campos requeridos', 'error');
            return;
        }

        const formData = new FormData(form);
        const taskData = {
            titulo: formData.get('taskTitle'),
            descripcion: formData.get('taskDescription'),
            prioridad: formData.get('taskPriority'),
            asignadoAId: formData.get('taskAssignedTo') || null,
            fechaLimite: formData.get('taskDeadline') || null
        };

        try {
            api.showLoading();
            
            if (form.dataset.taskId) {
                // Actualizar tarea
                await api.updateTarea(form.dataset.taskId, taskData);
                api.showToast('Tarea actualizada exitosamente', 'success');
            } else {
                // Crear tarea
                await api.createTarea(taskData);
                api.showToast('Tarea creada exitosamente', 'success');
            }

            this.closeTaskModal();
            this.loadTareas();
            
        } catch (error) {
            console.error('Error guardando tarea:', error);
            api.showToast('Error al guardar la tarea', 'error');
        } finally {
            api.hideLoading();
        }
    }

    editTarea(id) {
        const tarea = this.tareas.find(t => t.id === id);
        if (tarea) {
            this.showTaskModal(tarea);
        }
    }

    async deleteTarea(id) {
        if (!confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
            return;
        }

        try {
            api.showLoading();
            await api.deleteTarea(id);
            api.showToast('Tarea eliminada exitosamente', 'success');
            this.loadTareas();
        } catch (error) {
            console.error('Error eliminando tarea:', error);
            api.showToast('Error al eliminar la tarea', 'error');
        } finally {
            api.hideLoading();
        }
    }

    // ===========================================
    // ESTADÍSTICAS
    // ===========================================

    async loadEstadisticas() {
        try {
            api.showLoading();
            const stats = await api.getDashboardStats();
            this.updateEstadisticasUI(stats);
        } catch (error) {
            console.error('Error cargando estadísticas:', error);
            api.showToast('Error al cargar las estadísticas', 'error');
        } finally {
            api.hideLoading();
        }
    }

    updateEstadisticasUI(stats) {
        document.getElementById('statsUsuarios').textContent = stats.totalUsuarios || 0;
        document.getElementById('statsCompletadas').textContent = stats.tareasCompletadas || 0;
        document.getElementById('statsEnProgreso').textContent = stats.tareasEnProgreso || 0;
        document.getElementById('statsCanceladas').textContent = stats.tareasCanceladas || 0;
    }
}

// ===========================================
// FUNCIONES GLOBALES
// ===========================================

// Cargar dashboard cuando se carga la página de admin
function loadAdminDashboard() {
    if (typeof adminController !== 'undefined') {
        adminController.loadDashboard();
    }
}

// Cerrar modales al hacer clic fuera
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
    }
});

// Exportar para uso global
window.adminController = new AdminController();
