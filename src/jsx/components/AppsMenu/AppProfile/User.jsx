import {useRef} from 'react';
import {Link} from 'react-router-dom';
import {Tab, Nav} from 'react-bootstrap';
import { SVGICON } from '../../../constant/theme';
import GridTab from './GridTab';
import EmployeeOffcanvas from '../../../constant/EmployeeOffcanvas';
import ListTab from './ListTab';
import PageTitle from '../../../layouts/PageTitle';

const User = () => {
    const userdata = useRef();
    return (
        <>            
            <PageTitle activeMenu={"User"} motherMenu={"Dashboard"} />
            <div className="container-fluid">				
                <Tab.Container defaultActiveKey={'Grid'} >
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <h4 className="mb-0">Users</h4>
                        <div className="d-flex align-items-center">
                            <Nav as="ul" className="nav nav-pills nav-pills-square-sm gap-2" id="pills-tab">
                                <Nav.Item as="li" className="nav-item" role="presentation">
                                    <Nav.Link as="button" className="nav-link" eventKey={'List'}>
                                        {SVGICON.List}
                                    </Nav.Link>
                                </Nav.Item>
                                <Nav.Item as="li" className="nav-item" >
                                    <Nav.Link as="button" className="nav-link" eventKey={'Grid'}>
                                        {SVGICON.GridDots}										
                                    </Nav.Link>
                                </Nav.Item>
                            </Nav>
                            <Link to="#" className="btn btn-primary btn-sm ms-2"
                                onClick={()=>userdata.current.showEmployeModal()}
                            >+ Add User
                            </Link>
                        </div>
                    </div>                    
                    <Tab.Content>
                        <Tab.Pane  eventKey={'Grid'}>                                
                            <GridTab />
                        </Tab.Pane>
                        <Tab.Pane eventKey={'List'}>
                            <ListTab />
                        </Tab.Pane>
                    </Tab.Content>                    
                </Tab.Container>
            </div>            
            <EmployeeOffcanvas 
                ref={userdata}
                Title="Add User"
            />         
        </>
    );
};

export default User;