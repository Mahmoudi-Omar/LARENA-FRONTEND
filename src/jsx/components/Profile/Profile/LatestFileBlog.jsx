import { Fragment } from "react";
import { IMAGES } from "../../../constant/theme";

const fileData = [
    { logo : IMAGES.PdfFile, deadline:'2 days ago', name:'Rober Doe', title:'Project tech requirements' },
    { logo : IMAGES.CssFile, deadline:'Due in 1 day', name:'Neil Owen', title:'Create FureStibe branding logo' },
    { logo : IMAGES.CsvFile, deadline:'Due in 2 day', name:'Olivia Wild', title:'Create FureStibe branding logo' },
    { logo : IMAGES.Mp3File, deadline:'Due in 3 day', name:'Sean Bean', title:'Create FureStibe branding logo' },
];

function LatestFileBlog(){
    return(
        <Fragment>
            {fileData.map((data, index)=>(                
                <div className="d-flex align-items-center py-2" key={index}>
                    <div className="d-flex align-items-center">
                        <div className="me-2">
                            <img src={data.logo} width="32" alt="logo" />
                        </div>
                        <div className="clearfix">
                            <h6 className="fs-13 mb-0 fw-semibold">{data.title}</h6>
                            <span className="small">{data.deadline} <span className="text-primary">{data.name}</span></span>
                        </div>
                    </div>
                    <div className="clearfix ms-auto">
                        <button type="button" className="btn btn-sm btn-light btn-square"><i className="bi bi-grid"></i></button>
                    </div>
                </div>
            ))}            
            
        </Fragment>
    )
}

export default LatestFileBlog;