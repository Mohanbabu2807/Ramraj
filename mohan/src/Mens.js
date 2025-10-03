import React from 'react';
import './Men.css';
import product1 from './image/product1.png';
import product2 from './image/product2.png';
import product3 from './image/product3.png';
import product4 from './image/product4.png';
import product5 from './image/product5.png';
import product6 from './image/product6.png';
import product7 from './image/product7.png';
import product8 from './image/product8.png';
import product9 from './image/product9.png';
import Addtocart from './mapping/Addtocart';
import { useDispatch,useSelector } from 'react-redux';
import { addToCart,removeFromCart} from './store/Cartslice';

const Mens = () => {
   const cartProducts=useSelector((state)=>state.cart.cartItems)
    const dispatch=useDispatch();
    const addCart=(item)=>{
        dispatch(addToCart(item))
    }
    const deleteCart=(item)=>{
        dispatch(removeFromCart(item))
    }

  return (
    <div>
      <h3>MENS PRODUCTS</h3>
      <section className='col7'>
        {  Addtocart.map((product1) => (
            <div class="col-lg-4">
          <div className="c1" key={product1.id}>
            <img src={product1.img} className="card-img-top" alt="Product 1" />
            <div className="card-body">
              <h5 className="card-title">{product1.title}</h5>
            </div>
            <p className="card-text">{product1.price}
            </p>
            <a href="#" className="btn btn-primary">

            {cartProducts.find(Items=>Items.id===product1.id)?(
                                <button onClick={()=>{deleteCart(product1)}}>Remove from Cart</button>)
                                :
                                  (<button onClick={()=>{addCart(product1)}}>Add to Cart</button>)}</a>

          </div>
          </div>

        ))
      
      }
  



        {/* <div className="c2" style={{ width: '18rem' }}>
          <img src={product2} className="card-img-top" alt="Product 2" />
          <div className="card-body">
            <h5 className="card-title">Linen Park</h5>
            <p className="card-text">
              Men Pure Linen Green Shirt L34
            </p>
            <a href="#" className="btn btn-primary">Add to cart</a>
          </div>
        </div>
        <div className="c3" style={{ width: '18rem' }}>
          <img src={product3} className="card-img-top" alt="Product 3" />
          <div className="card-body">
            <h5 className="card-title">Linen Park</h5>
            <p className="card-text">
              Men Pure Linen White Shirt 5090
            </p>
            <a href="#" className="btn btn-primary">Add to cart</a>
          </div>
        </div> */}
      </section>
      {/* <section className='col8'>
        <div className="c4" style={{ width: '18rem' }}>
          <img src={product4} className="card-img-top" alt="Product 1" />
          <div className="card-body">
            <h5 className="card-title">Linen Park</h5>
            <p className="card-text">
              Mens Pure Linen Shirt Yellow L91
            </p>
            <a href="#" className="btn btn-primary">Add to cart</a>
          </div>
        </div>

        <div className="c5" style={{ width: '18rem' }}>
          <img src={product5} className="card-img-top" alt="Product 2" />
          <div className="card-body">
            <h5 className="card-title">Linen Park</h5>
            <p className="card-text">
              Men Pure Linen Green Shirt L34
            </p>
            <a href="#" className="btn btn-primary">Add to cart</a>
          </div>
        </div>
        <div className="c6" style={{ width: '18rem' }}>
          <img src={product6} className="card-img-top" alt="Product 3" />
          <div className="card-body">
            <h5 className="card-title">Linen Park</h5>
            <p className="card-text">
              Men Pure Linen White Shirt 5090
            </p>
            <a href="#" className="btn btn-primary">Add to cart</a>
          </div>
        </div>
      </section>

      <section className='col9'>
        <div className="c7" style={{ width: '18rem' }}>
          <img src={product7} className="card-img-top" alt="Product 1" />
          <div className="card-body">
            <h5 className="card-title">Linen Park</h5>
            <p className="card-text">
              Mens Pure Linen Shirt Yellow L91
            </p>
            <a href="#" className="btn btn-primary">Add to cart</a>
          </div>
        </div>

        <div className="c8" style={{ width: '18rem' }}>
          <img src={product8} className="card-img-top" alt="Product 2" />
          <div className="card-body">
            <h5 className="card-title">Linen Park</h5>
            <p className="card-text">
              Men Pure Linen Green Shirt L34
            </p>
            <a href="#" className="btn btn-primary">Add to cart</a>
          </div>
        </div>
        <div className="c9" style={{ width: '18rem' }}>
          <img src={product9} className="card-img-top" alt="Product 3" />
          <div className="card-body">
            <h5 className="card-title">Linen Park</h5>
            <p className="card-text">
              Men Pure Linen White Shirt 5090
            </p>
            <a href="#" className="btn btn-primary">Add to cart</a>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Mens;
