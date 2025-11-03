import { Fragment } from "react";
import PageTitle from "../../layouts/PageTitle";
import AccountDefaultCard from "./Account/AccountDefaultCard";
import ActivityBlog from "../Profile/Profile/ActivityBlog";
import DraggableBlog from "../Profile/Profile/DragabbleBlog";
import TabActivityData from "../Profile/Profile/TabActivityData";
import { Nav, Tab } from "react-bootstrap";
import { Link } from "react-router-dom";



function AccountActivity(){
    return(
        <Fragment>
            <PageTitle activeMenu={'Activity'} motherMenu={'Dashboard'} />
            <div className="container-fluid">
                <div className="card">
                    <AccountDefaultCard activePage={'activity'} />
                </div>
                <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        <div className="col-xxl-4 col-xl-4">
                            <div className="row sticky-top sticky-top-80 z-0">
                                <div className="col-lg-12">
                                    <div className="card">
                                        <div className="card-header">
                                            <h4 className="card-title">My To Do Items</h4>
                                            <div  className="clearfix">
                                                <Link to={"#"} className="text-primary me-2">View All</Link>
                                                <Link to={"#"} className="text-black"> + Add To Do</Link>
                                            </div>
                                        </div>
                                        <div className="card-body px-0 pt-0">
                                            <div className="list-group list-group-flush ic-draggable dropzoneContainer ic-scroll height440">                                               
                                                <DraggableBlog />
                                                                                               
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-12">
                                    <ActivityBlog />
                                </div>
                                
                            </div>
                        </div>
                        <div className="col-xxl-8 col-xl-8">
                            <div className="card">
                                <Tab.Container defaultActiveKey={'Week'}>
                                    <div className="card-header py-3 flex-wrap gap-2">
                                        <h4 className="card-title mb-0">10 March 2025</h4>
                                        <Nav as="ul" className="nav nav-pills nav-pills-sm nav-pills-bg gap-2" id="myTab">
                                            <Nav.Item as="li" className="nav-item ms-1">
                                                <Nav.Link as="button" className="nav-link"  eventKey={'Week'}>Week</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item as="li" className="nav-item ms-1">
                                                <Nav.Link as="button" className="nav-link" eventKey={'Month'}>Month</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item as="li" className="nav-item ms-1">
                                                <Nav.Link as="button" className="nav-link" eventKey={'Year'} >Year</Nav.Link>
                                            </Nav.Item>
                                            <Nav.Item as="li" className="nav-item ms-1">
                                                <Nav.Link as="button" className="nav-link" eventKey={'All'} >All</Nav.Link>
                                            </Nav.Item>
                                        </Nav>
                                    </div>
                                    <div className="card-body">
                                        <Tab.Content>
                                            <Tab.Pane eventKey="Week">
                                                <TabActivityData />
                                            </Tab.Pane>
                                            <Tab.Pane eventKey="Month">
                                                <TabActivityData />
                                            </Tab.Pane>
                                            <Tab.Pane eventKey="Year">
                                                <TabActivityData />
                                            </Tab.Pane>
                                            <Tab.Pane eventKey="All">
                                                <TabActivityData />
                                            </Tab.Pane>
                                        </Tab.Content>
                                    </div>
                                </Tab.Container>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
export default AccountActivity;