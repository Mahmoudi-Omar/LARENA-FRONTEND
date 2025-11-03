import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Tab, Nav, Collapse } from "react-bootstrap";

const formDataLabel = [
  { key: "0", title: "Privacy Policy", id: "12", checked: false },
  { key: "1", title: "Contact Us", id: "13", checked: false },
  { key: "2", title: "Important Information", id: "14", checked: false },
  { key: "3", title: "About Us", id: "15", checked: false },
  
];

const MenusBlog = () => {
  const [open, setOpen] = useState(true);
  const [open2, setOpen2] = useState(true);
  const [checkedInput, setCheckedInput] = useState(false);
  const [openFirst, setOpenFirst] = useState(true);



  function checkBox(ind) {
    setCheckedInput(false);
  }

  return (
    <>
      <div className="card card-collapse">        
        <div className="card-header">
            <h4 className="card-title">Menus</h4>
            <Link to="#" className={`collapse-indicator ${openFirst ? "collapsed" : ""}`} 
              onClick={() => setOpenFirst(!openFirst)}
            >
              <i className="fa fa-angle-down"/>
            </Link>
          </div>
          <Collapse in={openFirst}>            
              <div className="card-body">
                <div className="card card-collapse mb-3 shadow-none">
                 
                  <div className="card-header">
											<h4 className="card-title text-primary">Page</h4>
											<Link to={"#"} className={`collapse-indicator ${open ? "collapse" : "expand"}`}
                        onClick={() => setOpen(!open)}
                      >
												<i className="fa fa-angle-down"/>
											</Link>
									</div>
                  <Collapse in={open}>                    
                      <div className="card-body ItemsCheckboxSec" >
                        <Tab.Container defaultActiveKey="View">
                          <Nav as="ul" className="nav nav-pills nav-pills-sm nav-pills-bg mb-3 gap-2" id="myTab">
                            <Nav.Item as="li" className="nav-item">
                              <Nav.Link as="button" eventKey="View" type="button">View All</Nav.Link>
                            </Nav.Item>
                            <Nav.Item as="li" className="nav-item">
                              <Nav.Link as="button" eventKey="Search" type="button">Search</Nav.Link>
                            </Nav.Item>
                          </Nav>
                          <Tab.Content className="check-wrapper" id="myTabContent">
                            <Tab.Pane eventKey="View">
                              <div className="border rounded p-3 mb-3">
                                {formDataLabel.map((item, ind) => (
                                  <div className="form-check mb-2" key={ind}>
                                    <input className="form-check-input check-input selectinput"
                                      type="checkbox"  id={`flexlabel-${item.id}`} checked={checkedInput ? checkedInput : null}
                                      onClick={checkBox}
                                    />
                                    <label className="form-check-label" htmlFor={`flexlabel-${item.id}`}>
                                      {item.title}
                                    </label>
                                  </div>
                                ))}

                                <div className="d-flex align-items-center flex-wrap mb-3">
                                  <Link to={"#"}  onClick={() => { setCheckedInput(true);}}>Select All</Link>
                                    <span className="mx-2 opacity-50">|</span>
                                  <Link to={"#"} className="text-muted" onClick={() => { setCheckedInput(false);}}> Deselect All</Link>
                                </div>
                              </div>
                            </Tab.Pane>
                            <Tab.Pane eventKey="Search">
                              <div className="border rounded p-3 mb-3">
                                <label htmlFor="exampleFormControlInput1" className="form-label">Search</label>
                                <input type="text" className="form-control solid" id="exampleFormControlInput1" placeholder="Enter Page Name"/>
                              </div>
                            </Tab.Pane>
                            <div className="d-flex align-items-center flex-wrap">
                              <button
                                type="submit"
                                className="btn btn-primary"
                              >
                                Add to Menu
                              </button>
                            </div>
                          </Tab.Content>
                        </Tab.Container>
                      </div>
                    
                  </Collapse>
                </div>
                <div className="card card-collapse shadow-none">                 
                  <div className="card-header">
											<h4 className="card-title text-primary">Links </h4>
											<Link to={"#"} className={`collapse-indicator ${open2 ? "collapsed" : ""}`}
                         onClick={() => setOpen2(!open2)}
                      >
												<i className="fa fa-angle-down"/>
											</Link>
									</div>
                  <Collapse in={open2}>                    
                      <div className="card-body">
                        <div className="row align-items-center">
                            <div className="col-xl-4">
                              <h6 className="form-label">URL</h6>
                            </div>
                            <div className="col-xl-8">
                              <input type="text" className="form-control mb-2" placeholder="" />
                            </div>
                            <div className="col-xl-4">
                              <h6 className="form-label">Link Text</h6>
                            </div>
                            <div className="col-xl-8">
                              <input type="text" className="form-control" placeholder="Menu items" />
                            </div>
                        </div>
                      </div>
                    
                  </Collapse>
                </div>
              </div>            
          </Collapse>
      </div>
    </>
  );
};

export default MenusBlog;
