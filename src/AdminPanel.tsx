import React, { useState, useEffect } from 'react'

interface ContactEntry {
  type: 'email' | 'phone'
  value: string
  timestamp: string
  userAgent: string
  sentToFormspree?: boolean
}

const AdminPanel: React.FC = () => {
  const [contacts, setContacts] = useState<ContactEntry[]>([])
  const [showPanel, setShowPanel] = useState(false)
  const [filter, setFilter] = useState<'all' | 'email' | 'phone'>('all')

  useEffect(() => {
    const storedContacts = JSON.parse(localStorage.getItem('comidapronta-contacts') || '[]')
    setContacts(storedContacts)
  }, [showPanel])

  const exportContacts = () => {
    const filteredContacts = filter === 'all' ? contacts : contacts.filter(c => c.type === filter)
    const csvContent = [
      'Type,Contact,Date,Sent to Formspree,User Agent',
      ...filteredContacts.map(entry => 
        `"${entry.type}","${entry.value}","${new Date(entry.timestamp).toLocaleString()}","${entry.sentToFormspree ? 'Yes' : 'No'}","${entry.userAgent}"`
      )
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `comidapronta-contacts-${filter}-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const clearContacts = () => {
    if (window.confirm('Tem a certeza que quer apagar todos os contactos?')) {
      localStorage.removeItem('comidapronta-contacts')
      setContacts([])
    }
  }

  if (!showPanel) {
    return (
      <div style={{ 
        position: 'fixed', 
        bottom: '20px', 
        right: '20px', 
        zIndex: 1000 
      }}>
        <button 
          onClick={() => setShowPanel(true)}
          style={{
            background: '#ff6b6b',
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          Admin ({contacts.length})
        </button>
      </div>
    )
  }

  return (
    <div style={{
      position: 'fixed',
      top: '0',
      left: '0',
      right: '0',
      bottom: '0',
      background: 'rgba(0,0,0,0.8)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        background: 'white',
        padding: '2rem',
        borderRadius: '12px',
        maxWidth: '800px',
        width: '90%',
        maxHeight: '80vh',
        overflow: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h2>Contactos ({contacts.length})</h2>
            <p style={{ fontSize: '12px', color: '#666', margin: '4px 0 0 0' }}>
              📧 Enviados para Formspree • 💾 Backup local disponível
            </p>
          </div>
          <button onClick={() => setShowPanel(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>×</button>
        </div>
        
        <div style={{ marginBottom: '1rem', display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '5px' }}>
            <button 
              onClick={() => setFilter('all')} 
              style={{ 
                background: filter === 'all' ? '#ff6b6b' : '#e2e8f0', 
                color: filter === 'all' ? 'white' : '#4a5568',
                border: 'none', 
                padding: '6px 12px', 
                borderRadius: '6px', 
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              Todos ({contacts.length})
            </button>
            <button 
              onClick={() => setFilter('email')} 
              style={{ 
                background: filter === 'email' ? '#ff6b6b' : '#e2e8f0', 
                color: filter === 'email' ? 'white' : '#4a5568',
                border: 'none', 
                padding: '6px 12px', 
                borderRadius: '6px', 
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              📧 E-mails ({contacts.filter(c => c.type === 'email').length})
            </button>
            <button 
              onClick={() => setFilter('phone')} 
              style={{ 
                background: filter === 'phone' ? '#ff6b6b' : '#e2e8f0', 
                color: filter === 'phone' ? 'white' : '#4a5568',
                border: 'none', 
                padding: '6px 12px', 
                borderRadius: '6px', 
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              📱 Telefones ({contacts.filter(c => c.type === 'phone').length})
            </button>
          </div>
          <button onClick={exportContacts} style={{ background: '#48bb78', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
            Export CSV
          </button>
          <button onClick={clearContacts} style={{ background: '#f56565', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
            Limpar Todos
          </button>
        </div>

        {contacts.length === 0 ? (
          <p>Nenhum contacto registado ainda.</p>
        ) : (
          <div style={{ overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f7fafc' }}>
                  <th style={{ padding: '8px', textAlign: 'left', border: '1px solid #e2e8f0' }}>Tipo</th>
                  <th style={{ padding: '8px', textAlign: 'left', border: '1px solid #e2e8f0' }}>Contacto</th>
                  <th style={{ padding: '8px', textAlign: 'left', border: '1px solid #e2e8f0' }}>Data</th>
                  <th style={{ padding: '8px', textAlign: 'left', border: '1px solid #e2e8f0' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {(filter === 'all' ? contacts : contacts.filter(c => c.type === filter))
                  .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
                  .map((entry, index) => (
                  <tr key={index}>
                    <td style={{ padding: '8px', border: '1px solid #e2e8f0' }}>
                      {entry.type === 'email' ? '📧' : '📱'} {entry.type}
                    </td>
                    <td style={{ padding: '8px', border: '1px solid #e2e8f0' }}>{entry.value}</td>
                    <td style={{ padding: '8px', border: '1px solid #e2e8f0' }}>{new Date(entry.timestamp).toLocaleString()}</td>
                    <td style={{ padding: '8px', border: '1px solid #e2e8f0' }}>
                      {entry.sentToFormspree ? (
                        <span style={{ color: '#48bb78', fontSize: '12px' }}>✅ Enviado</span>
                      ) : (
                        <span style={{ color: '#ed8936', fontSize: '12px' }}>📦 Local</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminPanel