import { Fragment } from "react";

import ProfileOverviewCard from "./ProfileOverviewCard";
import PageTitle from "../../layouts/PageTitle";
import { IMAGES } from "../../constant/theme";
import { Link } from "react-router-dom";

const artCardData = [
    {name:'Lawrence', image: IMAGES.smallavatar5,},
    {name:'Sean Bean', image: IMAGES.smallavatar1, text: true, textbg:'info', word:"S"},
    {name:'Alan Johnson', image: IMAGES.smallavatar5},
    {name:'Peter Marcus', image: IMAGES.smallavatar2, text: true, textbg:'purple', word:"E"},
    {name:'Harvey', image: IMAGES.smallavatar5,},
    {name:'Johnson', image: IMAGES.smallavatar6,},
    {name:'Marshall', image: IMAGES.smallavatar3, text: true, textbg:'warning', word:"A"},
    {name:'McDonald', image: IMAGES.smallavatar4, text: true, textbg:'success', word:"C"},
];

function Followers(){
    return(
        <Fragment>
            <PageTitle motherMenu={'Profile'} activeMenu={'Documents'} />
            <div className="container-fluid">
                <div className="card">
                    <ProfileOverviewCard activePage="followers" />   
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        {artCardData.map((item, ind)=>(
                            <div className="col-xxl-3 col-xl-4 col-sm-6" key={ind}>
                                <div className="card">
                                    <div className="card-body text-center p-md-4">
                                        <div className="mx-auto d-inline-block position-relative mb-3">
                                            {item.text && item.text ?
                                                <div className={` avatar rounded-circle avatar-${item.textbg}`}>{item.word}</div>
                                                :
                                                <img src={item.image} alt="avat" className="rounded-circle avatar" />
                                            }
                                            <span className="fa fa-circle bored border-light text-success position-absolute bottom-0 end-0 mb-0 me-1 fs-12"></span>
                                        </div>
                                        <div className="mb-4">
                                            <h4 className="mb-0">
                                                <Link to="#" className="text-black">{item.name}</Link>
                                            </h4>
                                            <p className="mb-0">Art Director at DexignLab.</p>
                                        </div>
                                        <div className="d-flex justify-content-center px-3">
                                            <div className="bg-light rounded px-3 py-2 text-start mx-2 flex-grow-1">
                                                <h6 className="mb-0">$12,500.00</h6>
                                                <span className="small">Avg. Deal</span>
                                            </div>
                                            <div className="bg-light rounded px-3 py-2 text-start mx-2 flex-grow-1">
                                                <h6 className="mb-0">$150,500.00</h6>
                                                <span className="small">Deals</span>
                                            </div>
                                        </div>
                                        <button type="button" className="btn btn-sm btn-light btn-active mt-4">
                                            <span className="active-before"><i className="la la-user me-1"/> Follow</span>
                                            <span className="active-after"><i className="la la-check me-1"/> Following</span>
                                        </button>                                        
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
export default Followers;