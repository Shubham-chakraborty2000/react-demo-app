import React, { useEffect, useRef, useState } from 'react';
import { Zap, Shield, Users, Award, Headphones, MessageCircle, Play, ChevronRight, Wifi, Database, RefreshCw, ExternalLink } from 'lucide-react';
import axios from 'axios';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [isLoadingBlogs, setIsLoadingBlogs] = useState(false);
  const [blogsError, setBlogsError] = useState('');
  const [currentTopic, setCurrentTopic] = useState('');
  const blogTopics = [
    'technology blog',
    'solar energy blog',
    'cctv security blog',
    'school management software blog',
    'cloud computing blog',
    'ai software blog'
  ];

  const fetchBlogs = async () => {
    try {
      setIsLoadingBlogs(true);
      setBlogsError('');
      const topic = blogTopics[Math.floor(Math.random() * blogTopics.length)];
      setCurrentTopic(topic);

      const optionsPrimary = {
        method: 'GET',
        url: 'https://real-time-news-data.p.rapidapi.com/search',
        params: {
          query: topic,
          country: 'in',
          lang: 'en',
          limit: '9',
          sort: 'RELEVANCE'
        },
        headers: {
          'x-rapidapi-key': 'fb3e786ad8msh1e102f0baaed37cp14a134jsna0397afea158',
          'x-rapidapi-host': 'real-time-news-data.p.rapidapi.com'
        }
      };

      let response;
      try {
        response = await axios.request(optionsPrimary);
      } catch (primaryErr) {
        const optionsFallback = {
          method: 'GET',
          url: 'https://real-time-news-data.p.rapidapi.com/top-news',
          params: {
            country: 'in',
            lang: 'en',
            limit: '9'
          },
          headers: {
            'x-rapidapi-key': 'fb3e786ad8msh1e102f0baaed37cp14a134jsna0397afea158',
            'x-rapidapi-host': 'real-time-news-data.p.rapidapi.com'
          }
        };
        response = await axios.request(optionsFallback);
      }

      const payload = response?.data?.data;
      const rawItems = Array.isArray(payload)
        ? payload 
        : [];
          console.log(payload);

      const normalized = rawItems.map((item) => ({
        title: item?.title || 'Untitled',
        url: item?.link || '#',
        description: item?.snippet || '',
        providerName: item?.source_name || 'Source',
        datePublished: item?.published_datetime_utc || '',
        imageUrl: item?.photo_url || item?.thumbnail_url || '',
        sourceLogoUrl: item?.source_logo_url || ''
      }));

      setBlogs(normalized);
    } catch (err) {
      setBlogsError('Failed to load blogs. Click to retry.');
      setBlogs([]);
    } finally {
      setIsLoadingBlogs(false);
    }
  };

  const didInitRef = useRef(false);
  useEffect(() => {
    if (didInitRef.current) return;
    didInitRef.current = true;
    fetchBlogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const features = [
    { icon: Users, label: '500+ Happy Customers', color: '#10B981' },
    { icon: Award, label: '5-Year Warranty', color: '#F59E0B' },
    { icon: Shield, label: 'ISO Certified', color: '#8B5CF6' },
    { icon: Headphones, label: '24/7 Support', color: '#EF4444' }
  ];

  const renderHomeSection = () => (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '100px',
        height: '100px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '15%',
        width: '80px',
        height: '80px',
        background: 'rgba(255,255,255,0.08)',
        borderRadius: '20px',
        animation: 'float 4s ease-in-out infinite reverse'
      }}>
        <Database style={{ color: 'rgba(255,255,255,0.6)', margin: '20px', width: '40px', height: '40px' }} />
      </div>

      <div style={{
        position: 'absolute',
        bottom: '15%',
        left: '20%',
        width: '60px',
        height: '60px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '10px',
        animation: 'float 5s ease-in-out infinite'
      }}>
        <Wifi style={{ color: 'rgba(255,255,255,0.7)', margin: '15px', width: '30px', height: '30px' }} />
      </div>

      {/* Promotional Banner */}
      <div style={{
        background: 'linear-gradient(90deg, #FF6B9D, #C44569)',
        padding: '15px',
        textAlign: 'center',
        animation: 'pulse 2s infinite'
      }}>
        <span style={{ color: 'white', fontWeight: 'bold', fontSize: '16px' }}>
          {/* 🎉 LIMITED TIME OFFER: Get 20% OFF on all Solar Systems! Call Now! ⚡ */}
        </span>
      </div>

      {/* Award Badge */}
      <div style={{
        position: 'absolute',
        top: '150px',
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(255,255,255,0.15)',
        backdropFilter: 'blur(10px)',
        padding: '12px 30px',
        borderRadius: '25px',
        border: '1px solid rgba(255,255,255,0.2)',
        animation: 'slideDown 1s ease-out'
      }}>
        <span style={{ color: 'white', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Award size={18} style={{ color: '#FFD700' }} />
          🏆 Award-Winning Technology Solutions Since 2020
        </span>
      </div>

      {/* Main Content (Home page) */}
      <div style={{
        padding: '100px 50px 50px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 2
      }}>
        <h1 style={{
          fontSize: '72px',
          fontWeight: 'bold',
          color: 'white',
          marginBottom: '20px',
          animation: 'fadeInUp 1s ease-out',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          Where Ideas
        </h1>
        
        <h1 style={{
          fontSize: '72px',
          fontWeight: 'bold',
          background: 'linear-gradient(45deg, #FF6B9D, #FFD93D, #6BCF7F, #4D79FF)',
          backgroundSize: '300% 300%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          animation: 'gradientShift 3s ease infinite, fadeInUp 1s ease-out 0.3s both',
          marginBottom: '40px'
        }}>
          Meet Technology
        </h1>

        <p style={{
          fontSize: '20px',
          color: 'rgba(255,255,255,0.9)',
          maxWidth: '800px',
          margin: '0 auto 50px',
          lineHeight: '1.6',
          animation: 'fadeInUp 1s ease-out 0.6s both'
        }}>
          🚀 Driving innovation that transforms enterprises, schools, and communities.
        </p>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          animation: 'fadeInUp 1s ease-out 0.9s both'
        }}>
          <button style={{
            background: 'linear-gradient(45deg, #FF6B9D, #FF8E8E)',
            color: 'white',
            padding: '15px 30px',
            borderRadius: '30px',
            border: 'none',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.3s ease',
            boxShadow: '0 10px 30px rgba(255,107,157,0.3)'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 15px 40px rgba(255,107,157,0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 10px 30px rgba(255,107,157,0.3)';
          }}>
            <Zap size={20} />
            Discover Services
            <ChevronRight size={20} />
          </button>

          <button style={{
            background: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            color: 'white',
            padding: '15px 30px',
            borderRadius: '30px',
            border: '1px solid rgba(255,255,255,0.2)',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.2)';
            e.target.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.1)';
            e.target.style.transform = 'translateY(0)';
          }}>
            <MessageCircle size={20} />
            Talk To Us
          </button>

          <button style={{
            background: 'linear-gradient(45deg, #10B981, #34D399)',
            color: 'white',
            padding: '15px 30px',
            borderRadius: '30px',
            border: 'none',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.3s ease',
            boxShadow: '0 10px 30px rgba(16,185,129,0.3)'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 15px 40px rgba(16,185,129,0.4)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 10px 30px rgba(16,185,129,0.3)';
          }}>
            <Play size={20} />
            Experience Now
          </button>
        </div>

        {/* Features Section */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '40px',
          marginTop: '80px',
          flexWrap: 'wrap',
          animation: 'fadeInUp 1s ease-out 1.2s both'
        }}>
          {features.map((feature, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              padding: '15px 25px',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.2)',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
            }}>
              <feature.icon size={24} style={{ color: feature.color }} />
              <span style={{ color: 'white', fontWeight: '500', fontSize: '14px' }}>
                {feature.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderBlogSection = () => (
    <div
      onClick={fetchBlogs}
      title="Click to refresh blogs"
      style={{
        background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{
        padding: '60px 30px 80px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 2
      }}>
        <h2 style={{
          fontSize: '42px',
          fontWeight: 'bold',
          background: 'linear-gradient(45deg, #FF6B9D, #FFD93D, #6BCF7F, #4D79FF)',
          backgroundSize: '300% 300%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          animation: 'gradientShift 3s ease infinite, fadeInUp 1s ease-out',
          marginBottom: '10px'
        }}>
          Latest Blogs
        </h2>
        <p style={{
          fontSize: '16px',
          color: 'rgba(255,255,255,0.9)',
          marginBottom: '30px'
        }}>
          Click anywhere in this section to refresh topics
        </p>
        {currentTopic && (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'white',
            fontSize: '12px',
            marginBottom: '22px',
          }}>
            Topic: {currentTopic}
          </div>
        )}

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '16px',
          marginBottom: '30px'
        }}>
          <button
            onClick={(e) => { e.stopPropagation(); fetchBlogs(); }}
            style={{
              background: 'linear-gradient(45deg, #10B981, #34D399)',
              color: 'white',
              padding: '10px 18px',
              borderRadius: '24px',
              border: 'none',
              fontSize: '14px',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.3s ease',
              boxShadow: '0 8px 24px rgba(16,185,129,0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(16,185,129,0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(16,185,129,0.3)';
            }}
          >
            <RefreshCw size={16} /> Refresh
          </button>
        </div>

        {isLoadingBlogs && (
          <div style={{
            color: 'white',
            fontSize: '16px',
            animation: 'fadeInUp 0.6s ease-out'
          }}>
            Loading blogs...
          </div>
        )}

        {!isLoadingBlogs && blogsError && (
          <div style={{
            color: 'white',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            borderRadius: '16px',
            padding: '16px 20px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer'
          }}
          onClick={(e) => { e.stopPropagation(); fetchBlogs(); }}
          >
            <Shield size={18} style={{ color: '#F59E0B' }} /> {blogsError}
          </div>
        )}

        {!isLoadingBlogs && !blogsError && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
            maxWidth: '1100px',
            margin: '0 auto'
          }}>
            {blogs.length === 0 && (
              <div style={{
                color: 'white',
                fontSize: '16px'
              }}>
                No blogs available right now.
              </div>
            )}
            {blogs.map((b, idx) => (
              <a
                key={idx}
                href={b?.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{
                  textDecoration: 'none'
                }}
              >
                <div style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  minHeight: '240px',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                }}
                >
                  <div style={{
                    width: '100%',
                    height: '130px',
                    background: b?.imageUrl ? `url(${b.imageUrl}) center/cover no-repeat` : 'linear-gradient(45deg, rgba(255,255,255,0.08), rgba(255,255,255,0.12))'
                  }} />
                  <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}>
                    <h3 style={{
                      color: 'white',
                      fontSize: '16px',
                      fontWeight: 700,
                      margin: 0,
                      lineHeight: 1.3
                    }}>{b?.title || 'Untitled'}</h3>
                    <ExternalLink size={16} style={{ color: 'rgba(255,255,255,0.8)' }} />
                  </div>
                  <p style={{
                    color: 'rgba(255,255,255,0.85)',
                    fontSize: '14px',
                    margin: 0
                  }}>
                    {b?.description || 'No description available.'}
                  </p>
                  <div style={{
                    marginTop: 'auto',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: 'rgba(255,255,255,0.8)',
                    fontSize: '12px'
                  }}>
                    <Wifi size={14} style={{ color: '#6BCF7F' }} />
                    <span>{b?.providerName || 'Source'}</span>
                    <span style={{ opacity: 0.7 }}>|</span>
                    <span>{(b?.datePublished || '').toString().slice(0, 10)}</span>
                  </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );


  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.8; }
          }
          @keyframes slideDown {
            0% { transform: translate(-50%, -100%); opacity: 0; }
            100% { transform: translate(-50%, 0); opacity: 1; }
          }
          @keyframes fadeInUp {
            0% { transform: translateY(30px); opacity: 0; }
            100% { transform: translateY(0); opacity: 1; }
          }
          @keyframes fadeInLeft {
            0% { transform: translateX(-30px); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
          @keyframes fadeInRight {
            0% { transform: translateX(30px); opacity: 0; }
            100% { transform: translateX(0); opacity: 1; }
          }
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>

      {/* Main Content */}
      {renderHomeSection()}

      {/* Blog Section */}
      {renderBlogSection()}



      {/* Floating Contact Button */}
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
  );
};

export default Home;