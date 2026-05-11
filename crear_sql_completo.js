const fs = require('fs');
const hashes = JSON.parse(fs.readFileSync('hashes_generados.json', 'utf8'));

// Mapeo de usuarios con sus datos completos del script principal
const usuarios = [
    // Admin
    {
        cedula: '0000000001',
        nombre: 'Administrador Sistema',
        correo: 'admin@taskmanager.com',
        password: 'admin123',
        area_id: 1,
        rol_id: 1,
        fecha_ingreso: '2024-01-01',
        estado: 'Activo'
    },
    // INGENIERÍA
    {
        cedula: '1075823914',
        nombre: 'Carlos Andres Mendoza Silva',
        correo: 'carlos.mendoza@tge.co',
        password: 'carlos914',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2021-03-15',
        estado: 'Activo'
    },
    {
        cedula: '1019364025',
        nombre: 'Jorge Luis Cardenas Mora',
        correo: 'jorge.cardenas@tge.co',
        password: 'jorge025',
        area_id: 1,
        rol_id: 3,
        fecha_ingreso: '2021-07-10',
        estado: 'Activo'
    },
    {
        cedula: '1182705931',
        nombre: 'Laura Camila Torres Vega',
        correo: 'laura.torres@tge.co',
        password: 'laura931',
        area_id: 1,
        rol_id: 3,
        fecha_ingreso: '2021-08-01',
        estado: 'Activo'
    },
    {
        cedula: '1038415672',
        nombre: 'Andres Felipe Gomez Diaz',
        correo: 'andres.gomez@tge.co',
        password: 'andres672',
        area_id: 1,
        rol_id: 4,
        fecha_ingreso: '2021-09-12',
        estado: 'Activo'
    },
    {
        cedula: '1147920358',
        nombre: 'Sofia Valentina Ruiz Castro',
        correo: 'sofia.ruiz@tge.co',
        password: 'sofia358',
        area_id: 1,
        rol_id: 4,
        fecha_ingreso: '2021-10-05',
        estado: 'Activo'
    },
    {
        cedula: '1093654781',
        nombre: 'Mateo Alejandro Jimenez Leon',
        correo: 'mateo.jimenez@tge.co',
        password: 'mateo781',
        area_id: 1,
        rol_id: 5,
        fecha_ingreso: '2022-01-18',
        estado: 'Activo'
    },
    {
        cedula: '1128047195',
        nombre: 'Valeria Andrea Moreno Gil',
        correo: 'valeria.moreno@tge.co',
        password: 'valeria195',
        area_id: 1,
        rol_id: 5,
        fecha_ingreso: '2022-02-22',
        estado: 'Activo'
    },
    {
        cedula: '1062581943',
        nombre: 'Sebastian David Ramirez Ortiz',
        correo: 'sebastian.ramirez@tge.co',
        password: 'sebastian943',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2022-03-14',
        estado: 'Activo'
    },
    {
        cedula: '1104758269',
        nombre: 'Camila Isabel Vargas Pena',
        correo: 'camila.vargas@tge.co',
        password: 'camila269',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2022-04-03',
        estado: 'Activo'
    },
    {
        cedula: '1086319027',
        nombre: 'Daniel Santiago Herrera Cruz',
        correo: 'daniel.herrera@tge.co',
        password: 'daniel027',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2022-05-19',
        estado: 'Activo'
    },
    {
        cedula: '1159507463',
        nombre: 'Mariana Lucia Castro Rios',
        correo: 'mariana.castro@tge.co',
        password: 'mariana463',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2022-06-25',
        estado: 'Activo'
    },
    {
        cedula: '1028475619',
        nombre: 'Juan Esteban Morales Pardo',
        correo: 'juan.morales@tge.co',
        password: 'juan619',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2022-07-08',
        estado: 'Activo'
    },
    {
        cedula: '1173059284',
        nombre: 'Paula Andrea Suarez Navarro',
        correo: 'paula.suarez@tge.co',
        password: 'paula284',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2022-08-16',
        estado: 'Activo'
    },
    {
        cedula: '1046198375',
        nombre: 'Nicolas Emilio Romero Soto',
        correo: 'nicolas.romero@tge.co',
        password: 'nicolas375',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2022-09-30',
        estado: 'Activo'
    },
    {
        cedula: '1137520964',
        nombre: 'Gabriela Elena Alvarez Luna',
        correo: 'gabriela.alvarez@tge.co',
        password: 'gabriela964',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2022-10-11',
        estado: 'Activo'
    },
    {
        cedula: '1054832178',
        nombre: 'Samuel Ignacio Gutierrez Mejia',
        correo: 'samuel.gutierrez@tge.co',
        password: 'samuel178',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2022-11-05',
        estado: 'Activo'
    },
    {
        cedula: '1116097452',
        nombre: 'Isabella Maria Cortes Prieto',
        correo: 'isabella.cortes@tge.co',
        password: 'isabella452',
        area_id: 1,
        rol_id: 6,
        fecha_ingreso: '2022-12-20',
        estado: 'Activo'
    },
    {
        cedula: '1072486319',
        nombre: 'Emmanuel Jose Delgado Blanco',
        correo: 'emmanuel.delgado@tge.co',
        password: 'emmanuel319',
        area_id: 1,
        rol_id: 7,
        fecha_ingreso: '2023-01-09',
        estado: 'Activo'
    },
    {
        cedula: '1165728903',
        nombre: 'Antonella Sofia Reyes Campos',
        correo: 'antonella.reyes@tge.co',
        password: 'antonella903',
        area_id: 1,
        rol_id: 7,
        fecha_ingreso: '2023-01-23',
        estado: 'Activo'
    },
    // PRODUCTO
    {
        cedula: '1074926153',
        nombre: 'Natalia Sofia Quintero Rojas',
        correo: 'natalia.quintero.prod@tge.co',
        password: 'natalia153',
        area_id: 2,
        rol_id: 12,
        fecha_ingreso: '2021-04-05',
        estado: 'Activo'
    },
    {
        cedula: '1158274936',
        nombre: 'Ricardo Andres Vargas Luna',
        correo: 'ricardo.vargas.prod@tge.co',
        password: 'ricardo936',
        area_id: 2,
        rol_id: 10,
        fecha_ingreso: '2021-06-12',
        estado: 'Activo'
    },
    {
        cedula: '1013856275',
        nombre: 'Fernanda Lucia Moreno Diaz',
        correo: 'fernanda.moreno.prod@tge.co',
        password: 'fernanda274',
        area_id: 2,
        rol_id: 11,
        fecha_ingreso: '2021-08-20',
        estado: 'Activo'
    },
    // DISEÑO
    {
        cedula: '1075392841',
        nombre: 'Isabel Cristina Mendez Ruiz',
        correo: 'isabel.mendez.des@tge.co',
        password: 'isabel841',
        area_id: 3,
        rol_id: 15,
        fecha_ingreso: '2021-05-10',
        estado: 'Activo'
    },
    {
        cedula: '1158429376',
        nombre: 'Juan Camilo Pardo Soto',
        correo: 'juan.pardo.des@tge.co',
        password: 'juan376',
        area_id: 3,
        rol_id: 16,
        fecha_ingreso: '2021-07-14',
        estado: 'Activo'
    },
    {
        cedula: '1016284753',
        nombre: 'Sofia Elena Duarte Mejia',
        correo: 'sofia.duarte.des@tge.co',
        password: 'sofia753',
        area_id: 3,
        rol_id: 17,
        fecha_ingreso: '2021-09-22',
        estado: 'Activo'
    },
    // DATOS E IA
    {
        cedula: '1075937549',
        nombre: 'Alejandro Mateo Valencia Ruiz',
        correo: 'alejandro.valencia.data@tge.co',
        password: 'alejandro549',
        area_id: 4,
        rol_id: 22,
        fecha_ingreso: '2021-03-22',
        estado: 'Activo'
    },
    {
        cedula: '1158385063',
        nombre: 'Beatriz Elena Castaño Mora',
        correo: 'beatriz.castano.data@tge.co',
        password: 'beatriz063',
        area_id: 4,
        rol_id: 23,
        fecha_ingreso: '2021-05-17',
        estado: 'Activo'
    },
    {
        cedula: '1016848305',
        nombre: 'Camilo Ernesto Rincon Vega',
        correo: 'camilo.rincon.data@tge.co',
        password: 'camilo305',
        area_id: 4,
        rol_id: 24,
        fecha_ingreso: '2021-07-08',
        estado: 'Activo'
    }
];

let sql = '-- ===========================================\n';
sql += '-- CREAR USUARIOS DE PRUEBA CON CONTRASEÑAS HASHEADAS\n';
sql += '-- ===========================================\n\n';
sql += '-- Estos usuarios tienen contraseñas hasheadas con BCrypt\n';
sql += '-- Puedes usarlos para probar el login\n\n';

// Generar INSERT statements para cada usuario
usuarios.forEach(usuario => {
    const hash = hashes[usuario.password];
    if (!hash) {
        console.log(`⚠️  No se encontró hash para ${usuario.password}`);
        return;
    }
    
    sql += `-- ${usuario.nombre}\n`;
    sql += `-- Email: ${usuario.correo}\n`;
    sql += `-- Password: ${usuario.password}\n`;
    sql += `INSERT IGNORE INTO usuarios (cedula, nombre_completo, correo, password, area_id, rol_id, fecha_ingreso, estado) VALUES\n`;
    sql += `('${usuario.cedula}', '${usuario.nombre}', '${usuario.correo}', '${hash}', ${usuario.area_id}, ${usuario.rol_id}, '${usuario.fecha_ingreso}', '${usuario.estado}');\n\n`;
});

// Agregar los roles necesarios
sql += '-- ===========================================\n';
sql += '-- ASEGURAR QUE LOS ROLES EXISTAN\n';
sql += '-- ===========================================\n\n';
sql += '-- Crear roles si no existen\n';
sql += 'INSERT IGNORE INTO roles (id, area_id, nombre, nivel, descripcion, activo) VALUES\n';
sql += '(1, 1, \'ADMIN\', \'ADMIN\', \'Administrador del sistema\', TRUE),\n';
sql += '(6, 1, \'Senior Software Engineer\', \'Senior\', \'Senior Software Engineer\', TRUE),\n';
sql += '(12, 2, \'Product Manager\', \'Manager\', \'Product Manager\', TRUE),\n';
sql += '(18, 3, \'Product Designer\', \'Designer\', \'Product Designer\', TRUE),\n';
sql += '(25, 4, \'Data Scientist\', \'Scientist\', \'Data Scientist\', TRUE);\n';

fs.writeFileSync('create_test_users_completo.sql', sql);
console.log('✅ Script SQL completo generado en create_test_users_completo.sql');
