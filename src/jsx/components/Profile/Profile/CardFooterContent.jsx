import { Fragment } from "react";
import { SVGICON } from "../../../constant/theme";
import { Link } from "react-router-dom";

function CardFooterContent() {
    return (
        <Fragment>
            <div className="clearfix pt-1">
                <Link to={"#"} className="me-3 text-body">
                    <i className="fa-regular fa-image" /> 25
                </Link>
                <Link to={"#"} className="text-body">
                    <i className="fa-regular fa-heart" /> 75
                </Link>
            </div>
            <div className="position-relative border-top mt-3">
                <input type="text" className="form-control border-0 pe-5 shadow-none px-0" placeholder="Reply.." />
                <div className="d-flex position-absolute end-0 top-50 translate-middle-y">
                    <Link to={"#"} className="btn btn-square btn-sm btn-link">
                        {SVGICON.Navigation}
                    </Link>
                    <Link to={"#"} className="btn btn-square btn-sm btn-link">
                        {SVGICON.Attchement}
                    </Link>
                    <Link to={"#"} className="btn btn-square btn-sm btn-link">
                        {SVGICON.Location}
                    </Link>
                </div>
            </div>
        </Fragment>
    )
}
export default CardFooterContent;