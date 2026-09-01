// Configuración de tu tienda — edita aquí lo básico
export const TIENDA = {
  nombre: 'Mi Tienda',
  descripcion: 'Productos importados con garantía y envío a todo el país',
  // Número de WhatsApp para el botón de contacto (sin '+' ni espacios).
  // Déjalo vacío para ocultar el botón.
  whatsapp: '',
  moneda: 'COP'
};

// Formateador de precios en pesos colombianos
export const fmtCOP = (n: number) => n.toLocaleString('es-CO');

// ---------------------------------------------------------------
// Panel de gestión (datos privados del vendedor) en /admin
// ---------------------------------------------------------------
export const ADMIN = {
  usuario: 'admin',
  // SHA-256 de tu contraseña. Genera la tuya con:
  //   node scripts/hash.mjs "tuContraseña"
  // Cambia este hash por el que te devuelva el comando.
  // (El valor por defecto corresponde a la contraseña "admin123")
  passwordHash: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9'
};
