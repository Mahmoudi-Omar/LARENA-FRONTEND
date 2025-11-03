import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import Select from 'react-select';
import Collapse from 'react-bootstrap/Collapse';
import MenusBlog from './MenusBlog';
import MenusBlog2 from './MenusBlog2';
import PageTitle from '../../layouts/PageTitle';

const options = [
    { value: '1', label: 'India' },
    { value: '2', label: 'Information' },
    { value: '3', label: 'New Menu' },
    { value: '4', label: 'Page Menu' }
]

const Menu = () =>{
    const [open, setOpen] = useState(true);

    return(
        <>
            <PageTitle  activeMenu="Menus" motherMenu="Dashboard" />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-xl-12">                   
                        <div className="card card-collapse">                           
                            <div className="card-header">
								<h4 className="card-title"><i className="fa-sharp fa-solid fa-filter text-primary me-1"/>Menus</h4>
								<Link to={"#"} className={`collapse-indicator ${open ? 'collapsed' : '' }`} 
                                    onClick={() => setOpen(!open)}
                                >
									<i className="fa fa-angle-down" />
								</Link>
							</div>
                            <Collapse in={open}>                                
                                <div className="card-body">
                                    <div className="row align-items-center pt-md-2">
                                        <div className="col-xxl-3">
                                            <label className="form-label">Select a menu to edit: <span className="text-danger">*</span></label>
                                        </div>
                                        <div className="col-xxl-5 col-xl-8 mb-3 Cms-selecter">
                                            <Select 
                                                isSearchable = {false}
                                                options={options} className="custom-react-select"
                                            />
                                        </div>
                                        <div className="col-xxl-4 col-xl-4 mb-1 mb-xl-3">
                                            <Link to={"#"} className="btn btn-primary">Select</Link>
                                            <span className="mx-2">or</span>
                                            <Link to={"#"} className="btn btn-primary light">create new menu</Link>
                                        </div>
                                    </div>
                                </div>                               
                            </Collapse>
                        </div>
                    </div>
                    <div className="col-xl-4">
                        <MenusBlog />
                    </div>  
                    <div className="col-xl-8">
                        <MenusBlog2 />
                    </div>                      
                    
                </div>    
            </div>
        </>
    )
}
export default Menu;