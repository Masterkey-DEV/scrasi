// Genera el hash SHA-256 de tu contraseña para el panel /admin.
// Uso: node scripts/hash.mjs "tuContraseña"
// Copia el resultado en src/config.ts → ADMIN.passwordHash
import { createHash } from 'node:crypto';

const password = process.argv[2];

if (!password) {
  console.error('Uso: node scripts/hash.mjs "tuContraseña"');
  process.exit(1);
}

console.log('SHA-256:');
console.log(createHash('sha256').update(password).digest('hex'));
