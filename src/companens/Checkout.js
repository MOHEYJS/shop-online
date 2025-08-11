import { useAuth } from "../context/GlobalState";
import addCheckout from "../images/icons/checkoutAd.jpg";
import CheckoutProducts from "./CheckoutProducts";
import Subtotal from "./Subtotal";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useTheme } from "../../src/ThemeContext";
import shortid from "shortid";

const Checkout = () => {
  const { theme, toggleTheme } = useTheme();
  useEffect(() => {
    document.body.className =
      theme === "dark" ? "bg-dark text-white" : "bg-light text-dark";
  }, [theme]);

  const { t, i18n } = useTranslation();
  const navbar = t("navbar", { returnObjects: true });
  const products = t("products", { returnObjects: true });

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    document.documentElement.setAttribute("dir", lng === "ar" ? "rtl" : "ltr");
    localStorage.setItem("lang", lng);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "en";
    i18n.changeLanguage(savedLang);
    document.documentElement.setAttribute(
      "dir",
      savedLang === "ar" ? "rtl" : "ltr"
    );
  }, []);
  const { user, basket } = useAuth();
  console.log(basket, "basket");

  return (
    <div className="container my-4">
      <div className="row">
        <div className="col-md-12">
          <img src={addCheckout} className="img-fluid mb-3" alt="ad" />

          <h3>
            {navbar[0].hello}{" "}
            <span className="text-primary">{user?.email}</span>
          </h3>

          <h2 className="mb-4"> {t(navbar[2].Cart)}</h2>

          {basket.map((item) => (
            <CheckoutProducts
              key={item.id}
              id={item.id} // ← نمرر id العادي
              image={item.img}
              price={item.price}
              title={item.title }
              rating={item.rating}
            />
          ))}
        </div>
      </div>

      <div className="checkout-right">
        <Subtotal />
      </div>
    </div>
  );
  
};

export default Checkout;
