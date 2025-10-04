import './App.css'
import { useState } from 'react'
import AdminPanel from './AdminPanel'

function App() {
  const [contactType, setContactType] = useState<'email' | 'phone'>('email')
  const [contactValue, setContactValue] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    
    try {
      // Validate contact based on type
      if (contactType === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(contactValue)) {
          setStatus('error')
          setMessage('Por favor, insira um e-mail válido!')
          return
        }
      } else {
        const phoneRegex = /^[+]?[0-9\s()-]{9,}$/
        if (!phoneRegex.test(contactValue)) {
          setStatus('error')
          setMessage('Por favor, insira um número de telefone válido!')
          return
        }
      }
      
      // Send to Formspree
      const response = await fetch('https://formspree.io/f/xjkarzql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contactType: contactType,
          contactValue: contactValue,
          _subject: `Nova inscrição ${contactType === 'email' ? 'E-mail' : 'Telefone'} - ComidaPronta`,
          _replyto: contactType === 'email' ? contactValue : undefined,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent
        }),
      })

      if (response.ok) {
        setStatus('success')
        setMessage('Obrigado! Será notificado quando estivermos prontos!')
        setContactValue('')
        
        // Also save to localStorage as backup
        const existingContacts = JSON.parse(localStorage.getItem('comidapronta-contacts') || '[]')
        existingContacts.push({
          type: contactType,
          value: contactValue,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent,
          sentToFormspree: true
        })
        localStorage.setItem('comidapronta-contacts', JSON.stringify(existingContacts))
        
        console.log('Contact sent to Formspree and saved locally:', { type: contactType, value: contactValue })
      } else {
        throw new Error('Erro no envio para Formspree')
      }
      
    } catch (error) {
      setStatus('error')
      setMessage('Erro ao registar. Tente novamente.')
      console.error('Form submission error:', error)
    }
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="logo">ComidaPronta</h1>
        </header>
        
        <main className="main">
          <div className="hero">
            <h2 className="title">Estamos a chegar!</h2>
            <p className="subtitle">
              A melhor experiência para toda a sua comida semanal está a ser preparada. Fique atento!
            </p>
            <div className="features">
              <div className="feature">
                <span className="emoji">🍕</span>
                <p>Pratos deliciosos</p>
              </div>
              <div className="feature">
                <span className="emoji">⚡</span>
                <p>Entrega rápida</p>
              </div>
              <div className="feature">
                <span className="emoji">💳</span>
                <p>Pagamento fácil</p>
              </div>
            </div>
          </div>
          
          <div className="notify-section">
            <h3>Seja o primeiro a saber quando fica disponível!</h3>
            <form className="notify-form" onSubmit={handleSubmit}>
              <div className="contact-type-selector">
                <button
                  type="button"
                  className={`type-btn ${contactType === 'email' ? 'active' : ''}`}
                  onClick={() => {
                    setContactType('email')
                    setContactValue('')
                    setMessage('')
                  }}
                  disabled={status === 'loading'}
                >
                  📧 E-mail
                </button>
                <button
                  type="button"
                  className={`type-btn ${contactType === 'phone' ? 'active' : ''}`}
                  onClick={() => {
                    setContactType('phone')
                    setContactValue('')
                    setMessage('')
                  }}
                  disabled={status === 'loading'}
                >
                  📱 Telefone
                </button>
              </div>
              <div className="input-group">
                <input 
                  type={contactType === 'email' ? 'email' : 'tel'}
                  name="contact"
                  placeholder={contactType === 'email' ? 'O seu e-mail' : 'O seu número de telefone'}
                  className="contact-input"
                  value={contactValue}
                  onChange={(e) => setContactValue(e.target.value)}
                  required
                  disabled={status === 'loading'}
                />
                <button 
                  type="submit" 
                  className="notify-btn"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'A enviar...' : 'Registar'}
                </button>
              </div>
            </form>
            {message && (
              <p className={`form-message ${status === 'success' ? 'success' : 'error'}`}>
                {message}
              </p>
            )}
          </div>
        </main>
        
        <footer className="footer">
          <p>&copy; 2025 ComidaPronta. Em breve disponível!</p>
        </footer>
      </div>
      <AdminPanel />
    </div>
  )
}

export default App