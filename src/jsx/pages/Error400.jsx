import { Link } from "react-router-dom";

const Error400 = () => {
   return (
      <div className="clearfix">
         <div className="container">
            <div className="row justify-content-center h-100 align-items-center">
               <div className="col-xl-6 error-page">                 
                  <div className="error-inner text-center">
                     <div className="ic-error">400</div>
                     <h2 className="error-head"> <i class="fa fa-thumbs-down text-danger"/> Bad Request</h2>
                     <p>Your Request resulted in an error</p>
                     <Link to={"/dashboard"} className="btn btn-primary">Back To Home Page</Link>
                  </div>                  
               </div>
            </div>
         </div>
      </div>
   );
};

export default Error400;
