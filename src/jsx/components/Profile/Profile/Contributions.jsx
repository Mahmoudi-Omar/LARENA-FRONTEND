import { Fragment } from "react";
import SocialBlogCard from "./SocailBlogCard";


function Contributions(){
    return(
        <Fragment>
            <div className="card">
                <div className="card-header pb-0 border-0">
                    <div className="clearfix">
                        <h4 className="card-title mb-0">Projects Contributions</h4>
                        <small className="d-block">84 New Tasks & 29 Guides</small>
                    </div>
                    <div className="clearfix ms-auto">
                        <button type="button" className="btn btn-square btn-light btn-sm"><i className="bi bi-grid"></i></button>
                    </div>
                </div>
                <div className="card-body">
                    <SocialBlogCard />
                </div>
                <div className="card-footer border-0 pt-0">
                    <div className="alert alert-primary outline-dashed border-2 py-3 px-3 mb-0 text-dark">
                        <strong className="text-primary">Welcome fresh .NET experts</strong> to develop top-tier modular JSP class scripts for seamless B2B solutions!
                    </div>
                </div>
            </div> 
        </Fragment>
    )
}
export default Contributions;