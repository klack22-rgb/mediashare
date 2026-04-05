// Global variables
let map = null;
let userMarker = null;
let currentUser = null;
let userLat = null;
let userLng = null;
let labelMarkers = [];

// Audio recording
let mediaRecorder = null;
let audioChunks = [];
let recordedAudioBlob = null;
let recordStartTime = null;
let recordTimer = null;

// API base URL - Cambia esto cuando uses Laragon
const API_URL = 'http://localhost/mediashare/api';
const UPLOADS_URL = 'http://localhost/mediashare/uploads';

// Continent and country labels in Spanish
const mapLabels = [
    // Continents
    { name: 'AMÉRICA DEL NORTE', lat: 50, lng: -100, zoom: [2, 6], size: 'continent' },
    { name: 'AMÉRICA DEL SUR', lat: -15, lng: -60, zoom: [2, 6], size: 'continent' },
    { name: 'EUROPA', lat: 50, lng: 15, zoom: [2, 6], size: 'continent' },
    { name: 'ÁFRICA', lat: 5, lng: 20, zoom: [2, 6], size: 'continent' },
    { name: 'ASIA', lat: 45, lng: 90, zoom: [2, 6], size: 'continent' },
    { name: 'OCEANÍA', lat: -25, lng: 140, zoom: [2, 6], size: 'continent' },
    
    // North America Countries
    { name: 'Canadá', lat: 56, lng: -96, zoom: [3, 10], size: 'country' },
    { name: 'Estados Unidos', lat: 39, lng: -98, zoom: [3, 10], size: 'country' },
    { name: 'México', lat: 23, lng: -102, zoom: [3, 10], size: 'country' },
    { name: 'Guatemala', lat: 15.5, lng: -90.2, zoom: [5, 10], size: 'country' },
    { name: 'Cuba', lat: 21.5, lng: -78.5, zoom: [5, 10], size: 'country' },
    
    // South America Countries
    { name: 'Colombia', lat: 4, lng: -74, zoom: [4, 10], size: 'country' },
    { name: 'Venezuela', lat: 7, lng: -66, zoom: [4, 10], size: 'country' },
    { name: 'Brasil', lat: -10, lng: -55, zoom: [3, 10], size: 'country' },
    { name: 'Perú', lat: -9, lng: -75, zoom: [4, 10], size: 'country' },
    { name: 'Argentina', lat: -34, lng: -64, zoom: [3, 10], size: 'country' },
    { name: 'Chile', lat: -35, lng: -71, zoom: [3, 10], size: 'country' },
    { name: 'Ecuador', lat: -1.5, lng: -78, zoom: [5, 10], size: 'country' },
    { name: 'Bolivia', lat: -17, lng: -65, zoom: [4, 10], size: 'country' },
    { name: 'Paraguay', lat: -23, lng: -58, zoom: [5, 10], size: 'country' },
    { name: 'Uruguay', lat: -33, lng: -56, zoom: [5, 10], size: 'country' },
    
    // Europe Countries
    { name: 'España', lat: 40, lng: -4, zoom: [4, 10], size: 'country' },
    { name: 'Francia', lat: 46, lng: 2, zoom: [4, 10], size: 'country' },
    { name: 'Alemania', lat: 51, lng: 10, zoom: [4, 10], size: 'country' },
    { name: 'Italia', lat: 42, lng: 12, zoom: [4, 10], size: 'country' },
    { name: 'Portugal', lat: 39, lng: -9, zoom: [5, 10], size: 'country' },
    { name: 'Reino Unido', lat: 54, lng: -2, zoom: [4, 10], size: 'country' },
    { name: 'Rusia', lat: 62, lng: 80, zoom: [2, 8], size: 'country' },
    { name: 'Polonia', lat: 52, lng: 19, zoom: [5, 10], size: 'country' },
    { name: 'Ucrania', lat: 48, lng: 31, zoom: [5, 10], size: 'country' },
    { name: 'Suecia', lat: 60, lng: 18, zoom: [4, 10], size: 'country' },
    { name: 'Noruega', lat: 62, lng: 10, zoom: [4, 10], size: 'country' },
    
    // Africa Countries
    { name: 'Argelia', lat: 28, lng: 2, zoom: [4, 10], size: 'country' },
    { name: 'Egipto', lat: 27, lng: 30, zoom: [4, 10], size: 'country' },
    { name: 'Nigeria', lat: 9, lng: 8, zoom: [5, 10], size: 'country' },
    { name: 'Sudáfrica', lat: -29, lng: 25, zoom: [4, 10], size: 'country' },
    { name: 'Kenia', lat: -1, lng: 38, zoom: [5, 10], size: 'country' },
    { name: 'Etiopía', lat: 9, lng: 40, zoom: [5, 10], size: 'country' },
    { name: 'Marruecos', lat: 32, lng: -6, zoom: [5, 10], size: 'country' },
    { name: 'Libia', lat: 27, lng: 18, zoom: [5, 10], size: 'country' },
    { name: 'Túnez', lat: 34, lng: 9, zoom: [6, 10], size: 'country' },
    
    // Asia Countries
    { name: 'China', lat: 35, lng: 104, zoom: [3, 10], size: 'country' },
    { name: 'India', lat: 21, lng: 78, zoom: [4, 10], size: 'country' },
    { name: 'Japón', lat: 36, lng: 138, zoom: [4, 10], size: 'country' },
    { name: 'Corea del Sur', lat: 36, lng: 128, zoom: [5, 10], size: 'country' },
    { name: 'Arabia Saudita', lat: 24, lng: 45, zoom: [4, 10], size: 'country' },
    { name: 'Irán', lat: 32, lng: 53, zoom: [4, 10], size: 'country' },
    { name: 'Turquía', lat: 39, lng: 35, zoom: [4, 10], size: 'country' },
    { name: 'Indonesia', lat: -5, lng: 120, zoom: [4, 10], size: 'country' },
    { name: 'Tailandia', lat: 15, lng: 101, zoom: [4, 10], size: 'country' },
    { name: 'Vietnam', lat: 16, lng: 108, zoom: [5, 10], size: 'country' },
    { name: 'Filipinas', lat: 13, lng: 122, zoom: [5, 10], size: 'country' },
    { name: 'Pakistán', lat: 30, lng: 69, zoom: [5, 10], size: 'country' },
    { name: 'Irak', lat: 33, lng: 44, zoom: [5, 10], size: 'country' },
    
    // Oceania Countries
    { name: 'Australia', lat: -25, lng: 134, zoom: [3, 10], size: 'country' },
    { name: 'Nueva Zelanda', lat: -41, lng: 174, zoom: [4, 10], size: 'country' },
];

function createLabelIcon(labelSize, name) {
    const fontSize = labelSize === 'continent' ? '16px' : '13px';
    const fontWeight = labelSize === 'continent' ? '800' : '700';
    const color = labelSize === 'continent' ? '#1a1a2e' : '#2d3436';
    const bgColor = labelSize === 'continent' ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.75)';
    const padding = labelSize === 'continent' ? '8px 16px' : '4px 10px';
    const borderRadius = labelSize === 'continent' ? '8px' : '6px';
    
    return L.divIcon({
        className: 'map-label',
        html: `<div style="
            background: ${bgColor};
            color: ${color};
            font-size: ${fontSize};
            font-weight: ${fontWeight};
            padding: ${padding};
            border-radius: ${borderRadius};
            white-space: nowrap;
            box-shadow: 0 2px 8px rgba(0,0,0,0.2);
            border: 1px solid rgba(0,0,0,0.1);
            text-transform: ${labelSize === 'continent' ? 'uppercase' : 'none'};
            letter-spacing: ${labelSize === 'continent' ? '1px' : '0'};
        ">${name}</div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0]
    });
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    setupEventListeners();
});

// ==================== AUTHENTICATION ====================

function checkAuth() {
    const user = sessionStorage.getItem('mediaShareUser');
    if (user) {
        currentUser = JSON.parse(user);
        showApp();
    } else {
        showAuth();
    }
}

function showAuth() {
    document.getElementById('auth-section').classList.add('active');
    document.getElementById('app-section').classList.remove('active');
}

function showApp() {
    document.getElementById('auth-section').classList.remove('active');
    document.getElementById('app-section').classList.add('active');
    initMap();
    getUserLocation();
    loadMedia();
}

function showTab(tab) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabs = document.querySelectorAll('.tab-btn');
    
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'login') {
        loginForm.classList.add('active');
        registerForm.classList.remove('active');
        tabs[0].classList.add('active');
    } else {
        registerForm.classList.add('active');
        loginForm.classList.remove('active');
        tabs[1].classList.add('active');
    }
}

function setupEventListeners() {
    // Login form
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        handleLogin();
    });
    
    // Register form
    document.getElementById('register-form').addEventListener('submit', (e) => {
        e.preventDefault();
        handleRegister();
    });
    
    // Upload form
    document.getElementById('upload-form').addEventListener('submit', (e) => {
        e.preventDefault();
        handleUpload();
    });
    
    // File input change
    document.getElementById('media-file').addEventListener('change', (e) => {
        const fileName = e.target.files[0]?.name || 'Ningún archivo seleccionado';
        document.getElementById('file-name').textContent = fileName;
    });
    
    // Block numbers/symbols in name field in real-time
    const nameInput = document.getElementById('register-name');
    if (nameInput) {
        nameInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/g, '');
        });
    }
    
    // Add minlength to login password
    const loginPassword = document.getElementById('login-password');
    if (loginPassword) {
        loginPassword.setAttribute('minlength', '6');
    }
    
    // Terms modal triggers
    const openTerms = document.getElementById('open-terms');
    const openPrivacy = document.getElementById('open-privacy');
    const closeTerms = document.getElementById('close-terms');
    const closePrivacy = document.getElementById('close-privacy');
    const termsModal = document.getElementById('terms-modal');
    const privacyModal = document.getElementById('privacy-modal');
    
    if (openTerms) openTerms.addEventListener('click', (e) => { e.preventDefault(); termsModal.classList.add('active'); });
    if (openPrivacy) openPrivacy.addEventListener('click', (e) => { e.preventDefault(); privacyModal.classList.add('active'); });
    if (closeTerms) closeTerms.addEventListener('click', () => { termsModal.classList.remove('active'); });
    if (closePrivacy) closePrivacy.addEventListener('click', () => { privacyModal.classList.remove('active'); });
    
    // Close modals clicking outside
    if (termsModal) termsModal.addEventListener('click', (e) => { if (e.target === termsModal) termsModal.classList.remove('active'); });
    if (privacyModal) privacyModal.addEventListener('click', (e) => { if (e.target === privacyModal) privacyModal.classList.remove('active'); });
    
    // Terms links in login form
    document.querySelectorAll('.open-terms-link').forEach(link => {
        link.addEventListener('click', (e) => { e.preventDefault(); termsModal.classList.add('active'); });
    });
    
    // Audio recording buttons
    const btnRecord = document.getElementById('btn-record');
    const btnStopRecord = document.getElementById('btn-stop-record');
    const btnUseRecording = document.getElementById('btn-use-recording');
    const btnDiscardRecording = document.getElementById('btn-discard-recording');
    
    if (btnRecord) btnRecord.addEventListener('click', startRecording);
    if (btnStopRecord) btnStopRecord.addEventListener('click', stopRecording);
    if (btnUseRecording) btnUseRecording.addEventListener('click', useRecording);
    if (btnDiscardRecording) btnDiscardRecording.addEventListener('click', discardRecording);
}

function handleLogin() {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Ingresa un email válido', 'error');
        return;
    }
    
    // Validate password minimum length
    if (password.length < 6) {
        showToast('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    // Verify terms accepted
    const loginTerms = document.getElementById('login-terms');
    if (!loginTerms || !loginTerms.checked) {
        showToast('Debes aceptar los Términos y Condiciones para entrar', 'error');
        return;
    }
    
    // Call API
    fetch(API_URL + '/auth.php?action=login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            showToast(data.error, 'error');
            return;
        }
        currentUser = data.user;
        sessionStorage.setItem('mediaShareUser', JSON.stringify(data.user));
        showToast('Inicio de sesión exitoso', 'success');
        showApp();
    })
    .catch(() => showToast('Error de conexión al servidor', 'error'));
}

function handleRegister() {
    const name = document.getElementById('register-name').value.trim();
    const email = document.getElementById('register-email').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    
    // Validate name: at least 2 characters, only letters, spaces, accents, ñ
    const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]{2,50}$/;
    if (!nameRegex.test(name)) {
        showToast('El nombre solo puede contener letras y espacios (mín. 2 caracteres)', 'error');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showToast('Ingresa un email válido', 'error');
        return;
    }
    
    // Validate password: at least 6 characters
    if (password.length < 6) {
        showToast('La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    // Validate password contains letters and numbers
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    if (!hasLetter || !hasNumber) {
        showToast('La contraseña debe contener letras y números', 'error');
        return;
    }
    
    // Verify password match
    if (password !== confirmPassword) {
        showToast('Las contraseñas no coinciden', 'error');
        return;
    }
    
    // Verify terms accepted
    const acceptTerms = document.getElementById('accept-terms');
    if (!acceptTerms || !acceptTerms.checked) {
        showToast('Debes aceptar los Términos y Condiciones para registrarte', 'error');
        return;
    }
    
    // Call API
    fetch(API_URL + '/auth.php?action=register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            showToast(data.error, 'error');
            return;
        }
        currentUser = data.user;
        sessionStorage.setItem('mediaShareUser', JSON.stringify(data.user));
        showToast('Registro exitoso', 'success');
        showApp();
    })
    .catch(() => showToast('Error de conexión al servidor', 'error'));
}

function logout() {
    currentUser = null;
    sessionStorage.removeItem('mediaShareUser');
    showAuth();
    showToast('Sesión cerrada', 'success');
    
    // Clear forms
    document.getElementById('login-form').reset();
    document.getElementById('register-form').reset();
}

// ==================== MAP ====================

function initMap() {
    if (map) return;
    
    // Initialize map with bounds to prevent infinite horizontal scrolling
    map = L.map('map', {
        maxBounds: [[-90, -180], [90, 180]],
        maxBoundsViscosity: 1.0,
        worldCopyJump: true,
        zoomControl: true
    }).setView([0, 0], 2);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        noWrap: true
    }).addTo(map);
    
    // Add country/continent labels
    addMapLabels();
    
    // Update labels on zoom change
    map.on('zoomend', updateMapLabels);
}

function addMapLabels() {
    mapLabels.forEach(label => {
        const marker = L.marker([label.lat, label.lng], {
            icon: createLabelIcon(label.size, label.name),
            interactive: false
        }).addTo(map);
        labelMarkers.push({ marker, zoom: label.zoom, size: label.size });
    });
    updateMapLabels();
}

function updateMapLabels() {
    const currentZoom = map.getZoom();
    
    labelMarkers.forEach(({ marker, zoom, size }) => {
        if (currentZoom >= zoom[0] && currentZoom <= zoom[1]) {
            if (!map.hasLayer(marker)) {
                map.addLayer(marker);
            }
        } else {
            if (map.hasLayer(marker)) {
                map.removeLayer(marker);
            }
        }
    });
}

function getUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLat = position.coords.latitude;
                userLng = position.coords.longitude;
                
                updateMapMarker(userLat, userLng);
                document.getElementById('location-text').textContent = 
                    `${userLat.toFixed(6)}, ${userLng.toFixed(6)}`;
            },
            (error) => {
                console.error('Error getting location:', error);
                document.getElementById('location-text').textContent = 
                    'No se pudo obtener la ubicación. Activa la geolocalización.';
            }
        );
    } else {
        document.getElementById('location-text').textContent = 
            'Geolocalización no soportada en este navegador';
    }
}

function updateMapMarker(lat, lng) {
    if (userMarker) {
        userMarker.setLatLng([lat, lng]);
    } else {
        userMarker = L.marker([lat, lng]).addTo(map);
    }
    
    userMarker.bindPopup('<b>Tu ubicación</b>').openPopup();
    map.setView([lat, lng], 13);
}

function updateLocation() {
    document.getElementById('location-text').textContent = 'Actualizando ubicación...';
    getUserLocation();
    showToast('Ubicación actualizada', 'success');
}

// ==================== NAVIGATION ====================

function showView(view) {
    const views = document.querySelectorAll('.view');
    const navBtns = document.querySelectorAll('.nav-btn');
    
    views.forEach(v => v.classList.remove('active'));
    navBtns.forEach(b => b.classList.remove('active'));
    
    document.getElementById(`${view}-view`).classList.add('active');
    event.target.classList.add('active');
    
    // Refresh map when showing map view
    if (view === 'map' && map) {
        setTimeout(() => map.invalidateSize(), 100);
    }
}

// ==================== MEDIA UPLOAD ====================

function handleUpload() {
    const title = document.getElementById('media-title').value;
    const description = document.getElementById('media-description').value;
    const fileInput = document.getElementById('media-file');
    const shareLocation = document.getElementById('share-location').checked;
    
    if (fileInput.files.length === 0) {
        showToast('Selecciona un archivo o graba un audio', 'error');
        return;
    }
    
    const file = fileInput.files[0];
    
    // Check file size (max 100MB)
    if (file.size > 100 * 1024 * 1024) {
        showToast('El archivo es demasiado grande (máx 100MB)', 'error');
        return;
    }
    
    // Prepare FormData
    const formData = new FormData();
    formData.append('user_id', currentUser.id);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('file', file);
    
    if (shareLocation && userLat && userLng) {
        formData.append('lat', userLat);
        formData.append('lng', userLng);
    }
    
    showToast('Subiendo archivo...', 'success');
    
    // Upload to API
    fetch(API_URL + '/media.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            showToast(data.error, 'error');
            return;
        }
        showToast('Archivo subido exitosamente', 'success');
        
        // Reset form
        document.getElementById('upload-form').reset();
        document.getElementById('file-name').textContent = 'Ningún archivo seleccionado';
        
        // Go to media view
        loadMedia();
        document.querySelector('[onclick="showView(\'media\')"]').click();
    })
    .catch(() => showToast('Error al subir el archivo', 'error'));
}

function getMediaType(mimeType) {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('video/')) return 'video';
    if (mimeType.startsWith('audio/')) return 'audio';
    return 'file';
}

function loadMedia() {
    fetch(API_URL + '/media.php?user_id=' + currentUser.id)
    .then(res => res.json())
    .then(data => {
        if (!data.success) {
            showToast('Error al cargar los archivos', 'error');
            return;
        }
        
        const userMedia = data.media || [];
        const grid = document.getElementById('media-grid');
        
        if (userMedia.length === 0) {
            grid.innerHTML = '<p style="text-align: center; color: white; grid-column: 1/-1;">No has subido archivos aún</p>';
            return;
        }
        
        grid.innerHTML = userMedia.map(media => {
            const date = new Date(media.created_at).toLocaleDateString('es-ES');
            let preview = '';
            
            if (media.type === 'image') {
                preview = `<img src="${UPLOADS_URL}/${media.file_path}" alt="${media.title}">`;
            } else if (media.type === 'video') {
                preview = `<video controls src="${UPLOADS_URL}/${media.file_path}"></video>`;
            } else if (media.type === 'audio') {
                preview = `<audio controls src="${UPLOADS_URL}/${media.file_path}"></audio>`;
            }
            
            return `
                <div class="media-card">
                    ${preview}
                    <div class="media-info">
                        <h3>${media.title}</h3>
                        <p>${media.description || 'Sin descripción'}</p>
                        <p class="media-date">${date}${media.lat ? ' • 📍 Incluido' : ''}</p>
                        <button class="media-delete" onclick="deleteMedia(${media.id})">Eliminar</button>
                    </div>
                </div>
            `;
        }).join('');
    })
    .catch(() => showToast('Error al cargar los archivos', 'error'));
}

function deleteMedia(id) {
    if (!confirm('¿Estás seguro de eliminar este archivo?')) return;
    
    fetch(API_URL + '/media.php', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ media_id: id, user_id: currentUser.id })
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            showToast(data.error, 'error');
            return;
        }
        showToast('Archivo eliminado', 'success');
        loadMedia();
    })
    .catch(() => showToast('Error al eliminar el archivo', 'error'));
}

// ==================== UTILITIES ====================

function showToast(message, type = '') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ==================== AUDIO RECORDING ====================

async function startRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        mediaRecorder = new MediaRecorder(stream);
        audioChunks = [];
        
        mediaRecorder.ondataavailable = (event) => {
            audioChunks.push(event.data);
        };
        
        mediaRecorder.onstop = () => {
            recordedAudioBlob = new Blob(audioChunks, { type: 'audio/webm' });
            
            // Create preview
            const audioUrl = URL.createObjectURL(recordedAudioBlob);
            const recordedAudio = document.getElementById('recorded-audio');
            recordedAudio.src = audioUrl;
            
            // Show preview
            document.getElementById('recording-preview').style.display = 'flex';
            document.getElementById('recording-status').textContent = '';
            document.getElementById('recording-status').className = 'recording-status';
            
            // Stop all tracks
            stream.getTracks().forEach(track => track.stop());
        };
        
        mediaRecorder.start();
        recordStartTime = Date.now();
        
        // Update UI
        document.getElementById('btn-record').style.display = 'none';
        document.getElementById('btn-stop-record').style.display = 'flex';
        document.getElementById('btn-record').classList.add('recording');
        document.getElementById('recording-status').textContent = '🔴 Grabando...';
        document.getElementById('recording-status').className = 'recording-status recording';
        document.getElementById('recording-preview').style.display = 'none';
        
        // Start timer
        recordTimer = setInterval(updateRecordingTime, 1000);
        
    } catch (error) {
        console.error('Error al acceder al micrófono:', error);
        showToast('No se pudo acceder al micrófono. Verifica los permisos.', 'error');
    }
}

function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
    }
    
    clearInterval(recordTimer);
    
    // Update UI
    document.getElementById('btn-record').style.display = 'flex';
    document.getElementById('btn-stop-record').style.display = 'none';
    document.getElementById('btn-record').classList.remove('recording');
}

function useRecording() {
    if (!recordedAudioBlob) {
        showToast('No hay ninguna grabación para usar', 'error');
        return;
    }
    
    // Create a File from the Blob
    const file = new File([recordedAudioBlob], `grabacion-${Date.now()}.webm`, { type: 'audio/webm' });
    
    // Set the file to the file input
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    document.getElementById('media-file').files = dataTransfer.files;
    document.getElementById('file-name').textContent = file.name;
    
    // Auto-fill title
    if (!document.getElementById('media-title').value) {
        document.getElementById('media-title').value = 'Grabación de audio';
    }
    
    // Hide preview
    discardRecording();
    
    showToast('Audio listo para subir', 'success');
}

function discardRecording() {
    recordedAudioBlob = null;
    audioChunks = [];
    document.getElementById('recording-preview').style.display = 'none';
    document.getElementById('recording-status').textContent = '';
    document.getElementById('recording-status').className = 'recording-status';
    document.getElementById('recorded-audio').src = '';
}

function updateRecordingTime() {
    if (!recordStartTime) return;
    
    const elapsed = Math.floor((Date.now() - recordStartTime) / 1000);
    const minutes = Math.floor(elapsed / 60).toString().padStart(2, '0');
    const seconds = (elapsed % 60).toString().padStart(2, '0');
    
    document.getElementById('recording-status').textContent = `🔴 Grabando... ${minutes}:${seconds}`;
}
