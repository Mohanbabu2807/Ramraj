import React from 'react'
import d1 from './image/d1.png'
import d2 from './image/d2.png'
import d3 from './image/d3.png'
import d4 from './image/d4.png'
import d5 from './image/d5.png'
import d6 from './image/d6.png'
import './Dhotis2.css'
import { Link } from 'react-router-dom'

const Dhotis2 = () => {
    return (
        <div>
            <h3>SILK DHOTIS</h3>
            <section className='col1'>
                <div className="c1" style={{ width: '18rem' }}>
                    <img src={d1} className="card-img-top" alt="Product 1" />
                    <div className="card-body">
                        <h5 className="card-title">Linen Park</h5>
                        <p className="card-text">
                            Mens Pure Linen Shirt Yellow L91
                        </p>
                        <a href="#" className="btn btn-primary">Add to cart</a>
                    </div>
                </div>

                <div className="c2" style={{ width: '18rem' }}>
                    <img src={d2} className="card-img-top" alt="Product 2" />
                    <div className="card-body">
                        <h5 className="card-title">Linen Park</h5>
                        <p className="card-text">
                            Men Pure Linen Green Shirt L34
                        </p>
                        <a href="#" className="btn btn-primary">Add to cart</a>
                    </div>
                </div>
                <div className="c3" style={{ width: '18rem' }}>
                    <img src={d3} className="card-img-top" alt="Product 3" />
                    <div className="card-body">
                        <h5 className="card-title">Linen Park</h5>
                        <p className="card-text">
                            Men Pure Linen White Shirt 5090
                        </p>
                        <a href="#" className="btn btn-primary">Add to cart</a>
                    </div>
                </div>
            </section>

            <section className='col2'>
                <div className="c6" style={{ width: '18rem' }}>
                    <img src={d4} className="card-img-top" alt="Product 1" />
                    <div className="card-body">
                        <h5 className="card-title">Linen Park</h5>
                        <p className="card-text">
                            Mens Pure Linen Shirt Yellow L91
                        </p>
                        <a href="#" className="btn btn-primary">Add to cart</a>
                    </div>
                </div>

                <div className="c5" style={{ width: '18rem' }}>
                    <img src={d5} className="card-img-top" alt="Product 2" />
                    <div className="card-body">
                        <h5 className="card-title">Linen Park</h5>
                        <p className="card-text">
                            Men Pure Linen Green Shirt L34
                        </p>
                        <a href="#" className="btn btn-primary">Add to cart</a>
                    </div>
                </div>
                <div className="c6" style={{ width: '18rem' }}>
                    <img src={d6} className="card-img-top" alt="Product 3" />
                    <div className="card-body">
                        <h5 className="card-title">Linen Park</h5>
                        <p className="card-text">
                            Men Pure Linen White Shirt 5090
                        </p>
                        <a href="#" className="btn btn-primary">Add to cart</a>
                    </div>
                </div>
            </section>
            <section className='col3'>
                <nav aria-label="Page navigation example">
                    <ul class="pagination justify-content-end">
                        <li class="page-item disabled">
                            <a class="page-link" href="#" tabindex="-1" aria-disabled="true">Previous</a>
                        </li>
                       <Link to="/dhotis"> <li class="page-item"><a class="page-link" href="#">1</a></li></Link>
                        <li class="page-item"><a class="page-link" href="#">2</a></li>
                        <li class="page-item"><a class="page-link" href="#">3</a></li>
                        <li class="page-item">
                            <a class="page-link" href="#">Next</a>
                        </li>
                    </ul>
                </nav>
            </section>
        </div>
    )
}

export default Dhotis2