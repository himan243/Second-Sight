// State management
let currentImage = null;
let userProfile = {
    allergies: [],
    conditions: [],
    dietary: []
};
let lastResult = '';
let isSpeaking = false;
let isListening = false;

// Speech synthesis
const synth = window.speechSynthesis;
let currentUtterance = null;

// Speech recognition
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
}

// DOM Elements
const camera = document.getElementById('camera');
const canvas = document.getElementById('canvas');
const captureBtn = document.getElementById('captureBtn');
const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');
const voiceBtn = document.getElementById('voiceBtn');
const voiceStatus = document.getElementById('voiceStatus');
const voiceIndicator = document.querySelector('.pulse');

const profileSection = document.getElementById('profileSection');
const editProfileBtn = document.getElementById('editProfileBtn');
const profileForm = document.getElementById('profileForm');
const profileDisplay = document.getElementById('profileDisplay');
const saveProfileBtn = document.getElementById('saveProfileBtn');
const cancelProfileBtn = document.getElementById('cancelProfileBtn');

const optionsSection = document.getElementById('optionsSection');
const loading = document.getElementById('loading');
const loadingText = document.getElementById('loadingText');
const resultsSection = document.getElementById('resultsSection');
const resultContent = document.getElementById('resultContent');
const readAloudBtn = document.getElementById('readAloudBtn');
const newScanBtn = document.getElementById('newScanBtn');
const announcements = document.getElementById('announcements');

// Initialize camera
async function initCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { facingMode: 'environment' } // Use back camera on mobile
        });
        camera.srcObject = stream;
        announce('Camera ready');
    } catch (err) {
        console.error('Camera error:', err);
        announce('Camera access denied. Please use upload instead.');
        captureBtn.disabled = true;
    }
}

// Load user profile from localStorage
function loadProfile() {
    const saved = localStorage.getItem('secondSightProfile');
    if (saved) {
        userProfile = JSON.parse(saved);
        updateProfileDisplay();
    }
}

// Save user profile
function saveProfile() {
    localStorage.setItem('secondSightProfile', JSON.stringify(userProfile));
    updateProfileDisplay();
    announce('Profile saved');
}

// Update profile display
function updateProfileDisplay() {
    document.getElementById('displayAllergies').textContent = 
        userProfile.allergies.length ? userProfile.allergies.join(', ') : 'None set';
    document.getElementById('displayConditions').textContent = 
        userProfile.conditions.length ? userProfile.conditions.join(', ') : 'None set';
    document.getElementById('displayDiet').textContent = 
        userProfile.dietary.length ? userProfile.dietary.join(', ') : 'None set';
}

// Announce to screen readers
function announce(message) {
    announcements.textContent = message;
    setTimeout(() => {
        announcements.textContent = '';
    }, 1000);
}

// Text to speech
function speak(text) {
    // Stop any ongoing speech
    synth.cancel();
    
    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.rate = 0.9;
    currentUtterance.pitch = 1;
    currentUtterance.volume = 1;
    
    currentUtterance.onstart = () => {
        isSpeaking = true;
        readAloudBtn.textContent = '⏸️ Stop Reading';
    };
    
    currentUtterance.onend = () => {
        isSpeaking = false;
        readAloudBtn.textContent = '🔊 Read Aloud';
    };
    
    synth.speak(currentUtterance);
    announce('Reading aloud');
}

// Stop speaking
function stopSpeaking() {
    synth.cancel();
    isSpeaking = false;
    readAloudBtn.textContent = '🔊 Read Aloud';
}

// Start voice recognition
function startListening() {
    if (!recognition) {
        speak('Voice recognition not supported in this browser');
        return;
    }
    
    isListening = true;
    voiceIndicator.classList.add('active');
    voiceStatus.textContent = 'Listening...';
    voiceBtn.textContent = '🎤 Listening...';
    voiceBtn.classList.add('active');
    
    recognition.start();
    speak('Listening for command');
}

// Stop voice recognition
function stopListening() {
    if (recognition) {
        recognition.stop();
    }
    isListening = false;
    voiceIndicator.classList.remove('active');
    voiceStatus.textContent = 'Tap to start voice mode';
    voiceBtn.textContent = '🎤 Voice Mode';
    voiceBtn.classList.remove('active');
}

// Handle voice commands
function handleVoiceCommand(command) {
    const cmd = command.toLowerCase();
    
    speak(`You said: ${command}`);
    
    if (cmd.includes('scan') || cmd.includes('capture') || cmd.includes('take photo')) {
        capturePhoto();
    } else if (cmd.includes('upload')) {
        fileInput.click();
    } else if (cmd.includes('ingredient')) {
        analyzeImage('ingredients');
    } else if (cmd.includes('allergen') || cmd.includes('allergy')) {
        analyzeImage('allergens');
    } else if (cmd.includes('expiry') || cmd.includes('expiration')) {
        analyzeImage('expiry');
    } else if (cmd.includes('recipe') || cmd.includes('instruction')) {
        analyzeImage('recipe');
    } else if (cmd.includes('nutrition')) {
        analyzeImage('nutrition');
    } else if (cmd.includes('safe') || cmd.includes('health')) {
        analyzeImage('safety');
    } else if (cmd.includes('describe') || cmd.includes('what is')) {
        analyzeImage('describe');
    } else if (cmd.includes('everything') || cmd.includes('all')) {
        analyzeImage('all');
    } else if (cmd.includes('read again') || cmd.includes('repeat')) {
        if (lastResult) {
            speak(lastResult);
        } else {
            speak('No previous result to read');
        }
    } else if (cmd.includes('stop')) {
        stopSpeaking();
    } else {
        speak('Command not recognized. Say scan, ingredients, allergens, expiry, recipe, or is this safe.');
    }
}

// Capture photo from camera
function capturePhoto() {
    canvas.width = camera.videoWidth;
    canvas.height = camera.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(camera, 0, 0);
    
    canvas.toBlob((blob) => {
        currentImage = blob;
        showOptions();
        speak('Photo captured. What would you like to know?');
        announce('Photo captured');
    }, 'image/jpeg', 0.95);
}

// Show analysis options
function showOptions() {
    optionsSection.style.display = 'block';
    optionsSection.scrollIntoView({ behavior: 'smooth' });
}

// Hide options
function hideOptions() {
    optionsSection.style.display = 'none';
}

// Analyze image
async function analyzeImage(action) {
    if (!currentImage) {
        speak('Please capture or upload an image first');
        return;
    }
    
    hideOptions();
    loading.style.display = 'block';
    resultsSection.style.display = 'none';
    
    const prompts = {
        ingredients: 'List all ingredients found in this product. Be thorough and clear.',
        allergens: `Check for these allergens: ${userProfile.allergies.join(', ')}. Clearly state if any are present and highlight them.`,
        expiry: 'Find and clearly state the expiry date or best before date on this product.',
        recipe: 'Provide the recipe, cooking instructions, or usage instructions from this product.',
        nutrition: 'Provide all nutrition information, calories, and nutritional facts from this product.',
        safety: `Based on this profile - Allergies: ${userProfile.allergies.join(', ')}, Medical conditions: ${userProfile.conditions.join(', ')}, Dietary restrictions: ${userProfile.dietary.join(', ')} - is this product safe to consume? Explain clearly.`,
        describe: 'Describe this product in detail. What is it? Brand? Type? Any important information.',
        all: `Provide complete information about this product including: product name and brand, all ingredients, expiry date, nutrition facts, and check against this health profile - Allergies: ${userProfile.allergies.join(', ')}, Conditions: ${userProfile.conditions.join(', ')}, Diet: ${userProfile.dietary.join(', ')}`
    };
    
    const actionNames = {
        ingredients: 'Checking ingredients',
        allergens: 'Checking for allergens',
        expiry: 'Looking for expiry date',
        recipe: 'Getting recipe information',
        nutrition: 'Getting nutrition information',
        safety: 'Checking safety for your profile',
        describe: 'Describing product',
        all: 'Getting complete information'
    };
    
    loadingText.textContent = actionNames[action] || 'Analyzing...';
    speak(actionNames[action]);
    
    try {
        const formData = new FormData();
        formData.append('image', currentImage, 'capture.jpg');
        formData.append('prompt', prompts[action]);
        formData.append('action', action);
        
        const response = await fetch('/api/analyze', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'Analysis failed');
        }
        
        lastResult = data.analysis;
        showResults(data.analysis);
        
    } catch (error) {
        console.error('Error:', error);
        speak('Analysis failed. Please try again.');
        announce('Analysis failed');
        loading.style.display = 'none';
    }
}

// Show results
function showResults(text) {
    loading.style.display = 'none';
    resultsSection.style.display = 'block';
    resultContent.textContent = text;
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Auto-read results
    setTimeout(() => {
        speak(text);
    }, 500);
    
    announce('Results ready');
}

// Event Listeners
captureBtn.addEventListener('click', capturePhoto);

uploadBtn.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        currentImage = e.target.files[0];
        showOptions();
        speak('Image uploaded. What would you like to know?');
        announce('Image uploaded');
    }
});

voiceBtn.addEventListener('click', () => {
    if (isListening) {
        stopListening();
    } else {
        startListening();
    }
});

// Voice recognition events
if (recognition) {
    recognition.onresult = (event) => {
        const command = event.results[0][0].transcript;
        stopListening();
        handleVoiceCommand(command);
    };
    
    recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        stopListening();
        speak('Voice recognition error. Please try again.');
    };
    
    recognition.onend = () => {
        if (isListening) {
            // Restart if still in listening mode
            recognition.start();
        }
    };
}

// Profile management
editProfileBtn.addEventListener('click', () => {
    profileForm.style.display = 'block';
    profileDisplay.style.display = 'none';
    
    // Populate form
    document.getElementById('allergies').value = userProfile.allergies.join(', ');
    document.getElementById('conditions').value = userProfile.conditions.join(', ');
    document.getElementById('dietary').value = userProfile.dietary.join(', ');
    
    speak('Edit profile mode');
});

saveProfileBtn.addEventListener('click', () => {
    userProfile.allergies = document.getElementById('allergies').value
        .split(',')
        .map(s => s.trim())
        .filter(s => s);
    
    userProfile.conditions = document.getElementById('conditions').value
        .split(',')
        .map(s => s.trim())
        .filter(s => s);
    
    userProfile.dietary = document.getElementById('dietary').value
        .split(',')
        .map(s => s.trim())
        .filter(s => s);
    
    saveProfile();
    profileForm.style.display = 'none';
    profileDisplay.style.display = 'block';
    
    speak('Profile saved successfully');
});

cancelProfileBtn.addEventListener('click', () => {
    profileForm.style.display = 'none';
    profileDisplay.style.display = 'block';
    speak('Profile edit cancelled');
});

// Option buttons
document.querySelectorAll('.option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        analyzeImage(action);
    });
});

// Result actions
readAloudBtn.addEventListener('click', () => {
    if (isSpeaking) {
        stopSpeaking();
    } else {
        speak(lastResult);
    }
});

newScanBtn.addEventListener('click', () => {
    currentImage = null;
    resultsSection.style.display = 'none';
    hideOptions();
    fileInput.value = '';
    speak('Ready for new scan');
    announce('Ready for new scan');
});

// Initialize
initCamera();
loadProfile();

// Welcome message
setTimeout(() => {
    speak('Welcome to Second Sight. Your accessibility assistant for product information. Tap voice mode to use voice commands, or capture a photo to begin.');
}, 1000);
