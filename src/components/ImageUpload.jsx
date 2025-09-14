import { useState, useRef } from 'react'
import './ImageUpload.css'

function ImageUpload({ onImageUpload }) {
  const [isDragOverPdf, setIsDragOverPdf] = useState(false)
  const [isDragOverImage, setIsDragOverImage] = useState(false)
  const [error, setError] = useState('')
  const pdfInputRef = useRef(null)
  const imageInputRef = useRef(null)

  const pdfFormats = ['application/pdf']
  const imageFormats = ['image/jpeg', 'image/jpg', 'image/png']
  const maxFileSize = 10 * 1024 * 1024 // 10MB

  const validateFile = (file, allowedFormats, uploadType) => {
    if (!allowedFormats.includes(file.type)) {
      if (uploadType === 'pdf') {
        setError('Please upload a valid PDF file')
      } else {
        setError('Please upload a valid image file (JPG, PNG)')
      }
      return false
    }
    
    if (file.size > maxFileSize) {
      setError('File size should be less than 10MB')
      return false
    }
    
    setError('')
    return true
  }

  const handleFileSelect = (file, uploadType) => {
    const allowedFormats = uploadType === 'pdf' ? pdfFormats : imageFormats
    if (validateFile(file, allowedFormats, uploadType)) {
      onImageUpload(file, uploadType)
    }
  }

  // PDF Upload Handlers
  const handlePdfDragOver = (e) => {
    e.preventDefault()
    setIsDragOverPdf(true)
  }

  const handlePdfDragLeave = (e) => {
    e.preventDefault()
    setIsDragOverPdf(false)
  }

  const handlePdfDrop = (e) => {
    e.preventDefault()
    setIsDragOverPdf(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFileSelect(files[0], 'pdf')
    }
  }

  const handlePdfInputChange = (e) => {
    const files = Array.from(e.target.files)
    if (files.length > 0) {
      handleFileSelect(files[0], 'pdf')
    }
  }

  const handlePdfClick = () => {
    pdfInputRef.current?.click()
  }

  // Image Upload Handlers
  const handleImageDragOver = (e) => {
    e.preventDefault()
    setIsDragOverImage(true)
  }

  const handleImageDragLeave = (e) => {
    e.preventDefault()
    setIsDragOverImage(false)
  }

  const handleImageDrop = (e) => {
    e.preventDefault()
    setIsDragOverImage(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFileSelect(files[0], 'image')
    }
  }

  const handleImageInputChange = (e) => {
    const files = Array.from(e.target.files)
    if (files.length > 0) {
      handleFileSelect(files[0], 'image')
    }
  }

  const handleImageClick = () => {
    imageInputRef.current?.click()
  }

  return (
    <div className="upload-section">
      <div className="upload-header">
        <h2>Upload Your Prescription</h2>
        <p>Choose your preferred upload method for AI-powered prescription analysis</p>
      </div>

      <div className="dual-upload-container">
        {/* PDF Upload Section */}
        <div className="upload-type-section">
          <div className="upload-type-header">
            <div className="type-icon pdf-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14,2 14,8 20,8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10,9 9,9 8,9"/>
              </svg>
            </div>
            <div className="type-info">
              <h3>Digital Prescription (PDF)</h3>
              <p>Upload scanned or digital prescription files</p>
            </div>
          </div>

          <div 
            className={`upload-area pdf-upload ${isDragOverPdf ? 'drag-over' : ''}`}
            onDragOver={handlePdfDragOver}
            onDragLeave={handlePdfDragLeave}
            onDrop={handlePdfDrop}
            onClick={handlePdfClick}
          >
            <input
              ref={pdfInputRef}
              type="file"
              accept=".pdf"
              onChange={handlePdfInputChange}
              className="file-input"
            />
            
            <div className="upload-content">
              <div className="upload-icon pdf">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17,8 12,3 7,8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
              </div>
              
              <div className="upload-text">
                <h4>Drop PDF here</h4>
                <p>or <span className="upload-link">click to browse</span></p>
              </div>
            </div>
          </div>

          <div className="upload-specs">
            <span>✓ PDF format only</span>
            <span>✓ Max 10MB</span>
          </div>
        </div>

        {/* OR Divider */}
        <div className="upload-divider">
          <div className="divider-line"></div>
          <span className="divider-text">OR</span>
          <div className="divider-line"></div>
        </div>

        {/* Image Upload Section */}
        <div className="upload-type-section">
          <div className="upload-type-header">
            <div className="type-icon image-icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21,15 16,10 5,21"/>
              </svg>
            </div>
            <div className="type-info">
              <h3>Handwritten Prescription</h3>
              <p>Upload photos of handwritten prescriptions</p>
            </div>
          </div>

          <div 
            className={`upload-area image-upload ${isDragOverImage ? 'drag-over' : ''}`}
            onDragOver={handleImageDragOver}
            onDragLeave={handleImageDragLeave}
            onDrop={handleImageDrop}
            onClick={handleImageClick}
          >
            <input
              ref={imageInputRef}
              type="file"
              accept=".jpg,.jpeg,.png"
              onChange={handleImageInputChange}
              className="file-input"
            />
            
            <div className="upload-content">
              <div className="upload-icon image">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17,8 12,3 7,8"/>
                  <line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
              </div>
              
              <div className="upload-text">
                <h4>Drop image here</h4>
                <p>or <span className="upload-link">click to browse</span></p>
              </div>
            </div>
          </div>

          <div className="upload-specs">
            <span>✓ JPG, PNG formats</span>
            <span>✓ Max 10MB</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
          {error}
        </div>
      )}

      <div className="features-info">
        <h3>How it works:</h3>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">📄</div>
            <div className="feature-text">
              <h4>1. Choose Format</h4>
              <p>Select PDF or image upload</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🤖</div>
            <div className="feature-text">
              <h4>2. AI Analysis</h4>
              <p>Our AI reads and processes the content</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">💊</div>
            <div className="feature-text">
              <h4>3. Extract Medicines</h4>
              <p>Get structured medicine information</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ImageUpload 