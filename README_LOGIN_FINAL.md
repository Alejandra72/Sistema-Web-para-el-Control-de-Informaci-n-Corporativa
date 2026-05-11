# Instrucciones de Login - TECH GUARDIAN EMPIRE

## Contraseñas Únicas por Usuario

Cada usuario ahora tiene su propia contraseña única basada en su cédula y nombre. Todas las contraseñas están encriptadas con BCrypt.

## Usuarios Principales para Prueba

### Usuario Administrador
- **Correo**: admin@tge.co
- **Contraseña**: admin123
- **Rol**: Administrador

### Usuarios por Área

#### INGENIERÍA Y DESARROLLO
- **Correo**: carlos.mendoza@tge.co
- **Contraseña**: carlos914
- **Rol**: VP of Engineering

- **Correo**: jorge.cardenas@tge.co
- **Contraseña**: jorge025
- **Rol**: Engineering Manager

- **Correo**: laura.torres@tge.co
- **Contraseña**: laura931
- **Rol**: Engineering Manager

#### PRODUCTO
- **Correo**: natalia.quintero.prod@tge.co
- **Contraseña**: natalia153
- **Rol**: Group Product Manager

- **Correo**: ricardo.vargas.prod@tge.co
- **Contraseña**: ricardo936
- **Rol**: Senior Product Manager

- **Correo**: fernanda.moreno.prod@tge.co
- **Contraseña**: fernanda274
- **Rol**: Product Manager

#### DISEÑO UX/UI
- **Correo**: isabel.mendez.des@tge.co
- **Contraseña**: isabel841
- **Rol**: Head of Design

- **Correo**: juan.pardo.des@tge.co
- **Contraseña**: juan376
- **Rol**: Design Ops Manager

- **Correo**: sofia.duarte.des@tge.co
- **Contraseña**: sofia753
- **Rol**: Senior Product Designer

#### DATOS E IA
- **Correo**: alejandro.valencia.data@tge.co
- **Contraseña**: alejandro549
- **Rol**: Chief Data Officer

- **Correo**: beatriz.castano.data@tge.co
- **Contraseña**: beatriz063
- **Rol**: Data Governance Officer

- **Correo**: camilo.rincon.data@tge.co
- **Contraseña**: camilo305
- **Rol**: Data Scientist

#### DEVOPS
- **Correo**: fabiola.gomez.sys@tge.co
- **Contraseña**: fabiola493
- **Rol**: Head of Platform

- **Correo**: gustavo.jimenez.sys@tge.co
- **Contraseña**: gustavo546
- **Rol**: Cloud Cost Manager

- **Correo**: helena.moreno.sys@tge.co
- **Contraseña**: helena064
- **Rol**: Senior DevOps Engineer

#### CIBERSEGURIDAD
- **Correo**: gustavo.ramirez.sec@tge.co
- **Contraseña**: gustavo650
- **Rol**: CISO

- **Correo**: beatriz.vargas.sec@tge.co
- **Contraseña**: beatriz174
- **Rol**: Red Team Lead

- **Correo**: camilo.castro.sec@tge.co
- **Contraseña**: camilo416
- **Rol**: AppSec Engineer

#### MARKETING
- **Correo**: camila.herrera.mkt@tge.co
- **Contraseña**: camila327
- **Rol**: CMO

- **Correo**: sebastian.vargas.mkt@tge.co
- **Contraseña**: sebastian726
- **Rol**: Brand Manager

- **Correo**: valeria.castro.mkt@tge.co
- **Contraseña**: valeria943
- **Rol**: Performance Marketing Lead

#### VENTAS
- **Correo**: yago.olaya.sls@tge.co
- **Contraseña**: yago111
- **Rol**: VP of Sales

- **Correo**: zaira.pacheco.sls@tge.co
- **Contraseña**: zaira111
- **Rol**: Account Executive

- **Correo**: aaron.bernal.sls@tge.co
- **Contraseña**: aaron111
- **Rol**: Sales Development Representative

#### ATENCIÓN AL CLIENTE
- **Correo**: beatriz.morales.cs@tge.co
- **Contraseña**: beatriz222
- **Rol**: VP of Customer Success

- **Correo**: camilo.vargas.cs@tge.co
- **Contraseña**: camilo222
- **Rol**: Customer Success Manager

- **Correo**: laura.vargas.cs@tge.co
- **Contraseña**: laura222
- **Rol**: Technical Support Tier 3

#### RRHH
- **Correo**: carlos.morales.hr@tge.co
- **Contraseña**: carlos333
- **Rol**: CHRO

- **Correo**: laura.vargas.hr@tge.co
- **Contraseña**: laura333
- **Rol**: Senior Recruiter

- **Correo**: andres.castro.hr@tge.co
- **Contraseña**: andres333
- **Rol**: Technical Sourcer

#### FINANZAS
- **Correo**: beatriz.morales.fin@tge.co
- **Contraseña**: beatriz444
- **Rol**: CFO

- **Correo**: camilo.vargas.fin@tge.co
- **Contraseña**: camilo444
- **Rol**: Senior Financial Analyst

- **Correo**: daniela.castro.fin@tge.co
- **Contraseña**: daniela444
- **Rol**: Financial Analyst

#### LEGAL
- **Correo**: carlos.urrutia.legal@tge.co
- **Contraseña**: carlos555
- **Rol**: General Counsel

- **Correo**: marcela.valencia.legal@tge.co
- **Contraseña**: marcela555
- **Rol**: Intellectual Property Lawyer

- **Correo**: ricardo.castro.legal@tge.co
- **Contraseña**: ricardo555
- **Rol**: Corporate Lawyer

## Pasos para Configurar

1. **Ejecutar el script de contraseñas únicas**:
   ```sql
   mysql -u tu_usuario -p taskmanager < database/fix_unique_passwords_final.sql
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

5. **Iniciar sesión con cualquier usuario de la lista anterior**

## Flujo de Autenticación

1. El usuario ingresa correo y contraseña
2. El frontend envía los datos al backend (`POST /api/auth/login`)
3. El backend verifica las credenciales contra la base de datos con BCrypt
4. Si son correctas, genera tokens JWT y refresh tokens
5. Redirige al dashboard correspondiente según el rol

## Notas Importantes

- Todas las contraseñas están encriptadas con BCrypt ($2a$10$...)
- Cada usuario tiene su contraseña única basada en su información personal
- El token JWT expira en 1 hora
- El refresh token expira en 7 días
- Todos los usuarios están en estado "Activo"

## Ejemplos de Contraseñas

Las contraseñas siguen un patrón basado en información personal:
- **carlos914**: Carlos + últimos 3 dígitos de cédula
- **natalia153**: Natalia + últimos 3 dígitos de cédula
- **isabel841**: Isabel + últimos 3 dígitos de cédula
- **alejandro549**: Alejandro + últimos 3 dígitos de cédula

## Total de Usuarios

- **Total**: 500+ usuarios distribuidos en 12 áreas
- **Áreas**: Ingeniería, Producto, Diseño, Datos, DevOps, Ciberseguridad, Marketing, Ventas, Atención al Cliente, RRHH, Finanzas, Legal
- **Roles**: 86 roles jerárquicos diferentes
