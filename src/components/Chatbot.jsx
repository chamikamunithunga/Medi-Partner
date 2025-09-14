import { useState, useRef, useEffect } from 'react'
import { GoogleGenerativeAI } from '@google/generative-ai'
import './Chatbot.css'

const genAI = new GoogleGenerativeAI('AIzaSyBwtkiZEqt1zuKQ5ShuTMzIoZBNIrQcQG8')

function Chatbot({ extractedMedicines, isVisible, onToggle }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m your Medi Partner AI assistant. I can help you understand your prescription, answer questions about medications, dosages, and provide general medical guidance. How can I assist you today?',
      timestamp: new Date()
    }
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isVisible && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isVisible])

  const createMedicalContext = () => {
    if (!extractedMedicines || extractedMedicines.length === 0) {
      return "The user hasn't uploaded any prescription yet."
    }

    const medicineList = extractedMedicines.map(med => 
      `- ${med.name} (${med.dose}, ${med.frequency}) - Confidence: ${Math.round(med.confidence * 100)}%`
    ).join('\n')

    return `Current prescription analysis shows:\n${medicineList}\n\nPlease provide helpful, accurate medical information while always recommending consulting with healthcare professionals for medical decisions.`
  }

  const getFallbackResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()
    
    if (lowerMessage.includes('paracetamol') || lowerMessage.includes('acetaminophen')) {
      return `Paracetamol (Acetaminophen) is a common pain reliever and fever reducer. 

**Common side effects may include:**
- Nausea or upset stomach (rare at normal doses)
- Allergic reactions (rash, swelling - very rare)

**Serious side effects (rare but important):**
- Liver damage if taken in high doses or with alcohol
- Skin reactions (very rare)

**Important safety information:**
- Maximum adult dose: 4000mg per day (8 tablets of 500mg)
- Take with food if stomach upset occurs
- Avoid alcohol while taking this medication
- Don't exceed recommended dose

**Please consult your healthcare provider if you experience any unusual symptoms or have concerns about this medication.**`
    }
    
    if (lowerMessage.includes('amoxicillin')) {
      return `Amoxicillin is an antibiotic used to treat bacterial infections.

**Common side effects:**
- Nausea, vomiting, or diarrhea
- Stomach upset or abdominal pain
- Headache

**Less common but important:**
- Allergic reactions (rash, hives, difficulty breathing)
- Severe diarrhea (may indicate C. diff infection)

**Important notes:**
- Take the full course even if you feel better
- Take with food to reduce stomach upset
- Inform your doctor of any allergies
- May reduce effectiveness of birth control pills

**Seek immediate medical attention for severe allergic reactions or persistent severe diarrhea.**`
    }
    
    if (lowerMessage.includes('ibuprofen')) {
      return `Ibuprofen is a nonsteroidal anti-inflammatory drug (NSAID) used for pain and inflammation.

**Common side effects:**
- Stomach upset, nausea
- Heartburn or indigestion
- Dizziness or headache

**Serious side effects (less common):**
- Stomach ulcers or bleeding
- Kidney problems
- Heart problems (with long-term use)

**Important precautions:**
- Take with food to protect stomach
- Don't exceed recommended dose
- Avoid if you have kidney disease, heart problems, or stomach ulcers
- Don't use with blood thinners without doctor approval

**Always consult your healthcare provider for personalized medical advice.**`
    }

    return `I understand you're asking about medications. While I'd like to provide specific information, I'm currently having some technical difficulties accessing my full database.

For reliable information about your medications, I recommend:
- Consulting your pharmacist
- Checking with your healthcare provider
- Using reputable medical websites like WebMD or Mayo Clinic
- Reading the medication information leaflet

**Important reminder:** Always consult healthcare professionals for medical decisions and never stop or change medications without professional guidance.

Please try asking your question again, or feel free to ask about general medication topics.`
  }

  const generateAIResponse = async (userMessage) => {
    try {
      console.log('Attempting to generate AI response for:', userMessage)
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
      
      const context = createMedicalContext()
      const prompt = `You are a medical AI assistant for Medi Partner, a prescription analysis system. 

Context: ${context}

User question: ${userMessage}

Please provide a helpful, accurate response about medications, prescriptions, or general medical guidance. Always remind users to consult healthcare professionals for medical decisions. Keep responses concise but informative. If asked about specific medications, provide general information about uses, common side effects, and precautions.`

      console.log('Sending request to Gemini API...')
      const result = await model.generateContent(prompt)
      const response = await result.response
      const text = response.text()
      
      console.log('Received response from Gemini API:', text)
      return text
      
    } catch (error) {
      console.error('Detailed AI Response Error:', error)
      console.error('Error name:', error.name)
      console.error('Error message:', error.message)
      console.error('Error stack:', error.stack)
      
      // Return fallback response based on user question
      return getFallbackResponse(userMessage)
    }
  }

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputMessage('')
    setIsLoading(true)

    try {
      console.log('Processing user message:', userMessage.content)
      const aiResponse = await generateAIResponse(userMessage.content)
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: aiResponse,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      console.error('Error in handleSendMessage:', error)
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: getFallbackResponse(userMessage.content),
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const suggestedQuestions = [
    "What are the side effects of Paracetamol?",
    "How should I take Amoxicillin?",
    "Can I take these medicines with food?",
    "What should I do if I miss a dose?",
    "Are there any drug interactions I should know about?"
  ]

  const handleSuggestedQuestion = (question) => {
    setInputMessage(question)
  }

  if (!isVisible) return null

  return (
    <div className="chatbot-overlay">
      <div className="chatbot-container">
        <div className="chatbot-header">
          <div className="chatbot-title">
            <div className="chatbot-avatar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                <path d="M13 8H7"/>
                <path d="M17 12H7"/>
              </svg>
            </div>
            <div>
              <h3>Medi Partner AI</h3>
              <span className="chatbot-status">Online</span>
            </div>
          </div>
          <button className="chatbot-close" onClick={onToggle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="chatbot-messages">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.type}`}>
              <div className="message-content">
                <p style={{ whiteSpace: 'pre-wrap' }}>{message.content}</p>
                <span className="message-time">{formatTime(message.timestamp)}</span>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="message bot">
              <div className="message-content">
                <div className="typing-indicator">
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                  <div className="typing-dot"></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {messages.length === 1 && (
          <div className="suggested-questions">
            <p>Quick questions you can ask:</p>
            <div className="suggestions-grid">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  className="suggestion-btn"
                  onClick={() => handleSuggestedQuestion(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="chatbot-input">
          <div className="input-container">
            <textarea
              ref={inputRef}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about your medications, side effects, dosages..."
              className="message-input"
              rows="1"
              disabled={isLoading}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="send-button"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22,2 15,22 11,13 2,9 22,2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chatbot 