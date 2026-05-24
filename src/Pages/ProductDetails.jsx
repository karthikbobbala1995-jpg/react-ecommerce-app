import React from 'react'

const ProductDetails = ({ apiResponse,setCartItems}) => {
    const categories = [...new Set(apiResponse.map(item => item.category))];

   const handleCartNavigation = (item) => {

  setCartItems(prev => {

    const existingItem = prev.find(
      cartItem => cartItem.id === item.id
    )

    if(existingItem){

      return prev.map(cartItem =>
        cartItem.id === item.id
          ? {
              ...cartItem,
              quantity: cartItem.quantity + 1
            }
          : cartItem
      )
    }

    return [
      ...prev,
      {
        ...item,
        quantity: 1
      }
    ]
  })
}
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Products</h2>

      <div style={styles.productGrid}>
        {apiResponse.map((item) => (
          <div key={item.id} style={styles.card}>
            
            <img
              src={item.image}
              alt={item.title}
              style={styles.image}
            />

            <div style={styles.content}>
              
              <h3 style={styles.title}>
                {item.title}
              </h3>

              <p style={styles.category}>
                {item.category}
              </p>

              <p style={styles.description}>
                {item.description}
              </p>

              <div style={styles.footer}>
                <h3 style={styles.price}>
                  ${item.price}
                </h3>

                <div style={styles.rating}>
                  ⭐ {item.rating.rate}
                  <span style={styles.count}>
                    ({item.rating.count})
                  </span>
                </div>
              </div>

              <button style={styles.button} onClick={()=>handleCartNavigation(item)}>
                Add To Cart
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

const styles = {
  container: {
    padding: '2rem',
    background: '#f5f5f5',
    minHeight: '100vh'
  },

  heading: {
    textAlign: 'center',
    marginBottom: '2rem',
    fontSize: '2rem'
  },

  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem'
  },

  card: {
    background: '#fff',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    transition: '0.3s'
  },

  image: {
    width: '100%',
    height: '250px',
    objectFit: 'contain',
    padding: '1rem',
    background: '#fff'
  },

  content: {
    padding: '1rem'
  },

  title: {
    fontSize: '1rem',
    marginBottom: '0.5rem',
    height: '50px',
    overflow: 'hidden'
  },

  category: {
    color: '#666',
    marginBottom: '0.8rem',
    textTransform: 'capitalize'
  },

  description: {
    fontSize: '0.9rem',
    color: '#555',
    marginBottom: '1rem',
    height: '60px',
    overflow: 'hidden'
  },

  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem'
  },

  price: {
    color: '#2563eb'
  },

  rating: {
    fontSize: '0.9rem'
  },

  count: {
    color: '#666'
  },

  button: {
    width: '100%',
    padding: '10px',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold'
  }
}

export default ProductDetails