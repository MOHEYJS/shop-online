import React from "react";
import { useAuth } from "../context/GlobalState";
import { type } from "@testing-library/user-event/dist/type";
import { useTranslation } from "react-i18next";
import "../App";
const CheckoutProducts = ({ id, title, image, price, rating, hiddenBtn }) => {
  const { t } = useTranslation();
  const navbar = t("navbar", { returnObjects: true });
  const { basket, dispatch } = useAuth();

  const removeFromBasket = () => {
    console.log("Trying to remove ID:", id);
    dispatch({
      type: "REMOVE_FROM_BASKET",
      id: id, // ✅ لازم يكون نفس id اللي جاي من Product/Home
    });
  };

  return (
    <div className="container border rounded p-3 mb-3 d-flex">
      <img
        src={image}
        alt="product"
        className="img-fluid me-3"
        style={{ width: "150px", height: "150px", objectFit: "contain" }}
      />
      <div className="flex-grow-1">
        <h5>{title}</h5>
        <p>
          <small>$</small>
          <strong>{price}</strong>
        </p>
        <div className="mb-2">
          {Array(rating)
            .fill()
            .map((_, i) => (
              <span key={i}>🌟</span>
            ))}
        </div>
        {!hiddenBtn && (
          <button onClick={removeFromBasket} className="btn btn-danger btn-sm">
            {t(navbar[2].Remove_from_basket)}
          </button>
        )}
      </div>
    </div>
  );
};

export default CheckoutProducts;
