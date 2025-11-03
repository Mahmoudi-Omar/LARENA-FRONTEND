import {Link} from 'react-router-dom';
import { IMAGES } from '../../../constant/theme';

const usergridblog = [
    { id:'active', image:IMAGES.middleavatar1, title:'Sophia Ava', email:'demo1@gmail.com', posts:'175', followers:'50', following:'30', position:'Software Engineer', Joining:'15 Feb 2023'},
    { id:'deactive', image:IMAGES.middleavatar3, title:'Alexandra Joi', email:'demo2@gmail.com', posts:'172', followers:'47', following:'20', position:'Web Doveloper', Joining:'10 Jan 2023'},
    { id:'active', image:IMAGES.middleavatar4, title:'Amelia Mia', email:'demo3@gmail.com', posts:'180', followers:'90', following:'40', position:'App Doveloper', Joining:'27 March 2022'},
    { id:'deactive', image:IMAGES.middleavatar2, title:'Olivia Emma', email:'demo4@gmail.com', posts:'1500', followers:'310', following:'10', position:'IT Head', Joining:'27 March 2022'},
    { id:'active', image:IMAGES.middleavatar5, title:'Sophia Ava', email:'demo1@gmail.com', posts:'175', followers:'50', following:'30', position:'Software Engineer', Joining:'15 Feb 2023'},
    { id:'deactive', image:IMAGES.middleavatar6, title:'Alexandra Joi', email:'demo5@gmail.com', posts:'172', followers:'47', following:'20', position:'Web Doveloper', Joining:'10 Jan 2023'},
    { id:'active', image:IMAGES.middleavatar7, title:'Amelia Mia', email:'demo6@gmail.com', posts:'180', followers:'90', following:'40', position:'App Doveloper', Joining:'27 March 2022'},
    { id:'deactive', image:IMAGES.middleavatar1, title:'Olivia Emma', email:'demo2@gmail.com', posts:'1500', followers:'310', following:'10', position:'IT Head', Joining:'27 March 2022'},
    { id:'active', image:IMAGES.middleavatar4, title:'Sophia Ava', email:'demo1@gmail.com', posts:'175', followers:'50', following:'30', position:'Software Engineer', Joining:'15 Feb 2023'},
    { id:'active', image:IMAGES.middleavatar8, title:'Alexandra Joi', email:'demo2@gmail.com', posts:'172', followers:'47', following:'20', position:'Web Doveloper', Joining:'10 Jan 2023'},
    { id:'deactive', image:IMAGES.middleavatar3, title:'Amelia Mia', email:'demo3@gmail.com', posts:'180', followers:'90', following:'40', position:'App Doveloper', Joining:'27 March 2022'},
    { id:'deactive', image:IMAGES.middleavatar5, title:'Olivia Emma', email:'demo4@gmail.com', posts:'1500', followers:'310', following:'10', position:'IT Head', Joining:'27 March 2022'},
];

const GridTab = () => {
    return (
        <>
            <div className="row">
                {usergridblog.map((item,index)=>(
                    <div className="col-xxl-3 col-xl-4 col-sm-6" key={index}>
                        <div className="card">
                            <div className="card-body text-center">
                                <div className="card-use-box">
                                    <div className="position-relative d-inline-block mx-auto mb-2">
                                        <img src={item.image} className="avatar avatar-xl rounded-circle border border-4 border-light" alt="" />
                                        <span 
                                            className={`position-absolute bottom-0 end-0 border border-2 border-white rounded-circle mb-lg-3 mb-2 me-2 fa fa-circle fs-8 ${item.id ==="active" ? "text-success":"text-danger"}`}>
                                        </span>
                                    </div>
                                    <div className="clearfix mb-3">
                                        <h4 className="mb-0">{item.title}</h4>
                                        <p className="mb-0">{item.email}</p>
                                    </div>
                                    <ul className="d-flex justify-content-center gap-4 mb-3">
                                        <li className="d-grid">
                                            <span className="fs-4 fw-semibold text-primary">{item.posts}</span>
                                            <span>Posts</span>
                                        </li>
                                        <li className="d-grid">
                                            <span className="fs-4 fw-semibold text-primary">{item.followers}</span>
                                            <span>Followers</span>
                                        </li>
                                        <li className="d-grid">
                                            <span className="fs-4 fw-semibold text-primary">{item.following}</span>
                                            <span>Following</span>
                                        </li>
                                    </ul>
                                    <ul className="mb-4 text-center">
                                        <li className="my-1 d-flex gap-2 justify-content-center">
                                            <span className="text-primary">Position: </span>
                                            <span>{item.position}</span>
                                        </li>
                                        <li className="my-1 d-flex gap-2 justify-content-center">
                                            <span className="text-primary">Joining Date: </span>
                                            <span>{item.Joining}</span>
                                        </li>
                                    </ul>
                                    <div className="d-flex gap-2">
                                        <Link to={"#"} className="btn btn-primary w-100">Message</Link>
                                        <Link to={"#"} className="btn btn-secondary w-100">Following</Link>
                                    </div>                                    
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>  
        </>
    );
};

export default GridTab;