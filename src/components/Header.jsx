import { NavLink } from 'react-router-dom'
import { Monitor, MessageCircle, Phone, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const linkBaseStyles = {
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '20px',
    fontSize: '16px',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.3s ease',
    background: 'transparent',
  }

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      background: isScrolled ? 'rgba(255,255,255,0.1)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(20px)' : 'none',
      padding: '20px 50px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      zIndex: 9999,
      transition: 'all 0.3s ease',
      border: isScrolled ? '1px solid rgba(255,255,255,0.1)' : 'none'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{
          width: '50px',
          height: '50px',
          background: 'linear-gradient(45deg, #667eea, #764ba2)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulse 2s infinite'
        }}>
          <Monitor style={{ color: 'white' }} size={24} />
        </div>
        <div>
          <h2 style={{ color: 'white', margin: 0, fontSize: '24px', fontWeight: 'bold' }}>Akira Ventures</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', margin: 0, fontSize: '14px' }}>NextEra Technologies</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '30px' }}>
        <NavLink to="/" end
          style={({ isActive }) => ({
            ...linkBaseStyles,
            background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
            backdropFilter: isActive ? 'blur(10px)' : 'none',
          })}
          onMouseEnter={(e) => { if (e.currentTarget.style.background === 'transparent') e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
          onMouseLeave={(e) => { if (!e.currentTarget.classList.contains('active')) e.currentTarget.style.background = 'transparent' }}
        >
          <Monitor size={18} />
          Home
        </NavLink>
        <NavLink to="/weather"
          style={({ isActive }) => ({
            ...linkBaseStyles,
            background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
            backdropFilter: isActive ? 'blur(10px)' : 'none',
          })}
          onMouseEnter={(e) => { if (e.currentTarget.style.background === 'transparent') e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
          onMouseLeave={(e) => { if (!e.currentTarget.classList.contains('active')) e.currentTarget.style.background = 'transparent' }}
        >
          <Sun size={18} />
          Weather
        </NavLink>
        <NavLink to="/contact"
          style={({ isActive }) => ({
            ...linkBaseStyles,
            background: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
            backdropFilter: isActive ? 'blur(10px)' : 'none',
          })}
          onMouseEnter={(e) => { if (e.currentTarget.style.background === 'transparent') e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
          onMouseLeave={(e) => { if (!e.currentTarget.classList.contains('active')) e.currentTarget.style.background = 'transparent' }}
        >
          <Phone size={18} />
          Contact
        </NavLink>
      </div>

      <div style={{ display: 'flex', gap: '15px' }}>
        <button style={{
          background: 'linear-gradient(45deg, #25D366, #128C7E)',
          color: 'white',
          padding: '12px 20px',
          borderRadius: '25px',
          border: 'none',
          fontSize: '14px',
          fontWeight: 'bold',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'transform 0.3s ease'
        }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <MessageCircle size={16} />
          WhatsApp
        </button>
        <button style={{
          background: 'linear-gradient(45deg, #4285F4, #34A853)',
          color: 'white',
          padding: '12px 20px',
          borderRadius: '25px',
          border: 'none',
          fontSize: '14px',
          fontWeight: 'bold',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'transform 0.3s ease'
        }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <Phone size={16} />
          6289683136
        </button>
      </div>
    </nav>
  )
}


