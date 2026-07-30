const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();

// ============================================
// CONFIGURATION
// ============================================

// Port dynamique pour Railway / développement
const PORT = process.env.PORT || 3000;

// Environnement
const isProduction = process.env.NODE_ENV === 'production';

// ============================================
// MIDDLEWARES
// ============================================

// CORS - Autoriser les requêtes du frontend en développement
app.use(cors({
  origin: isProduction 
    ? process.env.FRONTEND_URL || 'https://ton-domaine.com' 
    : ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware pour parser le JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging des requêtes (utile pour le débogage)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ============================================
// SERVIR LES FICHIERS STATIQUES (Production)
// ============================================

if (isProduction) {
  // Servir le build React depuis le dossier dist
  const distPath = path.join(__dirname, "../client/dist");
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    console.log(`✅ Fichiers statiques servis depuis: ${distPath}`);
  } else {
    console.warn(`⚠️ Dossier dist non trouvé: ${distPath}`);
  }
}

// ============================================
// ROUTES API
// ============================================

// Route de test / health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    port: PORT
  });
});

// Route POST /api/contact
app.post("/api/contact", (req, res) => {
  const { name, email, message, subject } = req.body;
  
  // Validation des champs
  if (!name || !email || !message) {
    return res.status(400).json({ 
      success: false, 
      error: "Tous les champs sont obligatoires" 
    });
  }
  
  // Validation de l'email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false, 
      error: "Format d'email invalide" 
    });
  }

  // Validation du message (minimum 10 caractères)
  if (message.length < 10) {
    return res.status(400).json({ 
      success: false, 
      error: "Le message doit contenir au moins 10 caractères" 
    });
  }

  try {
    // Création du message
    const newMessage = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject || "Sans sujet",
      message: message.trim(),
      date: new Date().toISOString(),
      ip: req.ip || req.connection.remoteAddress,
      userAgent: req.get('user-agent')
    };

    // Lecture du fichier messages.json
    const filePath = path.join(__dirname, "messages.json");
    let messages = [];
    
    if (fs.existsSync(filePath)) {
      try {
        const data = fs.readFileSync(filePath, 'utf8');
        messages = JSON.parse(data);
        if (!Array.isArray(messages)) {
          messages = [];
        }
      } catch (parseError) {
        console.error("Erreur de parsing du fichier messages.json:", parseError);
        messages = [];
      }
    }
    
    // Ajout du nouveau message
    messages.push(newMessage);
    
    // Sauvegarde dans le fichier
    fs.writeFileSync(filePath, JSON.stringify(messages, null, 2), 'utf8');
    
    console.log(`📩 Nouveau message reçu de ${name} (${email})`);
    
    // Réponse de succès
    res.status(201).json({
      success: true,
      message: "Message envoyé avec succès !",
      data: {
        id: newMessage.id,
        date: newMessage.date
      }
    });
    
  } catch (error) {
    console.error("Erreur lors de l'enregistrement du message:", error);
    res.status(500).json({
      success: false,
      error: "Erreur interne du serveur. Veuillez réessayer."
    });
  }
});

// Route GET /api/messages (optionnel - pour récupérer les messages)
app.get("/api/messages", (req, res) => {
  try {
    const filePath = path.join(__dirname, "messages.json");
    if (!fs.existsSync(filePath)) {
      return res.json({ success: true, messages: [] });
    }
    const data = fs.readFileSync(filePath, 'utf8');
    const messages = JSON.parse(data);
    res.json({ success: true, messages });
  } catch (error) {
    console.error("Erreur lors de la lecture des messages:", error);
    res.status(500).json({ 
      success: false, 
      error: "Erreur lors de la lecture des messages" 
    });
  }
});

// Route DELETE /api/messages/:id (optionnel - supprimer un message)
app.delete("/api/messages/:id", (req, res) => {
  try {
    const { id } = req.params;
    const filePath = path.join(__dirname, "messages.json");
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ 
        success: false, 
        error: "Aucun message trouvé" 
      });
    }
    
    const data = fs.readFileSync(filePath, 'utf8');
    let messages = JSON.parse(data);
    
    const filteredMessages = messages.filter(msg => msg.id !== id);
    
    if (messages.length === filteredMessages.length) {
      return res.status(404).json({ 
        success: false, 
        error: "Message non trouvé" 
      });
    }
    
    fs.writeFileSync(filePath, JSON.stringify(filteredMessages, null, 2), 'utf8');
    
    res.json({ 
      success: true, 
      message: "Message supprimé avec succès" 
    });
    
  } catch (error) {
    console.error("Erreur lors de la suppression:", error);
    res.status(500).json({ 
      success: false, 
      error: "Erreur lors de la suppression" 
    });
  }
});

// ============================================
// ROUTE CATCH-ALL (Production)
// ============================================

if (isProduction) {
  // Rediriger toutes les autres requêtes vers index.html (SPA)
  const distPath = path.join(__dirname, "../client/dist");
  if (fs.existsSync(distPath)) {
    app.get('*', (req, res) => {
      const indexPath = path.join(distPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Page non trouvée');
      }
    });
  }
}

// ============================================
// GESTION DES ERREURS
// ============================================

// Middleware de gestion d'erreurs global
app.use((err, req, res, next) => {
  console.error("Erreur serveur:", err.stack);
  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === 'production' 
      ? "Erreur interne du serveur" 
      : err.message
  });
});

// ============================================
// DÉMARRAGE DU SERVEUR
// ============================================

app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════╗
  ║   🚀 SERVEUR DÉMARRÉ AVEC SUCCÈS         ║
  ╠═══════════════════════════════════════════╣
  ║   Port: ${PORT}                              ║
  ║   Environnement: ${process.env.NODE_ENV || 'development'}      ║
  ║   API: http://localhost:${PORT}/api        ║
  ║   Health: http://localhost:${PORT}/api/health ║
  ╚═══════════════════════════════════════════╝
  `);
});

// ============================================
// GESTION DE L'ARRÊT GRACIEUX
// ============================================

process.on('SIGINT', () => {
  console.log('\n🛑 Arrêt du serveur...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Arrêt du serveur (SIGTERM)...');
  process.exit(0);
});

// Export pour les tests
module.exports = app;