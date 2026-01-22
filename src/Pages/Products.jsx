import { useEffect } from "react";
import "./Products.css";
import axios from "axios";
import { addProducts } from "../redux/productSlice";
import { useDispatch, useSelector } from "react-redux";

const Products = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product.products);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(
        "https://fakestoreapi.com/products"
      );
      dispatch(addProducts(res.data));
    };

    fetchData();
  }, [dispatch]);

  return (
    <div className="products-page">
      <h2 className="products-title">Products</h2>

      <div className="products-grid">
        {products.length === 0 && <p>Loading products...</p>}

        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />

            <h3 className="product-title">{product.title}</h3>
            <p className="category">{product.category}</p>

            <p className="price">₹ {product.price}</p>

            <p className="rating">
              ⭐ {product.rating.rate} ({product.rating.count})
            </p>

            <button className="btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
