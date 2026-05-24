import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ProductDetails from './ProductDetails';

const Products = ({apiResponse,setCartItems}) => {
  
  return (
    <div>
       <ProductDetails apiResponse={apiResponse} setCartItems={setCartItems}/>       
    </div>
  )
}

export default Products
