import React from 'react'
import { useLoaderData } from 'react-router-dom'
import ProductCart from '../components/ProductCart'

const Home = () => {


    let products = useLoaderData()
    console.log("products jo home me aa chuke he",products)


  return (
    <div className=" grid grid-cols-5 overflow-y-auto gap-4">
        {products.map((elem, idx) => {
            return <ProductCart key={idx} product={elem} />  
        })}
    </div>
  )
}

export default Home
