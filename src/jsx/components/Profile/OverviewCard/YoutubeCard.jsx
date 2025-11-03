import { Fragment } from "react";
import { IMAGES } from "../../../constant/theme";
import CardFooterContent from "../Profile/CardFooterContent";

function YoutubeCard(){
    return(
        <Fragment>
            <div className="card">
                <div className="card-body pb-2">
                    <div className="d-flex justify-content-between mb-3">
                        <div className="d-flex align-items-center py-2">
                            <div className="d-inline-block position-relative">
                                <img src={IMAGES.smallavatar9} alt="avat" className="avatar avatar-sm me-2"/>
                            </div>
                            <div className="clearfix ms-2">
                                <h6 className="fs-14 mb-0 fw-semibold">Evelyn Hope</h6>
                                <span className="fs-13">Yestarday at 5:30 PM</span>
                            </div>
                        </div>
                        <div className="clearfix ms-auto">
                            <button type="button" className="btn btn-square btn-light btn-sm"><i className="bi bi-grid"/></button>
                        </div>
                    </div>
                    <div className="clearfix mb-2">
                        <iframe className="rounded video-iframe"  src="https://www.youtube.com/embed/pyRjzvdOSHk" 
                            // allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"                             
                            allowFullScreen
                        />
                        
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
export default YoutubeCard;