# 🏢 Sistema Web para el Control de Información Corporativa

**TECH GUARDIAN EMPIRE (TGE)** - Sistema completo de gestión empresarial con control de tareas y usuarios.

## 📋 Descripción

Sistema web corporativo desarrollado con Spring Boot (backend) y HTML/CSS/JavaScript (frontend) para la gestión completa de información empresarial, incluyendo:

- 🏢 **Gestión de usuarios y roles** - Control total de empleados con jerarquías
- 📋 **Sistema de tareas** - Asignación, seguimiento y estados de tareas
- 👑 **Panel de administración** - Dashboard completo con estadísticas en tiempo real
- 🔐 **Autenticación JWT** - Login seguro con tokens y refresh tokens
- 📊 **Dashboard de usuario** - Vista personalizada de tareas asignadas
- 🏗️ **12 áreas corporativas** - Estructura organizacional completa
- 📱 **Diseño responsive** - Funciona en desktop, tablet y móvil
- 🎨 **UI moderna** - Interfaz con animaciones y efectos visuales

## 🏗️ Tecnologías

### Backend
- **Framework**: Spring Boot 3.2.0
- **Base de Datos**: MySQL 8.0
- **Autenticación**: JWT (JSON Web Tokens)
- **API REST**: Spring Web MVC
- **Documentación**: SpringDoc OpenAPI (Swagger)

### Frontend
- **Tecnología**: HTML5, CSS3, JavaScript ES6+
- **Estilos**: CSS Grid/Flexbox con diseño responsive
- **UI Framework**: Componentes personalizados con Font Awesome
- **Arquitectura**: MVC con módulos separados

## 🎯 Objetivo Principal

El sistema está enfocado en:

- **Control y organización de información corporativa**
- **Gestión de áreas y empleados**
- **Administración interna empresarial**
- **Supervisión de actividades laborales**
- **Asignación y seguimiento de tareas por jerarquías**
- **Centralización de información dentro de la empresa**

##  Características Principales

###  Autenticación y Autorización
- ** Login seguro** con email y contraseña corporativos
- ** Registro de usuarios** con validación de datos
- ** Tokens JWT** con expiración configurable y refresh automáticos
- ** Roles jerárquicos** (ADMIN/USER) con permisos específicos
- ** Recuperación de contraseña** con envío de email
- ** Encriptación BCrypt** para contraseñas seguras
- ** Sesión persistente** con opción "Recordar sesión"

###  Gestión Corporativa
- ** 12 áreas empresariales** predefinidas (Ingeniería, Marketing, RRHH, etc.)
- ** Control de empleados** con información completa (cédula, teléfono, dirección)
- ** Roles jerárquicos** por área (VP, Director, Manager, Senior, etc.)
- ** Estructura organizacional** con 67+ roles diferentes
- ** Estados de empleado** (Activo, Inactivo, Suspendido)
- ** Fechas de ingreso** y antigüedad calculada

###  Gestión de Tareas
- ** Creación de tareas** con asignación inteligente
- ** Estados dinámicos**: Pendiente → En Progreso → Completada/Cancelada
- ** Prioridades**: Baja, Media, Alta, Urgente con colores diferenciados
- ** Fechas límite** con alertas de vencimiento
- ** Comentarios en tareas** para seguimiento detallado
- ** Archivos adjuntos** soportados (hasta 10MB)
- ** Búsqueda y filtrado** por estado, prioridad, asignado
- ** Historial completo** de cambios en tareas

###  Dashboard y Estadísticas
- **Estadísticas en tiempo real** de tareas y usuarios
- **Gráficos interactivos** de progreso por área
- ** Métricas de productividad** por empleado
- ** Reportes personalizables** por período y área
- ** Indicadores KPI** para gestión
- ** Widgets configurables** según rol de usuario
- ** Auto-actualización** cada 30 segundos

## Estructura del Proyecto

```
PROYECTO WEB-DEF/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/
│   │   │   │       └── taskmanager/
│   │   │   │           ├── controller/
│   │   │   │           ├── model/
│   │   │   │           ├── repository/
│   │   │   │           ├── service/
│   │   │   │           ├── security/
│   │   │   │           ├── config/
│   │   │   │           └── TaskManagerApplication.java
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── db/
│   │   │           └── migration/
│   │   └── test/
│   └── pom.xml
├── frontend/
│   ├── css/
│   ├── js/
│   ├── pages/
│   ├── assets/
│   └── index.html
├── database/
│   └── script.sql
└── README.md
```

##  Instalación y Configuración

### 1.  Requisitos Previos

####  Para el Backend
- ** Java 17+** (JDK 17 o superior)
- ** Maven 3.6+** (Build tool)
- ** MySQL 8.0+** (Base de datos)
- ** IDE** (IntelliJ IDEA, Eclipse, VS Code)
- ** Git** (Control de versiones)

####  Para el Frontend
- ** Navegador web moderno** (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- ** Servidor web** (Apache, Nginx, IIS) o servidor de desarrollo
- ** HTTPS** (Recomendado para producción)

### 2. Clonar el Repositorio
```bash
# Clonar el proyecto
git clone https://github.com/Alejandra72/proyecto-web-def.git

# Navegar al directorio
cd proyecto-web-def

# Verificar estructura
ls -la
```

### 3.  Configurar Base de Datos MySQL

#### 3.1 Instalar MySQL (si no está instalado)
```bash
# Windows (usando Chocolatey)
choco install mysql

# macOS (usando Homebrew)
brew install mysql

# Ubuntu/Debian
sudo apt update && sudo apt install mysql-server
```

#### 3.2 Configurar y ejecutar MySQL
```bash
# Iniciar servicio MySQL
# Windows: net start mysql
# macOS/Linux: sudo systemctl start mysql

# Conectar como root
mysql -u root -p

# Crear base de datos con charset correcto
CREATE DATABASE taskmanager CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Verificar que se creó correctamente
SHOW DATABASES;

# Salir de MySQL
EXIT;
```

#### 3.3 Importar estructura y datos iniciales
```bash
# Importar script principal (recomendado)
mysql -u root -p taskmanager < database/script.sql

# O importar solo estructura
mysql -u root -p taskmanager < database/script_limpio.sql

# Verificar tablas creadas
mysql -u root -p -e "USE taskmanager; SHOW TABLES;"
```

### 4.  Configurar Variables de Entorno

#### 4.1 Crear archivo .env
```bash
# Copiar plantilla de variables
cp .env.example .env

# Editar con tu editor preferido
# Windows: notepad .env
# macOS/Linux: nano .env o vim .env
```

#### 4.2 Configurar credenciales
```bash
# .env (ejemplo de configuración)
DB_USERNAME=root
DB_PASSWORD=tu_contraseña_segura_aqui
JWT_SECRET=mySecretKey123456789012345678901234567890
SPRING_PROFILES_ACTIVE=dev
```

### 5.  Ejecutar Backend

#### 5.1 Compilar con Maven
```bash
# Navegar al directorio del backend
cd backend

# Limpiar y compilar
mvn clean compile

# Ejecutar tests (opcional pero recomendado)
mvn test

# Empaquetar aplicación
mvn package -DskipTests
```

#### 5.2 Iniciar aplicación
```bash
# Opción 1: Con Maven (recomendado para desarrollo)
mvn spring-boot:run

# Opción 2: Con JAR generado (para producción)
java -jar target/taskmanager-backend-1.0.0.jar

# Opción 3: Desde IDE
# - IntelliJ: Run TaskManagerApplication.main()
# - Eclipse: Run As → Java Application
```

#### 5.3 Verificar que funciona
```bash
# Verificar que el backend está corriendo
curl http://localhost:8080/api/actuator/health

# Debería retornar: {"status":"UP"}
```

### 6.  Configurar Frontend

#### 6.1 Servir archivos estáticos
```bash
# Opción 1: Python (simple y rápido)
cd frontend
python -m http.server 3000

# Opción 2: Node.js (si tienes Node instalado)
npx serve -s . -l 3000

# Opción 3: PHP (si tienes PHP instalado)
cd frontend && php -S localhost:3000

# Opción 4: VS Code Live Server (extensión recomendada)
# Click en "Go Live" en VS Code
```

#### 6.2 Verificar frontend
```bash
# Abrir en navegador
# Chrome: http://localhost:3000
# Firefox: http://localhost:3000
# Safari: http://localhost:3000
```

## 🔧 Configuración

### Variables de Entorno
```bash
# Base de Datos
DB_USERNAME=root
DB_PASSWORD=tu_contraseña

# JWT
JWT_SECRET=mySecretKey123456789012345678901234567890

# Perfil
SPRING_PROFILES_ACTIVE=dev
```

### Puertos por Defecto
- **Backend API**: http://localhost:8080/api
- **Frontend**: http://localhost:3000
- **Swagger UI**: http://localhost:8080/api/swagger-ui.html

##  Documentación de la API

###  Interfaz Swagger
Una vez que el backend esté en ejecución, puedes acceder a la documentación interactiva:

- ** Swagger UI**: http://localhost:8080/api/swagger-ui.html
- ** OpenAPI JSON**: http://localhost:8080/api/api-docs
- ** Health Check**: http://localhost:8080/api/actuator/health

###  API Endpoints Disponibles

####  Autenticación (`/api/auth`)
```http
POST /api/auth/login          - Iniciar sesión
POST /api/auth/register       - Registrar nuevo usuario
POST /api/auth/refresh-token - Refrescar token JWT
POST /api/auth/forgot-password - Recuperar contraseña
```

#### 👥 Usuarios (`/api/users`)
```http
GET    /api/users           - Listar todos los usuarios (ADMIN)
GET    /api/users/{id}      - Obtener usuario por ID
GET    /api/users/profile    - Obtener perfil actual
PUT    /api/users/{id}      - Actualizar usuario
DELETE /api/users/{id}      - Eliminar usuario (ADMIN)
GET    /api/users/search?q= - Buscar usuarios
GET    /api/users/area/{id} - Usuarios por área
```

####  Tareas (`/api/tasks`)
```http
GET    /api/tasks           - Listar todas las tareas
GET    /api/tasks/{id}       - Obtener tarea por ID
GET    /api/tasks/my-tasks   - Mis tareas asignadas
POST   /api/tasks           - Crear nueva tarea (ADMIN)
PUT    /api/tasks/{id}       - Actualizar tarea
DELETE /api/tasks/{id}       - Eliminar tarea (ADMIN)
GET    /api/tasks/status/{estado} - Filtrar por estado
GET    /api/tasks/priority/{prioridad} - Filtrar por prioridad
GET    /api/tasks/search?q=  - Buscar tareas
```

####  Dashboard (`/api/dashboard`)
```http
GET    /api/dashboard/stats  - Estadísticas generales
GET    /api/dashboard/tasks/by-status - Tareas por estado
GET    /api/dashboard/tasks/by-area - Tareas por área
GET    /api/dashboard/users/by-area - Usuarios por área
```

###  Ejemplos de Uso

####  Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@taskmanager.com",
    "password": "admin123"
  }'
```

####  Crear Tarea
```bash
curl -X POST http://localhost:8080/api/tasks \
  -H "Authorization: Bearer TU_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Nueva tarea importante",
    "descripcion": "Descripción detallada de la tarea",
    "prioridad": "ALTA",
    "fechaLimite": "2024-12-31T23:59:59",
    "asignadoAId": 2
  }'
```

####  Obtener Usuarios
```bash
curl -X GET http://localhost:8080/api/users \
  -H "Authorization: Bearer TU_JWT_TOKEN"
```

### Autenticación JWT
- **Header**: `Authorization: Bearer <token>`
- **Expiración**: 24 horas (configurable)
- **Refresh Token**: 7 días
- **Algoritmo**: HS256
- **Secret**: Configurable en variables de entorno

## Credenciales de Prueba

### Administrador
- Email: admin@taskmanager.com
- Contraseña: admin123

### Usuario
- Email: user@taskmanager.com
- Contraseña: user123

##  Estructura Organizacional

El sistema incluye 12 áreas empresariales predefinidas:

1. **Ingeniería y Desarrollo**
2. **Producto**
3. **Diseño (UX/UI)**
4. **Datos e Inteligencia Artificial**
5. **Operaciones y Sistemas (DevOps)**
6. **Ciberseguridad**
7. **Marketing y Crecimiento**
8. **Ventas y Alianzas**
9. **Atención y Éxito del Cliente**
10. **Talento y Cultura (RR.HH.)**
11. **Finanzas**
12. **Legal y Cumplimiento**

##  Seguridad

- Encriptación de contraseñas con BCrypt
- Tokens JWT con expiración configurable
- Refresh tokens para renovación automática
- CORS configurado para desarrollo
- Validación de inputs en frontend y backend

##  Testing

### Ejecutar Tests del Backend
```bash
cd backend
mvn test
```

### Tests de Integración
```bash
mvn test -Dtest=**/*IntegrationTest
```

##  Despliegue

### Producción
1. Configurar variables de entorno
2. Cambiar perfil a `prod`
3. Configurar base de datos de producción
4. Compilar con `mvn clean package -Pprod`
5. Ejecutar JAR generado

### Docker (Opcional)
```bash
# Construir imagen
docker build -t taskmanager-backend .

# Ejecutar contenedor
docker run -p 8080:8080 --env-file .env taskmanager-backend
```

##  Logs

Los logs se generan en:
- **Consola**: Configurado para desarrollo
- **Archivo**: `logs/taskmanager.log`
- **Nivel**: DEBUG para desarrollo, INFO para producción

##  Contribuir

1. Fork del proyecto
2. Crear rama de feature: `git checkout -b feature/nueva-funcionalidad`
3. Commit de cambios: `git commit -am 'Agregar nueva funcionalidad'`
4. Push a la rama: `git push origin feature/nueva-funcionalidad`
5. Pull Request

##  Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

##  Soporte

- **Email**: soporte@tge.co
- **Issues**: GitHub Issues
- **Documentación**: Wiki del proyecto

##  Créditos

Desarrollado por el equipo de **TECH GUARDIAN EMPIRE (TGE)**

---

**Versión**: 1.0.0  
**Última Actualización**: 2024  
**Estado**:  Funcionando correctamente
