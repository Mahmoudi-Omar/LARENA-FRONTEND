import {Link} from 'react-router-dom';
import Select from 'react-select';
import { IMAGES } from '../../../constant/theme';
import PageTitle from '../../../layouts/PageTitle';

const inputBlog = [
    { label:'Name', value:'John' },
    { label:'Surname', value:'Brahim' },
    { label:'Specialty', value:'Developer' },
    { label:'Skills', value:'HTML,  JavaScript,  PHP' },
];

const options2 = [
    { value: '1', label: 'Select' },
    { value: '2', label: 'Male' },
    { value: '3', label: 'Female' },
    { value: '4', label: 'Other' }
]
const options3 = [
    { value: '1', label: 'Russia' },
    { value: '2', label: 'Canada' },
    { value: '3', label: 'China' },
    { value: '4', label: 'India' }
]
const options4 = [
    { value: '1', label: 'Krasnodar' },
    { value: '2', label: 'Tyumen' },
    { value: '3', label: 'Chelyabinsk' },
    { value: '4', label: 'Moscow' }
]

const EditProfile = () => {
   // const [selectOption , setSelectOption] = useState('Gender');
    return(
        <>
            <PageTitle activeMenu={"Edit profile"} motherMenu={"Dashboard"} />
            <div className="container-fluid">
                <div className="row">
                    <div className="col-xl-3">                        
                        <div className="card h-auto">
                            <div className="card-body py-sm-5">                               
                                <div className="text-center">
                                    <div className="avatar avatar-xl avatar-preview rounded-circle">                                       
                                        <img className="imagePreview w-100 h-100" src={IMAGES.middleavatar2} alt="Avatar" />
                                        <input type="file" className="imageUpload d-none" accept=".png, .jpg, .jpeg" />
                                        <Link to={"#"} className="btn btn-square btn-primary btn-sm position-absolute bottom-0 end-0 shadow-sm upload-trigger rounded-circle border-2 border-white">
                                            <i className="fa fa-camera "></i>
                                        </Link>
                                    </div>
                                    <div className="clearfix mt-3">
                                        <h6 className="mb-0">Nella Vita</h6>
                                        <span>Developer</span>
                                    </div>
                                </div>  
                                <ul className='list-group list-group-flush'>
                                    <li className='list-group-item d-flex justify-content-between py-3'><Link to={"#"}>Models</Link><span>36</span></li>
                                    <li className='list-group-item d-flex justify-content-between py-3'><Link to={"#"}>Gallery</Link><span>3</span></li>
                                    <li className='list-group-item d-flex justify-content-between py-3'><Link to={"/app-profile"}>Lessons</Link><span>1</span></li>
                                </ul>                                
                            </div>
                            <div className="card-footer p-4">
                                <Link to={"#"} className="btn btn-outline-light w-100">Portfolio</Link>
								<Link to="https://hexabox.indiankoder.com" target="_blank" className="btn btn-outline-primary w-100 mt-2"><span className="fs-14 overflow-hidden">https://hexabox.indiankoder.com</span></Link>
                            </div>
                        </div>                        
                    </div>
                    <div className="col-xl-9">
                        <form>
                            <div className="card m-b30">
                                <div className="card-header">
                                    <h6 className="card-title">Account setup</h6>
                                </div>
                                <div className="card-body">
                                    <div className="row">
                                        { inputBlog.map((item, ind)=>(
                                            <div className="col-sm-6 mb-4" key={ind}>
                                                <label className="form-label">{item.label}</label>
                                                <input type="text" className="form-control" defaultValue={item.value}  />
                                            </div>
                                        ))}
                                    
                                        <div className="col-sm-6 mb-4">                                        
                                            <label className="form-label">Gender</label>
                                            <Select options={options2}  className="custom-react-select" 
                                                defaultValue={options2[0]}
                                                isSearchable={false}
                                            />                                            
                                        </div>
                                        <div className="col-sm-6 mb-4">
                                            <label className="form-label">Birth</label>
                                            <input type="text" className="form-control" placeholder="dd. mm .yyyy" />
                                        </div>
                                        <div className="col-sm-6 mb-4">
                                            <label className="form-label">Phone</label>
                                            <input type="text" className="form-control" defaultValue="+123456789" />
                                        </div>
                                        <div className="col-sm-6 mb-4">
                                            <label className="form-label">Email address</label>
                                            <input type="text" className="form-control" defaultValue="demo@gmail.com" />
                                        </div>
                                        <div className="col-sm-6 mb-4">
                                            <label className="form-label">Country</label>
                                            <Select options={options3}  className="custom-react-select" 
                                                defaultValue={options3[0]}
                                                isSearchable={false}
                                            />
                                        </div>
                                        <div className="col-sm-6 mb-4">
                                            <label className="form-label">City</label> 
                                            <Select options={options4}  className="custom-react-select" 
                                                defaultValue={options4[0]}
                                                isSearchable={false}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="card-footer">
                                    <button className="btn btn-primary me-1">UPDATE</button>
                                    <Link to={"#"} className="btn btn-link">Forgot your password?</Link>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default EditProfile;