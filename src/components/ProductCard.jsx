import React from 'react';

const ProductCard = (props) => {
  return (
    <div className="product-card">
      <h3 className="product-name">{props.name}</h3>
      <p className="product-price">Price: ${props.price}</p>
      <p className="product-status">Status: {props.status}</p>
    </div>
  );
};

export default ProductCard;