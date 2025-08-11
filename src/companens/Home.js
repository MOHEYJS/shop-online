import React from "react";
import homeImage from "../images/icons/home.jpg";
import Product from "./product";
import "./Home.css";
import productImage2 from "../images/icons/2.png";
import productImage1 from "../images/icons/1.png";
import productImage3 from "../images/icons/3.png";
import productImage4 from "../images/icons/4.png";
import productImage5 from "../images/icons/5.png";
import productImage6 from "../images/icons/6.png";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../src/ThemeContext";

const Home = () => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const products = t("products", { returnObjects: true });

  return (
    <div className="overflow-hidden ">
      <div className="w-100 ">
        <img src={homeImage} alt="image" className="img-fluid w-100 home" />
      </div>
      <div className="container py-4">
        <div className="row g-4">
          <div className="col-md-6 col-lg-4 z-1">
            <Product
              id="p1"
              image={productImage1}
              price={500}
              address={products[0].watch_address}
              title={products[0].watch_title}
              rating={5}
            />
          </div>
          <div className="col-md-6 col-lg-4 z-1">
            <Product
              id="p2"
              image={productImage2}
              price={500}
              address={products[1].watch_address}
              title={products[1].watch_title}
              rating={5}
            />
          </div>
          <div className="col-md-6 col-lg-4 z-1">
            <Product
              id="p3"
              image={productImage3}
              price={500}
              address={products[2].watch_address}
              title={products[2].watch_title}
              rating={5}
            />
          </div>
          <div className="col-md-6 col-lg-4 z-1">
            <Product
              id="p4"
              image={productImage4}
              price={500}
              address={products[3].watch_address}
              title={products[3].watch_title}
              rating={5}
            />
          </div>
          <div className="col-md-6 col-lg-4 z-1z ">
            <Product
              id="p5"
              image={productImage5}
              price={500}
              address={products[4].watch_address}
              title={products[4].watch_title}
              rating={5}
            />
          </div>
          <div className="col-md-6 col-lg-4 z-1">
            <Product
              id="p6"
              image={productImage6}
              price={500}
              address={products[5].watch_address}
              title={products[5].watch_title}
              rating={5}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
