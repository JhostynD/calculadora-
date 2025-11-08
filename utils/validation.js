function validateEmail(email) {
  if (!email || typeof email !== 'string' || email.trim() === '') {
    return false; // manejar caso de email vacío o inválido
  }
  
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

module.exports = { validateEmail };
