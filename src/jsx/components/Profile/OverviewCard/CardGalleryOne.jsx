import { Fragment } from "react";
import LightGallery from 'lightgallery/react';
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';
import { IMAGES, SVGICON } from "../../../constant/theme";
import { Link } from "react-router-dom";
import CardFooterContent from "../Profile/CardFooterContent";

function CardGalleryOne(){
    return(
        <Fragment>
            <div className="card">
                <div className="card-body pb-2">
                    <div className="d-flex justify-content-between mb-3">
                        <div className="d-flex align-items-center">
                            <div className="d-inline-block">
                                <img src={IMAGES.smallavatar2} alt="avat" className="avatar avatar-sm me-2" />
                            </div>
                            <div className="clearfix ms-2">
                                <h6 className="mb-0 fw-semibold">Elijah James</h6>
                                <span className="d-block small">Yestarday at 5:30 PM</span>
                            </div>
                        </div>
                        <div className="clearfix ms-auto">
                            <button type="button" className="btn btn-square btn-light btn-sm"><i className="bi bi-grid" /></button>
                        </div>
                    </div>
                    <LightGallery                        
                        speed={500}
                        plugins={[lgThumbnail, lgZoom]}
                        elementClassNames="gallery-grid rows-3"
                    >                        
                        <Link to={IMAGES.PostFull1} data-exthumbimage={IMAGES.PostFull1} data-src={IMAGES.PostFull1} className="grid-item colspan-3 rowspan-2">
                            <img src={IMAGES.PostFull1} alt="fullpost" />
                        </Link>
                        <Link to={IMAGES.PostImg2} data-exthumbimage={IMAGES.PostImg2}data-src={IMAGES.PostImg2} className="grid-item">
                            <img src={IMAGES.PostImg2} alt="post2"/>
                        </Link>
                        <Link to={IMAGES.PostImg1} data-exthumbimage={IMAGES.PostImg1}data-src={IMAGES.PostImg1} className="grid-item">
                            <img src={IMAGES.PostImg1} alt="post1"/>
                        </Link>
                        <Link to={IMAGES.PostImg3} data-exthumbimage={IMAGES.PostImg3} data-src={IMAGES.PostImg3} className="grid-item gallery-more" data-more="+06">
                            <img src={IMAGES.PostImg3} alt="post3"/>
                        </Link>                        
                    </LightGallery>
                    <div className="clearfix">
                        <p className="fs-14 mb-2">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
                    </div>
                   <CardFooterContent />
                </div>
            </div>
        </Fragment>
    )
}
export default CardGalleryOne;