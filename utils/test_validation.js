const { validateEmail } = require('./validation');

console.log(validateEmail('')); // ❌ debería imprimir false
console.log(validateEmail('test@example.com')); // ✅ debería imprimir true
console.log(validateEmail('correo@invalido')); // ❌ debería imprimir false
