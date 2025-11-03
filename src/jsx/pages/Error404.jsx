import { Link } from "react-router-dom";

const Error404 = () => {
   return (
      <section className="clearfix">
         <div className="container">
            <div className="row justify-content-center h-100 align-items-center">
               <div className="col-xl-6 error-page">
                  <div className="error-inner text-center">
                     <div className="ic-error">404</div>
                     <h4 className="error-head"><i className="fa fa-exclamation-triangle text-warning"/> The page you were looking for is not found!</h4>
                     <p>You may have mistyped the address or the page may have moved.</p>
                     <Link to={"/dashboard"} className="btn btn-primary">Back To Home Page</Link>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};
export default Error404;