import { useState } from 'react';                        
import {Link} from 'react-router-dom';
import Select from 'react-select';
// import { SelectPicker } from 'rsuite';

import {Tooltip, OverlayTrigger} from 'react-bootstrap';

import { IMAGES } from '../../constant/theme';

const options = [    
    { value: '1', label: 'Product' },
    { value: '2', label: 'Post' },
]
const options1 = [    
    { value: '1', label: 'Post' },
    { value: '2', label: 'Product' },
]
const options2 = [    
    { value: '1', label: 'Uncategorized' },
    { value: '2', label: 'Categorized' },
]
const options3 = [    
    { value: '1', label: 'Draft' },
    { value: '2', label: 'Categorized' },
]

const data = [    
    { icon : IMAGES.England , value: 1, label: 'England', },
    { icon : IMAGES.IndiaFlag, value: 2, label: 'India',  },
    { icon : IMAGES.Arab, value: 3, label: 'UAE' },
]

const FineTuneJob = () => {   
    const [selectedOption, setSelectedOption] = useState(data[0]);
    const handleChange = e => {
        setSelectedOption(e);
    }
    return (
        <div className="card h-auto">
            <div className="card-header border-0 pb-0">
                <h4 className="card-title">Create Repurpose Job</h4>      
                <div className="clearfix">
                    <Select                
                        className="custom-react-select img-select"    
                        isSearchable={false}
                        value={selectedOption}
                        options={data}
                        onChange={handleChange}
                        getOptionLabel={e => (
                            <div style={{ display: 'flex', alignItems: 'center' }}>                           
                                <img src={e.icon} alt="" style={{ width: 20, marginRight: 5 }} />
                                <span style={{ marginLeft: 5 }}>{e.label}</span>
                            </div>
                        )}
                    />
                </div>          
            </div>
            <div className="card-body">
                <div className="mb-3">
                    <label className="form-label">Choose content type: </label>                   
                    <OverlayTrigger overlay={<Tooltip id="tooltip-disabled">Enter your RapidAPI key for Subtitles for YouTube here.!</Tooltip>}>                       
                       <svg className="ms-1" data-bs-toggle="tooltip" data-bs-title="Enter your RapidAPI key for Subtitles for YouTube here." width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.00016 14.6663C11.6821 14.6663 14.6668 11.6816 14.6668 7.99967C14.6668 4.31778 11.6821 1.33301 8.00016 1.33301C4.31826 1.33301 1.3335 4.31778 1.3335 7.99967C1.3335 11.6816 4.31826 14.6663 8.00016 14.6663Z" stroke="var(--bs-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M8 10.6667V8" stroke="var(--bs-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M8 5.33301H8.00667" stroke="var(--bs-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </OverlayTrigger>
                    <div className="my-2 d-flex align-items-center flex-wrap">
                        <Link to={"#"} className=" btn btn-outline-primary me-3 mb-2"> <i className="fa-solid fa-bars-staggered" /> Post or article </Link>
                        <Link to={"#"} className="btn btn-outline-primary mb-2"> <i className="fa-brands fa-youtube" /> YouTube video</Link>
                    </div>
                </div>                
                <div className="mb-3">
                    <label htmlFor="exampleFormControlInput1" className="form-label">URL of article, post or video</label>
                    <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="Find My Device" />
                </div>
                <div className="mb-3">
                    <label htmlFor="exampleFormControlInput2" className="form-label">Posts to generate:</label>
                    <input type="number" className="form-control" id="exampleFormControlInput2" placeholder="1" />
                </div>
                <label htmlFor="exampleFormControlInput2" className="form-label">Post type</label>
                <div className="mb-3">                            
                        <Select options={options}  
                        className="custom-react-select"
                        defaultValue={options[0]}
                        isSearchable={false}
                    />
                </div>
                <div className="mb-3">                            
                    <label className="form-label">Post type</label>
                    <Select options={options1}  
                        className="custom-react-select"
                        defaultValue={options1[0]}
                        isSearchable={false}
                    />
                </div>
                <div className="mb-3">                            
                    <label className="form-label">Post category</label>
                    <Select options={options2}  
                        className="custom-react-select"
                        defaultValue={options2[0]}
                        isSearchable={false}
                    />
                </div>
                <div className="mb-3">                            
                    <label className="form-label">Post status</label>
                    <Select options={options3}  
                        className="custom-react-select"
                        defaultValue={options3[0]}
                        isSearchable={false}
                    />
                </div>                 
            </div>
            <div className="card-footer">
                <div className="btn-group" role="group" >
                    <input type="checkbox" className="btn-check" id="btncheck1" />
                    <label className="btn btn-outline-primary btn-sm me-1 mb-2" htmlFor="btncheck1">Include featured image</label>
                </div>   
            </div>
            <div className="card-footer text-center">               
                <Link to={"#"} className="btn btn-primary">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.33301 9.16699C5.32213 9.16699 7.22979 9.95717 8.63631 11.3637C10.0428 12.7702 10.833 14.6779 10.833 16.667" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M3.33301 3.33301C6.86923 3.33301 10.2606 4.73777 12.7611 7.23825C15.2616 9.73874 16.6663 13.1301 16.6663 16.6663" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M4.16634 16.6667C4.62658 16.6667 4.99967 16.2936 4.99967 15.8333C4.99967 15.3731 4.62658 15 4.16634 15C3.7061 15 3.33301 15.3731 3.33301 15.8333C3.33301 16.2936 3.7061 16.6667 4.16634 16.6667Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {" "}
                    Add RSS Job
                </Link>                
            </div>
        </div>
    );
};

export default FineTuneJob;