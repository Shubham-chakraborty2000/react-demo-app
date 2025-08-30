import Header from './components/Header.jsx'
import { Outlet } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'

export default function App() {
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <Header />
      <Outlet />

      <div style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '60px',
        height: '60px',
        background: 'linear-gradient(45deg, #25D366, #128C7E)',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        boxShadow: '0 10px 30px rgba(37,211,102,0.3)',
        zIndex: 1000,
        animation: 'pulse 2s infinite',
        transition: 'transform 0.3s ease'
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
        <MessageCircle style={{ color: 'white' }} size={24} />
      </div>
    </div>
  )
}
