import { Fragment, useReducer } from "react";
import { Link } from "react-router-dom";
import { Modal } from "react-bootstrap";

import PageTitle from "../../../../layouts/PageTitle";

// images
import { IMAGES } from "../../../../constant/theme";

const productListBlog = [
  {image: IMAGES.Product2, title:"Sleeveless Jumpsuit", price:'320'},
  {image: IMAGES.Product3, title:"Spaghetti Strap Summer Dress", price:'430'},
  {image: IMAGES.Product4, title:"Black Cocktail Dress", price:'140'},
  {image: IMAGES.Product5, title:"White Long Sleeves Dress", price:'220'},
  {image: IMAGES.Product6, title:"Off Shoulder Sheath Dress", price:'450'},
  {image: IMAGES.Product7, title:"Boat Neckline Pleated Skirt", price:'600'},
];

const init = false;
const reducer = (state, action) =>{
	if(action.type==='reviewModal'){
		return { ...state, reviewModal: !state.reviewModal}
	}
	return state;
}

const ProductList = () => {
  const [state, dispatch] = useReducer(reducer ,init);	  
  return (
    <Fragment>
      <PageTitle activeMenu="Product List" motherMenu="Dashboard" />
        <div className="container-fluid mh-auto">
          <div className="row">
             {productListBlog.map((item, index)=>(            
                <div className="col-xl-6" key={index}>
                  <div className="card">
                    <div className="card-body p-2">
                      <div className="row gx-2">
                        <div className="col-xxl-5 col-sm-5">                          
                            <img className="img-fluid rounded" src={item.image} alt="" />                          
                        </div>
                        <div className="ccol-xxl-7 col-sm-7 p-2 p-sm-3">
                          <h3 className="mb-2 fs-5 fw-semibold">
                              <Link to="/ecom-product-detail"> {item.title}</Link>
                          </h3>
                          <div className="mb-3">
                            <ul className="d-flex align-items-start gap-1 mb-1">
                              <li><i className="fa fa-star text-orange" /></li>
                              <li><i className="fa fa-star text-orange" /></li>
                              <li><i className="fa fa-star text-orange" /></li>
                              <li><i className="fa-solid fa-star-half-stroke text-orange" /></li>
                              <li><i className="fa-solid fa-star-half-stroke text-orange" /></li>
                            </ul>
                            <div className="d-flex align-items-center justify-content-between gap-2">
                              <div className="clearfix d-flex flex-wrap">
                                  <span>(34 reviews) / </span>
                                  <Link className="text-decoration-underline" 
                                    to={"#"} 
                                    onClick={() => dispatch({type:'reviewModal'})}
                                  >
                                      Write a review?
                                  </Link>
                              </div>
                              <span className="fs-5 text-primary fw-semibold">${item.price}.00</span>
                            </div>
                          </div>
                          <ul className="small mb-3">
                            <li className="mb-1">
                              <span className="fw-medium text-dark me-1">Availability:</span> In Stock <i className="fa fa-check-circle text-success"></i>
                            </li>
                            <li className="mb-1">
                              <span className="fw-medium text-dark me-1">Product Code:</span> 0405689
                            </li>
                            <li className="mb-1">
                              <span className="fw-medium text-dark me-1">Brand:</span> Lee
                            </li>
                          </ul>
                          <p className="mb-0">There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some injected words.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}            
            {/* review */}
            <Modal show={state.reviewModal} onHide={() => dispatch({type:'reviewModal'})} centered>
              <>
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Review</h5>
                    <button
                      type="button"
                      className="btn-close"
                      data-dismiss="modal"
                      onClick={() => dispatch({type:'reviewModal'})}
                    >
                    </button>
                  </div>
                  <div className="modal-body">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();                        
                          dispatch({type:'reviewModal'})
                      }}
                    >
                      <div className="text-center mb-4">
                        <img
                          className="img-fluid rounded"
                          width={78}
                          src={IMAGES.Avatar}
                          alt="DexignZone"
                        />
                      </div>
                      <div className="form-group">
                        <div className="rating-widget mb-4 text-center">
                          {/* Rating Stars Box */}
                          <div className="rating-stars">
                            <ul
                              id="stars"
                              className="d-flex justify-content-center align-items-center"
                            >	
                            <li>
                              <i className="fa fa-star me-1" />
                            </li>{" "}
                            <li>
                              <i className="fa fa-star me-1" />
                            </li>{" "}
                            <li>
                              <i className="fa fa-star me-1" />
                            </li>{" "}
                            <li>
                              <i className="fa fa-star me-1" />
                            </li>{" "}
                            <li>
                              <i className="fa fa-star" />
                            </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="form-group mb-3">
                        <textarea
                          className="form-control"
                          placeholder="Comment"
                          rows={5}
                          defaultValue={""}
                        />
                      </div>
                      <button className="btn btn-success w-100">RATE</button>
                    </form>
                  </div>
                </div>
              </>
            </Modal>
          </div>
        </div>
    </Fragment>
  );
};

export default ProductList;
