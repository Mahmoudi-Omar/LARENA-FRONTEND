import { Link } from "react-router-dom";
import { IMAGES } from '../../../../constant/theme';
import { Dropdown } from "react-bootstrap";
import { useState } from "react";


const Read = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <div className="container-full">
      <div className="card border-0 mb-0">
        <div className="card-body p-0">
          <div className="row gx-0">
            
            <div className={`col-xxl-2 col-xl-3 col-lg-4 email-left-body ${ openMenu ? "active" : ""}`}>
              <div className="email-left-column ic-scroll" id="email-left">
                <div className="mb-4">
                  <Link to="/email-compose" className="btn btn-lg btn-dark w-100"><i className="fa-solid fa-plus"></i> Compose Email</Link>
                </div>
                <div className="mail-list-group">
                  <Link to="/email-inbox" className="list-group-item active">
                    <i className="fa-regular fa-envelope" /> Inbox
                    <span className="badge badge-purple badge-sm float-end rounded">2</span>
                  </Link>
                  <Link to={"#"} className="list-group-item">
                    <i className="fa-regular fa-paper-plane" /> Sent
                  </Link>
                  <Link to={"#"} className="list-group-item">
                    <i className="fa-regular fa-star" /> Favorite
                  </Link>
                  <Link to={"#"} className="list-group-item">
                    <i className="fa-regular fa-file" /> Draft
                  </Link>
                  <Link to={"#"} className="list-group-item">
                    <i className="fa-solid fa-tag" /> Important
                  </Link>
                  <Link to={"#"} className="list-group-item">
                    <i className="fa-regular fa-clock" /> Scheduled
                  </Link>
                </div>
                <div className="mail-list-group">
                  <h5 className="mb-3 px-3">Categories</h5>
                  <Link to="/email-inbox" className="list-group-item opacity-75"> <i className="fa fa-circle text-primary" /> Work </Link>
                  <Link to="/email-inbox" className="list-group-item opacity-75"> <i className="fa fa-circle text-purple" /> Private </Link>
                  <Link to="/email-inbox" className="list-group-item opacity-75"> <i className="fa fa-circle text-success" /> Support </Link>
                  <Link to="/email-inbox" className="list-group-item opacity-75"> <i className="fa fa-circle text-primary text-danger" /> Social </Link>
                </div>
              </div>
            </div>
            

            {/* <!-- Start - Read Email --> */}
            <div className="col-xxl-10 col-xl-9 col-lg-8">
              <div className="email-right-column">
                <div className="d-flex justify-content-between p-3">
                  <div className="d-flex gap-1">
                    <Link to={"#"} className="btn btn-square btn-sm tp-btn-light btn-primary"><i className="fa fa-archive" /></Link>
                    <Link to={"#"} className="btn btn-square btn-sm tp-btn-light btn-primary"><i className="fa fa-exclamation-circle" /></Link>
                    <Link to={"#"} className="btn btn-square btn-sm tp-btn-light btn-danger"><i className="fa fa-trash" /></Link>
                    <Link to={"#"} className="btn btn-square btn-sm tp-btn-light btn-warning"><i className="fa fa-folder" /></Link>
                    <Dropdown>
                      <Dropdown.Toggle type="button" className="btn btn-square btn-sm tp-btn-light btn-primary i-false">
                        <i className="fa-solid fa-ellipsis-vertical" />
                      </Dropdown.Toggle>
                      <Dropdown.Menu as="ul" align="end">
                        <li><Link to={"#"} className="dropdown-item">Mark as Unread</Link></li>
                        <li><Link to={"#"} className="dropdown-item">Add to Tasks</Link></li>
                        <li><Link to={"#"} className="dropdown-item">Add Star</Link></li>
                        <li><Link to={"#"} className="dropdown-item">Mute</Link></li>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                  <div className="d-block d-lg-none">
                    <Link to={"#"} className={`mobile-email-panel btn btn-square btn-sm tp-btn-light btn-primary ${ openMenu ? "active" : ""}`}
                      onClick={()=>setOpenMenu(!openMenu)}
                    >
                      <i className="fa-solid fa-list-ul"/>
                    </Link>
                  </div>
                </div>
                <div className="right-box-padding p-0">
                  <div className="read-wapper ic-scroll" id="read-content">
                    <div className="read-content">
                      <div className="pt-3 d-sm-flex d-block justify-content-between border-bottom">
                        <div className="clearfix mb-3 d-flex">
                          <img src={IMAGES.smallavatar2} className="avatar avatar-sm me-2" alt="" />
                            <div className="clearfix ms-2">
                              <h5 className="text-primary mb-0">Elijah James</h5>
                              <p className="mb-0">20 May 2020</p>
                            </div>
                        </div>
                        <div className="clearfix mb-3">
                          <Link to={"#"} className="btn btn-square btn-primary btn-sm light"><i className="fa fa-reply"/></Link>
                          <Link to={"#"} className="btn btn-square btn-primary btn-sm light"><i className="fas fa-arrow-right"/></Link>
                          <Link to={"#"} className="btn btn-square btn-danger btn-sm light"><i className="fa fa-trash"/></Link>
                        </div>
                      </div>
                      <div className="mb-2 mt-3">
                        <span>07:23 AM</span>
                        <h5 className="my-1 text-primary">A collection of textile samples lay spread</h5>
                        <p>To: <Link to={"#"}>info@example.com</Link></p>
                      </div>
                      <div className="read-content-body">
                        <h5 className="mb-4">Hi, Elijah James,</h5>
                        <p><strong>Elijah James,</strong> A collection of textile samples lay spread out on the table - Samsa was a travelling salesman - and above it there hung a picture</p>
                        <p>Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus.</p>
                        <p>Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar,</p>
                        <h5 className="pt-3 mb-1">Kind Regards</h5>
                        <p>Mr Smith</p>
                      </div>
                      <div className="clearfix border-top border-bottom py-3 my-3">
                        <button className="btn btn-primary btn-sm me-2"><i className="fa-solid fa-forward" /> Forward</button>
                        <button className="btn btn-secondary btn-sm"><i className="fa-solid fa-reply" /> Reply</button>
                      </div>
                      <div className="mb-3 pt-3">
                        <textarea name="write-email" id="write-email" cols="30" rows="5" className="form-control" placeholder="It's really an amazing.I want to know more about it..!"></textarea>
                      </div>
                    </div>
                    <div className="text-end">
                      <button className="btn btn-primary mb-3" type="button">Send</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>      
          </div>
        </div>
      </div>
    </div>
  );
};

export default Read;