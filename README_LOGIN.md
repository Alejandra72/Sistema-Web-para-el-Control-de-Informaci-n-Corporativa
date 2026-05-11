# Instrucciones de Login - TECH GUARDIAN EMPIRE

## Problemas Solucionados

### 1. Botones de Landing Page
- **Problema**: Múltiples botones de prueba causando confusión
- **Solución**: Se limpiaron los botones y ahora solo queda un botón funcional "Iniciar Sesión"

### 2. Contraseñas de Base de Datos
- **Problema**: Las contraseñas estaban en texto plano, pero el backend espera hashes BCrypt
- **Solución**: Se creó script `fix_passwords_hashed.sql` para actualizar todas las contraseñas

## Usuarios para Prueba

### Usuario Administrador
- **Email**: admin@tge.co
- **Contraseña**: password123
- **Rol**: Administrador

### Usuarios de Ejemplo
Todos los usuarios en la base de datos tienen la misma contraseña temporal:

- **Email**: carlos.mendoza@tge.co (Ingeniería)
- **Email**: natalia.quintero.prod@tge.co (Producto)
- **Email**: isabel.mendez.des@tge.co (Diseño)
- **Email**: alejandro.valencia.data@tge.co (Datos)
- **Email**: fabiola.gomez.sys@tge.co (DevOps)
- **Email**: gustavo.ramirez.sec@tge.co (Ciberseguridad)
- **Email**: camila.herrera.mkt@tge.co (Marketing)
- **Email**: yago.olaya.sls@tge.co (Ventas)
- **Email**: beatriz.morales.cs@tge.co (Atención al Cliente)
- **Email**: carlos.morales.hr@tge.co (RRHH)
- **Email**: beatriz.morales.fin@tge.co (Finanzas)
- **Email**: carlos.urrutia.legal@tge.co (Legal)

**Contraseña para todos**: password123

## Pasos para Configurar

1. **Ejecutar el script de contraseñas**:
   ```sql
   mysql -u tu_usuario -p taskmanager < database/fix_passwords_hashed.sql
   ```

2. **Iniciar el backend**:
   ```bash
   cd backend
   mvn spring-boot:run
   ```

3. **Abrir la landing page**:
   ```
   http://localhost:8080/index.html
   ```

4. **Hacer clic en "Iniciar Sesión"** para redirigir al login

## Flujo de Autenticación

1. El usuario ingresa correo y contraseña
2. El frontend envía los datos al backend (`POST /api/auth/login`)
3. El backend verifica las credenciales contra la base de datos
4. Si son correctas, genera tokens JWT y refresh tokens
5. Redirige al dashboard correspondiente según el rol

## Notas Técnicas

- Las contraseñas están encriptadas con BCrypt
- El token JWT expira en 1 hora
- El refresh token expira en 7 días
- Todos los usuarios están en estado "Activo"
