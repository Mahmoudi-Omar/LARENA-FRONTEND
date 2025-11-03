import {useState, useRef, useEffect} from 'react';
import {Link} from 'react-router-dom';
import PageTitle from '../../layouts/PageTitle';

const tableData = [
    { title: 'Aaron', designation: 'Civil Engineer', rating : '4', added : 'John Marry', date: '14 April 2023' },
    { title: 'Cedric', designation: 'Software Engineer', rating : '3', added : 'Caty Fsa', date: '17 April 2023' },
    { title: 'Ethan', designation: 'Website Engineer', rating : '2', added : 'John Marry', date: '19 April 2023' },
    { title: 'Jack', designation: 'Civil Engineer', rating : '4', added : 'Geeta Marry', date: '14 April 2023' },
    { title: 'Joe', designation: 'Software Engineer', rating : '3', added : 'Caty Fsa', date: '12 April 2023' },
    { title: 'Khalid', designation: 'Electrical Engineer', rating : '4', added : 'Geeta Marry', date: '10 May 2023' },
    { title: 'Morris', designation: 'Computer Enginner', rating : '3', added : 'John Marry', date: '11 May 2023' },
    { title: 'Peter', designation: 'Software Enginner', rating : '4', added : 'John Marry', date: '14 April 2023' },
    { title: 'Robin', designation: 'Computer Enginner', rating : '2', added : 'Caty Fsa', date: '25 May 2023' },
    { title: 'Samuel', designation: 'Civil Enginner', rating : '3', added : 'Geeta Marry', date: '14 April 2023' },
    { title: 'Sandy', designation: 'Electrical Enginner', rating : '4', added : 'John Marry', date: '19 May 2023' },
    { title: 'Scott', designation: 'Software Engineer', rating : '3', added : 'Caty Fsa', date: '30 April 2023' },  
];


const Performance = () => {
    const [data, setData] = useState(
		document.querySelectorAll("#empoloyees-tblwrapper tbody tr")
	);
	const sort = 12;
	const activePag = useRef(0);
	const [test, settest] = useState(0);
	const chageData = (frist, sec) => {
		for (var i = 0; i < data.length; ++i) {
			if (i >= frist && i < sec) {
				data[i].classList.remove("d-none");
			} else {
				data[i].classList.add("d-none");
			}
		}
	};
   
   useEffect(() => {
      setData(document.querySelectorAll("#empoloyees-tblwrapper tbody tr"));
	}, [test]);

   activePag.current === 0 && chageData(0, sort);
//    let paggination = Array(Math.ceil(data.length / sort))
//       .fill()
//       .map((_, i) => i + 1);
	// const onClick = (i) => {
	// 	activePag.current = i;
	// 	chageData(activePag.current * sort, (activePag.current + 1) * sort);
	// 	settest(i);
	// };       
    return (
        <>            
            <PageTitle motherMenu={"Dashboard"} activeMenu={"Performance"} />
            <div className='container-fluid'>
                <div className='row'>
                    <div className="col-xl-12">
                        <div className="card">
                            <div className="card-header border-0">
								<h4 className="card-title">Performance Indicators</h4>
							</div>
                            <div className="card-body table-card-body px-0 pt-0 pb-2">
                                <div className="table-responsive">                                              
                                    <div id="empoloyees-tblwrapper" className="dataTables_wrapper no-footer">
                                        <table id="projects-tbl" className="table table-bottom-borderless m-0">
                                            <thead className="table-light">
                                                <tr>
                                                    <th className="mw-150">Title</th>
                                                    <th className="mw-150">Designation</th>
                                                    <th className="mw-150">Rating</th>
                                                    <th className="mw-150">Added By</th>   
                                                    <th className="mw-150">Created Date</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {tableData.map((item, index)=>(
                                                    <tr key={index}>
                                                        <td>
                                                            <Link to={"#"}>{item.title}</Link>
                                                        </td>
                                                        <td><span>{item.designation}</span></td>
                                                        <td>
                                                            {item.rating === '4' ?
                                                                <>
                                                                    <i className="fa-sharp fa-solid fa-star text-orange"></i>{" "}
                                                                    <i className="fa-sharp fa-solid fa-star text-orange"></i>{" "}
                                                                    <i className="fa-sharp fa-solid fa-star text-orange"></i>{" "}                                                            
                                                                    <i className="fa-solid fa-star-half-stroke text-orange"></i>{" "}
                                                                </>
                                                                : 
                                                                item.rating === '3' ?
                                                                <>
                                                                    <i className="fa-sharp fa-solid fa-star text-orange"></i>{" "}
                                                                    <i className="fa-sharp fa-solid fa-star text-orange"></i>{" "}                                                                    
                                                                    <i className="fa-solid fa-star-half-stroke text-orange"></i>{" "}
                                                                    <i className="fa-solid fa-star-half-stroke text-orange"></i>{" "}
                                                                </>
                                                                : 
                                                                item.rating === '2' ?
                                                                    <>
                                                                        <i className="fa-sharp fa-solid fa-star text-orange"></i>{" "}
                                                                        <i className="fa-sharp fa-solid fa-star text-orange"></i>{" "}                                                                    
                                                                        <i className="fa-solid fa-star-half-stroke text-orange"></i>{" "}
                                                                        <i className="fa-solid fa-star-half-stroke text-orange"></i>{" "}
                                                                    </>
                                                                : 
                                                                <>
                                                                    <i className="fa-sharp fa-solid fa-star text-orange"></i>{" "}                                                                 
                                                                    <i className="fa-solid fa-star-half-stroke text-orange"></i>{" "}
                                                                    <i className="fa-solid fa-star-half-stroke text-orange"></i>{" "}
                                                                    <i className="fa-solid fa-star-half-stroke text-orange"></i>{" "}
                                                                </>

                                                                }
                                                            <span>{item.rating}.0</span>
                                                        </td>
                                                        <td>
                                                            <span>{item.added}</span>
                                                        </td>
                                                        <td>
                                                            <span>{item.date}</span>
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
        </>
    );
};

export default Performance;