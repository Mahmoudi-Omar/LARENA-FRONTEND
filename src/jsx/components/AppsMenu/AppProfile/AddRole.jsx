import { Link } from 'react-router-dom';
import PageTitle from '../../../layouts/PageTitle';

const rightCheckBlog = [
    {title: 'Create new job and stage',  addchecked: false, editchecked:true, deletechecked:true},
	{title: 'Edit job and stage', addchecked: true, editchecked: false, deletechecked: false },
	{title: 'Achive jobs', addchecked: true, editchecked: true, deletechecked: true},
	{title: 'Edit job and stage', addchecked: false, editchecked: true, deletechecked: true },
	// {title: 'Change jobs status', addchecked: true, editchecked: true, deletechecked: false },
];

const AddRole = () => {
    return (
        <>
            <PageTitle motherMenu={'Dashboard'} activeMenu={'Add Roles'} />
            <div className="container">
				<div className="row">
					<h4 className="mb-3">Account Setting</h4>
					<div className="col-xl-3">
						<div className="row">
							<div className="col-xl-12">
								<div className="card">
									<div className="card-header">
										<h4 className="card-title">Personal</h4>
									</div>
									<div className="card-body px-0 py-2">
										<div className="list-group">
											<Link to={"#"} className="list-group-item list-group-item-action border-0">
												<i className="fa-solid fa-user text-primary me-2"></i> Profile
											</Link>
											<Link to={"#"} className="list-group-item list-group-item-action border-0">
												<i className="fa-solid fa-lock text-primary me-2"></i> Password
											</Link>
											<Link to={"#"} className="list-group-item list-group-item-action border-0">
												<i className="fa-solid fa-calendar-days text-primary me-2"></i> Date
											</Link>
										</div>
									</div>
								</div>
							</div>
							<div className="col-xl-12">
								<div className="card">
									<div className="card-header">
										<h4 className="card-title">Company</h4>
									</div>
									<div className="card-body px-0 py-2">
										<div className="list-group">
											<Link to={"#"} className="list-group-item list-group-item-action border-0">
												<i className="fa-solid fa-building text-primary me-2"/>  Commpany Details
											</Link>
											<Link to={"#"} className="list-group-item list-group-item-action border-0">
												<i className="fa-solid fa-user-plus text-primary me-2"/>  Team Members
											</Link>
											<Link to={"#"} className="list-group-item list-group-item-action border-0">
												<i className="far fa-clock text-primary me-2"/>  Format setting
											</Link>
											<Link to={"#"} className="list-group-item list-group-item-action border-0">
												<i className="fa-solid fa-briefcase text-primary me-2"/>  Job boards
											</Link>
											<Link to={"#"} className="list-group-item list-group-item-action border-0">
												<i className="far fa-user text-primary me-2"/>  Positions
											</Link>
											<Link to={"#"} className="list-group-item list-group-item-action border-0">
												<i className="fas fa-times-circle text-danger me-2"/> Rejections resions
											</Link>
											<Link to={"#"} className="list-group-item list-group-item-action border-0">
												<i className="fas fa-envelope text-primary me-2"/> Automated message
											</Link>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div className="col-xl-9">
                        <div className="row">
							<div className="col-xl-12">
								<div className="card overflow-hidden">
									<div className="card-header d-block border-0">
										<h4 className="card-title">Team Members</h4>
										<p className="mb-0">Invitite or manage your origanisation's members.</p>
									</div>
									<div className="card-body bg-light py-2">
										<div className="d-flex justify-content-between">
											<h4 className="mb-0">All Users</h4>
											<h4 className="mb-0 text-primary">Users Role Manager</h4>
										</div>
									</div>
								</div>
							</div>
                            <div className="col-xl-12">
								<h5 className="mb-2"><i className="fa-solid fa-user-plus text-primary"></i> Job Management</h5>
							</div>							
							<div className="col-xl-12">
								<div className="card">
									<div className="card-body table-card-body p-0">
                                        <div className="table-responsive">
											<table className="table table-borderless my-1">
												<thead>
													<tr>
														<th className="mw-250">Actions</th>
														<th className="mw-100 text-end">Member</th>
														<th className="mw-100 text-end">Manager</th>
														<th className="mw-100 text-end">Admin</th>
													</tr>
												</thead>
												<tbody>
                                                    {rightCheckBlog.map((item, index)=>(
                                                        <tr key={index}>
                                                            <td>
                                                                <h6 className="mb-0">{item.title}</h6>
                                                            </td>
                                                            <td>
                                                                <div className="form-check custom-checkbox checkbox-warning float-end">
                                                                    <input type="checkbox" className="form-check-input"  defaultChecked={item.addchecked} id={`roleaddinputcheck${index+11}`} required="" />
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="form-check custom-checkbox checkbox-primary float-end">
                                                                    <input type="checkbox" className="form-check-input" defaultChecked={item.editchecked}id={`roleeditinputcheck${index+121}`} required="" />
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="form-check custom-checkbox checkbox-success float-end">
                                                                    <input type="checkbox" className="form-check-input"  defaultChecked={item.deletechecked} id={`roledeleteinputcheck${index+131}`} required="" />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>   
										
									</div>
									
								</div>
							</div>
							<div className="col-xl-12">
								<h5 className="mb-2"><i className="fa-solid fa-user text-primary"></i> Candidate Management</h5>
							</div>
							<div className="col-xl-12 mb-2">
								<div className="card">
									<div className="card-body table-card-body p-0">
										<div className="table-responsive">
											<table className="table table-borderless my-1">
												<thead>
													<tr>
														<th className="mw-250">Actions</th>
														<th className="mw-100 text-end">Member</th>
														<th className="mw-100 text-end">Manager</th>
														<th className="mw-100 text-end">Admin</th>
													</tr>
												</thead>
												<tbody>
													{rightCheckBlog.map((item, index)=>(
                                                        <tr key={index}>
                                                            <td>
                                                                <h6 className="mb-0">{item.title}</h6>
                                                            </td>
                                                            <td>
                                                                <div className="form-check custom-checkbox checkbox-warning float-end">
                                                                    <input type="checkbox" className="form-check-input"  defaultChecked={item.addchecked} id={`roleaddinputcheck${index+11}`} required="" />
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="form-check custom-checkbox checkbox-primary float-end">
                                                                    <input type="checkbox" className="form-check-input" defaultChecked={item.editchecked}id={`roleeditinputcheck${index+121}`} required="" />
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="form-check custom-checkbox checkbox-success float-end">
                                                                    <input type="checkbox" className="form-check-input"  defaultChecked={item.deletechecked} id={`roledeleteinputcheck${index+131}`} required="" />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
									
								</div>
							</div>

                            <div className="col-xl-12">
								<h5 className="mb-2"><i className="fa-solid fa-users text-primary"></i> Commpany Management</h5>
							</div>
							<div className="col-xl-12 mb-2">
								<div className="card">
									<div className="card-body table-card-body p-0">
										<div className="table-responsive">
											<table className="table table-borderless my-1">
												<thead>
													<tr>
														<th className="mw-250">Actions</th>
														<th className="mw-100 text-end">Member</th>
														<th className="mw-100 text-end">Manager</th>
														<th className="mw-100 text-end">Admin</th>
													</tr>
												</thead>
												<tbody>
													{rightCheckBlog.map((item, index)=>(
                                                        <tr key={index}>
                                                            <td>
                                                                <h6 className="mb-0">{item.title}</h6>
                                                            </td>
                                                            <td>
                                                                <div className="form-check custom-checkbox checkbox-warning float-end">
                                                                    <input type="checkbox" className="form-check-input"  defaultChecked={item.addchecked} id={`roleaddinputcheck${index+11}`} required="" />
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="form-check custom-checkbox checkbox-primary float-end">
                                                                    <input type="checkbox" className="form-check-input" defaultChecked={item.editchecked}id={`roleeditinputcheck${index+121}`} required="" />
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <div className="form-check custom-checkbox checkbox-success float-end">
                                                                    <input type="checkbox" className="form-check-input"  defaultChecked={item.deletechecked} id={`roledeleteinputcheck${index+131}`} required="" />
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>    
                    </div>

                </div>
            </div>    
        </>
    );
};

export default AddRole;