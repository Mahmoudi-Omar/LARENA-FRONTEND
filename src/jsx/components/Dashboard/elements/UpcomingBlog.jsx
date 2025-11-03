import React,{useState} from 'react';
import {Link} from 'react-router-dom';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const eventData = [
    {title:'Development planning' , bord:"border-bottom"},
    {title:'Development planning', bord:"border-bottom"},
    {title:'Development planning', bord:''}
];

const UpcomingBlog = () => {
    const [startDate, setStartDate] = useState(new Date());
    return (
        <>
            <div className="card">
                <div className="card-header border-0 pb-2">
                    <h4 className="card-title">Upcoming Holidays</h4>
                </div>
                <div className="card-body widget-events p-0 dz-calender">
                    <DatePicker selected={startDate} className="form-control" 
                        onChange={(date) => setStartDate(date)}
                        dateFormat="MM-dd-yyyy"
                        inline
                    />    
                    <div className="clearfix border-top p-3 mt-1 pb-2">
                        <h6 className='text-primary mb-1 fw-semibold'>EVENTS</h6>
                        <div className="ic-scroll height150">
                            {eventData.map((item, index)=>(
                                <div className={`d-flex align-items-center py-2 ${item.bord}`} key={index}>
                                    <div className="d-flex align-items-center">
                                        <div className="meta-date">
                                            <h5 className="mb-0 date">20</h5>
                                            <span className="small fw-semibold text-dark">Mon</span>
                                        </div>
                                        <div className="ms-2">
                                            <h5 className="mb-0"><Link to={"#"}>{item.title}</Link></h5>
                                            <span>w3it Technologies</span>
                                        </div>
                                    </div>
                                    <span className="small ms-auto">12:05 PM</span>
                                </div>
                            ))}                            
                        </div>	
                    </div>
                </div>
            </div>  
        </>
    );
};

export default UpcomingBlog;