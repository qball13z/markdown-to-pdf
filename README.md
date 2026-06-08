# Markdown to PDF Converter

A modern web application that converts markdown files to beautifully formatted PDFs with perfect translation. Built with React frontend and Node.js backend using Puppeteer for high-quality PDF generation.

## Features

- ✨ **Perfect formatting** with professional styling
- 🚀 **Fast conversion** using Chrome rendering engine (Puppeteer)
- 📱 **Responsive design** for desktop and mobile
- 🎨 **Beautiful typography** and code highlighting
- 🔒 **Secure** - files are processed and deleted immediately
- 📄 **Drag & drop** interface for easy file upload
- 💾 **Instant download** of converted PDFs

## Tech Stack

- **Frontend**: React with modern hooks and drag-and-drop
- **Backend**: Node.js + Express
- **PDF Generation**: Puppeteer (headless Chrome)
- **Markdown Parsing**: markdown-it
- **File Upload**: Multer
- **Styling**: Custom CSS with gradient backgrounds

## Quick Start

### Prerequisites

Make sure you have Node.js (v14 or higher) installed on your system.

### Installation

1. **Install all dependencies**:
   ```bash
   npm run install-all
   ```

2. **Start the development servers**:
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend development server on `http://localhost:3000`

3. **Open your browser** and go to `http://localhost:3000`

### Usage

1. **Upload a markdown file**:
   - Drag and drop a `.md` or `.markdown` file onto the upload area
   - Or click to select a file from your computer

2. **Conversion process**:
   - The file will be uploaded and converted automatically
   - You'll see a progress indicator during conversion

3. **Download PDF**:
   - The PDF will automatically download once conversion is complete
   - The PDF will have the same name as your markdown file but with `.pdf` extension

## Available Scripts

### Root Directory
- `npm run dev` - Start both frontend and backend in development mode
- `npm run install-all` - Install dependencies for both frontend and backend
- `npm run build` - Build the React app for production
- `npm start` - Start the production server

### Server Directory
- `npm run start` - Start the production server
- `npm run dev` - Start server with nodemon for development

### Client Directory
- `npm start` - Start React development server
- `npm run build` - Build for production

## API Endpoints

- `POST /api/convert` - Upload markdown file and get PDF
- `GET /api/health` - Health check endpoint

## File Structure

```
markdown-to-pdf/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   └── package.json
├── server/                 # Node.js backend
│   ├── uploads/           # Temporary file storage
│   ├── index.js           # Main server file
│   └── package.json
├── package.json           # Root package.json
└── README.md
```

## Sample Markdown

Try converting this sample markdown content:

```markdown
# Sample Document

This is a **sample markdown document** to test the PDF conversion.

## Features

- Beautiful typography
- Code highlighting
- Professional formatting

### Code Example

```javascript
function hello() {
    console.log("Hello, World!");
}
```

> This is a blockquote with *italic* and **bold** text.

| Feature | Status |
|---------|--------|
| Headers | ✅ |
| Lists | ✅ |
| Code | ✅ |
| Tables | ✅ |
```

## Deployment

### Production Build

1. Build the React app:
   ```bash
   cd client && npm run build
   ```

2. Set environment variable:
   ```bash
   export NODE_ENV=production
   ```

3. Start the server:
   ```bash
   npm start
   ```

### Environment Variables

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## Troubleshooting

### Common Issues

1. **Puppeteer installation issues**:
   ```bash
   # Linux users may need additional dependencies
   sudo apt-get install -y chromium-browser
   ```

2. **Port already in use**:
   ```bash
   # Kill process using port 5000
   lsof -ti:5000 | xargs kill -9
   ```

3. **File upload issues**:
   - Make sure file is `.md` or `.markdown` extension
   - File size must be under 10MB

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for any purpose.

## Support

If you encounter any issues, please check the troubleshooting section or create an issue in the repository. 