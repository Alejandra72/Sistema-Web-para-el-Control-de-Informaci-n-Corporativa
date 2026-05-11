// ===========================================
// USER CONTROLLER
// ===========================================

class UserController {
    constructor() {
        this.currentPage = 'misTareas';
        this.tareas = [];
        this.usuario = null;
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

        // Botón editar perfil
        const editProfileBtn = document.getElementById('editProfileBtn');
        if (editProfileBtn) {
            editProfileBtn.addEventListener('click', () => {
                this.enableProfileEdit();
            });
        }

        // Búsqueda
        const searchMisTareas = document.getElementById('searchMisTareas');
        if (searchMisTareas) {
            searchMisTareas.addEventListener('input', (e) => {
                this.searchTareas(e.target.value);
            });
        }

        // Filtros
        const filtroEstadoUser = document.getElementById('filtroEstadoUser');
        if (filtroEstadoUser) {
            filtroEstadoUser.addEventListener('change', () => {
                this.loadMisTareas();
            });
        }

        const filtroPrioridadUser = document.getElementById('filtroPrioridadUser');
        if (filtroPrioridadUser) {
            filtroPrioridadUser.addEventListener('change', () => {
                this.loadMisTareas();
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
            case 'misTareas':
                this.loadMisTareas();
                break;
            case 'perfil':
                this.loadPerfil();
                break;
        }
    }

    // ===========================================
    // MIS TAREAS
    // ===========================================

    async loadMisTareas() {
        try {
            api.showLoading();
            
            // Obtener filtros
            const estado = document.getElementById('filtroEstadoUser').value;
            const prioridad = document.getElementById('filtroPrioridadUser').value;
            
            let tareas;
            if (estado) {
                tareas = await api.getTareasByEstado(estado);
            } else if (prioridad) {
                tareas = await api.getTareasByPrioridad(prioridad);
            } else {
                tareas = await api.getMisTareas();
            }
            
            this.tareas = tareas;
            this.renderMisTareas(tareas);
            
        } catch (error) {
            console.error('Error cargando mis tareas:', error);
            api.showToast('Error al cargar tus tareas', 'error');
        } finally {
            api.hideLoading();
        }
    }

    renderMisTareas(tareas) {
        const grid = document.getElementById('misTareasGrid');
        if (!grid) return;

        grid.innerHTML = '';

        tareas.forEach(tarea => {
            const card = this.createTaskCard(tarea);
            grid.appendChild(card);
        });
    }

    createTaskCard(tarea) {
        const card = document.createElement('div');
        card.className = 'task-card';
        
        const diasRestantes = api.calcularDiasRestantes(tarea.fechaLimite);
        const claseDias = diasRestantes !== null && diasRestantes < 0 ? 'text-danger' : '';
        const vencida = diasRestantes !== null && diasRestantes < 0;
        
        card.innerHTML = `
            <div class="task-header">
                <h3 class="task-title">${tarea.titulo}</h3>
                <span class="task-priority ${api.getPrioridadClass(tarea.prioridad)}">
                    ${tarea.prioridad}
                </span>
            </div>
            
            ${tarea.descripcion ? `
                <div class="task-description">
                    ${tarea.descripcion}
                </div>
            ` : ''}
            
            <div class="task-meta">
                <div>
                    <span class="task-status ${api.getEstadoClass(tarea.estado)}">
                        ${tarea.estado.replace('_', ' ')}
                    </span>
                    ${vencida ? '<span class="text-danger"> (Vencida)</span>' : ''}
                </div>
                <div>
                    ${tarea.fechaLimite ? api.formatDate(tarea.fechaLimite) : 'Sin límite'}
                    ${diasRestantes !== null ? `<span class="${claseDias}"> (${diasRestantes} días)</span>` : ''}
                </div>
            </div>
            
            <div class="task-actions">
                ${this.getTaskActionButtons(tarea)}
            </div>
        `;
        
        return card;
    }

    getTaskActionButtons(tarea) {
        let buttons = '';
        
        switch (tarea.estado) {
            case 'PENDIENTE':
                buttons = `
                    <button class="btn-primary" onclick="userController.startTask(${tarea.id})">
                        <i class="fas fa-play"></i> Iniciar
                    </button>
                `;
                break;
            case 'EN_PROGRESO':
                buttons = `
                    <button class="btn-success" onclick="userController.completeTask(${tarea.id})">
                        <i class="fas fa-check"></i> Completar
                    </button>
                    <button class="btn-secondary" onclick="userController.pauseTask(${tarea.id})">
                        <i class="fas fa-pause"></i> Pausar
                    </button>
                `;
                break;
            case 'COMPLETADA':
                buttons = `
                    <span class="text-success">
                        <i class="fas fa-check-circle"></i> Completada
                    </span>
                `;
                break;
        }
        
        return buttons;
    }

    async searchTareas(termino) {
        if (!termino) {
            this.renderMisTareas(this.tareas);
            return;
        }

        try {
            const resultados = await api.buscarTareas(termino);
            this.renderMisTareas(resultados);
        } catch (error) {
            console.error('Error buscando tareas:', error);
            api.showToast('Error en la búsqueda', 'error');
        }
    }

    async startTask(id) {
        try {
            api.showLoading();
            await api.updateEstadoTarea(id, 'EN_PROGRESO');
            api.showToast('Tarea iniciada exitosamente', 'success');
            this.loadMisTareas();
        } catch (error) {
            console.error('Error iniciando tarea:', error);
            api.showToast('Error al iniciar la tarea', 'error');
        } finally {
            api.hideLoading();
        }
    }

    async pauseTask(id) {
        try {
            api.showLoading();
            await api.updateEstadoTarea(id, 'PENDIENTE');
            api.showToast('Tarea pausada exitosamente', 'success');
            this.loadMisTareas();
        } catch (error) {
            console.error('Error pausando tarea:', error);
            api.showToast('Error al pausar la tarea', 'error');
        } finally {
            api.hideLoading();
        }
    }

    async completeTask(id) {
        try {
            api.showLoading();
            await api.updateEstadoTarea(id, 'COMPLETADA');
            api.showToast('¡Felicidades! Tarea completada exitosamente', 'success');
            this.loadMisTareas();
        } catch (error) {
            console.error('Error completando tarea:', error);
            api.showToast('Error al completar la tarea', 'error');
        } finally {
            api.hideLoading();
        }
    }

    // ===========================================
    // PERFIL
    // ===========================================

    async loadPerfil() {
        try {
            api.showLoading();
            const user = api.getCurrentUser();
            this.usuario = user;
            this.updatePerfilUI(user);
        } catch (error) {
            console.error('Error cargando perfil:', error);
            api.showToast('Error al cargar el perfil', 'error');
        } finally {
            api.hideLoading();
        }
    }

    updatePerfilUI(user) {
        // Actualizar información del perfil
        document.getElementById('profileName').textContent = `${user.nombre} ${user.apellido}`;
        document.getElementById('profileEmail').textContent = user.email;
        document.getElementById('profileNombre').textContent = user.nombre;
        document.getElementById('profileApellido').textContent = user.apellido;
        document.getElementById('profileTelefono').textContent = user.telefono || 'No especificado';
        document.getElementById('profileDireccion').textContent = user.direccion || 'No especificada';
        document.getElementById('profileRol').textContent = user.rol === 'ADMIN' ? 'Administrador' : 'Usuario';
        
        // Deshabilitar campos inicialmente
        document.getElementById('profileNombre').disabled = true;
        document.getElementById('profileApellido').disabled = true;
        document.getElementById('profileTelefono').disabled = true;
        document.getElementById('profileDireccion').disabled = true;
        document.getElementById('profileRol').disabled = true;
    }

    enableProfileEdit() {
        // Habilitar campos para edición
        document.getElementById('profileNombre').disabled = false;
        document.getElementById('profileApellido').disabled = false;
        document.getElementById('profileTelefono').disabled = false;
        document.getElementById('profileDireccion').disabled = false;
        
        // Cambiar botón
        const editBtn = document.getElementById('editProfileBtn');
        editBtn.innerHTML = '<i class="fas fa-save"></i> Guardar Cambios';
        editBtn.onclick = () => this.saveProfile();
        
        api.showToast('Ahora puedes editar tu perfil', 'info');
    }

    async saveProfile() {
        if (!this.usuario) return;

        const userData = {
            nombre: document.getElementById('profileNombre').value,
            apellido: document.getElementById('profileApellido').value,
            email: this.usuario.email, // No se puede cambiar el email
            telefono: document.getElementById('profileTelefono').value,
            direccion: document.getElementById('profileDireccion').value
        };

        try {
            api.showLoading();
            await api.updateUsuario(this.usuario.id, userData);
            api.showToast('Perfil actualizado exitosamente', 'success');
            
            // Actualizar datos locales
            const updatedUser = { ...this.usuario, ...userData };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            
            // Deshabilitar campos y restaurar botón
            this.disableProfileEdit();
            
        } catch (error) {
            console.error('Error guardando perfil:', error);
            api.showToast('Error al guardar el perfil', 'error');
        } finally {
            api.hideLoading();
        }
    }

    disableProfileEdit() {
        // Deshabilitar campos
        document.getElementById('profileNombre').disabled = true;
        document.getElementById('profileApellido').disabled = true;
        document.getElementById('profileTelefono').disabled = true;
        document.getElementById('profileDireccion').disabled = true;
        
        // Restaurar botón
        const editBtn = document.getElementById('editProfileBtn');
        editBtn.innerHTML = '<i class="fas fa-edit"></i> Editar Perfil';
        editBtn.onclick = () => this.enableProfileEdit();
    }
}

// ===========================================
// FUNCIONES GLOBALES
// ===========================================

// Cargar dashboard cuando se carga la página de usuario
function loadUserDashboard() {
    if (typeof userController !== 'undefined') {
        userController.loadMisTareas();
    }
}

// Exportar para uso global
window.userController = new UserController();
