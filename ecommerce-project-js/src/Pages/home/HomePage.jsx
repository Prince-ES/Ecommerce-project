import axios from 'axios';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Header } from '../../components/Header'
import { ProductGrid } from './ProductGrid';
import './HomePage.css';


export function HomePage({cart, loadCart}) {

  // fetch('http://localhost:3000/api/products')
  // .then((response)=>{
  //   return response.json()
  //   }).then((data)=>{
  //     console.log(data)
  // })

  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');
  const url = search? `/api/products?search=${search}` : '/api/products';
  console.log(search);

  useEffect(()=>{
    const getHomeData = async()=>{
      const response = await axios.get(url);
      setProducts(response.data);
    }
    getHomeData();
  },[search]);

  

  return (
    <>
      <title>Ecommerce project</title>
      <link rel="icon" type="image/svg+xml" href="home-favicon.png" />

      <Header cart={cart}/>
      <div className="home-page">
        <ProductGrid products={products} loadCart={loadCart}/>
      </div>
    </>
  )
}