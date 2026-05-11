// ===========================================
// MAIN CONTROLLER - TaskManager Frontend
// ===========================================

// Función principal de inicialización
document.addEventListener('DOMContentLoaded', () => {
    console.log('TaskManager Frontend Inicializado');
    
    // Verificar estado de autenticación
    if (typeof authController !== 'undefined') {
        authController.checkAuthStatus();
    }
    
    // Configurar modales
    setupModals();
    
    // Configurar manejo de errores global
    setupGlobalErrorHandling();
    
    // Configurar animaciones
    setupAnimations();
});

// ===========================================
// CONFIGURACIÓN DE MODALES
// ===========================================

function setupModals() {
    // Cerrar modales con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
    
    // Cerrar modales al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            closeAllModals();
        }
    });
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

// ===========================================
// MANEJO DE ERRORES GLOBAL
// ===========================================

function setupGlobalErrorHandling() {
    // Manejar errores de red
    window.addEventListener('online', () => {
        console.log('Conexión restablecida');
    });
    
    window.addEventListener('offline', () => {
        api.showToast('Sin conexión a internet. Algunas funciones podrían no estar disponibles', 'warning');
    });
    
    // Manejar errores no controlados
    window.addEventListener('error', (e) => {
        console.error('Error no controlado:', e.error);
        api.showToast('Ha ocurrido un error inesperado', 'error');
    });
    
    // Manejar promesas rechazadas
    window.addEventListener('unhandledrejection', (e) => {
        console.error('Promesa rechazada no controlada:', e.reason);
        api.showToast('Ha ocurrido un error en la solicitud', 'error');
    });
}

// ===========================================
// ANIMACIONES Y EFECTOS
// ===========================================

function setupAnimations() {
    // Animar elementos al entrar en viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observar tarjetas de estadísticas
    document.querySelectorAll('.stat-card, .task-card').forEach(card => {
        observer.observe(card);
    });
}

// ===========================================
// UTILIDADES ADICIONALES
// ===========================================

// Formatear números
function formatNumber(num) {
    return new Intl.NumberFormat('es-ES').format(num || 0);
}

// Obtener texto relativo de tiempo
function getRelativeTime(dateString) {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    
    if (diffSecs < 60) {
        return 'hace unos segundos';
    } else if (diffMins < 60) {
        return `hace ${diffMins} minuto${diffMins !== 1 ? 's' : ''}`;
    } else if (diffHours < 24) {
        return `hace ${diffHours} hora${diffHours !== 1 ? 's' : ''}`;
    } else if (diffDays < 7) {
        return `hace ${diffDays} día${diffDays !== 1 ? 's' : ''}`;
    } else {
        const weeks = Math.floor(diffDays / 7);
        return `hace ${weeks} semana${weeks !== 1 ? 's' : ''}`;
    }
}

// Crear notificación personalizada
function showCustomNotification(title, message, type = 'info', duration = 5000) {
    // Verificar si el navegador soporta notificaciones
    if ('Notification' in window && Notification.permission === 'granted') {
        const notification = new Notification(title, {
            body: message,
            icon: '/favicon.ico',
            tag: 'taskmanager'
        });
        
        setTimeout(() => {
            notification.close();
        }, duration);
    } else {
        // Fallback a toast
        api.showToast(message, type);
    }
}

// Solicitar permiso para notificaciones
async function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        try {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                api.showToast('Notificaciones habilitadas', 'success');
            }
        } catch (error) {
            console.error('Error solicitando permiso de notificaciones:', error);
        }
    }
}

// Validar email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validar contraseña
function validatePassword(password) {
    return password && password.length >= 6;
}

// Generar color aleatorio para elementos dinámicos
function generateRandomColor() {
    const colors = [
        '#6B46C1', '#8B5CF6', '#A78BFA', '#C084FC',
        '#3B82F6', '#10B981', '#F59E0B', '#EF4444'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Crear gráfico simple
function createSimpleChart(canvasId, data, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = 200;
    
    // Configuración por defecto
    const defaultOptions = {
        backgroundColor: '#1F2937',
        textColor: '#F9FAFB',
        gridColor: '#374151',
        barColor: '#6B46C1'
    };
    
    const config = { ...defaultOptions, ...options };
    
    // Limpiar canvas
    ctx.clearRect(0, 0, width, height);
    
    // Dibujar fondo
    ctx.fillStyle = config.backgroundColor;
    ctx.fillRect(0, 0, width, height);
    
    if (data.length === 0) return;
    
    // Calcular dimensiones
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const barWidth = chartWidth / data.length;
    const maxValue = Math.max(...data.map(d => d.value));
    
    // Dibujar grid
    ctx.strokeStyle = config.gridColor;
    ctx.lineWidth = 1;
    
    // Líneas horizontales
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Dibujar barras
    data.forEach((item, index) => {
        const barHeight = (item.value / maxValue) * chartHeight;
        const x = padding + index * barWidth + barWidth * 0.1;
        const y = padding + chartHeight - barHeight;
        
        // Dibujar barra
        ctx.fillStyle = config.barColor;
        ctx.fillRect(x, y, barWidth * 0.8, barHeight);
        
        // Dibujar etiqueta
        ctx.fillStyle = config.textColor;
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(item.label, x + barWidth * 0.4, y - 10);
        
        // Dibujar valor
        ctx.fillText(item.value, x + barWidth * 0.4, y + barHeight + 20);
    });
}

// Exportar datos a CSV
function exportToCSV(data, filename = 'export.csv') {
    if (!data || data.length === 0) {
        api.showToast('No hay datos para exportar', 'warning');
        return;
    }
    
    // Obtener cabeceras
    const headers = Object.keys(data[0]);
    
    // Crear contenido CSV
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => `"${row[header] || ''}"`).join(','))
    ].join('\n');
    
    // Crear blob y descargar
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    api.showToast('Datos exportados exitosamente', 'success');
}

// Imprimir página
function printPage() {
    window.print();
}

// Atajo de teclado
document.addEventListener('keydown', (e) => {
    // Ctrl + P para imprimir
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        printPage();
    }
    
    // Ctrl + E para exportar (solo en páginas de tablas)
    if (e.ctrlKey && e.key === 'e') {
        const currentPage = document.querySelector('.page.active');
        if (currentPage && (currentPage.id === 'usuariosPage' || currentPage.id === 'tareasPage')) {
            e.preventDefault();
            exportCurrentPageData();
        }
    }
});

// Exportar datos de la página actual
function exportCurrentPageData() {
    const currentPage = document.querySelector('.page.active');
    
    if (currentPage.id === 'usuariosPage' && typeof adminController !== 'undefined') {
        exportToCSV(adminController.usuarios, 'usuarios.csv');
    } else if (currentPage.id === 'tareasPage' && typeof adminController !== 'undefined') {
        exportToCSV(adminController.tareas, 'tareas.csv');
    } else if (currentPage.id === 'misTareasPage' && typeof userController !== 'undefined') {
        exportToCSV(userController.tareas, 'mis-tareas.csv');
    } else {
        api.showToast('No hay datos exportables en esta página', 'info');
    }
}

// Configurar atajos de teclado para formularios
document.addEventListener('keydown', (e) => {
    // Enter en formularios
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        const form = e.target.closest('form');
        if (form && !e.shiftKey) {
            // Pequeño retraso para asegurar que se envíe el formulario
            setTimeout(() => {
                form.dispatchEvent(new Event('submit'));
            }, 100);
        }
    }
    
    // Ctrl + N para nuevo elemento
    if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        const currentPage = document.querySelector('.page.active');
        
        if (currentPage && currentPage.id === 'usuariosPage' && typeof adminController !== 'undefined') {
            adminController.showUserModal();
        } else if (currentPage && currentPage.id === 'tareasPage' && typeof adminController !== 'undefined') {
            adminController.showTaskModal();
        }
    }
});

// Inicializar tooltips
function initializeTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            showTooltip(e.target, e.target.dataset.tooltip);
        });
        
        element.addEventListener('mouseleave', () => {
            hideTooltip();
        });
    });
}

function showTooltip(element, text) {
    // Crear tooltip si no existe
    let tooltip = document.querySelector('.custom-tooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.className = 'custom-tooltip';
        document.body.appendChild(tooltip);
    }
    
    tooltip.textContent = text;
    
    // Posicionar tooltip
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    
    tooltip.classList.add('show');
}

function hideTooltip() {
    const tooltip = document.querySelector('.custom-tooltip');
    if (tooltip) {
        tooltip.classList.remove('show');
    }
}

// Agregar estilos CSS para tooltips dinámicamente
const tooltipStyles = `
    .custom-tooltip {
        position: absolute;
        background: var(--surface-color);
        color: var(--text-primary);
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 12px;
        box-shadow: var(--shadow-lg);
        border: 1px solid var(--border-color);
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
        pointer-events: none;
    }
    
    .custom-tooltip.show {
        opacity: 1;
    }
`;

// Agregar estilos al head
const styleSheet = document.createElement('style');
styleSheet.textContent = tooltipStyles;
document.head.appendChild(styleSheet);

// Inicializar cuando el DOM esté listo
setTimeout(() => {
    initializeTooltips();
    requestNotificationPermission();
}, 1000);
