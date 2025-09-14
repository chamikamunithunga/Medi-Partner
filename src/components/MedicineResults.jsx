import './MedicineResults.css'

function MedicineResults({ medicines, isProcessing }) {
  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.9) return 'high'
    if (confidence >= 0.7) return 'medium'
    return 'low'
  }

  const getConfidenceText = (confidence) => {
    if (confidence >= 0.9) return 'High'
    if (confidence >= 0.7) return 'Medium'
    return 'Low'
  }

  if (isProcessing) {
    return (
      <div className="medicine-results processing">
        <div className="processing-header">
          <h3>Analyzing Prescription...</h3>
          <p>Our AI is reading the handwriting and extracting medicine information</p>
        </div>
        
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <div className="loading-steps">
            <div className="loading-step active">
              <div className="step-icon">👁️</div>
              <span>Reading handwriting</span>
            </div>
            <div className="loading-step active">
              <div className="step-icon">🔍</div>
              <span>Identifying medicines</span>
            </div>
            <div className="loading-step">
              <div className="step-icon">📋</div>
              <span>Normalizing names</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (medicines.length === 0) {
    return (
      <div className="medicine-results empty">
        <div className="empty-state">
          <div className="empty-icon">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="M21 21l-4.35-4.35"/>
            </svg>
          </div>
          <h3>No medicines detected</h3>
          <p>We couldn't identify any medicines in this prescription. Please try uploading a clearer image.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="medicine-results">
      <div className="results-header">
        <h3>Extracted Medicines</h3>
        <p>{medicines.length} medicine{medicines.length !== 1 ? 's' : ''} identified</p>
      </div>

      <div className="medicines-grid">
        {medicines.map((medicine) => (
          <div key={medicine.id} className="medicine-card">
            <div className="medicine-header">
              <div className="medicine-name">
                <h4>{medicine.name}</h4>
                {medicine.originalText !== medicine.name && (
                  <span className="original-text">
                    Originally: "{medicine.originalText}"
                  </span>
                )}
              </div>
              <div className={`confidence-badge ${getConfidenceColor(medicine.confidence)}`}>
                <span className="confidence-text">
                  {getConfidenceText(medicine.confidence)}
                </span>
                <span className="confidence-value">
                  {Math.round(medicine.confidence * 100)}%
                </span>
              </div>
            </div>

            <div className="medicine-details">
              <div className="detail-item">
                <div className="detail-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4"/>
                    <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3"/>
                    <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3"/>
                    <path d="M3 12h6m6 0h6"/>
                  </svg>
                </div>
                <div className="detail-content">
                  <span className="detail-label">Dosage</span>
                  <span className="detail-value">{medicine.dose}</span>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12,6 12,12 16,14"/>
                  </svg>
                </div>
                <div className="detail-content">
                  <span className="detail-label">Frequency</span>
                  <span className="detail-value">{medicine.frequency}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="results-actions">
        <button className="btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7,10 12,15 17,10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Download Report
        </button>
        <button className="btn-secondary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
            <polyline points="16,6 12,2 8,6"/>
            <line x1="12" y1="2" x2="12" y2="15"/>
          </svg>
          Share Results
        </button>
      </div>

      <div className="disclaimer">
        <div className="disclaimer-icon">⚠️</div>
        <p>
          <strong>Medical Disclaimer:</strong> This tool is for informational purposes only. 
          Always consult with your healthcare provider before taking any medication. 
          Verify all medicine information with your pharmacist.
        </p>
      </div>
    </div>
  )
}

export default MedicineResults 