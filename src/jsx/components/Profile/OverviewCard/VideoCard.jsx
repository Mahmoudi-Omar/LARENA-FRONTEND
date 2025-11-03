import { Fragment } from "react";
import CardFooterContent from "../Profile/CardFooterContent";
import { IMAGES } from "../../../constant/theme";

function VideoCard(){
    return(
        <Fragment>
            <div className="card">
                <div className="card-body pb-0">
                    <div className="d-flex justify-content-between mb-3">
                        <div className="d-flex align-items-center py-2">
                            <div className="d-inline-block position-relative">
                                <img src={IMAGES.smallavatar7} alt="ava" className="avatar avatar-sm me-2"/>
                            </div>
                            <div className="clearfix ms-2">
                                <h6 className="fs-14 mb-0 fw-semibold">Sophia Jane</h6>
                                <span className="fs-13">Yestarday at 5:30 PM</span>
                            </div>
                        </div>
                        <div className="clearfix ms-auto">
                            <button type="button" className="btn btn-square btn-light btn-sm"><i className="bi bi-grid"/></button>
                        </div>
                    </div>
                    <div className="clearfix mb-2">
                        <iframe className="rounded soundcloud-iframe"                              
                            src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/539018871&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
                            // allow="autoplay; encrypted-media"    
                            // allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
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
export default  VideoCard;