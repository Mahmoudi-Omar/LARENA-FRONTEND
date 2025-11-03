import React, { useReducer, useState } from 'react';
import { Link } from 'react-router-dom';
import Select from 'react-select';
import { Collapse } from 'react-bootstrap';
import DatePicker from "react-datepicker";

import NoImage from '../../../assets/images/avatar/placeholder.png';
import PageTitle from '../../layouts/PageTitle';
import CkEditorBlog from '../CkEditorBlog'

const options = [
    //{ value: '1', label: 'Select Status' },
    { value: '2', label: 'admin@gmail.com' },
    { value: '3', label: 'India' },
    { value: '4', label: 'Information' },
    { value: '5', label: 'New Menu' },
    { value: '6', label: 'Page Menu' }
]

const options2 = [
    { value: '1', label: 'Published' },
    { value: '2', label: 'Draft' },
    { value: '3', label: 'Trash' },
    { value: '4', label: 'Private' },
    { value: '5', label: 'Pending' }
]

const options3 = [
    { value: '1', label: 'Privacy Policy' },
    { value: '2', label: 'Contact Us' },
    { value: '3', label: 'Important Information' },
    { value: '4', label: 'Free shipping' },
    { value: '5', label: 'Daily Gifts' },
    { value: '6', label: '477 505 8877' },
    { value: '7', label: 'About Us' },
    { value: '8', label: 'Dummy Co' }
]



const initialState = true;
const reducer = (state, action) => {
    switch (action.type) {
        case 'collpase0':
            return { ...state, collpase0: !state.collpase0 }
        case 'collpase1':
            return { ...state, collpase1: !state.collpase1 }
        case 'collpase2':
            return { ...state, collpase2: !state.collpase2 }
        case 'collpase3':
            return { ...state, collpase3: !state.collpase3 }
        case 'collpase4':
            return { ...state, collpase4: !state.collpase4 }
        case 'collpase5':
            return { ...state, collpase5: !state.collpase5 }
        case 'collpase6':
            return { ...state, collpase6: !state.collpase6 }
        case 'collpase7':
            return { ...state, collpase7: !state.collpase7 }
        case 'collpase8':
            return { ...state, collpase8: !state.collpase8 }
        case 'collpase9':
            return { ...state, collpase9: !state.collpase9 }
        case 'collpase10':
            return { ...state, collpase10: !state.collpase10 }
        case 'collpase11':
            return { ...state, collpase11: !state.collpase11 }
        case 'collpase12':
            return { ...state, collpase12: !state.collpase12 }
        case 'section1':
            return { ...state, section1: !state.section1 }
        case 'section2':
            return { ...state, section2: !state.section2 }
        case 'section3':
            return { ...state, section3: !state.section3 }
        case 'section4':
            return { ...state, section4: !state.section4 }
        case 'section5':
            return { ...state, section5: !state.section5 }
        case 'section6':
            return { ...state, section6: !state.section6 }
        case 'section7':
            return { ...state, section7: !state.section7 }
        case 'section8':
            return { ...state, section8: !state.section8 }
        case 'section9':
            return { ...state, section9: !state.section9 }
        default:
            return state
    }
}

const screenOption = [
    { id: "1", title: 'Custom Fields', series: '14' },
    { id: "2", title: 'Discussion', series: '15' },
    { id: "3", title: 'Slug', series: '16' },
    { id: "4", title: 'Author', series: '17' },
    { id: "5", title: 'Seo', series: '19' },
    { id: "6", title: 'Published', series: '13' },
    { id: "7", title: 'Page Attributes', series: '11' },
    { id: "8", title: 'Page Type', series: '18' },
    { id: "9", title: 'Featured Image', series: '12' }
];

const ContentAdd = () => {
    const [startDate, setStartDate] = useState(new Date());
    const [state, dispatch] = useReducer(reducer, initialState);
    const [file, setFile] = React.useState(null)
    const fileHandler = (e) => {
        setFile(e.target.files[0]);
    }
    return (
        <>
            <PageTitle activeMenu="Add Content" motherMenu="Dashboard" />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-xl-12">
                        <div className="clearfix mb-4">
                            <Link to={"/content"} className="btn btn-primary mb-2 me-2">Content List</Link>{" "}
                            <button type="submit" className="btn btn-primary mb-2 open"
                                onClick={() => dispatch({ type: 'collpase0' })}
                            >Screen Option</button>
                            <Collapse in={!state.collpase0}>
                                <div className="card">
                                    <div className='card-body'>
                                        <label className="form-label">Show on screen</label>
                                        <div className="row">
                                            {screenOption.map((item, ind) => (
                                                <div className="col-xl-2 col-lg-3 col-sm-4 mb-sm-3 mb-1" key={ind}>
                                                    <div className="form-check">
                                                        <input className="form-check-input" type="checkbox" value="" id={`flexCheckDefault-${item.series}`}
                                                            onChange={() => {
                                                                dispatch({ type: `section${item.id}` })
                                                            }}
                                                            defaultChecked
                                                        />
                                                        <label className="form-check-label mb-0 text-nowrap" htmlFor={`flexCheckDefault-${item.series}`}>
                                                            {item.title}
                                                        </label>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Collapse>
                        </div>
                        <div className="row">
                            <div className="col-xl-8">
                                <div className='row'>
                                    <div className="col-12">
                                        <div className="card">
                                            <div className="card-body">
                                                <form>
                                                    <div className="mb-3">
                                                        <label className="form-label">Title</label>
                                                        <input type="text" className="form-control" placeholder="Add Title" />
                                                    </div>
                                                    <div id="ckeditor">
                                                        <CkEditorBlog />
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {!state.section1 &&
                                    <div className="col-12">
                                        <div className="card card-collapse">
                                            <div className="card-header">
                                                <h4 className="card-title">Custom Fields</h4>
                                                <Link to={"#"} className={`collapse-indicator ${state.collpase1 ? 'collapsed' : ''}`}
                                                    onClick={() => dispatch({ type: 'collpase1' })}
                                                >
                                                    <i className="fa fa-angle-down" />
                                                </Link>
                                            </div>
                                            <Collapse in={!state.collpase1}>
                                                <div className="cm-content-body form excerpt">
                                                    <div className="card-body">
                                                        <h6>Add New Custom Field:</h6>
                                                        <div className="row">
                                                            <div className="col-xl-6 col-sm-6">
                                                                <form>
                                                                    <div className="mb-3">
                                                                        <label className="form-label">Title</label>
                                                                        <input type="text" className="form-control" placeholder="Title" />
                                                                    </div>
                                                                </form>
                                                            </div>
                                                            <div className="col-xl-6 col-sm-6">
                                                                <label className="form-label">Value</label>
                                                                <textarea className="form-control"></textarea>
                                                            </div>
                                                        </div>
                                                        <button type="submit" className="btn btn-primary btn-sm mt-3 mt-sm-0">Add Custom Field</button>
                                                        <small className="mt-3 d-block">Custom fields can be used to extra metadata to a post that you can use in your Template.</small>
                                                    </div>
                                                </div>
                                            </Collapse>
                                        </div>
                                    </div>
                                }
                                {!state.section2 &&
                                    <div className="col-12">
                                        <div className="card card-collapse">
                                            <div className="card-header">
                                                <h4 className="card-title">Discussion</h4>
                                                <Link to={"#"} className={`collapse-indicator ${state.collpase2 ? 'collapsed' : ''}`}
                                                    onClick={() => dispatch({ type: 'collpase2' })}
                                                >
                                                    <i className="fa fa-angle-down" />
                                                </Link>
                                            </div>
                                            <Collapse in={!state.collpase2}>
                                                <div className="card-body">
                                                    <div className="form-check">
                                                        <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                        <label className="form-check-label" htmlFor="flexCheckDefault">
                                                            Allow comments.
                                                        </label>
                                                    </div>
                                                </div>
                                            </Collapse>
                                        </div>
                                    </div>
                                }
                                {!state.section3 &&
                                    <div className="col-12">
                                        <div className="card card-collapse">
                                            <div className="card-header">
                                                <h4 className="card-title">Slug</h4>
                                                <Link to={"#"} className={`collapse-indicator ${state.collpase10 ? 'collapsed' : ''}`}
                                                    onClick={() => dispatch({ type: 'collpase10' })}
                                                >
                                                    <i className="fa fa-angle-down" />
                                                </Link>
                                            </div>
                                            <Collapse in={!state.collpase10}>
                                                <div className="card-body">
                                                    <label className="form-label">Slug</label>
                                                    <input type="text" className="form-control" />
                                                </div>
                                            </Collapse>
                                        </div>

                                    </div>
                                }
                                {!state.section4 &&
                                    <div className="col-12">
                                        <div className="card card-collapse">
                                            <div className="card-header">
                                                <h4 className="card-title">Author</h4>
                                                <Link to={"#"} className={`collapse-indicator ${state.collpase11 ? 'collapsed' : ''}`}
                                                    onClick={() => dispatch({ type: 'collpase11' })}
                                                >
                                                    <i className="fa fa-angle-down" />
                                                </Link>
                                            </div>
                                            <Collapse in={!state.collpase11}>
                                                <div className="card-body Cms-selecter">
                                                    <label className="form-label">User</label>
                                                    <Select options={options} className="custom-react-select" />
                                                </div>
                                            </Collapse>
                                        </div>
                                    </div>
                                }
                                {!state.section5 &&
                                    <div className="col-12">
                                        <div className="card card-collapse">
                                            <div className="card-header">
                                                <h4 className="card-title">Seo</h4>
                                                <Link to={"#"} className={`collapse-indicator ${state.collpase12 ? 'collapsed' : ''}`}
                                                    onClick={() => dispatch({ type: 'collpase12' })}
                                                >
                                                    <i className="fa fa-angle-down" />
                                                </Link>
                                            </div>
                                            <Collapse in={!state.collpase12}>
                                                <div className="card-body">
                                                    <label className="form-label">Page Title</label>
                                                    <input type="text" className="form-control mb-3" placeholder="Page title" />
                                                    <div className="row">
                                                        <div className="col-xl-6 col-sm-6">
                                                            <label className="form-label">Keywords</label>
                                                            <input type="text" className="form-control mb-3 mb-sm-0" placeholder="Enter meta Keywords" />
                                                        </div>
                                                        <div className="col-xl-6 col-sm-6">
                                                            <label className="form-label">Descriptions</label>
                                                            <textarea className="form-control" placeholder="Enter meta Keywords" rows="2"></textarea>
                                                        </div>
                                                    </div>
                                                </div>
                                            </Collapse>
                                        </div>
                                    </div>
                                }
                            </div>
                            <div className="col-xl-4">
                                {!state.section6 &&
                                    <div className="card card-collapse">                                       
                                        <div className="card-header">
                                            <h4 className="card-title">Published</h4>
                                            <Link to={"#"} className={`collapse-indicator ${state.collpase3 ? 'collapsed' : ''}`}
                                                onClick={() => dispatch({ type: 'collpase3' })}
                                            >
                                                <i className="fa fa-angle-down" />
                                            </Link>
                                        </div>
                                        <Collapse in={!state.collpase3}>
                                            <div className='collapsed'>
                                                <div className="card-body py-3">
                                                    <ul>
                                                        <li className="border-bottom py-2">
                                                            <div className="d-flex justify-content-between align-items-center">
                                                                <div className="clearfix">
                                                                    <label className="form-label mb-0 me-2">
                                                                        <i className="fa-solid fa-key me-1 text-primary"/> Status:
                                                                    </label>
                                                                    <span>Published</span>
                                                                </div>
                                                                <Link to={"#"} className={`badge badge-primary btn-sm light ms-3 ${state.collpase7 ? 'show' : ''}`} 
                                                                    onClick={() => dispatch({ type: 'collpase7' })}
                                                                >Edit</Link>
                                                            </div>
                                                            <Collapse in={state.collpase7}>
                                                                <div className="border rounded p-3 mt-3">
                                                                    <div className="mb-2">
                                                                        <label className="form-label w-100">Content Type</label>
                                                                        <Select options={options2} className="custom-react-select" />
                                                                    </div>
                                                                    <div className="mt-3">
                                                                        <button className="btn btn-primary btn-sm me-1" onClick={() => dispatch({ type: 'collpase7' })}>Ok</button>
                                                                        <button className="btn btn-danger light btn-sm" onClick={() => dispatch({ type: 'collpase7' })}>Cancel</button>
                                                                    </div>
                                                                </div>
                                                            </Collapse>
                                                        </li>
                                                        <li className="border-bottom py-2">
                                                            <div className="d-flex justify-content-between align-items-center">
                                                                <div className="clearfix">
                                                                    <label className="form-label mb-0 me-2">
                                                                        <i className="fa-solid fa-eye me-1 text-primary"/> Visible:
                                                                    </label>
                                                                    <span>Public</span>
                                                                </div>
                                                                <Link to={"#"} className="badge badge-primary light ms-3" onClick={() => dispatch({ type: 'collpase8' })}
                                                                >
                                                                    Edit
                                                                </Link>
                                                            </div>
                                                            <Collapse in={state.collpase8}>
                                                                <div className="p-3 mt-3 border rounded">
                                                                    <div className="basic-form">
                                                                        <form>
                                                                            <div className="mb-3 mb-0">
                                                                                <div className="form-check mb-2">
                                                                                    <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                                                                                    <label className="form-check-label" htmlFor="flexRadioDefault1">Public</label>
                                                                                </div>
                                                                                <div className="form-check mb-2">
                                                                                    <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault2" />
                                                                                    <label className="form-check-label" htmlFor="flexRadioDefault2">Password Protected</label>
                                                                                </div>
                                                                                <div className="form-check mb-2">
                                                                                    <input className="form-check-input" type="radio" name="flexRadioDefault" id="flexRadioDefault3" />
                                                                                    <label className="form-check-label" htmlFor="flexRadioDefault3">Private</label>
                                                                                </div>
                                                                            </div>
                                                                        </form>
                                                                    </div>
                                                                    <div>
                                                                        <button className="btn btn-primary btn-sm me-1" onClick={() => dispatch({ type: 'collpase8' })}>Ok</button>
                                                                        <button className="btn btn-danger light btn-sm" onClick={() => dispatch({ type: 'collpase8' })}>Cancel</button>
                                                                    </div>
                                                                </div>
                                                            </Collapse>
                                                        </li>
                                                        <li className="py-2">
                                                            <div className="d-flex justify-content-between align-items-center">
                                                                <div className="clearfix">
                                                                    <label className="form-label mb-0 me-2">
                                                                        <i className="fa-solid fa-calendar-days me-1 text-primary"/> Published
                                                                    </label>
                                                                    <span>on :24-09-2024 16:22:52</span>
                                                                </div>
                                                                <Link to={"#"} className="badge badge-primary light ms-3" onClick={() => dispatch({ type: 'collpase9' })}>
                                                                    Edit
                                                                </Link>
                                                            </div>
                                                            <Collapse in={state.collpase9}>
                                                                <div className="p-3 mt-3 border rounded">
                                                                    <div className="position-relative cms-date-picker">                                                                       
                                                                        <DatePicker 
                                                                            className="form-control"
                                                                            selected={startDate} 
                                                                            onChange={(date) => setStartDate(date)} 
                                                                        /> 
                                                                        <div className="position-absolute end-0 me-3 top-50 translate-middle-y">
                                                                            <i className="far fa-calendar"/>
                                                                        </div>
                                                                    </div>
                                                                    <div className="mt-3">
                                                                        <button className="btn btn-primary btn-sm me-1" onClick={() => dispatch({ type: 'collpase9' })}>Ok</button>
                                                                        <button className="btn btn-danger light btn-sm" onClick={() => dispatch({ type: 'collpase9' })}>Cancel</button>
                                                                    </div>
                                                                </div>
                                                            </Collapse>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="card-footer text-end">
                                                    <Link to={"#"} className="btn btn-primary">Publish</Link>
                                                </div>
                                            </div>
                                        </Collapse>
                                    </div>
                                }
                                {!state.section7 &&
                                    <div className="card card-collapse">                                        
                                        <div className="card-header">
                                            <h4 className="card-title">Page Attributes</h4>
                                            <Link to={"#"} className={`collapse-indicator ${state.collpase4 ? 'collapsed' : ''}`} 
                                                onClick={() => dispatch({ type: 'collpase4' })}
                                            >
                                                <i className="fa fa-angle-down"/>
                                            </Link>
                                        </div>
                                        <Collapse in={!state.collpase4}>                                            
                                            <div className="card-body Cms-selecter">
                                                <label className="form-label">Title</label>
                                                <Select options={options2} className="custom-react-select" />
                                            </div>                                            
                                        </Collapse>
                                    </div>
                                }
                                {!state.section8 &&
                                    <div className="card card-collapse">                                        
                                        <div className="card-header">
                                            <h4 className="card-title">Page Type</h4>
                                            <Link to={"#"} className={`collapse-indicator ${state.collpase5 ? 'collapsed' : ''}`} 
                                                onClick={() => dispatch({ type: 'collpase5' })}
                                            >
                                                <i className="fa fa-angle-down"/>
                                            </Link>
                                        </div>
                                        <Collapse in={!state.collpase5}>
                                            <div className="cm-content-body publish-content form excerpt">
                                                <div className="card-body Cms-selecter">
                                                    <label className="form-label w-100">Content Type</label>
                                                    <Select options={options3} className="custom-react-select" />
                                                </div>
                                            </div>
                                        </Collapse>
                                    </div>
                                }
                                {!state.section9 &&
                                    <div className="card card-collapse">                                       
                                        <div className="card-header">
                                            <h4 className="card-title">Featured Image</h4>
                                            <Link to={"#"} className={`collapse-indicator ${state.collpase6 ? 'collapsed' : ''}`} 
                                                onClick={() => dispatch({ type: 'collpase6' })}
                                            >
                                                <i className="fa fa-angle-down"></i>
                                            </Link>
                                        </div>
                                        <Collapse in={!state.collpase6}>                                            
                                            <div className="card-body">
                                                <div className="avatar avatar-xl avatar-preview">
                                                    <img id="imagePreview" className="imagePreview w-100 h-100"                                                         
                                                        src={file ? URL.createObjectURL(file) : NoImage} 
                                                        alt="Avatar" 
                                                    />
                                                    <input type="file" className="imageUpload d-none" accept=".png, .jpg, .jpeg" 
                                                        onChange={fileHandler} id="imageUpload"
                                                    />
                                                    <label htmlFor="imageUpload" className="avatar avatar-xs position-absolute bottom-0 end-0 bg-white shadow-sm upload-trigger text-primary cursor-pointer">
                                                        <i className="fa-solid fa-upload"></i>
                                                    </label>
                                                </div>
                                            </div>                                            
                                        </Collapse>
                                    </div> 
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default ContentAdd;
