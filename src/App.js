import React , {useState,useEffect} from 'react'
import './App.css'

const App = () => {
  const [products,setProducts] = useState([])

  const getProducts = async() => {
    try {
      const response = await fetch('https://fakestoreapi.com/products')
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    getProducts()
  },[])

  return (
    <div>
      <div className='nav-bar'>
        <div className='nav-bar-text'>
          <h2 className='nav-text'> Lorem ipsum dolor </h2>
          <h2 className='nav-text'> Lorem ipsum dolor </h2>
          <h2 className='nav-text'>  Lorem ipsum dolor </h2>
        </div>
        
      </div>
      <div>
        <h1 className='logo-heading'> LOGO </h1>
        <div className='header'>
          <h1 className='header-title'> SHOP </h1>
          <h1 className='header-title'> SKILLS </h1>
          <h1 className='header-title'> STORIES </h1>
          <h1 className='header-title'> ABOUT </h1>
          <h1 className='header-title'> CONTACT US </h1>
        </div>
      </div><hr/>
      <div className='main-text-container'>
      <h1> DISCOVER OUR PRODUCTS </h1>
      <p> Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor. </p><hr/>
      </div>
      <div className='card-3'> 
        <h1 className='items-text'> 3425 Items </h1>
        <p className='hide-text'> HIDE FILTER </p>
        <h1 className='hide-filter-text'> RECOMMENDED </h1>
      </div><hr/>
      <div className='middle-section-container'>
        <div className='middle-section-left-container'>
          <div className='customize-text'>
            <input type='checkbox' id='customize'/>
            <label for='customize' > CUSTOMIZE </label>
          </div><hr/>
          <div>
            <h1 className='filter-heading'> IDEAL FOR </h1>
            <p> All </p>
          </div><hr/>
          <div>
            <h1 className='filter-heading'> OCCASION </h1>
            <p> All </p>
          </div><hr/>
          <div>
            <h1 className='filter-heading'> WORK </h1>
            <p> All </p>
          </div><hr/>
          <div>
            <h1 className='filter-heading'> FABRIC </h1>
            <p> All </p>
          </div><hr/>
          <div>
            <h1 className='filter-heading'> SEGMENT </h1>
            <p> All </p>
          </div><hr/>
          <div>
            <h1 className='filter-heading'> SUITABLE FOR </h1>
            <p> All </p>
          </div><hr/>
          <div>
            <h1 className='filter-heading'> PATTERN </h1>
            <p> All </p>
          </div><hr/>
        </div>
        <div>
          <ul className='product-container'>
            {products.map((product) => (
              <li key={product.id} className='product-item'>
                <img src={product.image} alt={product.title} className='product-image'/>
                <h1 className='product-name'> {product.title} </h1>
                <p className='product-text'> <span className='sign-in-text'> Sign in </span>or Create an account to see pricing </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className='bottom-section'>
      <div className='bottom-top-section'>
          <div>
            <h1 className='heading'> BE THE FIRST TO KNOW </h1>
            <p className='paragraph'> Sign up for updates from metta muse. </p>
            <input type='text' placeholder='Enter your e-mail...' className='email-container'/>
            <button className='subscribe-btn'> Subscribe </button>
          </div>
          <div>
            <h1 className='heading'> CONTACT US </h1>
            <p className='paragraph'> +44 221 133 5360 </p>
            <p className='paragraph'> customercare@mettamuse.com </p>
            <h1 className='heading'> CURRENCY </h1>
            <h2> .USD </h2>
            <p className='paragraph'> Transactions will be completed in Euros and a currency reference is available on hover. </p>
          </div>
      </div><hr/>
      
      <div className='bottom-section-2'>
            <div>
              <h1 className='heading'> metta muse </h1>
              <p className='paragraph'> About Us </p>
              <p className='paragraph'> Stories </p>
              <p className='paragraph'> Artisans </p>
              <p className='paragraph'> Boutiques </p> 
              <p className='paragraph'> Contact Us </p>
              <p className='paragraph'> EU Compliances Docs </p>
            </div>
            <div>
              <h1 className='heading'> QUICK LINKS </h1>
              <p className='paragraph'> Orders & Shipping </p>
              <p className='paragraph'> Join/Login as a Seller </p>
              <p className='paragraph'> Payment & Pricing  </p>
              <p className='paragraph'> Return & Refunds </p> 
              <p className='paragraph'> FAQs </p>
              <p className='paragraph'> Privacy Policy </p>
              <p className='paragraph'> Terms & Conditions </p>
            </div>
            <div>
              <h1 className='heading'> FOLLOW US </h1>
              <h3> metta muse ACCEPTS </h3>
            </div>
      </div>
      <p className='last-text'> Copyright © 2023 mettamuse. All rights reserved. </p>
      </div>
    </div>
  )
}

export default App