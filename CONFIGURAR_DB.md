# Configuración de Base de Datos - MediaShare

## Paso 1: Importar la base de datos

1. Abre **Laragon** y asegúrate de que **MySQL** está corriendo (botón verde)
2. Abre **phpMyAdmin** (clic derecho en Laragon → Tools → phpMyAdmin) 
   - O abre: http://localhost/phpmyadmin
3. Haz clic en la pestaña **"SQL"** (arriba)
4. Copia y pega TODO el contenido del archivo `database.sql`
5. Clic en **"Continuar"** o **"Go"**

## Paso 2: Crear el proyecto en Laragon

Tienes dos opciones:

### Opción A: Carpeta dentro de Laragon (Recomendada)
1. Ve a `C:\laragon\www\` (o donde tengas instalado Laragon)
2. Crea una carpeta llamada `mediashare`
3. Copia TODOS los archivos del proyecto dentro de `C:\laragon\www\mediashare\`
   - index.html, style.css, app.js, database.sql
   - Carpeta `api/` completa
   - Carpeta `uploads/` (si no existe, créala)

### Opción B: Usar tu ruta actual con Virtual Host
1. En Laragon: clic derecho → Preferences → Web → DocumentRoot
2. Apunta a tu carpeta actual del proyecto

## Paso 3: Configurar la API URL

Abre el archivo `app.js` y busca estas líneas (cerca del inicio):

```javascript
const API_URL = 'http://localhost/mediashare/api';
const UPLOADS_URL = 'http://localhost/mediashare/uploads';
```

- Si usaste la **Opción A** (carpeta en laragon/www): Déjalas así
- Si usaste la **Opción B** (ruta custom): Cambia a tu URL

## Paso 4: Probar

1. Asegúrate de que **Apache** y **MySQL** están corriendo en Laragon
2. Abre: http://localhost/mediashare/
3. Registra un usuario de prueba
4. Sube una imagen o graba audio

## Verificar que funciona

- Si puedes registrarte y entrar → ✅ API conectada a MySQL
- Si da error → Revisa que:
  - MySQL esté corriendo en Laragon
  - La base de datos `mediashare_db` exista (phpMyAdmin)
  - Los archivos PHP estén en la ruta correcta

## Estructura final de carpetas

```
C:\laragon\www\mediashare\
├── index.html
├── style.css
├── app.js
├── database.sql
├── api/
│   ├── config.php
│   ├── auth.php
│   └── media.php
└── uploads/  (carpeta vacía, se crea automáticamente)
```
