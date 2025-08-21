import React from 'react'
import axios from "axios";
import { useEffect, useState } from "react";


const Product = () => {
  const [productData, setProductData] = useState([]);
  const fetchProductData = async () => {
    const result = await axios.get("https://fooapi.com/api/products");
    setProductData(result.data.data);
    console.log(result.data.data);
  };

  useEffect(() => {
    fetchProductData();
  }, []);


  return (
    <>
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
          {productData.map((data, ind) => {
            console.log(data);
            return (
              <div className="col" key={ind}>
                <div className="card shadow-sm">
                  <div className="card-body">
                    <h2>{data.title}</h2>
                    <p className="card-text">{data.description}</p>
                    <h6>Brand: {data.brand}</h6>
                    <h6>Category: {data.category}</h6>
                    <h6>Stock: {data.stock}</h6>
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="btn-group">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                        >
                          Buy {data.price} $
                        </button>
                      </div>
                      <small className="text-body-secondary">
                        Rating ({data.rating})
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  )
}

export default Product;
