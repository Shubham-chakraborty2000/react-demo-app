import React, { useEffect, useMemo, useState } from 'react';
import { 
  Sun, Cloud, CloudSun, CloudRain, CloudLightning, Snowflake, Wind, Droplets, 
  MapPin, Search, Thermometer, Sunrise, Sunset
} from 'lucide-react';

const OPEN_WEATHER_API_KEY = 'a08e35189d1dd3a6d1a820364e4d19f2';

export default function Weather() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [weather, setWeather] = useState(null);

  const theme = useMemo(() => {
    const condition = weather?.weather?.[0]?.main || 'Clear';
    switch (condition) {
      case 'Thunderstorm':
        return {
          gradient: 'linear-gradient(135deg, #4C1D95 0%, #111827 100%)',
          card: 'rgba(255,255,255,0.08)',
          icon: <CloudLightning size={72} style={{ color: '#F59E0B' }} />
        };
      case 'Rain':
      case 'Drizzle':
        return {
          gradient: 'linear-gradient(135deg, #1D4ED8 0%, #0C4A6E 100%)',
          card: 'rgba(255,255,255,0.10)',
          icon: <CloudRain size={72} style={{ color: '#93C5FD' }} />
        };
      case 'Snow':
        return {
          gradient: 'linear-gradient(135deg, #60A5FA 0%, #FFFFFF 100%)',
          card: 'rgba(255,255,255,0.12)',
          icon: <Snowflake size={72} style={{ color: '#FFFFFF' }} />
        };
      case 'Clouds':
        return {
          gradient: 'linear-gradient(135deg, #64748B 0%, #0EA5E9 100%)',
          card: 'rgba(255,255,255,0.10)',
          icon: <CloudSun size={72} style={{ color: '#E2E8F0' }} />
        };
      case 'Mist':
      case 'Smoke':
      case 'Haze':
      case 'Dust':
      case 'Fog':
      case 'Sand':
      case 'Ash':
      case 'Squall':
      case 'Tornado':
        return {
          gradient: 'linear-gradient(135deg, #334155 0%, #0F172A 100%)',
          card: 'rgba(255,255,255,0.08)',
          icon: <Wind size={72} style={{ color: '#CBD5E1' }} />
        };
      case 'Clear':
      default:
        return {
          gradient: 'linear-gradient(135deg, #F59E0B 0%, #F97316 40%, #EF4444 100%)',
          card: 'rgba(255,255,255,0.10)',
          icon: <Sun size={72} style={{ color: '#FFD93D' }} />
        };
    }
  }, [weather]);

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      setError('');
      setLoading(true);
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPEN_WEATHER_API_KEY}&units=metric`);
      if (!res.ok) throw new Error('Failed to fetch weather');
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError('Unable to load weather for your location.');
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (city) => {
    if (!city) return;
    try {
      setError('');
      setLoading(true);
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OPEN_WEATHER_API_KEY}&units=metric`);
      if (!res.ok) throw new Error('Not found');
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError('City not found. Try another location.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!('geolocation' in navigator)) {
      fetchWeatherByCity('Kolkata');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        fetchWeatherByCoords(latitude, longitude);
      },
      () => fetchWeatherByCity('Kolkata'),
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 60000 }
    );
  }, []);

  const localTime = useMemo(() => {
    if (!weather) return '';
    const tz = weather.timezone || 0;
    const nowUtc = Date.now();
    const localMs = nowUtc + tz * 1000;
    return new Date(localMs).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }, [weather]);

  const formatUnix = (sec) => new Date((weather?.timezone || 0) * 1000 + sec * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const WeatherIcon = () => {
    const main = weather?.weather?.[0]?.main || 'Clear';
    if (main === 'Clear') return <Sun size={72} style={{ color: '#FFD93D' }} />;
    if (main === 'Thunderstorm') return <CloudLightning size={72} style={{ color: '#F59E0B' }} />;
    if (main === 'Rain' || main === 'Drizzle') return <CloudRain size={72} style={{ color: '#93C5FD' }} />;
    if (main === 'Snow') return <Snowflake size={72} style={{ color: '#FFFFFF' }} />;
    if (main === 'Clouds') return <CloudSun size={72} style={{ color: '#E2E8F0' }} />;
    return <Wind size={72} style={{ color: '#CBD5E1' }} />;
  };

  const getWeatherCondition = () => weather?.weather?.[0]?.main || 'Clear';

  const renderWeatherAnimation = () => {
    const condition = getWeatherCondition();
    
    if (condition === 'Clear') {
      return (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
          <div style={{
            position: 'absolute',
            top: '20%',
            right: '15%',
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #FFD93D 20%, rgba(255,217,61,0.3) 60%, transparent 80%)',
            animation: 'sunPulse 3s ease-in-out infinite'
          }} />
          <div style={{
            position: 'absolute',
            top: '25%',
            right: '20%',
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #FFA500 30%, transparent 70%)',
            animation: 'sunRotate 20s linear infinite'
          }} />
        </div>
      );
    }

    if (condition === 'Rain' || condition === 'Drizzle') {
      return (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${Math.random() * 100}%`,
                top: '-5px',
                width: '2px',
                height: `${15 + Math.random() * 15}px`,
                background: 'linear-gradient(to bottom, rgba(147,197,253,0.8), rgba(59,130,246,0.4))',
                borderRadius: '1px',
                animation: `rainDrop ${0.5 + Math.random() * 0.5}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      );
    }

    if (condition === 'Snow') {
      return (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${Math.random() * 100}%`,
                top: '-10px',
                width: `${4 + Math.random() * 4}px`,
                height: `${4 + Math.random() * 4}px`,
                background: '#FFFFFF',
                borderRadius: '50%',
                opacity: 0.8,
                animation: `snowFlake ${3 + Math.random() * 2}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>
      );
    }

    if (condition === 'Thunderstorm') {
      return (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(255,255,255,0.1)',
            animation: 'lightning 4s ease-in-out infinite'
          }} />
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${Math.random() * 100}%`,
                top: '-5px',
                width: '3px',
                height: `${20 + Math.random() * 20}px`,
                background: 'linear-gradient(to bottom, rgba(147,197,253,0.9), rgba(59,130,246,0.6))',
                borderRadius: '1px',
                animation: `heavyRain ${0.3 + Math.random() * 0.3}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      );
    }

    if (condition === 'Clouds') {
      return (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
          <div style={{
            position: 'absolute',
            top: '15%',
            left: '10%',
            width: '120px',
            height: '60px',
            background: 'rgba(226,232,240,0.3)',
            borderRadius: '60px',
            animation: 'cloudFloat 8s ease-in-out infinite'
          }} />
          <div style={{
            position: 'absolute',
            top: '25%',
            right: '20%',
            width: '100px',
            height: '50px',
            background: 'rgba(226,232,240,0.2)',
            borderRadius: '50px',
            animation: 'cloudFloat 10s ease-in-out infinite reverse'
          }} />
          <div style={{
            position: 'absolute',
            bottom: '30%',
            left: '20%',
            width: '80px',
            height: '40px',
            background: 'rgba(226,232,240,0.25)',
            borderRadius: '40px',
            animation: 'cloudFloat 12s ease-in-out infinite'
          }} />
        </div>
      );
    }

    if (['Mist', 'Smoke', 'Haze', 'Dust', 'Fog', 'Sand', 'Ash', 'Squall', 'Tornado'].includes(condition)) {
      return (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${-20 + i * 15}%`,
                top: `${20 + Math.random() * 60}%`,
                width: '200px',
                height: '80px',
                background: 'rgba(203,213,225,0.15)',
                borderRadius: '40px',
                filter: 'blur(8px)',
                animation: `mistFlow ${15 + Math.random() * 10}s linear infinite`,
                animationDelay: `${i * 2}s`
              }}
            />
          ))}
        </div>
      );
    }

    return null;
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: theme.gradient,
      padding: '120px 24px 80px',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center'
    }}>
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          @keyframes pulseSoft {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.85; }
          }
          @keyframes sunPulse {
            0%, 100% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.2); opacity: 1; }
          }
          @keyframes sunRotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes rainDrop {
            to { transform: translateY(100vh); }
          }
          @keyframes heavyRain {
            to { transform: translateY(100vh) translateX(-10px); }
          }
          @keyframes snowFlake {
            to { 
              transform: translateY(100vh) translateX(20px) rotate(360deg); 
            }
          }
          @keyframes lightning {
            0%, 90%, 100% { opacity: 0; }
            5%, 10% { opacity: 1; }
          }
          @keyframes cloudFloat {
            0%, 100% { transform: translateX(0px); }
            50% { transform: translateX(20px); }
          }
          @keyframes mistFlow {
            from { transform: translateX(-250px); }
            to { transform: translateX(calc(100vw + 100px)); }
          }
        `}
      </style>

      {renderWeatherAnimation()}

      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', top: '10%', left: '8%', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', filter: 'blur(2px)', animation: 'float 6s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '15%', right: '12%', width: '160px', height: '160px', borderRadius: '24px', background: 'rgba(255,255,255,0.06)', transform: 'rotate(15deg)', animation: 'pulseSoft 4s ease-in-out infinite' }} />
      </div>

      <div style={{
        width: '100%',
        maxWidth: '1000px',
        position: 'relative',
        zIndex: 1,
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '20px'
      }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.25)',
            borderRadius: '16px',
            padding: '12px 16px',
            backdropFilter: 'blur(10px)'
          }}>
            <Search size={18} style={{ color: 'white', opacity: 0.9 }} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') fetchWeatherByCity(query); }}
              placeholder="Search city (e.g., Kolkata, London)"
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'white',
                fontSize: '16px'
              }}
            />
            <button
              onClick={() => fetchWeatherByCity(query)}
              style={{
                background: 'linear-gradient(45deg, #22C55E, #16A34A)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                padding: '10px 16px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Search
            </button>
          </div>
          <button
            onClick={() => {
              if ('geolocation' in navigator) {
                navigator.geolocation.getCurrentPosition(
                  (pos) => fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude)
                );
              }
            }}
            title="Use my location"
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'white',
              borderRadius: '12px',
              padding: '12px 16px',
              cursor: 'pointer'
            }}
          >
            <MapPin size={18} />
          </button>
        </div>

        <div style={{
          background: theme.card,
          backdropFilter: 'blur(18px)',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '24px',
          padding: '28px'
        }}>
          {loading && (
            <div style={{ color: 'white', textAlign: 'center', padding: '40px' }}>Loading weather…</div>
          )}
          {!loading && error && (
            <div style={{ color: 'white', textAlign: 'center', padding: '20px', fontWeight: 600 }}>{error}</div>
          )}
          {!loading && !error && weather && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                  {theme.icon}
                  <div>
                    <div style={{ color: 'white', fontSize: '20px', fontWeight: 700 }}>
                      {weather.name}, {weather.sys?.country}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.85)' }}>
                      {weather.weather?.[0]?.description || ''} • Local {localTime}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: 'white', fontSize: '64px', fontWeight: 800, lineHeight: 1 }}>
                    {Math.round(weather.main?.temp)}°
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                    <Thermometer size={16} /> Feels {Math.round(weather.main?.feels_like)}°C
                  </div>
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '16px'
              }}>
                <div style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <Droplets size={24} style={{ color: '#93C5FD' }} />
                  <div>
                    <div style={{ color: 'white', fontWeight: 700 }}>{weather.main?.humidity}%</div>
                    <div style={{ color: 'rgba(255,255,255,0.8)' }}>Humidity</div>
                  </div>
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <Wind size={24} style={{ color: '#86EFAC' }} />
                  <div>
                    <div style={{ color: 'white', fontWeight: 700 }}>{Math.round((weather.wind?.speed || 0) * 3.6)} km/h</div>
                    <div style={{ color: 'rgba(255,255,255,0.8)' }}>Wind</div>
                  </div>
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <Sunrise size={24} style={{ color: '#FDE68A' }} />
                  <div>
                    <div style={{ color: 'white', fontWeight: 700 }}>{weather.sys?.sunrise ? formatUnix(weather.sys.sunrise) : '--:--'}</div>
                    <div style={{ color: 'rgba(255,255,255,0.8)' }}>Sunrise</div>
                  </div>
                </div>
                <div style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <Sunset size={24} style={{ color: '#FCA5A5' }} />
                  <div>
                    <div style={{ color: 'white', fontWeight: 700 }}>{weather.sys?.sunset ? formatUnix(weather.sys.sunset) : '--:--'}</div>
                    <div style={{ color: 'rgba(255,255,255,0.8)' }}>Sunset</div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {!loading && !error && !weather && (
            <div style={{ color: 'white', textAlign: 'center', padding: '40px' }}>Search a city to see weather</div>
          )}
        </div>
      </div>
    </div>
  );
}