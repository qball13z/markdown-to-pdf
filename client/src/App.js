import React, { useState } from 'react';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';
import './App.css';

function App() {
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    
    if (!file) return;

    // Reset states
    setError('');
    setSuccess('');
    setIsConverting(true);

    try {
      const formData = new FormData();
      formData.append('markdown', file);

      const response = await axios.post('/api/convert', formData, {
        responseType: 'blob',
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', file.name.replace('.md', '.pdf'));
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      setSuccess(`Successfully converted "${file.name}" to PDF!`);
    } catch (err) {
      console.error('Conversion error:', err);
      setError(
        err.response?.data?.error || 
        'Failed to convert file. Please try again.'
      );
    } finally {
      setIsConverting(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/markdown': ['.md', '.markdown'],
      'text/plain': ['.md', '.markdown']
    },
    multiple: false,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  return (
    <div className="App">
      <div className="container">
        <h1 className="title">
          📝 Markdown to PDF Converter
        </h1>
        <p className="subtitle">
          Upload your markdown file and get a beautifully formatted PDF instantly
        </p>

        <div
          {...getRootProps()}
          className={`dropzone ${isDragActive ? 'active' : ''} ${isConverting ? 'converting' : ''}`}
        >
          <input {...getInputProps()} />
          
          {isConverting ? (
            <div className="converting-state">
              <div className="spinner"></div>
              <p>Converting your markdown to PDF...</p>
            </div>
          ) : (
            <div className="upload-state">
              <div className="upload-icon">📄</div>
              {isDragActive ? (
                <p>Drop your markdown file here...</p>
              ) : (
                <div>
                  <p><strong>Click to select</strong> or drag and drop</p>
                  <p>Supports .md and .markdown files (up to 10MB)</p>
                </div>
              )}
            </div>
          )}
        </div>

        {error && (
          <div className="message error">
            <span className="icon">❌</span>
            {error}
          </div>
        )}

        {success && (
          <div className="message success">
            <span className="icon">✅</span>
            {success}
          </div>
        )}

        <div className="features">
          <h3>Features</h3>
          <ul>
            <li>✨ Perfect formatting with professional styling</li>
            <li>🚀 Fast conversion using Chrome rendering engine</li>
            <li>📱 Responsive design for all devices</li>
            <li>🔒 Secure - files are processed and deleted immediately</li>
            <li>🎨 Beautiful typography and code highlighting</li>
          </ul>
        </div>

        <footer className="footer">
          <p>Built with React, Node.js, and Puppeteer</p>
        </footer>
      </div>
    </div>
  );
}

export default App; 