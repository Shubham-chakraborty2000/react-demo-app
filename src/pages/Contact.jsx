import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)',
      padding: '100px 50px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '40px',
        maxWidth: '1000px',
        width: '100%'
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '30px',
          padding: '40px',
          border: '1px solid rgba(255,255,255,0.2)',
          animation: 'fadeInLeft 1s ease-out'
        }}>
          <h3 style={{
            fontSize: '32px',
            color: 'white',
            marginBottom: '20px',
            fontWeight: 'bold'
          }}>
            Get In Touch
          </h3>
          <p style={{
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '30px',
            lineHeight: '1.6'
          }}>
            Ready to transform your business? Contact our expert team for personalized solutions.
          </p>
          
          <div style={{ marginBottom: '20px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              padding: '15px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '15px',
              marginBottom: '15px'
            }}>
              <Phone style={{ color: '#4ECDC4' }} size={24} />
              <span style={{ color: 'white', fontSize: '18px', fontWeight: '500' }}>
                9830931322
              </span>
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '15px',
              padding: '15px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '15px'
            }}>
              <MessageCircle style={{ color: '#25D366' }} size={24} />
              <span style={{ color: 'white', fontSize: '18px', fontWeight: '500' }}>
                WhatsApp
              </span>
            </div>
          </div>
        </div>

        <div style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)',
          borderRadius: '30px',
          padding: '40px',
          border: '1px solid rgba(255,255,255,0.2)',
          animation: 'fadeInRight 1s ease-out'
        }}>
          <h3 style={{
            fontSize: '24px',
            color: 'white',
            marginBottom: '30px',
            fontWeight: 'bold'
          }}>
            Quick Contact Form
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <input 
              type="text" 
              placeholder="Your Name"
              style={{
                padding: '15px',
                borderRadius: '15px',
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                fontSize: '16px',
                outline: 'none'
              }}
            />
            <input 
              type="email" 
              placeholder="Your Email"
              style={{
                padding: '15px',
                borderRadius: '15px',
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                fontSize: '16px',
                outline: 'none'
              }}
            />
            <textarea 
              placeholder="Your Message"
              rows="4"
              style={{
                padding: '15px',
                borderRadius: '15px',
                border: '1px solid rgba(255,255,255,0.3)',
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                fontSize: '16px',
                outline: 'none',
                resize: 'vertical'
              }}
            />
            <button style={{
              background: 'linear-gradient(45deg, #FF6B9D, #FF8E8E)',
              color: 'white',
              padding: '15px',
              borderRadius: '15px',
              border: 'none',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'transform 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


