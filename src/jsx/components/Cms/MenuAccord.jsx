import { Link } from 'react-router-dom';


const MenuAccordBlog1 = () =>{
    return(        
        <form>
            <div className="row">
                <div className="col-xl-12 mb-3">
                    <label className="form-label">URL</label>
                    <input type="text" className="form-control" placeholder="www.example.com"/>
                </div>
                <div className="col-xl-6 mb-3">
                    <label className="form-label">Navigation Label</label>
                    <input type="text" className="form-control" />
                </div>
                <div className="col-xl-6 mb-3">
                    <label className="form-label">Title Attribute</label>
                    <input type="text" className="form-control" />
                </div>
            </div>
            <div className="d-flex align-items-center">
                <Link to={"#"}>Remove</Link>
                <span className="mx-2 opacity-50">|</span>
                <Link to={"#"} className="text-danger" data-bs-toggle="collapse" href="#ddItem1" role="button" aria-expanded="false" aria-controls="ddItem1">Cancel</Link>
            </div>
        </form>
    )
}

const MenuAccordBlog2 = ({title}) =>{
    return(
        <>            
            <form>
                <div className="row">
                    <div className="col-xl-6 mb-3">
                        <label className="form-label">Navigation Label</label>
                        <input type="text" className="form-control" />
                    </div>
                    <div className="col-xl-6 mb-3">
                        <label className="form-label">Title Attribute</label>
                        <input type="text" className="form-control" />
                    </div>
                    <div className="col-xl-12 mb-3">
                        <input type="text" className="form-control" defaultValue={`${title}`} disabled readOnly />
                    </div>
                </div>
                <div className="d-flex align-items-center">
                    <Link to={"#"}>Remove</Link>
                    <span className="mx-2 opacity-50">|</span>
                    <Link to={"#"} className="text-danger" data-bs-toggle="collapse" href="#ddItem2" role="button" aria-expanded="false" aria-controls="ddItem2">Cancel</Link>
                </div>
            </form>
        </>
    )
}

export {MenuAccordBlog1, MenuAccordBlog2};