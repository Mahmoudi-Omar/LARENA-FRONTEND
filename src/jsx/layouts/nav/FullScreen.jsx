import { Fragment, useState } from "react"
import { Link } from "react-router-dom";

const FullScreen = () =>{
    const [fullScreen, setFullScreen] = useState(false);
    const onFullScreen = () => {
        let elem = document.documentElement;
        setFullScreen(elem ? true : false);
    
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        }
    };
    const offFullScreen = () => {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
        /* Safari */
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
        /* IE11 */
            document.msExitFullscreen();
        }
        setFullScreen(false);
    };
    return(
        <Fragment>
            {fullScreen ? (
                <Link to={"#"} className="nav-link ic-fullscreen" aria-label="Fullscreen" onClick={() => offFullScreen()}>                    
                    <i id="icon-full" className="fi fi-rr-expand" />
                </Link>
            )
            :
            (
                <Link to={"#"} className="nav-link ic-fullscreen" aria-label="Fullscreen"
                    onClick={() => onFullScreen()}
                >
                    <i id="icon-minimize" className="fi fi-rr-compress" />
                    <i id="icon-full" className="fi fi-rr-expand" />
                </Link>
            )}
        </Fragment>
    )
}
export default FullScreen;