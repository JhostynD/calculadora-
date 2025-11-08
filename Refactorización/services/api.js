// services/api.js

// 1. URL Base
const API_BASE_URL = 'https://api.tudominio.com/v1';

// 2. Función de Manejo de Errores (Refactorizada)
function handleResponseError(response, resourceName) {
  if (!response.ok) {
    if (response.status === 401) {
      // Manejo específico, ej. redirección a login
      console.error('Authentication error.');
      throw new Error(`Unauthorized access for ${resourceName}.`);
    }
    // Lanza un error general
    throw new Error(`Failed to fetch ${resourceName}. Status: ${response.status}`);
  }
  return response;
}

// 3. Funciones de Servicio
/**
 * Obtiene los datos de un usuario.
 */
export async function fetchUser(userId) {
  const resourceName = `User with ID ${userId}`;
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`);
    
    // Usa la lógica de manejo de errores centralizada
    handleResponseError(response, resourceName);
    
    const data = await response.json();
    return data;
  } catch (error) {
    // Registra el error antes de propagarlo
    console.error(`API Call failed: ${error.message}`);
    throw error;
  }
}

/**
 * Realiza la autenticación del usuario.
 */
export async function login(credentials) {
  // ... lógica para una llamada POST ...
}