# Installation Guide

## Prerequisites

Before you begin, make sure you have:

- **Node.js** (version 14 or higher)
- **npm** (comes with Node.js)

### Check Your Versions

```bash
node --version
# Should show v14.0.0 or higher

npm --version
# Should show 6.0.0 or higher
```

### Don't Have Node.js?

Download and install from: https://nodejs.org/

## Installation Steps

### Step 1: Navigate to Project Folder

```bash
cd stock-app-frontend-only
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:

- React and React DOM
- Redux Toolkit and Redux Persist
- Material-UI components
- React Router
- Formik and Yup
- Recharts
- React Toastify
- And more...

**Installation time**: 2-5 minutes depending on your internet speed

### Step 3: Start the Development Server

```bash
npm start
```

The app will automatically:

- Compile the code
- Open your default browser
- Navigate to http://localhost:3000

**Startup time**: 10-30 seconds

### Step 4: Login

Use these credentials:

- **Email**: example@example.com
- **Password**: TestPass123!

## Troubleshooting

### Problem: "npm: command not found"

**Solution**: Install Node.js from https://nodejs.org/

### Problem: Port 3000 is already in use

**Solution**:

- Option 1: Stop the other application using port 3000
- Option 2: React will ask if you want to use a different port (press Y)

### Problem: Installation fails with errors

**Solution**:

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### Problem: App doesn't open automatically

**Solution**: Manually open http://localhost:3000 in your browser

### Problem: Blank page or errors in browser

**Solution**:

1. Check browser console (F12) for errors
2. Make sure all dependencies installed successfully
3. Try clearing browser cache
4. Restart the development server

## Verification

After installation, you should see:

1. ✅ Login page with demo credentials displayed
2. ✅ No errors in terminal
3. ✅ No errors in browser console

## What Gets Installed?

### Main Dependencies

- `react` & `react-dom` - Core React library
- `@reduxjs/toolkit` - State management
- `redux-persist` - State persistence
- `react-router-dom` - Routing
- `@mui/material` - UI components
- `@mui/x-data-grid` - Data tables
- `formik` - Form handling
- `yup` - Form validation
- `recharts` - Charts
- `react-toastify` - Notifications

### Total Size

- **node_modules**: ~300-400 MB
- **Source code**: ~100 KB

## Next Steps

After successful installation:

1. **Read QUICKSTART.md** - 3-minute quick tour
2. **Read README.md** - Complete documentation
3. **Explore the app** - Try all features
4. **Customize** - Modify to your needs

## Build for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Uninstall

To remove the project:

```bash
# Delete the entire folder
cd ..
rm -rf stock-app-frontend-only
```

## System Requirements

### Minimum

- **OS**: Windows 7+, macOS 10.10+, Linux
- **RAM**: 2 GB
- **Disk Space**: 500 MB
- **Browser**: Chrome, Firefox, Safari, Edge (latest versions)

### Recommended

- **OS**: Windows 10+, macOS 11+, Ubuntu 20.04+
- **RAM**: 4 GB or more
- **Disk Space**: 1 GB
- **Browser**: Latest Chrome or Firefox

## Development Environment

### Recommended Tools

- **VS Code** - Code editor (https://code.visualstudio.com/)
- **React Developer Tools** - Browser extension
- **Redux DevTools** - Browser extension

### VS Code Extensions

- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- ESLint

## Getting Help

If you encounter issues:

1. **Check this guide** - Read troubleshooting section
2. **Check README.md** - Comprehensive documentation
3. **Check browser console** - Look for error messages
4. **Check terminal** - Look for error messages
5. **Google the error** - Most issues have solutions online

## Success!

If you see the login page with no errors, you're all set! 🎉

Proceed to QUICKSTART.md for a quick tour of the application.

---

**Happy Coding!** 💻
