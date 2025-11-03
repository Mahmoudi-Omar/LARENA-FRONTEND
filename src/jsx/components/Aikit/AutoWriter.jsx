import { useState } from 'react';
import {Link} from 'react-router-dom';
import { Accordion } from 'react-bootstrap';
import Select from 'react-select';
//
import PageTitle from '../../layouts/PageTitle';
import TopMenus from './TopMenus';

import MainContent from './MainContent';
import { IMAGES } from '../../constant/theme';


const tableData = [
    {title:'Landing Page'},
    {title:'Landing Page'},
    {title:'Landing Page'},
    {title:'Landing Page'}
];

const options = [    
    { value: '1', label: 'Product' },
    { value: '2', label: 'Post' },
]

const options1 = [    
    { value: '1', label: 'Uncategorized' },
    { value: '2', label: 'Categorized' },
]

const options2 = [    
    { value: '1', label: 'Draft' },
    { value: '2', label: 'Categorized' },
]

const data = [    
    { icon : IMAGES.England , value: 1, label: 'England', },
    { icon : IMAGES.IndiaFlag, value: 2, label: 'India',  },
    { icon : IMAGES.Arab, value: 3, label: 'UAE' },
]

const AutoWriter = () => {
	const [selectedOption, setSelectedOption] = useState(data[0]);
    const handleChange = e => {
        setSelectedOption(e);
    }
	
    return (
        <>
            <PageTitle activeMenu={'Auto Writer'} motherMenu={'Dashboard'} />
            <div className="container-fluid">
                <div className="row">
					<div className="col-12">                        
                        <MainContent  detail="This is a demo of AIKit plugin made for you to test the experience of using the plugin. Text & images generated in this demo are dummy. In real life, AIKit will call OpenAI API and generate relevant text and images based on your prompts." 
                            subtitle="AIKit Auto Writer is a tool helps you write drafts quickly, but please review and edit before publishing for best results. This is not a substitute for human editing, but a drafting aid. Happy writing!"
                        />
						<TopMenus  id={1}/>
                        <div className="row">
							<div className="col-xl-4">
								<div className="card h-auto">
									<div className="card-header border-0 pb-0">
										<h4 className="card-title">Auto Writer</h4>										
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
										<div className="row">
											<div className="col-xl-12">
												<div className="mb-3">
												  <textarea className="form-control" id="exampleFormControlTextarea1" 
												  	rows="4" 
												  	defaultValue={"Write a brief description of the topic you want to write about..."}
												  />
                                                        
												</div>
												<div className="mb-3">
													<label htmlFor="exampleFormControlInput2" className="form-label">Write a brief description of the topic you want to write about...</label>
													<input type="text" className="form-control" id="exampleFormControlInput2" placeholder="Find My Device" />
												</div>
												
												<label className="form-label">Post type</label>
												<div className="mb-3">													
													<Select options={options}  
														className="custom-react-select"
														defaultValue={options[0]}
														isSearchable={false}
													/>
												</div>
												<label className="form-label">Post category</label>
												<div className="mb-3">													
													<Select options={options1}  
														className="custom-react-select"
														defaultValue={options1[0]}
														isSearchable={false}
													/>
												</div>
												<label className="form-label">Post status</label>
												<div className="mb-3">
													<Select options={options2}  
														className="custom-react-select"
														defaultValue={options2[0]}
														isSearchable={false}
													/>
												</div>
												<div className="mb-0">
													<div className="row align-items-center g-2 mb-3">
														<div className="col-6">
															<label htmlFor="exampleFormControlInput10" className="form-label mb-0">Articles:</label>
														</div>
														<div className="col-6">
															<input type="number" className="form-control type-number" id="exampleFormControlInput10" placeholder="10" />
														</div>
													</div>
													<div className="row align-items-center g-2 mb-3">
														<div className="col-6">
															<label htmlFor="exampleFormControlInput3" className="form-label mb-0">Sections per article:</label>
														</div>
														<div className="col-6">
															<input type="number" className="form-control type-number" id="exampleFormControlInput3" placeholder="10" />
														</div>
													</div>
													<div className="row align-items-center g-2 mb-3">
														<div className="col-6">
															<label htmlFor="exampleFormControlInput4" className="form-label mb-0">Maximum words per section:</label>
														</div>
														<div className="col-6">
															<input type="number" className="form-control type-number" id="exampleFormControlInput4" placeholder="10" />
														</div>
													</div>
												</div>												
											</div>
										</div>
									</div>
									<div className="card-footer d-flex flex-wrap gap-2">
										<div className="clearfix">
											<input type="checkbox" className="btn-check" id="btncheck1" />
											<label className="btn btn-outline-primary btn-sm" htmlFor="btncheck1">Include outline</label>
										</div>
										<div className="clearfix">
											<input type="checkbox" className="btn-check" id="btncheck2" />
											<label className="btn btn-outline-primary btn-sm" htmlFor="btncheck2">Include conclusion</label>
										</div>
										<div className="clearfix">
											<input type="checkbox" className="btn-check" id="btncheck3" />
											<label className="btn btn-outline-primary btn-sm" htmlFor="btncheck3">Include TL;DR</label>
										</div>
										<div className="clearfix">
											<input type="checkbox" className="btn-check" id="btncheck4" />
											<label className="btn btn-outline-primary btn-sm" htmlFor="btncheck4">Include featured article Image3</label>
										</div>
										<div className="clearfix">
											<input type="checkbox" className="btn-check" id="btncheck5" />
											<label className="btn btn-outline-primary btn-sm" htmlFor="btncheck5">Include section images</label>
										</div>
									</div>
									<div className="card-footer text-center">
										<Link to={"#"} className="btn btn-outline-primary me-2">
											<i className="fa-solid fa-arrows-rotate" /> Schedule
										</Link>
										<Link to={"#"} className="btn btn-primary">
											<svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
												<path d="M11.1498 15.1013H7.30563L6.86828 12.8455H4.15205L3.71469 15.1013H0.0546875L2.67883 0.806641H8.52563L11.1498 15.1013ZM6.43092 10.1523L5.62526 5.04211H5.46413L4.65847 10.1523H6.43092Z" fill="white"/>
												<path d="M16.4903 0.806641H12.5771V15.1013H16.4903V0.806641Z" fill="white"/>
											</svg>
											Generate
										</Link>
									</div>
								</div>
							</div>
							<div className="col-xl-8">
								<Accordion className='accordion-card mb-3'>
									<Accordion.Item>
										<Accordion.Header>											
											Prompts
										</Accordion.Header>
										<Accordion.Collapse id="collapseOne" className="collapse">
											<div className="accordion-body px-0">
												<div className="d-flex align-items-center mb-1">
													<h6 className="mb-0">article-title:</h6>
													<span className="badge badge-sm badge-danger light ms-1">description</span>
													<span className="mx-1">,</span>
													<span className="badge badge-sm badge-danger light">section-headlines</span>
												</div>
												<div className="mb-3">
												  <textarea className="form-control bg-transparent" id="exampleFormControlTextarea11" rows="3"
defaultValue='Generate a title for an article that discusses the following topic: 
  [[description]] 
  The article will include the following sections: 
  [[section-headlines]] 

  Title:'
>
                                                    
												  </textarea>
												</div>
												<div className="d-flex align-items-center mb-1">
													<h6 className="mb-0">article-title:</h6>
													<span className="badge badge-sm badge-danger light ms-1">description</span>
													<span className="mx-1">,</span>
													<span className="badge badge-sm badge-danger light">section-headlines</span>
												</div>
												<div className="mb-3">
												  <textarea className="form-control bg-transparent" id="exampleFormControlTextarea2" rows="3"
defaultValue='Generate a title for an article that discusses the following topic: 
  [[description]]
  The article will include the following sections:
  [[section-headlines]]

  Title:'
>                                                   
												  </textarea>
												</div>
												<div className="d-flex align-items-center mb-1">
													<h6 className="mb-0">article-title:</h6>
													<span className="badge badge-sm badge-danger light ms-1">description</span>
													<span className="mx-1">,</span>
													<span className="badge badge-sm badge-danger light">section-headlines</span>
												</div>
												<div className="mb-3">
												  <textarea className="form-control bg-transparent" id="exampleFormControlTextarea3" rows="3"
defaultValue='Generate a title for an article that discusses the following topic:
	[[description]]
	The article will include the following sections:
	[[section-headlines]]

	Title:'
                                                  >
                                                    
												  </textarea>
												</div>
												<div className="d-flex align-items-center mb-1">
													<h6 className="mb-0">article-title:</h6>
													<span className="badge badge-sm badge-danger light ms-1">description</span>
													<span className="mx-1">,</span>
													<span className="badge badge-sm badge-danger light">section-headlines</span>
												</div>
												<div className="mb-3">
												  <textarea className="form-control bg-transparent" id="exampleFormControlTextarea12" rows="3"
defaultValue=' Generate a title for an article that discusses the following topic:
	[[description]]
	The article will include the following sections:
	[[section-headlines]]

	Title:'
                                                  >
                                                   
												  </textarea>
												</div>
												<div className="d-flex align-items-center mb-1">
													<h6 className="mb-0">article-title:</h6>
													<span className="badge badge-sm badge-danger light ms-1">description</span>
													<span className="mx-1">,</span>
													<span className="badge badge-sm badge-danger light">section-headlines</span>
												</div>
												<div className="mb-3">
												  <textarea className="form-control bg-transparent" id="exampleFormControlTextarea12" rows="3"
defaultValue=' Generate a title for an article that discusses the following topic:
	[[description]]
	The article will include the following sections:
	[[section-headlines]]

	Title:'
                                                  >
												  </textarea>
												</div>
												
											</div>
										</Accordion.Collapse>
									</Accordion.Item>
								</Accordion>
								<div className="card h-auto">
									<div className="card-body py-1 px-0">
										<div className="table-responsive ai-table table-responsive-md">
											<table className="table mb-0 table-bottom-borderless ">
												<thead>
													<tr>
														<th className="mw-150">Type</th>
														<th className="mw-250">Title</th>
														<th className="mw-200">Date created</th>
													</tr>
												</thead>
												<tbody>
                                                    {tableData.map((item, ind)=>(
                                                        <tr key={ind}>
                                                            <td>{item.title}</td>
                                                            <td>This is a test title generation</td>
                                                            <td>July {ind + 10}, 2025</td>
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
            </div>
        </>
    );
};

export default AutoWriter;