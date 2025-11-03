import { Fragment } from "react";
import CardFooterContent from "../Profile/CardFooterContent";

function CardOne({Image, Title}){
    return(
        <Fragment>
            <div className="card">
                <div className="card-body pb-2">
                    <div className="d-flex justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                            <div className="d-inline-block">
                                <img src={Image} alt="avat" className="avatar avatar-sm me-2" />
                            </div>
                            <div className="clearfix ms-2">
                                <h6 className="mb-0 fw-semibold">{Title}</h6>
                                <span className="d-block small">Yestarday at 4:30 PM</span>
                            </div>
                        </div>
                        <div className="clearfix ms-auto">
                            <button type="button" className="btn btn-square btn-light btn-sm"><i className="bi bi-grid"></i></button>
                        </div>
                    </div>
                    <div className="clearfix">
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                    </div>
                    <CardFooterContent />
                </div>
            </div>
        </Fragment>
    )
}
export default CardOne;