import { Link } from "react-router-dom";

const Products = ({ product: { previewImg, title, rating, price } }) => {
  return (
    <div className="col-xxl-3 col-xl-3 col-lg-4 col-sm-6">
      <div className="card">
        <div className="card-body p-2">
          <div className="mb-2">
            <img className="img-fluid rounded" src={previewImg} alt="card-shop" />
          </div>
          <div className="text-center py-2">
            <h3 className="mb-1 fs-5 fw-semibold">
              <Link to="/ecom-product-detail">{title}</Link>
            </h3>
            {rating}            
            <span className="fs-5 text-primary fw-semibold">${price}</span>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Products;
