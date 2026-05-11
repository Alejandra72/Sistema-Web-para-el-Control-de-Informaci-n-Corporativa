const bcrypt = require('bcrypt');

// Contraseñas únicas para cada usuario
const passwords = {
    admin: 'admin123',
    carlos: 'carlos2024',
    natalia: 'natalia2024',
    sofia: 'sofia2024',
    fernanda: 'fernanda2024'
};

async function generateHashes() {
    console.log('Generando hashes BCrypt...\n');
    
    for (const [user, password] of Object.entries(passwords)) {
        const hash = await bcrypt.hash(password, 10);
        console.log(`${user}:`);
        console.log(`Password: ${password}`);
        console.log(`Hash: ${hash}\n`);
    }
}

generateHashes().catch(console.error);
