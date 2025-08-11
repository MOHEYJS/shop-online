import React from "react";
import starIcon from "../images/icons/star.png";
import "../companens/Home.css";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../src/ThemeContext";
import { useAuth } from "../context/GlobalState";

const Product = ({ title, price, image, rating, address, id }) => {
  const { dispatch } = useAuth();

  const addToBasket = () => {
    dispatch({
      type: "ADD_TO_BASKET",
      item: {
        id: id, // ✅ خلي id ثابت اللي جاي من Home.js
        img: image,
        title: title,
        price: price,
        rating: rating,
        address: address,
      },
    });
  };

  const { theme } = useTheme();
  const { t } = useTranslation();

  return (
    <div
      key={id}
      className={`card h-100 text-center p-2 ${
        theme === "dark" ? "bg-dark text-white" : "bg-light text-dark"
      }`}>
      <div className="card-body">
        <small>{id}</small>
        <h5 className="card-title">{address}</h5>
        <p className="card-text">{title}</p>
        <div className="d-flex justify-content-center align-items-center gap-1 mb-2">
          <small>$</small>
          <strong>{price}</strong>
        </div>
        <div>
          {Array(rating)
            .fill()
            .map((_, i) => (
              <img key={i} src={starIcon} alt="Star" />
            ))}
        </div>
        <img src={image} alt="Product" className="img" />
      </div>
      <button onClick={addToBasket} className="btn bg-success mt-2">
        {t("addToCart")}
      </button>
    </div>
  );
};

export default Product;
