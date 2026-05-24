import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './Layout/MainLayout'
import Products from './Pages/Products'
import axios from 'axios'
import Cart from './Pages/Cart'
import ProtectRoute from './Route/ProtectRoute'
import Login from './Pages/Login'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [apiResponse, setApiResponse] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [cartItems, setCartItems] = useState([])
  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => setApiResponse(res.data))
      .catch(err => console.log(err))

  }, [])

  const categories = [
    ...new Set(apiResponse.map(item => item.category))
  ];
  const filterProducts = selectedCategory ? apiResponse.filter(item => item.category === selectedCategory) : apiResponse
  return (
    <>
      <Routes>
          <Route path='/login' element={ <Login setIsLoggedIn={setIsLoggedIn}/>}/>
          <Route path='' element={<MainLayout categories={categories} setSelectedCategory={setSelectedCategory} cartItems={cartItems} />}>
            <Route path='products' element={<Products apiResponse={filterProducts} setCartItems={setCartItems} />}></Route>
                    <Route element={<ProtectRoute isLoggedIn={isLoggedIn} />}>
            <Route path="cart" element={<Cart cartItems={cartItems} setCartItems={setCartItems} />}></Route>
          </Route>
        </Route>

      </Routes>
    </>
  )
}

export default App
