import { Fragment } from "react";
import { IMAGES } from "../../../constant/theme";

const ParticipantsData = [
    {image: IMAGES.smallavatar5, name:'Henry Mason', number:'8'},
    {image: IMAGES.smallavatar6, name:'Isabella Claire', number:'6'},
    {image: IMAGES.smallavatar7, name:'Olivia Wild', number:'7'},
    {image: IMAGES.smallavatar8, name:'Evelyn Hope', number:'5'},
    {image: IMAGES.smallavatar9, name:'William Jasper', number:'3'},    
];

function NewContributorsCard(){
    return(
        <Fragment>
            {ParticipantsData.map((item, index)=>(
                <div className="d-flex align-items-center p-2 bg-action-light rounded" key={index}>
                    <div className="d-inline-block position-relative">
                        <img src={item.image} alt="logo" className="rounded-circle avatar avatar-sm" />
                        <span className="fa fa-circle text-success position-absolute bottom-0 end-0 fs-8"></span>
                    </div>
                    <div className="clearfix ms-3">
                        <h6 className="fs-13 mb-0 fw-semibold">{item.name}</h6>
                        <span className="fs-13">8 Pending & 97 Completed Tasks</span>
                    </div>
                    <div className="clearfix ms-auto">
                        <span className="badge badge-sm light badge-primary">{item.number}</span>
                    </div>
                </div>
            ))}
            <div className="d-flex align-items-center p-2 bg-action-light rounded">
                <div className="d-inline-block position-relative">
                    <div className="avatar avatar-sm bg-info-light text-info rounded-circle d-flex align-items-center justify-content-center">S</div>
                    <span className="fa fa-circle text-success position-absolute bottom-0 end-0 border border-2 border-white rounded-circle fs-8"></span>
                </div>
                <div className="clearfix ms-3">
                    <h6 className="fs-13 mb-0 fw-semibold">Scarlett Elise</h6>
                    <span className="fs-13">8 Pending & 97 Completed Tasks</span>
                </div>
                <div className="clearfix ms-auto">
                    <span className="badge badge-sm light badge-primary">3</span>
                </div>
            </div>
            
        </Fragment>
    )
}
export default NewContributorsCard;