import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStarships, searchStarships } from '../services/api';

function Home() {
  const [ships, setShips] = useState([]);
  const [nextUrl, setNextUrl] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Sayfa yüklendiğinde çalışacak kısım (Fonksiyonu içine aldık)
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const data = await getStarships();
        setShips(data.results);
        setNextUrl(data.next);
      } catch (error) {
        console.error("Başlangıç verisi çekilemedi:", error);
      }
    };

    fetchInitialData();
  }, []);

  // 2. Arama butonu fonksiyonu
  const handleSearch = async (e) => {
    e.preventDefault();
    
    // Eğer arama kutusu boşsa, ilk sayfayı tekrar getir
    if (!searchTerm) {
      const data = await getStarships();
      setShips(data.results);
      setNextUrl(data.next);
      return;
    }
    
    try {
      const data = await searchStarships(searchTerm);
      setShips(data.results);
      setNextUrl(data.next);
    } catch (error) {
      console.error("Arama hatası:", error);
    }
  };

  // 3. "Daha Fazla" butonu fonksiyonu
  const loadMore = async () => {
    if (nextUrl) {
      try {
        const data = await getStarships(nextUrl);
        setShips((prevShips) => [...prevShips, ...data.results]);
        setNextUrl(data.next);
      } catch (error) {
        console.error("Daha fazla veri yüklenemedi:", error);
      }
    }
  };

  // 4. URL'den ID ayıklama
  const getShipId = (url) => {
    const parts = url.split('/').filter(Boolean);
    return parts[parts.length - 1];
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#ffe81f' }}>Star Wars Gemileri</h1>

      {/* Arama Formu */}
      <form onSubmit={handleSearch} style={{ marginBottom: '30px', textAlign: 'center' }}>
        <input
          type="text"
          placeholder="Gemi adı veya modeli ara..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ 
            padding: '10px', 
            width: '300px', 
            borderRadius: '5px', 
            border: '1px solid #ccc',
            marginRight: '10px'
          }}
        />
        <button 
          type="submit" 
          style={{ 
            padding: '10px 20px', 
            backgroundColor: '#ffe81f', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          Ara
        </button>
      </form>

      {/* Gemi Listesi */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {ships.map((ship) => (
          <div key={ship.name} style={{ border: '1px solid #444', padding: '15px', borderRadius: '8px', backgroundColor: '#222', color: '#fff' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#ffe81f' }}>{ship.name}</h3>
            <p style={{ margin: '5px 0' }}><strong>Model:</strong> {ship.model}</p>
            <p style={{ margin: '5px 0' }}><strong>Hız:</strong> {ship.max_atmosphering_speed}</p>
            
            <Link to={`/starship/${getShipId(ship.url)}`}>
              <button style={{ 
                marginTop: '10px', 
                width: '100%', 
                padding: '8px', 
                cursor: 'pointer',
                backgroundColor: '#555',
                color: 'white',
                border: 'none',
                borderRadius: '4px'
              }}>
                Detayları Gör
              </button>
            </Link>
          </div>
        ))}
      </div>

      {/* Daha Fazla Butonu */}
      {nextUrl && (
        <div style={{ textAlign: 'center', marginTop: '30px', paddingBottom: '30px' }}>
          <button 
            onClick={loadMore} 
            style={{ 
              padding: '12px 24px', 
              fontSize: '16px', 
              cursor: 'pointer',
              backgroundColor: '#ffe81f',
              border: 'none',
              borderRadius: '5px',
              fontWeight: 'bold'
            }}
          >
            Daha Fazla Yükle
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;