// -------------------------------------------
// Servicio web para registro e inicio de sesión
// Autor: Juan Diego Suavita
// Evidencia: GA7-220501096-AA5-EV01
// -------------------------------------------

// Importar dependencias
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');

// Crear aplicación Express
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Datos (base de datos simulada)
const usuarios = [
    { usuario: 'juan', contrasena: '1234' },
    { usuario: 'maria', contrasena: 'abcd' }
  ];
  
  // Ruta para registrar usuario
  app.post('/registro', (req, res) => {
    const { usuario, contrasena } = req.body;
  
    // Validar datos
    if (!usuario || !contrasena) {
      return res.status(400).json({ mensaje: 'Faltan datos de registro' });
    }
  
    // Verificar si el usuario ya existe
    const existe = usuarios.find(u => u.usuario === usuario);
    if (existe) {
      return res.status(400).json({ mensaje: 'El usuario ya existe' });
    }
  
    // Guardar nuevo usuario
    usuarios.push({ usuario, contrasena });
    res.json({ mensaje: '✅ Registro exitoso' });
  });
  
  // Ruta para iniciar sesión
  app.post('/login', (req, res) => {
    const { usuario, contrasena } = req.body;
  
    // Validar datos
    if (!usuario || !contrasena) {
      return res.status(400).json({ mensaje: 'Faltan datos de inicio de sesión' });
    }
  
    // Verificar credenciales
    const encontrado = usuarios.find(
      u => u.usuario === usuario && u.contrasena === contrasena
    );
  
    if (encontrado) {
      res.json({ mensaje: '✅ Autenticación satisfactoria' });
    } else {
      res.status(401).json({ mensaje: '❌ Error en la autenticación' });
    }
  });
  

// Archivo para almacenar usuarios (simula una base de datos)
const archivoUsuarios = './usuarios.json';

// Crear el archivo si no existe
if (!fs.existsSync(archivoUsuarios)) {
  fs.writeFileSync(archivoUsuarios, JSON.stringify([]));
}

// Ruta de registro de usuario
app.post('/registro', (req, res) => {
  const { usuario, contrasena } = req.body;

  // Validar datos
  if (!usuario || !contrasena) {
    return res.status(400).json({ mensaje: 'Faltan datos' });
  }

  const usuarios = JSON.parse(fs.readFileSync(archivoUsuarios));

  // Verificar si el usuario ya existe
  const existe = usuarios.find(u => u.usuario === usuario);
  if (existe) {
    return res.status(400).json({ mensaje: 'El usuario ya existe' });
  }

  // Agregar usuario nuevo
  usuarios.push({ usuario, contrasena });
  fs.writeFileSync(archivoUsuarios, JSON.stringify(usuarios, null, 2));

  res.json({ mensaje: 'Usuario registrado exitosamente' });
});

// Ruta de inicio de sesión
app.post('/login', (req, res) => {
  const { usuario, contrasena } = req.body;
  const usuarios = JSON.parse(fs.readFileSync(archivoUsuarios));

  const encontrado = usuarios.find(u => u.usuario === usuario && u.contrasena === contrasena);

  if (encontrado) {
    res.json({ mensaje: 'Autenticación satisfactoria ✅' });
  } else {
    res.status(401).json({ mensaje: 'Error en la autenticación ❌' });
  }
});

// Iniciar servidor
const PORT = 3000;
app.get('/', (req, res) => {
    res.send('✅ Bienvenido al servicio web de registro e inicio de sesión');
  });
  
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
