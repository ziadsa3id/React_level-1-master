import React from "react";
import "./cards.css";

function Cards({ products }) {
  // console.log(products);

  return (
    <>
      {products.map((product) => (
        <div className="container">
          <div className="wrapper">
            <div className="banner-image">
              <img src={product.thumbnail} alt="" />
            </div>
            <h1> {product.title}</h1>
            <p>{product.description}</p>
          </div>
          <div className="price">
            <div className="price-cat">{product.category}</div>
            <div className="price-p">{product.price}$</div>
          </div>
          <div className="button-wrapper">
            <button className="btn outline">DETAILS</button>
            <button className="btn fill">BUY NOW</button>
          </div>
        </div>
      ))}
    </>
  );
}

export default Cards;
