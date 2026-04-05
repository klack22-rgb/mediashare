<?php
error_reporting(0);
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

// Directorio de uploads
$uploadDir = __DIR__ . '/../uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}

// ==================== UPLOAD (POST) ====================
if ($method === 'POST') {
    $userId = $_POST['user_id'] ?? null;
    $title = trim($_POST['title'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $lat = $_POST['lat'] ?? null;
    $lng = $_POST['lng'] ?? null;
    
    if (!$userId || !$title) {
        http_response_code(400);
        echo json_encode(['error' => 'Faltan campos obligatorios']);
        exit;
    }
    
    if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(['error' => 'Error al subir el archivo']);
        exit;
    }
    
    $file = $_FILES['file'];
    $mimeType = mime_content_type($file['tmp_name']);
    
    // Determine type
    $type = 'file';
    if (str_starts_with($mimeType, 'image/')) $type = 'image';
    elseif (str_starts_with($mimeType, 'video/')) $type = 'video';
    elseif (str_starts_with($mimeType, 'audio/')) $type = 'audio';
    
    // Generate unique filename
    $ext = pathinfo($file['name'], PATHINFO_EXTENSION);
    $filename = uniqid('media_') . '.' . $ext;
    $destination = $uploadDir . $filename;
    
    if (!move_uploaded_file($file['tmp_name'], $destination)) {
        http_response_code(500);
        echo json_encode(['error' => 'Error al guardar el archivo']);
        exit;
    }
    
    // Save to database
    $stmt = $pdo->prepare(
        "INSERT INTO media (user_id, title, description, type, mime_type, file_path, lat, lng) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );
    $stmt->execute([
        $userId,
        $title,
        $description,
        $type,
        $mimeType,
        $filename,
        $lat ?: null,
        $lng ?: null
    ]);
    
    echo json_encode([
        'success' => true,
        'media_id' => (int)$pdo->lastInsertId()
    ]);
    exit;
}

// ==================== GET MEDIA ====================
if ($method === 'GET') {
    $userId = $_GET['user_id'] ?? null;
    
    if ($userId) {
        // Get user's media
        $stmt = $pdo->prepare(
            "SELECT m.id, m.title, m.description, m.type, m.mime_type, m.file_path, 
                    m.lat, m.lng, m.created_at, u.name as user_name 
             FROM media m 
             JOIN users u ON m.user_id = u.id 
             WHERE m.user_id = ? 
             ORDER BY m.created_at DESC"
        );
        $stmt->execute([$userId]);
    } else {
        // Get all media
        $stmt = $pdo->query(
            "SELECT m.id, m.title, m.description, m.type, m.mime_type, m.file_path, 
                    m.lat, m.lng, m.created_at, u.name as user_name 
             FROM media m 
             JOIN users u ON m.user_id = u.id 
             ORDER BY m.created_at DESC"
        );
    }
    
    $media = $stmt->fetchAll();
    
    // Add URL to each item
    foreach ($media as &$item) {
        $item['url'] = '/uploads/' . $item['file_path'];
        $item['id'] = (int)$item['id'];
        $item['user_id'] = (int)$item['user_id'] ?? 0;
    }
    
    echo json_encode(['success' => true, 'media' => $media]);
    exit;
}

// ==================== DELETE MEDIA ====================
if ($method === 'DELETE') {
    $input = json_decode(file_get_contents('php://input'), true);
    $mediaId = $input['media_id'] ?? null;
    $userId = $input['user_id'] ?? null;
    
    if (!$mediaId || !$userId) {
        http_response_code(400);
        echo json_encode(['error' => 'Faltan datos']);
        exit;
    }
    
    // Get file path
    $stmt = $pdo->prepare("SELECT file_path, user_id FROM media WHERE id = ?");
    $stmt->execute([$mediaId]);
    $media = $stmt->fetch();
    
    if (!$media || $media['user_id'] != $userId) {
        http_response_code(403);
        echo json_encode(['error' => 'No tienes permiso para eliminar esto']);
        exit;
    }
    
    // Delete file
    $filePath = $uploadDir . $media['file_path'];
    if (file_exists($filePath)) {
        unlink($filePath);
    }
    
    // Delete from DB
    $stmt = $pdo->prepare("DELETE FROM media WHERE id = ?");
    $stmt->execute([$mediaId]);
    
    echo json_encode(['success' => true]);
    exit;
}

http_response_code(400);
echo json_encode(['error' => 'Acción no válida']);
