require('dotenv').config();
const express = require('express');
const multer = require('multer');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// === ADD THIS DEBUG BLOCK ===
console.log("------------------------------------------------");
console.log("DEBUG CHECK:");
if (!process.env.GEMINI_API_KEY) {
    console.error("❌ GEMINI_API_KEY is undefined! Check your .env file location and name.");
} else {
    // Print first 4 chars only to verify it's loaded safely
    console.log("✅ Key loaded starting with:", process.env.GEMINI_API_KEY.substring(0, 4) + "...");
}
console.log("------------------------------------------------");
// ============================

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Middleware
app.use(express.json());
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Helper function to convert file to Gemini format
function fileToGenerativePart(path, mimeType) {
  return {
    inlineData: {
      data: Buffer.from(fs.readFileSync(path)).toString('base64'),
      mimeType
    },
  };
}

// Main analysis endpoint
app.post('/api/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const prompt = req.body.prompt || 'Describe this product in detail for a visually impaired person. Include product name, brand, type, and any important information visible.';
    const action = req.body.action || 'describe';
    
    console.log(`[${new Date().toISOString()}] Analyzing image for action: ${action}`);
    
    // Use Gemini 1.5 Flash for vision
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-3-flash-preview',
      generationConfig: {
        temperature: 0.4, // Lower temperature for more factual responses
        topP: 1,
        topK: 32,
        maxOutputTokens: 2048,
      }
    });

    const imagePart = fileToGenerativePart(
      req.file.path,
      req.file.mimetype
    );

    // Enhanced system instruction for accessibility
    const systemInstruction = `You are an AI assistant helping visually impaired users understand product information. 
Be clear, direct, and thorough. 
Format your response to be easy to listen to when read aloud.
Start with the most important information first.
Use simple language and short sentences.
When listing items, say "First," "Second," etc. instead of using bullet points.
For allergen checks, be EXTREMELY clear about presence or absence.
For safety checks, give a clear YES or NO first, then explain.`;

    const fullPrompt = `${systemInstruction}\n\n${prompt}`;

    const result = await model.generateContent([fullPrompt, imagePart]);
    const response = await result.response;
    const text = response.text();

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    console.log(`[${new Date().toISOString()}] Analysis complete for action: ${action}`);

    res.json({
      success: true,
      analysis: text,
      action: action
    });

  } catch (error) {
    console.error('Error analyzing image:', error);
    
    // Clean up file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({
      error: 'Failed to analyze image',
      message: error.message
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Second Sight Accessibility Server Running',
    features: [
      'Voice Recognition',
      'Text-to-Speech',
      'Camera Support',
      'Profile Management',
      'Multi-language Support'
    ]
  });
});

// Info endpoint
app.get('/api/info', (req, res) => {
  res.json({
    name: 'Second Sight',
    version: '2.0.0',
    description: 'AI-powered accessibility assistant for visually impaired users',
    features: {
      camera: true,
      voice: true,
      tts: true,
      profile: true,
      allergenCheck: true,
      expiryCheck: true,
      recipeExtraction: true,
      nutritionInfo: true
    },
    apiLimits: {
      requestsPerMinute: 15,
      requestsPerDay: 1500
    }
  });
});

app.listen(PORT,'0.0.0.0', () => {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║                                                            ║');
  console.log('║               👁️  SECOND SIGHT v2.0 👁️                    ║');
  console.log('║         Accessibility Assistant for the Visually Impaired ║');
  console.log('║                                                            ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  console.log('');
  console.log(`🚀 Server running at: http://localhost:${PORT}`);
  console.log('');
  console.log('✨ Features:');
  console.log('   📷 Camera scanning');
  console.log('   🎤 Voice commands');
  console.log('   🔊 Text-to-speech');
  console.log('   👤 Health profile management');
  console.log('   ⚠️  Allergen detection');
  console.log('   📅 Expiry date checking');
  console.log('   🥗 Nutrition information');
  console.log('');
  console.log('⚙️  Make sure GEMINI_API_KEY is set in .env file');
  console.log('');
});
