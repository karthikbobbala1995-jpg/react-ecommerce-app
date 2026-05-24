import React from 'react'

const Cart = ({ cartItems, setCartItems }) => {

  const handleIncrement = (id) => {

    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1
            }
          : item
      )
    )
  }

  const handleDecrement = (id) => {

    setCartItems(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity > 1
                  ? item.quantity - 1
                  : 1
            }
          : item
      )
    )
  }

  const handleDelete = (id) => {

    setCartItems(prev =>
      prev.filter(item => item.id !== id)
    )
  }

  const totalItems = cartItems.reduce(
    (acc, item) => acc + item.quantity,
    0
  )

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + (item.price * item.quantity),
    0
  )

  return (
    <div style={styles.container}>

      {/* Left Side */}
      <div style={styles.cartSection}>

        <h2 style={styles.heading}>
          Shopping Cart
        </h2>

        {
          cartItems.length === 0 ? (

            <div style={styles.emptyCart}>
              <h3>Your Cart is Empty 🛒</h3>
            </div>

          ) : (

            cartItems.map((item) => (

              <div key={item.id} style={styles.card}>

                {/* Image */}
                <div style={styles.imageContainer}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={styles.image}
                  />
                </div>

                {/* Details */}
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

                  <h2 style={styles.price}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </h2>

                  <div style={styles.rating}>
                    ⭐ {item.rating.rate}

                    <span style={styles.ratingCount}>
                      ({item.rating.count} reviews)
                    </span>
                  </div>

                  {/* Actions */}
                  <div style={styles.actions}>

                    <button
                      style={styles.quantityBtn}
                      onClick={() => handleDecrement(item.id)}
                    >
                      -
                    </button>

                    <span style={styles.quantity}>
                      {item.quantity}
                    </span>

                    <button
                      style={styles.quantityBtn}
                      onClick={() => handleIncrement(item.id)}
                    >
                      +
                    </button>

                    <button
                      style={styles.deleteBtn}
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              </div>

            ))
          )
        }

      </div>

      {/* Right Side */}
      <div style={styles.summarySection}>

        <h2>
          Order Summary
        </h2>

        <div style={styles.summaryRow}>
          <span>Total Items</span>
          <span>{totalItems}</span>
        </div>

        <div style={styles.summaryRow}>
          <span>Total Price</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>

        <button style={styles.buyButton}>
          Proceed To Buy
        </button>

      </div>

    </div>
  )
}

const styles = {

  container: {
    display: 'flex',
    gap: '2rem',
    padding: '2rem',
    background: '#f4f6f9',
    minHeight: '100vh'
  },

  cartSection: {
    flex: 3
  },

  heading: {
    marginBottom: '1.5rem'
  },

  card: {
    display: 'flex',
    gap: '1.5rem',
    background: '#fff',
    padding: '1.5rem',
    borderRadius: '14px',
    marginBottom: '1.5rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
  },

  imageContainer: {
    width: '220px',
    height: '220px',
    border: '1px solid #eee',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },

  image: {
    width: '100%',
    height: '100%',
    objectFit: 'contain'
  },

  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column'
  },

  title: {
    fontSize: '1.2rem',
    marginBottom: '0.5rem'
  },

  category: {
    color: '#2563eb',
    fontWeight: '500',
    marginBottom: '0.8rem'
  },

  description: {
    color: '#555',
    lineHeight: '1.5',
    marginBottom: '1rem'
  },

  price: {
    color: '#16a34a',
    marginBottom: '1rem'
  },

  rating: {
    marginBottom: '1rem'
  },

  ratingCount: {
    color: '#777',
    marginLeft: '8px'
  },

  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginTop: 'auto'
  },

  quantityBtn: {
    width: '40px',
    height: '40px',
    border: 'none',
    borderRadius: '8px',
    background: '#2563eb',
    color: '#fff',
    fontSize: '1.2rem',
    cursor: 'pointer'
  },

  quantity: {
    fontSize: '1.1rem',
    fontWeight: 'bold'
  },

  deleteBtn: {
    border: 'none',
    padding: '10px 18px',
    borderRadius: '8px',
    background: '#dc2626',
    color: '#fff',
    cursor: 'pointer'
  },

  summarySection: {
    flex: 1,
    background: '#fff',
    padding: '2rem',
    borderRadius: '14px',
    height: 'fit-content',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    position: 'sticky',
    top: '100px'
  },

  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '1rem',
    fontSize: '1.1rem'
  },

  buyButton: {
    width: '100%',
    marginTop: '1.5rem',
    padding: '14px',
    border: 'none',
    borderRadius: '10px',
    background: '#16a34a',
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer'
  },

  emptyCart: {
    background: '#fff',
    padding: '3rem',
    borderRadius: '12px',
    textAlign: 'center'
  }

}

export default Cart