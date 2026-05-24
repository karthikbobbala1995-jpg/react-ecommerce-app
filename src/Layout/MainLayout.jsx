import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Cart from '../Pages/Cart'

const MainLayout = ({ categories, setSelectedCategory,cartItems }) => {

  const handleProductFilter = (item) => {
    setSelectedCategory(item)
  }

  return (
    <div style={styles.container}>

      {/* Navigation Bar */}
      <nav style={styles.navbar}>

        {/* Left Side */}
        <div style={styles.leftSection}>

          <h2 style={styles.logo}>
            ShopEasy
          </h2>
          <Link to="products" style={styles.link}>
            Products
          </Link>

          {/* Categories */}
          {
            categories.map((category, index) => (
              <button
                key={index}
                onClick={() => handleProductFilter(category)}
                style={styles.categoryButton}
              >
                {category}
              </button>
            ))
          }

        </div>

      {/* Right Side */}
<div style={styles.rightSection}>

  <div style={styles.cartContainer}>

    <Link
      to="/cart"
      style={styles.cartLink}
    >
      🛒 Cart ({cartItems.length})
    </Link>

  </div>

  <button style={styles.logoutBtn}>
    Logout
  </button>

</div>

      </nav>

      {/* Page Content */}
      <main style={styles.pageContent}>
        <Outlet />
      </main>

    </div>
  )
}

const styles = {

  container: {
    minHeight: '100vh',
    background: '#f4f6f9'
  },

  /* Navbar */

  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: '#1e293b',
    padding: '1rem 2rem',
    color: '#fff',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },

  leftSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    flexWrap: 'wrap'
  },

  logo: {
    margin: 0,
    marginRight: '1rem',
    fontSize: '1.8rem'
  },

  link: {
    textDecoration: 'none',
    color: '#fff',
    padding: '8px 14px',
    borderRadius: '8px',
    background: '#334155',
    fontWeight: '500'
  },

  categoryButton: {
    border: 'none',
    padding: '8px 14px',
    borderRadius: '8px',
    background: '#0f172a',
    color: '#cbd5e1',
    cursor: 'pointer',
    fontWeight: '500'
  },

  /* Cart */

  cartContainer: {
    display: 'flex',
    alignItems: 'center',
    padding:'10px',
    gap: '10px',
    background: '#2563eb',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },

  cartIcon: {
    fontSize: '1.2rem'
  },

  cartCount: {
    background: '#fff',
    color: '#2563eb',
    borderRadius: '50%',
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.9rem',
    fontWeight: 'bold'
  },

  /* Page */

  pageContent: {
    padding: '2rem'
  },
  rightSection: {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem'
},

cartLink: {
  textDecoration: 'none',
  color: '#fff',
  fontWeight: 'bold'
},

logoutBtn: {
  border: 'none',
  padding: '10px 18px',
  borderRadius: '8px',
  background: '#dc2626',
  color: '#fff',
  cursor: 'pointer',
  fontWeight: 'bold'
},
}

export default MainLayout