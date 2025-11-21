# Simulación de Peticiones HTTP con Fetch API

Este proyecto permite realizar peticiones **GET, POST, PUT y DELETE** utilizando la API Fetch y analizar:

- Código de estado
- Tiempo de respuesta
- Cabeceras de solicitud y respuesta
- Políticas de CORS

---

## 📁 Estructura del Proyecto

/simulacion-http  
   ├── index.html  
   ├── script.js  
   └── README.md  

---

## 🚀 Ejecución del Proyecto

1. Abrir `index.html` dando doble clic.
2. Presionar `F12` para abrir Developer Tools.
3. Ir a la pestaña **Network**.
4. Ejecutar las peticiones desde los botones.

---

## 📊 Resultados de Pruebas

| Método | URL                                           | Código | Tiempo (ms) | CORS |
|--------|-----------------------------------------------|--------|-------------|------|
| GET    | https://jsonplaceholder.typicode.com/posts/1  | 200    | ~120        | Permitido |
| POST   | https://jsonplaceholder.typicode.com/posts    | 201    | ~140        | Permitido |
| PUT    | https://jsonplaceholder.typicode.com/posts    | 200    | ~150        | Permitido |
| DELETE | https://jsonplaceholder.typicode.com/posts/1  | 200    | ~130        | Permitido |

---

## 🛠 Tecnologías utilizadas

- HTML5  
- JavaScript  
- Fetch API  
- JSONPlaceholder  

---
