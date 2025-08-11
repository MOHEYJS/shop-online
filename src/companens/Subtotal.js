import React from 'react'
import CurrencyFormat from 'react-currency-format';
import { useAuth } from '../context/GlobalState';
import { getBasketTotal } from '../context/AppRedStat';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';


const Subtotal = () => {
  const { t } = useTranslation();
  const navbar = t("navbar", { returnObjects: true });
    const { basket } = useAuth();
    const navigate = useNavigate();
    return (
      <div className="container my-4">
        <div className="border rounded p-3 ">
          <div className="Subtotal">
            <CurrencyFormat
              renderText={(value) => (
                <>
                  <p>
                    Subtotal ({basket.length} items): <strong>{value}</strong>
                  </p>
                </>
              )}
              decimalScale={2}
              value={getBasketTotal(basket)}
              displayType={"text"}
              thousandSeparator={true}
              prefix={"$"}
            />
            <button
              onClick={() => navigate("/Pyment")}
              className="btn btn-success w-100 mt-3">
              {t(navbar[2].checkout)}
            </button>
          </div>
        </div>
      </div>
    );
}

export default Subtotal
 