import { Link } from "react-router-dom";

const Error403 = () => {
   return (
      <section className="clearfix">
         <div className="container">
            <div className="row justify-content-center h-100 align-items-center">
               <div className="col-xl-6 error-page">
                  <div className="error-inner text-center">
                     <div className="ic-error">403</div>
                     <h4 className="error-head">
                        <i className="fa fa-times-circle text-danger" /> Forbidden Error!
                     </h4>
                     <p>You do not have permission to view this resource.</p>
                     <Link to={"/dashboard"} className="btn btn-primary">Back To Home Page</Link>
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Error403;
