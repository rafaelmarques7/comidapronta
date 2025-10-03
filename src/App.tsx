import './App.css'

function App() {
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
            <form className="notify-form">
              <input 
                type="email" 
                placeholder="O seu e-mail"
                className="email-input"
                required
              />
              <button type="submit" className="notify-btn">
                Registar
              </button>
            </form>
          </div>
        </main>
        
        <footer className="footer">
          <p>&copy; 2025 ComidaPronta. Em breve disponível!</p>
        </footer>
      </div>
    </div>
  )
}

export default App