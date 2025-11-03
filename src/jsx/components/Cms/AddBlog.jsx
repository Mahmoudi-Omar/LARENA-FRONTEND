import { useReducer, useState } from 'react';
import { Link } from 'react-router-dom';
import DatePicker from "react-datepicker";
import { Collapse } from 'react-bootstrap';
import Select from 'react-select';

//
import NoImage from '../../../assets/images/avatar/placeholder.png';
import CkEditorBlog from '../CkEditorBlog';
import PageTitle from '../../layouts/PageTitle';

const options = [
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

export const foodOptions = [
    { value: "food", label: "Food", color: "#FF8B00" },
    { value: "fashion", label: "Fashion", color: "#FFC400" },
    { value: "lifestyle", label: "Lifestyle", color: "#36B37E" },
];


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
        case 'collpase13':
            return { ...state, collpase13: !state.collpase13 }
        case 'section0':
            return { ...state, section0: !state.section0 }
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
    { id: "0", title: 'Excerpt', series: '10' },
    { id: "1", title: 'Custom Fields', series: '14' },
    { id: "2", title: 'Discussion', series: '15' },
    { id: "3", title: 'Slug', series: '16' },
    { id: "4", title: 'Author', series: '17' },
    { id: "5", title: 'Seo', series: '19' },
    { id: "6", title: 'Published', series: '13' },
    { id: "7", title: 'Categories', series: '11' },
    { id: "8", title: 'Tag', series: '18' },
    { id: "9", title: 'Featured Image', series: '12' },
];

const AddBlog = () => {
    const [startDate, setStartDate] = useState(new Date());
    //Collapse
    const [state, dispatch] = useReducer(reducer, initialState);
    //Add image
    const [file, setFile] = useState(null)
    const fileHandler = (e) => {
        setFile(e.target.files[0]);
    }
    return (
        <>
            <PageTitle activeMenu="Add Blog" motherMenu="Dashboard" />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-xl-12">
                        <div className="clearfix mb-4">
                            <Link to={"/add-email"} className="btn btn-primary mb-2 me-2">Blog List</Link>
                            <Link to={"/blog-category"} className="btn btn-primary mb-2 me-2">Blog Category</Link>
                            <Link to={"/blog-category"} className="btn btn-primary mb-2 me-2">Add Blog Category</Link>
                            <Link to={"#"} className="btn btn-primary mb-2" onClick={() => dispatch({ type: 'collpase10' })} >Screen Option</Link>
                            
                            <Collapse in={state.collpase10}>
                                <div className="card">
                                    <div className="card-body">
                                        <label className="form-label">Show on screen</label>
                                        <div className='row'>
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
                            <div className='col-xl-8'>
                                <div className="row">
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

                                    {!state.section0 &&
                                        <div className="col-12">
                                            <div className="card card-collapse">
                                                <div className="card-header">
                                                    <h4 className="card-title">Excerpt</h4>
                                                    <Link to={"#"} className={`collapse-indicator ${state.collpase0 ? 'collapsed' : ''}`}
                                                        onClick={() => dispatch({ type: 'collpase0' })}
                                                    >
                                                        <i className="fa fa-angle-down" />
                                                    </Link>
                                                </div>
                                                <Collapse in={!state.collpase0}>
                                                    <div className="card-body">
                                                        <div className="mb-3">
                                                            <textarea className="form-control" rows="3"></textarea>
                                                            <div className="form-text">Excerpts are optional hand-crafted summaries of your content that can be used in your Template. </div>
                                                        </div>
                                                    </div>

                                                </Collapse>
                                            </div>
                                        </div>
                                    }
                                    {!state.section1 &&
                                        <div className="col-12">
                                            <div className="card card-collapse">
                                                <div className="card-header">
                                                    <h4 className="card-title">Custom Fields</h4>
                                                    <Link to={"#"}
                                                        className={`collapse-indicator ${state.collpase1 ? 'collapsed' : ''}`}
                                                        onClick={() => dispatch({ type: 'collpase1' })}
                                                    >
                                                        <i className="fa fa-angle-down" />
                                                    </Link>
                                                </div>
                                                <Collapse in={!state.collpase1}>
                                                    <div className="card-body">
                                                        <h6 className="mb-3">Add New Custom Field:</h6>
                                                        <div className="row">
                                                            <div className="col-xl-6 col-sm-6">
                                                                <form>
                                                                    <div className="mb-3">
                                                                        <label className="from-label">Title</label>
                                                                        <input type="text" className="form-control" placeholder="Title" />
                                                                    </div>
                                                                </form>
                                                            </div>
                                                            <div className="col-xl-6 col-sm-6">
                                                                <label className="from-label">Value</label>
                                                                <textarea className="form-control" rows="2"></textarea>
                                                            </div>
                                                        </div>
                                                        <button type="submit" className="btn btn-primary mt-3 mt-sm-0">Add Custom Field</button>
                                                        <span className="mt-3 d-block">Custom fields can be used to extra metadata to a post that you can use in your Template.</span>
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
                                                    <Link to={"#"}
                                                        className={`collapse-indicator ${state.collpase2 ? 'collapsed' : ''}`}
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
                                                    <Link to={"#"}
                                                        className={`collapse-indicator ${state.collpase7 ? 'collapsed' : ''}`}
                                                        onClick={() => dispatch({ type: 'collpase7' })}
                                                    >
                                                        <i className="fa fa-angle-down" />
                                                    </Link>
                                                </div>
                                                <Collapse in={!state.collpase7}>
                                                    <div className="card-body">
                                                        <label className="from-label">Slug</label>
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
                                                    <Link to={"#"}
                                                        className={`collapse-indicator ${state.collpase8 ? 'collapsed' : ''}`}
                                                        onClick={() => dispatch({ type: 'collpase8' })}
                                                    >
                                                        <i className="fa fa-angle-down" />
                                                    </Link>
                                                </div>
                                                <Collapse in={!state.collpase8}>
                                                    <div className="card-body Cms-selecter">
                                                        <label className="from-label">User</label>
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
                                                    <Link to={"#"}
                                                        className={`collapse-indicator ${state.collpase9 ? 'collapsed' : ''}`}
                                                        onClick={() => dispatch({ type: 'collpase9' })}
                                                    >
                                                        <i className="fa fa-angle-down" />
                                                    </Link>
                                                </div>
                                                <Collapse in={!state.collpase9}>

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
                            </div>
                            <div className='col-xl-4'>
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
                                                                        <i className="fa-solid fa-key me-1 text-primary" /> Status:
                                                                    </label>
                                                                    <span>Published</span>
                                                                </div>
                                                                <Link to={"#"} className={`badge badge-primary btn-sm light ms-3 ${state.collpase11 ? 'show' : ''}`}
                                                                    onClick={() => dispatch({ type: 'collpase11' })}
                                                                >Edit</Link>
                                                            </div>
                                                            <Collapse in={state.collpase11}>
                                                                <div className="border rounded p-3 mt-3">
                                                                    <div className="mb-2">
                                                                        <label className="form-label w-100">Content Type</label>
                                                                        <Select options={options2} className="custom-react-select" />
                                                                    </div>
                                                                    <div className="mt-3">
                                                                        <button className="btn btn-primary btn-sm me-1" onClick={() => dispatch({ type: 'collpase11' })}>Ok</button>
                                                                        <button className="btn btn-danger light btn-sm" onClick={() => dispatch({ type: 'collpase11' })}>Cancel</button>
                                                                    </div>
                                                                </div>
                                                            </Collapse>
                                                        </li>
                                                        <li className="border-bottom py-2">
                                                            <div className="d-flex justify-content-between align-items-center">
                                                                <div className="clearfix">
                                                                    <label className="form-label mb-0 me-2">
                                                                        <i className="fa-solid fa-eye me-1 text-primary" /> Visible:
                                                                    </label>
                                                                    <span>Public</span>
                                                                </div>
                                                                <Link to={"#"} className="badge badge-primary light ms-3" onClick={() => dispatch({ type: 'collpase12' })}
                                                                >
                                                                    Edit
                                                                </Link>
                                                            </div>
                                                            <Collapse in={state.collpase12}>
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
                                                                        <button className="btn btn-primary btn-sm me-1" onClick={() => dispatch({ type: 'collpase12' })}>Ok</button>
                                                                        <button className="btn btn-danger light btn-sm" onClick={() => dispatch({ type: 'collpase12' })}>Cancel</button>
                                                                    </div>
                                                                </div>
                                                            </Collapse>
                                                        </li>
                                                        <li className="py-2">
                                                            <div className="d-flex justify-content-between align-items-center">
                                                                <div className="clearfix">
                                                                    <label className="form-label mb-0 me-2">
                                                                        <i className="fa-solid fa-calendar-days me-1 text-primary" /> Published
                                                                    </label>
                                                                    <span>on :24-09-2024 16:22:52</span>
                                                                </div>
                                                                <Link to={"#"} className="badge badge-primary light ms-3" onClick={() => dispatch({ type: 'collpase13' })}>
                                                                    Edit
                                                                </Link>
                                                            </div>
                                                            <Collapse in={state.collpase13}>
                                                                <div className="p-3 mt-3 border rounded">
                                                                    <div className="position-relative cms-date-picker">
                                                                        <DatePicker
                                                                            className="form-control"
                                                                            selected={startDate}
                                                                            onChange={(date) => setStartDate(date)}
                                                                        />
                                                                        <div className="position-absolute end-0 me-3 top-50 translate-middle-y">
                                                                            <i className="far fa-calendar" />
                                                                        </div>
                                                                    </div>
                                                                    <div className="mt-3">
                                                                        <button className="btn btn-primary btn-sm me-1" onClick={() => dispatch({ type: 'collpase13' })}>Ok</button>
                                                                        <button className="btn btn-danger light btn-sm" onClick={() => dispatch({ type: 'collpase13' })}>Cancel</button>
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
                                            <h4 className="card-title">Categories</h4>
                                            <Link to={"#"}
                                                className={`collapse-indicator ${state.collpase4 ? 'collapsed' : ''}`}
                                                onClick={() => dispatch({ type: 'collpase4' })}
                                            >
                                                <i className="fa fa-angle-down"/>
                                            </Link>                                            
                                        </div>
                                        <Collapse in={!state.collpase4}>                                           
                                            <div className="card-body">
                                                <div className="border rounded p-3 mb-3">
                                                    <div className="form-check mb-2">
                                                        <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault-10" />
                                                        <label className="form-check-label" htmlFor="flexCheckDefault-10">Food</label>
                                                    </div>
                                                    <div className="form-check mb-2">
                                                        <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault-11" />
                                                        <label className="form-check-label" htmlFor="flexCheckDefault-11">Beauty</label>
                                                    </div>
                                                    <div className="form-check mb-2">
                                                        <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault-12" />
                                                        <label className="form-check-label" htmlFor="flexCheckDefault-12">Fashion</label>
                                                    </div>
                                                    <div className="form-check mb-2">
                                                        <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault-13" />
                                                        <label className="form-check-label" htmlFor="flexCheckDefault-13">Lifestyle</label>
                                                    </div>
                                                    <div className="form-check">
                                                        <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault-14" />
                                                        <label className="form-check-label" htmlFor="flexCheckDefault-14">Food</label>
                                                    </div>
                                                </div>
                                                <Link to={"#"}><i className="fa-solid fa-plus"/> Add New Categories</Link>
                                                <div className="input-group mt-3">
                                                    <input type="text" className="form-control" placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />                                                    
                                                    <button className="btn btn-primary" type="button" id="basic-addon1">Add New</button>
                                                </div>
                                            </div>                                           
                                        </Collapse>
                                    </div>
                                }
                                {!state.section8 &&
                                    <div className="card card-collapse">     
                                        <div className="card-header">
                                            <h4 className="card-title">Tag</h4>
                                            <Link to={"#"}
                                                 className={`collapse-indicator ${state.collpase5 ? 'collapsed' : ''}`}
                                                    onClick={() => dispatch({ type: 'collpase5' })}
                                            >
                                                <i className="fa fa-angle-down"></i>
                                            </Link>
                                        </div>
                                        <Collapse in={!state.collpase5}>                                           
                                            <div className="card-body Cms-selecter">
                                                <Select
                                                    closeMenuOnSelect={false}
                                                    defaultValue={[foodOptions[0], foodOptions[2]]}
                                                    isMulti
                                                    options={foodOptions}
                                                />
                                            </div>                                            
                                        </Collapse>
                                    </div>
                                }
                                {!state.section9 &&
                                    <div className="card card-collapse">                                       
                                        <div className="card-header">
                                            <h4 className="card-title">Featured Image</h4>
                                            <Link to={"#"}
                                                className={`collapse-indicator ${state.collpase6 ? 'collapsed' : ''}`}
                                                onClick={() => dispatch({ type: 'collpase6' })}
                                            >                                            
                                                <i className="fa fa-angle-down"/>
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

export default AddBlog;