import { useState } from 'react'
import './App.css'
import ImageUpload from './components/ImageUpload'
import MedicineResults from './components/MedicineResults'
import Header from './components/Header'
import Chatbot from './components/Chatbot'

function App() {
  const [uploadedFile, setUploadedFile] = useState(null)
  const [uploadType, setUploadType] = useState(null)
  const [extractedMedicines, setExtractedMedicines] = useState([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [isChatbotVisible, setIsChatbotVisible] = useState(false)

  const handleFileUpload = (file, fileType) => {
    setUploadedFile(file)
    setUploadType(fileType)
    setIsProcessing(true)
    
    // Simulate AI processing - in real app, this would call your backend API
    // Different processing times for different file types
    const processingTime = fileType === 'pdf' ? 2000 : 3000
    
    setTimeout(() => {
      // Mock extracted medicines data - could vary based on file type
      const mockMedicines = fileType === 'pdf' ? [
        {
          id: 1,
          name: 'Paracetamol',
          originalText: 'Paracetamol',
          dose: '500mg',
          frequency: 'Twice daily',
          confidence: 0.98
        },
        {
          id: 2,
          name: 'Amoxicillin',
          originalText: 'Amoxicillin',
          dose: '250mg',
          frequency: 'Three times daily',
          confidence: 0.96
        },
        {
          id: 3,
          name: 'Omeprazole',
          originalText: 'Omeprazole',
          dose: '20mg',
          frequency: 'Once daily before breakfast',
          confidence: 0.94
        }
      ] : [
        {
          id: 1,
          name: 'Paracetamol',
          originalText: 'PCM',
          dose: '500mg',
          frequency: 'Twice daily',
          confidence: 0.95
        },
        {
          id: 2,
          name: 'Amoxicillin',
          originalText: 'Amoxicillin',
          dose: '250mg',
          frequency: 'Three times daily',
          confidence: 0.88
        },
        {
          id: 3,
          name: 'Ibuprofen',
          originalText: 'IBU',
          dose: '200mg',
          frequency: 'As needed',
          confidence: 0.92
        }
      ]
      
      setExtractedMedicines(mockMedicines)
      setIsProcessing(false)
    }, processingTime)
  }

  const handleReset = () => {
    setUploadedFile(null)
    setUploadType(null)
    setExtractedMedicines([])
    setIsProcessing(false)
  }

  const toggleChatbot = () => {
    setIsChatbotVisible(!isChatbotVisible)
  }

  const getFileTypeDisplay = () => {
    if (uploadType === 'pdf') {
      return 'Digital Prescription (PDF)'
    } else {
      return 'Handwritten Prescription'
    }
  }

  const renderFilePreview = () => {
    if (uploadType === 'pdf') {
      return (
        <div className="pdf-preview">
          <div className="pdf-icon-large">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14,2 14,8 20,8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10,9 9,9 8,9"/>
            </svg>
          </div>
          <div className="pdf-info">
            <h4>{uploadedFile.name}</h4>
            <p>{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        </div>
      )
    } else {
      return (
        <img 
          src={URL.createObjectURL(uploadedFile)} 
          alt="Uploaded prescription" 
          className="preview-image"
        />
      )
    }
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="container">
          {!uploadedFile ? (
            <ImageUpload onImageUpload={handleFileUpload} />
          ) : (
            <div className="results-section">
              <div className="uploaded-file-preview">
                <h3>{getFileTypeDisplay()}</h3>
                {renderFilePreview()}
                <button onClick={handleReset} className="btn-secondary">
                  Upload New File
                </button>
              </div>
              
              <MedicineResults 
                medicines={extractedMedicines}
                isProcessing={isProcessing}
                fileType={uploadType}
              />
            </div>
          )}
        </div>
      </main>

      {/* Floating Chat Button */}
      <button 
        className={`chat-fab ${isChatbotVisible ? 'active' : ''}`}
        onClick={toggleChatbot}
        title="Chat with Medi Partner AI"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          <path d="M13 8H7"/>
          <path d="M17 12H7"/>
        </svg>
        {extractedMedicines.length > 0 && !isChatbotVisible && (
          <div className="chat-notification">
            <span>Ask about your medicines</span>
          </div>
        )}
      </button>

      {/* Chatbot Component */}
      <Chatbot 
        extractedMedicines={extractedMedicines}
        isVisible={isChatbotVisible}
        onToggle={toggleChatbot}
      />
    </div>
  )
}

export default App
