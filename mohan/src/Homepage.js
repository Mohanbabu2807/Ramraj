import React from 'react' 
import './Home.css';
import pic1 from './image/pic1.png'
import pic2 from './image/pic2.png'
import pic3 from './image/pic3.png'
import cards1 from './image/cards1.png'
import cards2 from './image/cards2.png'
import cards3 from './image/cards3.png'
import Accessories from './image/Accessories.png'

const Homepage = () => {
  return (
    <div>
      <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src={pic1} class="d-block w-100 h-100" alt="..." />
          </div>
          <div class="carousel-item">
            <img src={pic2} class="d-block w-100 h-100" alt="..." />
          </div>
          <div class="carousel-item">
            <img src={pic3} class="d-block w-100 h-100" alt="..." />
          </div>
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
          <span class="carousel-control-prev-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Previous</span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
          <span class="carousel-control-next-icon" aria-hidden="true"></span>
          <span class="visually-hidden">Next</span>
        </button>
      </div>
      <div className='row1'>
        <h2>OUR PRODUCTS</h2>
      </div>
      <div className='row2'>
        <div className='col11'>
          <img src={cards1} />
        </div>
        <div className='col12'>
          <img src={cards2} />
        </div>
        <div className='col13'>
          <img src={cards3} />
        </div>
      </div>
      <div className='abc'>
        <h2>Accessories</h2>
      <img src={Accessories}/>
      </div>
      <footer>
        <div className='row3'>
          <div className='col4'>
            <p>Ramraj Cotton, established in 1983 is a pioneer in manufacturing of our<br></br> traditional Dhoti. Our products are manufactured using the fine artistry of our<br></br> weavers who produce the most unique and majestic designs that are not<br></br> available anywhere else. We continue to enjoy the support and loyalty of our<br></br> customers due to our long standing commitment towards upholding our<br></br> cherished traditions and values.</p>
          </div>
          <div className='col5'>
            <ul>
              <li>Men</li><br></br>
              <li>Women</li><br></br>
              <li>Boys</li>
            </ul>
          </div>
          <div className='col6'>
            <ul>
              <li>About us</li><br></br>
              <li>Blogs</li><br></br>
              <li>ContactUs</li>
            </ul>
          </div>
          <div className='col4'>
            <ul>
              <li>Privacy Policy</li><br></br>
              <li>Disclaimer</li><br></br>
              <li>Terms&Conditions</li>
            </ul>
          </div>
        </div>

      </footer>

    </div>
  )
}

export default Homepage