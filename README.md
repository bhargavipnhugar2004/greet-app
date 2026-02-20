# Greet App

A modern greeting web application with label, text input, Greet button, dynamic “Hello [name]” output, and four random background animations (confetti, party popper, glowing burst, fireworks). No build step or npm required.

## Project structure

```
greet app/
├── index.html          # Main app
├── run-tests.html      # Browser test runner (same folder as app)
├── css/
│   └── styles.css     # Layout and animation keyframes
├── js/
│   └── app.js         # Greet logic and 4 animations
├── tests/
│   └── runner.html    # Same test runner (from tests folder)
├── verify.js          # Optional static checks (Node, no npm)
└── README.md
```

## How to run (no npm)

### 1. Open the app in your browser

**Windows (PowerShell or CMD):**
```cmd
start "" "c:\Users\HP\Desktop\bhargavi\greet app\index.html"
```

Or double‑click `index.html` in File Explorer.

**Windows (PowerShell):**
```powershell
Start-Process "c:\Users\HP\Desktop\bhargavi\greet app\index.html"
```

**Using a local server (optional, e.g. if file:// causes issues):**

With Python 3:
```cmd
cd "c:\Users\HP\Desktop\bhargavi\greet app"
python -m http.server 8080
```
Then open: **http://localhost:8080**

### 2. Run the test suite (browser)

**Windows:**
```cmd
start "" "c:\Users\HP\Desktop\bhargavi\greet app\run-tests.html"
```

Or double‑click **run-tests.html** in the project folder. The page loads the app in an iframe and runs all checks; results appear on the same page (PASS/FAIL and total).

Alternatively use **tests/runner.html** (same tests). If the runner shows “App or GreetApp API not ready”, open the project via a local server (e.g. `python -m http.server 8080`) and open **http://localhost:8080/run-tests.html**.

### 3. Optional: static verification (Node, no npm)

If Node.js is installed:
```cmd
cd "c:\Users\HP\Desktop\bhargavi\greet app"
node verify.js
```

## Features verified

- Label: “Enter Your Name”
- Text input with placeholder “Type your name here”
- Button: “Greet”
- On click: “Hello ” + entered name below the button (or “Hello” if empty)
- Four background animations: confetti, party popper, glowing burst, fireworks
- Each click triggers exactly one random animation; previous animation is cleared first
- UI centered and styled
