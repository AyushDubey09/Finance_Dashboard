# Finance Dashboard - VS Code Setup Guide

## 🎯 Complete Setup Instructions for VS Code

### Step 1: Open Project in VS Code

**Method A: Using File Menu**
1. Open VS Code
2. Click `File` → `Open Folder...` (or press `Ctrl+K Ctrl+O`)
3. Navigate to: `c:\Users\ASUS\Desktop\asssessment\finance-dashboard`
4. Click "Select Folder"

**Method B: Using Command Line**
```bash
cd c:\Users\ASUS\Desktop\asssessment\finance-dashboard
code .
```

---

### Step 2: Install Recommended Extensions

Open Extensions panel (`Ctrl+Shift+X`) and install:

#### **Essential Extensions:**
1. **ESLint** by dbaeumer
   - Extension ID: `dbaeumer.vscode-eslint`
   - Purpose: Code linting and error detection

2. **Tailwind CSS IntelliSense** by Brad Cornes
   - Extension ID: `bradlc.vscode-tailwindcss`
   - Purpose: Autocomplete for Tailwind classes

3. **npm Intellisense** by Christian Kohler
   - Extension ID: `christian-kohler.npm-intellisense`
   - Purpose: Autocomplete for npm modules

#### **Optional but Recommended:**
4. **Prettier - Code formatter** by Eslint
   - Extension ID: `esbenp.prettier-vscode`
   - Purpose: Auto-formatting code

5. **Auto Rename Tag** by Jun Han
   - Extension ID: `formulahendry.auto-rename-tag`
   - Purpose: Auto-rename JSX tags

6. **Path Intellisense** by Christian Kohler
   - Extension ID: `christian-kohler.path-intellisense`
   - Purpose: Autocomplete file paths

---

### Step 3: Verify VS Code Configuration Files

The following files have been created for you in `.vscode/` folder:

✅ **launch.json** - Debug configuration
- Press `F5` to start debugging in Chrome
- Automatically launches dev server and opens browser

✅ **tasks.json** - NPM task shortcuts
- Access via `Ctrl+Shift+P` → "Tasks: Run Task"
- Quick access to npm commands

✅ **settings.json** - Optimized editor settings
- Auto-save enabled
- Format on save
- Tailwind CSS completions

---

### Step 4: Start Development Server

#### **Method A: Using Integrated Terminal (Recommended)**

1. Open terminal in VS Code: `` Ctrl+` ``
2. Run:
```bash
npm run dev
```
3. You'll see:
```
➜  Local:   http://localhost:5173/
```
4. **Ctrl+Click** the link to open in browser

#### **Method B: Using VS Code Tasks**

1. Press `Ctrl+Shift+P`
2. Type "Tasks: Run Task"
3. Select "npm: dev"
4. Terminal will show dev server output

#### **Method C: Using Debug**

1. Press `F5` (if launch.json is configured)
2. Chrome will open automatically at http://localhost:5173

---

### Step 5: Test the Application

Once the dev server starts:

1. Browser opens to http://localhost:5173
2. You should see the Finance Dashboard
3. Try these features:
   - Switch roles (Viewer ↔ Admin)
   - Navigate between tabs
   - Toggle dark mode
   - Add/edit transactions (as Admin)

---

## 🔥 VS Code Pro Tips

### 1. Split Terminal Workflow

Keep multiple terminals open:
- **Terminal 1**: Dev server running (`npm run dev`)
- **Terminal 2**: Git commands, npm install, etc.

**How to split:**
- Click the "+" icon in terminal panel
- Or press `Ctrl+Shift+5`

---

### 2. Keyboard Shortcuts Cheat Sheet

| Shortcut | Action |
|----------|--------|
| `` Ctrl+` `` | Toggle terminal |
| `Ctrl+Shift+P` | Command palette |
| `Ctrl+P` | Quick file open |
| `Ctrl+Shift+` ` | New terminal |
| `Ctrl+S` | Save file |
| `Ctrl+Shift+S` | Save all |
| `F5` | Start debugging |
| `Ctrl+F5` | Run without debugging |
| `Ctrl+K Ctrl+S` | Open keyboard shortcuts |

---

### 3. Auto-Save Configuration

Auto-save is already enabled in `.vscode/settings.json`:
- Files auto-save after 1 second of inactivity
- Vite hot-reloads automatically
- No need to manually save!

---

### 4. Emmet Abbreviations for React

Type these abbreviations and press `Tab`:

```jsx
// Button with className
button.btn-primary>Click me

// Div with multiple classes
div.container.flex-center

// Component structure
App>Header+Sidebar+Main
```

Expands to:
```jsx
<button className="btn-primary">Click me</button>

<div className="container flex-center"></div>

<App>
  <Header />
  <Sidebar />
  <Main />
</App>
```

---

### 5. Tailwind CSS IntelliSense

Start typing `className="bg-` and you'll get:
- Autocomplete suggestions for all Tailwind classes
- Color preview in editor
- Hover information
- Validation

Example:
```jsx
<div className="bg-blue-500 hover:bg-blue-600">
  {/* Type "text-" to see text color options */}
</div>
```

---

## 🐛 Troubleshooting in VS Code

### Issue: ESLint Errors Everywhere

**Solution:**
1. Open Command Palette (`Ctrl+Shift+P`)
2. Select "Developer: Reload Window"
3. Or disable ESLint temporarily in settings

---

### Issue: TypeScript Errors (but using JavaScript)

**Solution:**
VS Code might be checking JS as TS. Add to `settings.json`:
```json
{
  "javascript.validate.enable": false
}
```

---

### Issue: Terminal Won't Start

**Solution:**
1. Check terminal path: `File → Preferences → Settings`
2. Search for "terminal.integrated.defaultProfile.windows"
3. Set to "PowerShell" or "Command Prompt"

---

### Issue: Port 5173 Already in Use

**Solution A: Kill the process**
```bash
# In VS Code terminal
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F
```

**Solution B: Change port**
Edit `vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 3000 // Change from 5173 to 3000
  }
})
```

---

### Issue: Extensions Not Working

**Solution:**
1. Press `Ctrl+Shift+P`
2. Type "Developer: Reload Window"
3. Or restart VS Code completely

---

## 📦 NPM Scripts Available

Access these via VS Code terminal or Tasks:

```bash
# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

---

## 🎨 Recommended VS Code Theme

For the best experience with this project:

**Popular Themes:**
1. **One Dark Pro** - Great for React/Tailwind
2. **Dracula Official** - Excellent dark theme
3. **GitHub Theme** - Clean and professional
4. **Material Theme** - Modern and colorful

Install from Extensions panel (`Ctrl+Shift+X`)

---

## ✅ Quick Start Checklist

- [ ] Open `finance-dashboard` folder in VS Code
- [ ] Install recommended extensions
- [ ] Verify `.vscode` configuration files exist
- [ ] Open integrated terminal (`` Ctrl+` ``)
- [ ] Run `npm run dev`
- [ ] Click localhost:5173 link
- [ ] Test the application
- [ ] Enable auto-save (already configured)
- [ ] Start coding!

---

## 🚀 Advanced: Debugging Setup

### Debug React Components in VS Code

1. **Install Debugger for Chrome** extension
2. **Press F5** to start debugging
3. **Add breakpoints** in your code (click left gutter)
4. **Refresh browser** - execution pauses at breakpoints
5. **Inspect variables** in Debug panel

### Debug Configuration (Already Created)

The `.vscode/launch.json` file includes:
- Chrome debugger
- Auto-launch dev server
- Source map support

---

## 📝 Summary

**To run the Finance Dashboard in VS Code:**

1. **Open folder** in VS Code
2. **Open terminal** (`` Ctrl+` ``)
3. **Run** `npm run dev`
4. **Click** the localhost:5173 link
5. **Done!** Start testing

**All configuration is already set up for you!** 🎉

---

**Happy Coding with VS Code! 💻✨**
