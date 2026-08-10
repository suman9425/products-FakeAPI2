import React, { useState, useEffect } from 'react';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products when the component mounts
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
        setLoading(false);
      });
  }, []);

  // UI Styles
  const styles = {
    container: {
      padding: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      backgroundColor: '#589adb',
      minHeight: '100vh',
    },
    title: {
      textAlign: 'center',
      marginBottom: '2rem',
      color: '#1F2937',
      fontSize: '2.5rem',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '2rem',
    },
    card: {
      backgroundColor: '#FFFFFF',
      borderRadius: '16px',
      padding: '1.5rem',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      border: '1px solid #E5E7EB',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    imageContainer: {
      height: '200px',
      width: '100%',
      marginBottom: '1rem',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#ffffff',
    },
    image: {
      maxHeight: '100%',
      maxWidth: '100%',
      objectFit: 'contain',
    },
    productTitle: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: '#111827',
      margin: '0 0 0.5rem 0',
      display: '-webkit-box',
      WebkitLineClamp: '2',
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
    },
    category: {
      textTransform: 'uppercase',
      fontSize: '0.75rem',
      fontWeight: 'bold',
      color: '#6B7280',
      letterSpacing: '0.05em',
      marginBottom: '0.5rem',
    },
    priceRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '1rem',
    },
    price: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#059669', // A nice green for price
    },
    button: {
      backgroundColor: '#2563EB',
      color: 'white',
      border: 'none',
      padding: '0.5rem 1rem',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer',
    },
    status: {
      textAlign: 'center',
      fontSize: '1.2rem',
      color: '#6B7280',
      marginTop: '4rem',
    },
  };

  // 1. Loading State
  if (loading) {
    return <div style={styles.status}>Loading products...</div>;
  }

  // 2. Error State
  if (error) {
    return <div style={{ ...styles.status, color: '#EF4444' }}>{error}</div>;
  }

  // 3. Success State (Render Grid)
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Itahari Shop</h1>
      
      <div style={styles.grid}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>
            <div>
              <div style={styles.imageContainer}>
                <img src={product.image} alt={product.title} style={styles.image} />
              </div>
              <div style={styles.category}>{product.category}</div>
              <h2 style={styles.productTitle}>{product.title}</h2>
            </div>
            
            <div style={styles.priceRow}>
              <span style={styles.price}>${product.price.toFixed(2)}</span>
              <button style={styles.button}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}