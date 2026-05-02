# IBM Code Analyzer - Frontend

Modern React frontend for the IBM Code Analyzer application, powered by Vite and Tailwind CSS.

## Features

- 🎨 Modern, responsive UI with Tailwind CSS
- ⚡ Fast development with Vite
- 🔍 Real-time code analysis results
- 📊 Interactive charts and metrics visualization
- 🎯 Detailed findings with severity levels
- 🤖 AI-powered insights from IBM watsonx.ai
- 📱 Mobile-friendly responsive design

## Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:8081`

## Installation

### Quick Start (Windows)
Simply double-click `install-and-run.bat` - it will:
- Check Node.js installation
- Install all dependencies
- Start the development server automatically

### Manual Installation

1. Install dependencies:
```bash
npm install --legacy-peer-deps
```

If you encounter issues, try:
```bash
npm install --force
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```env
VITE_API_BASE_URL=http://localhost:8081/api
```

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Build

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
code-analyzer-frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navigation.jsx
│   │   ├── CodeViewer.jsx
│   │   ├── FindingsPanel.jsx
│   │   └── MetricsChart.jsx
│   ├── pages/              # Page components
│   │   ├── HomePage.jsx
│   │   ├── AnalyzePage.jsx
│   │   └── ResultsPage.jsx
│   ├── services/           # API services
│   │   └── api.js
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── public/                # Static assets
├── index.html            # HTML template
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
└── package.json          # Dependencies

```

## Available Routes

- `/` - Home page with feature overview
- `/analyze` - Code analysis submission page
- `/results/:jobId` - Analysis results page

## API Integration

The frontend communicates with the backend API through the following endpoints:

- `POST /api/analyze/git` - Analyze Git repository
- `POST /api/analyze/raw` - Analyze raw code
- `GET /api/analyze/status/:jobId` - Get job status
- `GET /api/analyze/result/:jobId` - Get analysis results
- `POST /api/analyze/cancel/:jobId` - Cancel analysis job

## Technologies Used

- **React 18** - UI framework
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Recharts** - Chart library
- **Lucide React** - Icon library
- **React Syntax Highlighter** - Code syntax highlighting

## Development Tips

1. **Hot Module Replacement (HMR)**: Changes are reflected instantly during development
2. **Proxy Configuration**: API requests are proxied to the backend in development mode
3. **Tailwind JIT**: Just-in-Time compilation for faster builds
4. **Code Splitting**: Automatic code splitting for optimal performance

## Troubleshooting

### Installation Issues
If `npm install` fails, try these solutions:

1. **Use legacy peer deps:**
```bash
npm install --legacy-peer-deps
```

2. **Force installation:**
```bash
npm install --force
```

3. **Clean install:**
```bash
rmdir /s /q node_modules
del package-lock.json
npm install --legacy-peer-deps
```

4. **Use the provided script:**
```bash
install-and-run.bat
```

### Port Already in Use
If port 3000 is already in use, you can change it in `vite.config.js`:
```js
server: {
  port: 3001, // Change to desired port
}
```

### API Connection Issues
Ensure the backend is running on `http://localhost:8081` or update the `VITE_API_BASE_URL` in your `.env` file.

### Module Not Found Errors
If you see "Cannot find module" errors after installation:
1. Delete `node_modules` and `package-lock.json`
2. Run `npm cache clean --force`
3. Run `npm install --legacy-peer-deps`

## Contributing

1. Follow the existing code style
2. Use meaningful component and variable names
3. Add comments for complex logic
4. Test your changes thoroughly

## License

Copyright © 2024 IBM Corporation

---

Made with ❤️ by Bob