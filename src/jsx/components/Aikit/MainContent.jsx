import { useState } from "react";

const MainContent = (props) => {
    const [showAlert , setShowAlert] =  useState(true);
    return (
        
        <>
            {showAlert && 
                <div className="alert alert-warning alert-alt alert-dismissible fade show">
                    {props.detail}
                    <button type="button" className="btn-close"
                        onClick={()=>setShowAlert(false)}
                    >                        
                    </button>
                </div>                             
            }
            {props.subtitle && <p>{props.subtitle}</p> }
        </>
    );
};

export default MainContent;