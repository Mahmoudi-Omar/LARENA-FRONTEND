import React, { useReducer } from 'react';
import { Collapse } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import PageTitle from '../../layouts/PageTitle';

const tableData = [
    {sr: '1', title: 'Lifestyle'},
    {sr: '2', title: 'Fashion'},
    {sr: '3', title: 'Lifestyle'},
    {sr: '4', title: 'Fashion'},
    {sr: '5', title: 'Food'},
    {sr: '6', title: 'Sasa'},
    {sr: '7', title: 'Beautiy'},
    {sr: '8', title: 'Food'},
    {sr: '9', title: 'Fashion'},
    {sr: '10', title: 'Beautiy'},
    {sr: '11', title: 'Lifestyle'},
    {sr: '12', title: 'Test'},
];

const initialState = true;
const reducer = (state, action) =>{
    switch (action.type){
        case 'openCollapse1':
            return { ...state, openCollapse1: !state.openCollapse1 }
        case 'openCollapse2':
            return { ...state, openCollapse2: !state.openCollapse2 }
        default:
            return state	
    }	
}
const BlogCategory = () => {
    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <>
            <PageTitle activeMenu={'Blog Category'} motherMenu={'Dashboard'} />
            <div className='container-fluid'>
                <div className="row">
                    <div className="col-xl-12">                    
                        <div className="row">
                            <div className="col-xl-4">
                                <div className="card card-collapse">                                    
                                    <div className="card-header">
										<h4 className="card-title">Add Blog Category</h4>
										<Link to={"#"} className={`collapse-indicator ${state.openCollapse1 ? 'collapsed' : '' }`} 
                                            onClick={()=>dispatch({type: 'openCollapse1'})}
                                        >
											<i className="fa fa-angle-down"/>
										</Link>
									</div>
                                    <Collapse in={!state.openCollapse1}>                                       
                                        <div className="card-body">
                                            <div className="mb-3">
                                                <label  className="form-label">Name</label>
                                                <input type="text" className="form-control" placeholder="" />
                                            </div>
                                            <div className="mb-3">
                                                <label  className="form-label">Slug</label>
                                                <input type="text" className="form-control" placeholder="" />
                                            </div>
                                            <div className="mb-3">
                                                <label htmlFor="exampleFormControlTextarea1" className="form-label">Example textarea</label>
                                                <textarea className="form-control" id="exampleFormControlTextarea1" rows="5"></textarea>
                                            </div>
                                            <div className="clearfix">
                                                <button type="submit" className="btn btn-primary">Save</button>
                                            </div>
                                        </div>                                        
                                    </Collapse>
                                </div>
                            </div>
                            <div className="col-xl-8">
                                <div className="card card-collapse">                                   
                                    <div className="card-header">
										<h4 className="card-title"><i className="fa-solid fa-file-lines me-1 text-primary" /> Blog Category</h4>
										<Link to={"#"} className={`collapse-indicator ${state.openCollapse2 ? 'collapsed' : '' }`} 
                                            onClick={()=>dispatch({type: 'openCollapse2'})}
                                        >
											<i className="fa fa-angle-down"/>
										</Link>
									</div>
                                    <Collapse in={!state.openCollapse2}>
                                        <div className="cm-content-body publish-content form excerpt">
                                            <div className="card-body py-3">
                                                <div className="table-responsive">
                                                    <table className="table  table-striped verticle-middle table-responsive-sm">
                                                        <thead>
                                                            <tr>
                                                                <th className="text-black" scope="col">S.No</th>
                                                                <th className="text-black" scope="col">Name</th>
                                                                <th scope="col" className='text-black text-end'>Actions</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {tableData.map((item, ind)=>(
                                                                <tr key={ind}>
                                                                    <td>{item.sr}</td>
                                                                    <td>{item.title}</td>
                                                                    <td className='text-end'>
                                                                        <div className="">
                                                                            <Link to={"#"}>Edit</Link>
                                                                            <span> |</span> {" "}
                                                                            <Link to={"#"}>Up</Link>
                                                                            <span> |</span>{" "}
                                                                            <Link to={"#"}>down</Link>
                                                                            <span> |</span>{" "}
                                                                            <Link to={"#"}>delete</Link>                                                                        
                                                                        </div>
                                                                    </td>                                                        
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </Collapse>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>  
            </div>
        </>
    );
};

export default BlogCategory;