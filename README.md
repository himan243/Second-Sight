# 👁️ Second Sight v2.0

**AI-Powered Accessibility Assistant for Visually Impaired Users**

Second Sight helps visually impaired individuals safely identify food products, check ingredients, detect allergens, and read expiry dates using their phone's camera and voice commands.

---

## ✨ Key Features

### 🎤 **Full Voice Control (100% FREE)**
- Voice commands for hands-free operation
- Built-in browser speech recognition (no API needed)
- Natural language commands like "scan", "check allergens", "is this safe?"

### 🔊 **Text-to-Speech (100% FREE)**
- All results read aloud automatically
- Built-in browser text-to-speech (no API needed)
- Adjustable reading speed

### 📷 **Camera Scanning (100% FREE)**
- Real-time camera access
- One-tap photo capture
- Upload from gallery option
- Works on phones and tablets

### 👤 **Personal Health Profile**
- Store your allergies
- Track medical conditions
- Set dietary restrictions
- Automatic safety checking

### 🔍 **Smart Analysis Options**
- **Ingredients List** - Get complete ingredient list
- **Allergen Check** - Check against YOUR allergens
- **Expiry Date** - Find and read expiration dates
- **Recipe/Instructions** - Get cooking/usage instructions
- **Nutrition Info** - Complete nutritional facts
- **Safety Check** - Is this safe for YOUR health profile?
- **Product Description** - What is this product?
- **Everything** - Get all information at once

---

## 🆓 What's FREE?

### ✅ Completely Free (No API Costs):
- **Voice Recognition** - Uses browser's Web Speech API
- **Text-to-Speech** - Uses browser's Speech Synthesis API
- **Camera Access** - Native browser camera API
- **Profile Storage** - Uses browser's localStorage

### 💰 Requires Free API Key (Still Free!):
- **Gemini Vision API** - Google's FREE tier
  - 15 requests per minute
  - 1500 requests per day
  - More than enough for personal use!

---

## 🚀 Quick Start

### 1️⃣ Get Your FREE Gemini API Key

1. Visit https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment

Create a `.env` file:

```bash
GEMINI_API_KEY=your_key_here
PORT=3000
```

### 4️⃣ Run Second Sight

```bash
npm start
```

### 5️⃣ Open in Browser

Go to: **http://localhost:3000**

---

## 📱 How to Use

### For Sighted Assistants Setting Up:

1. **Set Up Profile**
   - Click "Edit Profile"
   - Enter allergies (e.g., "Peanuts, Shellfish, Dairy")
   - Enter medical conditions (e.g., "Diabetes, High Blood Pressure")
   - Enter dietary restrictions (e.g., "Vegetarian, Gluten-free")
   - Click "Save Profile"

2. **Grant Permissions**
   - Allow camera access when prompted
   - Allow microphone access when prompted

### For Visually Impaired Users:

#### Using Voice Commands:

1. **Tap "Voice Mode" button** (large button at top)
2. **Say a command**:
   - "Scan" - Take a photo
   - "Check allergens" - Check for your allergens
   - "What is this?" - Describe the product
   - "Expiry date" - Find expiration date
   - "Is this safe?" - Check against your health profile
   - "Ingredients" - List all ingredients
   - "Recipe" - Get cooking instructions
   - "Everything" - Get all information

3. **Listen to results** - Automatic read-aloud

#### Using Manual Controls:

1. **Tap "Capture Photo"** - Takes picture
2. **Choose what to check**:
   - Tap any of the large buttons
   - "Check Allergens", "Expiry Date", etc.
3. **Listen to results** - Reads automatically
4. **Tap "Read Aloud"** to hear again

---

## 🎯 Voice Commands Reference

| Say This | What Happens |
|----------|-------------|
| "Scan" / "Take photo" / "Capture" | Takes a photo |
| "Allergens" / "Check allergens" | Checks for your allergens |
| "Ingredients" | Lists all ingredients |
| "Expiry" / "Expiration date" | Finds expiry date |
| "Recipe" / "Instructions" | Gets cooking/usage instructions |
| "Nutrition" | Gets nutrition facts |
| "Is this safe?" / "Safe for me?" | Checks against health profile |
| "Describe" / "What is this?" | Describes the product |
| "Everything" / "Tell me all" | Gets all information |
| "Read again" / "Repeat" | Repeats last result |
| "Stop" | Stops reading |

---

## 🔧 Browser Requirements

### Fully Supported:
- ✅ Google Chrome (Desktop & Mobile)
- ✅ Microsoft Edge (Desktop & Mobile)
- ✅ Safari (iOS 14.5+)
- ✅ Samsung Internet

### Partial Support:
- ⚠️ Firefox (Camera works, voice may vary)
- ⚠️ Opera (Camera works, voice may vary)

### Requirements:
- HTTPS or localhost (required for camera)
- Microphone permission (for voice)
- Camera permission (for scanning)

---

## 📊 Project Structure

```
second-sight/
├── public/
│   ├── index.html      # Accessible UI
│   ├── style.css       # High-contrast, large-text styling
│   └── script.js       # Voice, camera, TTS logic
├── uploads/            # Temporary image storage (auto-created)
├── server.js           # API server
├── package.json        # Dependencies
├── .env                # Your API key (create this)
└── README.md          # This file
```

---

## ♿ Accessibility Features

### Built-in:
- ✅ ARIA labels on all interactive elements
- ✅ Screen reader announcements
- ✅ High contrast mode support
- ✅ Large touch targets (80px minimum)
- ✅ Keyboard navigation
- ✅ Voice-first design
- ✅ Auto-read results
- ✅ Reduced motion support

### Design Principles:
- **Dark theme** - Easier on eyes
- **Large fonts** - 18px minimum
- **Clear spacing** - Easy to tap
- **Simple layout** - No clutter
- **Voice feedback** - Every action confirmed

---

## 🔒 Privacy & Security

- ✅ Images deleted immediately after analysis
- ✅ Health profile stored ONLY on your device
- ✅ No data sent to external servers except Gemini API
- ✅ HTTPS recommended for production
- ✅ No tracking or analytics

---

## 📝 Example Use Cases

### Case 1: Checking for Peanut Allergy
1. User has peanut allergy in profile
2. Scans granola bar
3. Says "check allergens"
4. Hears: "WARNING: This product contains peanuts. It is NOT safe for you."

### Case 2: Checking Expiry Date
1. Scans milk carton
2. Says "expiry date"
3. Hears: "This product expires on March 15, 2026"

### Case 3: Getting Recipe
1. Scans instant noodles packet
2. Says "recipe"
3. Hears complete cooking instructions

### Case 4: Diabetes Safety Check
1. User has diabetes in profile
2. Scans candy bar
3. Says "is this safe?"
4. Hears: "CAUTION: This product contains 45g of sugar per serving. It may not be suitable for your diabetes management."

---

## 🆘 Troubleshooting

### "Camera not working"
- Check browser permissions
- Use HTTPS (not HTTP)
- Try different browser
- Use "Upload Photo" instead

### "Voice recognition not working"
- Check microphone permissions
- Speak clearly and wait
- Try Chrome browser
- Check browser console for errors

### "Text-to-speech not working"
- Check device volume
- Try different browser
- Check system TTS settings
- Reload page

### "API Error"
- Check `.env` file has correct key
- Verify key at https://makersuite.google.com
- Check you haven't exceeded free tier limits
- Wait a minute and try again

---

## 🎓 For Developers

### Tech Stack:
- **Frontend**: Vanilla JavaScript (no frameworks)
- **Voice**: Web Speech API (free)
- **TTS**: Speech Synthesis API (free)
- **Camera**: MediaDevices API (free)
- **AI**: Google Gemini 1.5 Flash (free tier)
- **Backend**: Node.js + Express
- **Storage**: localStorage (client-side)

### API Endpoints:
- `POST /api/analyze` - Analyze image with prompt
- `GET /api/health` - Health check
- `GET /api/info` - Feature information

### Adding New Analysis Types:
Edit `script.js`, add to `prompts` object:
```javascript
prompts.yourType = 'Your custom Gemini prompt here';
```

---

## 🌍 Future Enhancements

### Potential Additions:
- [ ] Multi-language support
- [ ] Barcode scanning
- [ ] Price comparison
- [ ] Store finder
- [ ] Medicine identification
- [ ] Color identification
- [ ] Text OCR for any document
- [ ] Offline mode

### Want to Contribute?
This is an open-source accessibility tool. PRs welcome!

---

## 📄 License

ISC - Free to use, modify, and distribute

---

## 💙 Credits

Built with:
- Google Gemini Vision API
- Web Speech API
- Modern browser APIs
- Love for accessibility

**Second Sight** - Empowering independence through AI

---

## 📞 Support

For API issues: https://ai.google.dev/docs
For browser compatibility: https://caniuse.com

**Made with ❤️ for the visually impaired community**
