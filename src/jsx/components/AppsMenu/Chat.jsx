import { Link } from "react-router-dom";
import { IMAGES, SVGICON } from "../../constant/theme";

const mediaImage = [
    { profile: IMAGES.smallavatar1 },
    { profile: IMAGES.smallavatar3 },
    { profile: IMAGES.smallavatar5 },
    { profile: IMAGES.smallavatar7 },
    { profile: IMAGES.smallavatar9 },
    { profile: IMAGES.smallavatar10 },
    { profile: IMAGES.smallavatar8 },
    { profile: IMAGES.smallavatar6 },
    { profile: IMAGES.smallavatar4 },
    { profile: IMAGES.smallavatar2 },
    { profile: IMAGES.smallavatar3 },
    { profile: IMAGES.smallavatar4 },
]

const Mediafiles = [
    {
        title: "index.html",
        img: IMAGES.GoogleDoc,
        size: "3 Items December 27th, 2021 04:56 AM - 10.0 MB",
    },
    {
        title: "video.mp4",
        img: IMAGES.PlayButton,
        size: "3 Items December 27th, 2021 04:56 AM - 10.0 MB",
    },
    {
        title: "songs.mp4",
        img: IMAGES.MusicNotes,
        size: "3 Items December 27th, 2021 04:56 AM - 10.0 MB",
    },
    {
        title: "document.pdf",
        img: IMAGES.ChatPdf,
        size: "3 Items December 27th, 2021 04:56 AM - 10.0 MB",
    },
    {
        title: "songs.mp3",
        img: IMAGES.MusicNotes,
        size: "3 Items December 27th, 2021 04:56 AM - 10.0 MB",
    },
    {
        title: "screenshot.png",
        img: IMAGES.GoogleDoc,
        size: "3 Items December 27th, 2021 04:56 AM - 10.0 MB",
    },
];


const chatUsers = [
    {
        name: "Oliver Noah",
        avatar: IMAGES.smallavatar4,
        message: "Good morning!",
        time: "1 MIN",
        online: true,
    },
    {
        name: "Amelia Rose",
        avatar: IMAGES.smallavatar3,
        message: "Got it!",
        time: "2 MIN",
        online: false,
    },
    {
        name: "Elijah James",
        avatar: IMAGES.smallavatar2,
        message: "Welcome back",
        time: "5 MIN",
        online: true,
    },
    {
        name: "Isabella Claire",
        avatar: IMAGES.smallavatar1,
        message: "I'm looking to spend",
        time: "5 MIN",
        online: true,
    },
    {
        name: "William Jasper",
        avatar: IMAGES.smallavatar10,
        message: "we have a great",
        time: "1 MIN",
        online: true,
    },
    {
        name: "Harper Joy",
        avatar: IMAGES.smallavatar9,
        message: "Welcome back",
        time: "2 MIN",
        online: false,
    },
    {
        name: "Alexander Finn",
        avatar: IMAGES.smallavatar8,
        message: "Welcome back",
        time: "5 MIN",
        online: true,
    },
    {
        name: "Emily Kate",
        avatar: IMAGES.smallavatar7,
        message: "Welcome back",
        time: "5 MIN",
        online: true,
    },
    {
        name: "Jackson Miles",
        avatar: IMAGES.smallavatar6,
        message: "Welcome back",
        time: "1 MIN",
        online: true,
    },
    {
        name: "Evelyn Hope",
        avatar: IMAGES.smallavatar7,
        message: "Welcome back",
        time: "2 MIN",
        online: false,
    },
    {
        name: "Henry Mason",
        avatar: IMAGES.smallavatar4,
        message: "Welcome back",
        time: "5 MIN",
        online: true,
    },
    {
        name: "Scarlett Elise",
        avatar: IMAGES.smallavatar3,
        message: "Welcome back",
        time: "5 MIN",
        online: true,
    },
    {
        name: "Liam Risher",
        avatar: IMAGES.smallavatar2,
        message: "Welcome back",
        time: "1 MIN",
        online: true,
    },
    {
        name: "Isabella Claire",
        avatar: IMAGES.smallavatar1,
        message: "Welcome back",
        time: "2 MIN",
        online: false,
    },
];

const ChatPage = () => {
    return (
        <div className="container-fluid p-0 mw-100">
            <div className="row g-0">

                {/* <!-- Start - Chat --> */}
                <div className="col-xl-12">
                    <div className="card overflow-hidden full-chatbox-wrapper mb-0 h-auto border-0 rounded-0 shadow-none">
                        <div className="card-body p-0">
                            <div className="row gx-0">
                                <div className="col-xl-3 col-lg-5 chat-border chat-left-area">
                                    <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
                                        <div className="d-flex">
                                            <img src={IMAGES.smallavatar1} className="avatar avatar-sm rounded-circle" alt="" />
                                            <div className="ms-2">
                                                <h6 className="mb-0">Elijah James</h6>
                                                <small className="d-flex align-items-center">Olivia Grace</small>
                                            </div>
                                        </div>
                                        <Link to={"#"} className="btn btn-square btn-primary light btn-sm">
                                            {SVGICON.ChatSetting}
                                        </Link>
                                    </div>
                                    <div className="p-3 bg-body">
                                        <div className="position-relative">
                                            <input type="text" className="form-control bg-light border-0 pe-5" placeholder="Search..." />
                                            <Link to={"#"} className="btn btn-square btn-sm send-btn position-absolute end-0 top-50 translate-middle-y me-3">
                                                {SVGICON.SearchIcon}
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="p-2 ic-scroll chat-users">
                                        {chatUsers.map((user, index) => (
                                            <div key={index} className="d-flex align-items-center p-2 bg-action-light rounded">
                                                <div className="d-inline-block position-relative">
                                                    <img src={user.avatar} alt="" className="rounded-circle avatar avatar-sm" />
                                                    {user.online && (
                                                        <span className="fa fa-circle text-success position-absolute bottom-0 end-0 border border-2 border-white rounded-circle fs-8"></span>
                                                    )}
                                                </div>
                                                <div className="clearfix ms-2">
                                                    <h6 className="fs-13 mb-0 fw-semibold">{user.name}</h6>
                                                    <span className="fs-13">{user.message}</span>
                                                </div>
                                                <div className="clearfix ms-auto">
                                                    <small>{user.time}</small>
                                                </div>
                                            </div>
                                        ))}                                       
                                    </div>
                                </div>
                                <div className="col-xl-5 col-lg-7 border-start flex-column d-flex">
                                    <div className="d-flex justify-content-between p-3 border-bottom">
                                        <div className="d-flex">
                                            <img src={IMAGES.smallavatar4} className="avatar avatar-sm rounded-circle" alt="user" />
                                            <div className="ms-2">
                                                <h6 className="mb-0">Oliver Noah </h6>
                                                <small className="d-flex align-items-center"><i className="fa-solid fa-circle text-success me-1 fs-8"></i> online</small>
                                            </div>
                                        </div>
                                        <div className="clearfix">
                                            <Link to={"#"} className="btn btn-square btn-success btn-sm ms-1">{SVGICON.CallSvg}</Link>
                                            <Link to={"#"} className="btn btn-square btn-primary btn-sm ms-1">{SVGICON.VideoCallSvg}</Link>
                                        </div>
                                    </div>
                                    <div className="p-3 chatbox-wrapper">
                                        <div className="chatbox-content ic-scroll">
                                            <span className="chat-date">27 Feb 2024</span>
                                            <div className="chat-content-left">
                                                <div className="message-item">
                                                    <div className="bubble">Good morning!</div>
                                                    <div className="bubble"> I'm looking for a new laptop</div>
                                                    <div className="message-time">10:30 am</div>
                                                </div>
                                            </div>
                                            <div className="chat-content-right">
                                                <div className="message-item">
                                                    <div className="bubble">Good morning!</div>
                                                    <div className="bubble">Of course, we have a great selection of laptops.</div>
                                                    <div className="message-time">10:30 am</div>
                                                </div>
                                            </div>
                                            <div className="chat-content-left">
                                                <div className="message-item">
                                                    <div className="bubble">I'm looking to spend around $800 to $1,000.</div>
                                                    <div className="message-time">10:30 am</div>
                                                </div>
                                            </div>
                                            <span className="chat-date">Today</span>
                                            <div className="chat-content-right">
                                                <div className="message-item">
                                                    <div className="bubble"> Got it!</div>
                                                    <div className="bubble">We have several options that would suit your needs. Let me show you a few models that match your criteria.</div>
                                                    <div className="message-time">10:30 am</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="chatbox-footer">
                                            <div className="input-wrapper">
                                                <input type="text" className="form-control form-control-lg bg-light border-0"
                                                    style={{ paddingRight: "120px" }} placeholder="Hello honey risher..."
                                                />
                                                <Link to={"#"} className="btn btn-primary send-btn position-absolute end-0 top-50 translate-middle-y me-1">
                                                    Send <i className="fa-solid fa-paper-plane"></i>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 border-start">
                                    <hr className="d-block m-0 d-xl-none" />
                                    <div className="p-3">
                                        <h5>Media</h5>
                                        <div className="d-flex flex-wrap gap-2">
                                            {mediaImage.map((item, ind) => (
                                                <img className="avatar rounded-1" src={item.profile} alt="" key={ind} />
                                            ))}
                                        </div>
                                    </div>
                                    <div className="p-3">
                                        <h5>Files</h5>
                                        <div>
                                            <div className="row g-1">
                                                {Mediafiles.map((file, index) => (
                                                    <div className="col-xxl-4 col-xl-6 col-lg-3 col-sm-4 col-6" key={index}>
                                                        <Link to={"#"} className="text-center px-2 py-3 bg-action-primary rounded text-body d-block">
                                                            <img src={file.img} height="35" alt={file.title} className="mb-2" />
                                                            <h6 className="mb-0 fs-14">{file.title}</h6>
                                                            <small>{file.size}</small>
                                                        </Link>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <!-- End - Chat --> */}

            </div>

        </div>
    )
}
export default ChatPage;