import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./ProductPage.css";
import Buttons from "../../shared/Buttons/Buttons";
import { getItem } from "../../api/catalog";
import { useCart } from "../../context/CartContext";
import toast from "react-hot-toast";
import Recommendations from "./Recommendations";
import ErrorState from "../../shared/Pages/ErrorState";
import { errorMessage } from "../../utils/errorMessage";
import "../../shared/Cards/SkeletonCard.css";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, addItem } = useCart();
  const [item, setItem] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    getItem(id)
      .then((product) => {
        setItem(product);
        setSelectedSize(
          product.sizes.find((size) => size.stockAvailable > 0)?.size ?? null,
        );
      })
      .catch((requestError) =>
        setError(errorMessage(requestError, "Unable to load this product.")),
      );
  }, [id]);

  if (error) {
    return <ErrorState title="We couldn't load this shoe" message={error} />;
  }
  if (!item) {
    return (
      <div className="pp-skeleton" role="status">
        <div className="skeleton" />
        <div className="skeleton" />
      </div>
    );
  }

  const inStock = item.sizes.some((size) => size.stockAvailable > 0);
  const selectedStock =
    item.sizes.find((size) => size.size === selectedSize)?.stockAvailable ?? 0;
  const alreadyInCart = items.some(
    (cartItem) => cartItem.id === item.id && cartItem.size === selectedSize,
  );
  const addToCart = () => {
    if (selectedSize) {
      addItem(item, selectedSize, quantity);
      toast.success(`${item.name} (Size ${selectedSize}) added to cart`);
    }
  };

  return (
    <div className="cntr">
      <div className="title">Home</div>
      <div className="product-page-container">
        <div className="main-image">
          <img src={item.imageUrl} alt={item.name} className="image" />
        </div>

        <div className="description-box">
          <div className="shoe-title">{item.name}</div>
          <div className={`instock-pill ${inStock ? "" : "out"}`}>
            {inStock ? "In stock" : "Out of stock"}
          </div>
          <div className="price">
            Ksh {Number(item.price).toLocaleString("en-KE")}
          </div>
          <div className="description-story">
            {item.description || "No description available for this product."}
          </div>

          <div className="others">
            <div className="size-toggles">
              <p>sizes:</p>
              <Buttons
                sizes={item.sizes}
                selectedSize={selectedSize}
                onSelectSize={(size) => {
                  setSelectedSize(size);
                  setQuantity((current) =>
                    Math.min(
                      current,
                      item.sizes.find((itemSize) => itemSize.size === size)
                        ?.stockAvailable ?? 1,
                    ),
                  );
                }}
              />
            </div>
            <div className="pay-buttons">
              <div className="quantity-selector">
                <button
                  className="qty-btn"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                >
                  −
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  className="qty-btn"
                  disabled={quantity >= selectedStock}
                  onClick={() => setQuantity((current) => current + 1)}
                >
                  +
                </button>
              </div>
              <button
                className={`add-cart-btn ${alreadyInCart ? "in-cart" : ""}`}
                disabled={!selectedSize}
                onClick={addToCart}
              >
                {alreadyInCart ? "Already  In cart" : "+ Add to cart"}
              </button>
              <button
                className="buy-now-btn"
                disabled={!selectedSize}
                onClick={() => {
                  addToCart();
                  navigate("/cart");
                }}
              >
                Buy now
              </button>
            </div>
          </div>
        </div>
      </div>
      <Recommendations item={item} />
    </div>
  );
};

export default ProductPage;
