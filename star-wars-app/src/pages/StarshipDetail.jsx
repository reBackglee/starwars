import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStarshipDetail } from '../services/api';

function StarshipDetail() {
  const { id } = useParams(); 
  const navigate = useNavigate(); 
  const [ship, setShip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const data = await getStarshipDetail(id);
        setShip(data);
        setLoading(false);
      } catch (error) {
        console.error("Detaylar çekilemedi:", error);
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  // Yükleniyor durumu
  if (loading) {
    return (
      <div style={{ textAlign: 'center', color: '#ffe81f', marginTop: '50px' }}>
        <h2>Güç seninle olsun... Yükleniyor...</h2>
      </div>
    );
  }

  // Eğer gemi bulunamazsa
  if (!ship) {
    return <div style={{ color: 'white', textAlign: 'center' }}>Gemi bilgisi bulunamadı.</div>;
  }

  return (
    <div style={{ 
      padding: '40px 20px', 
      maxWidth: '800px', 
      margin: '0 auto', 
      color: '#fff',
      fontFamily: 'Arial, sans-serif'
    }}>
      
      {/* Geri Dön Butonu */}
      <button 
        onClick={() => navigate('/')} 
        style={{ 
          marginBottom: '20px', 
          padding: '10px 20px', 
          backgroundColor: 'transparent', 
          border: '1px solid #ffe81f', 
          color: '#ffe81f', 
          cursor: 'pointer',
          borderRadius: '5px',
          fontWeight: 'bold'
        }}
      >
        ← Listeye Dön
      </button>

      {/* Detay Kartı */}
      <div style={{ 
        border: '1px solid #444', 
        borderRadius: '10px', 
        backgroundColor: '#222', 
        padding: '30px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
      }}>
        <h1 style={{ 
          color: '#ffe81f', 
          borderBottom: '2px solid #444', 
          paddingBottom: '15px', 
          marginTop: 0 
        }}>
          {ship.name}
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
          
          <div style={itemStyle}>
            <strong>Model:</strong> <br/> {ship.model}
          </div>

          <div style={itemStyle}>
            <strong>Üretici:</strong> <br/> {ship.manufacturer}
          </div>

          <div style={itemStyle}>
            <strong>Maks. Atmosfer Hızı:</strong> <br/> {ship.max_atmosphering_speed}
          </div>

          <div style={itemStyle}>
            <strong>Mürettebat:</strong> <br/> {ship.crew}
          </div>

          <div style={itemStyle}>
            <strong>Yolcu Kapasitesi:</strong> <br/> {ship.passengers}
          </div>

          <div style={itemStyle}>
            <strong>Kargo Kapasitesi:</strong> <br/> {ship.cargo_capacity}
          </div>

        </div>
      </div>
    </div>
  );
}

// Stil nesnesi (Tekrar tekrar yazmamak için)
const itemStyle = {
  padding: '10px',
  backgroundColor: '#333',
  borderRadius: '5px',
  lineHeight: '1.5'
};

export default StarshipDetail;