// index.js (Frontend)
import React from 'react';
import ReactDOM from 'react-dom/client'; // Para React 18+
import { BrowserRouter } from 'react-router-dom'; // Asumiendo un router

// Componente principal de la aplicación
import App from './App'; 

// Importa estilos globales si existen
import './index.css'; 

const root = ReactDOM.createRoot(document.getElementById('root'));

// El punto de entrada donde se inicia y se inyecta la aplicación
root.render(
  <React.StrictMode>
    {/* Envolvemos la aplicación con el router */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);