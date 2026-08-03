# OpenLabs Ghana Foundation & SALDAN FOUNDATION - Web App

## 🛑 Why `D:\index.html` showed a blank page:
Browsers **cannot** run uncompiled TypeScript source files (`/src/main.tsx`) located in the root folder when opening `D:\index.html` directly.

---

## ✅ FIX IMPLEMENTED: Single-File HTML Bundle Built!

We configured **`vite-plugin-singlefile`** to automatically package the entire application (HTML, CSS, JavaScript, assets, images, and audio engine) into a single, standalone file: **`dist/index.html`**.

---

## 🚀 How to Run the App on Your Computer:

### Method 1: Double-Click `dist/index.html` (Easiest & Instant)
1. Open the **`dist`** folder on your computer.
2. Double-click **`index.html`** (or open **`dist/index.html`** in Chrome / Edge / Firefox / Safari).
3. The complete application will open instantly with all features, photos, audio loops, and donor wall working 100% offline!

---

### Method 2: Double-Click `start_app.bat` (Windows 1-Click Launcher)
1. Double-click **`start_app.bat`**.
2. It will automatically build `dist/index.html` and launch the browser at `http://localhost:3000`.

---

### Method 3: Using Command Prompt / Terminal
```cmd
npm install
npm run build
```
Then open `dist/index.html` in your web browser.

---

## 🌟 All Features Included:
- **SALDAN FOUNDATION Featured Gold Patron Banner** on the Donor Wall with custom message and grant badge.
- **Custom Ghanaian Founder Photo & Persona**.
- **Interactive Video & Photo Gallery** with play/pause/replay controls, completion jingles, and 6-second frame display.
- **Cyber IT Synth Web Audio Synthesizer** for atmospheric background audio loops.
- **Programmes & Impact Metrics** highlighting youth coding, solar mobile hubs, and robotics across Ghana.
