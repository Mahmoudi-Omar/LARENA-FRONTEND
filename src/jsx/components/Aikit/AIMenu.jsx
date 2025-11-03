import React, { useState } from 'react';
import { Accordion } from 'react-bootstrap';
import {Link} from 'react-router-dom'; 

import { Slider } from 'rsuite';
import "rsuite/dist/rsuite.min.css"

// import RangeSlider from "react-range-slider-input";
// npm install range-slider-input
// import "react-range-slider-input/dist/style.css";
//
import TopMenus from './TopMenus';
import MainContent from './MainContent';
import PageTitle from '../../layouts/PageTitle';
import { SVGICON } from '../../constant/theme';


const CountryList = [
	{ name: 'English' },
	{ name: 'Deutsch' },
	{ name: 'Français' },
	{ name: 'Español' },
	{ name: 'Italiano' },
	{ name: 'Português' },
	{ name: 'Dutch' },
	{ name: 'Polski' },
	{ name: 'Русский' },
	{ name: '日本語中文' },
	{ name: 'Português' },
	{ name: 'Brasileiro' },
	{ name: 'Türkçe' },
	{ name: 'Română' },
	{ name: 'Tiếng' },
	{ name: 'العربية' },
	{ name: 'Việt' },
	{ name: 'हिन्दी' },
	{ name: 'Bahasa' },
	{ name: '한국어' },
	{ name: 'Български' },
];

const AccordArray = [
    {id:0, title:'Write a paragraph on this', icon: SVGICON.TripalLine, slidervalue:40},
    {id:1, title:'Continue this text', icon: SVGICON.EditPencil, slidervalue:30},
    {id:2, title:'Generate ideas on this', icon: SVGICON.Bulb, slidervalue:20},
    {id:3, title:'Write an article about this', icon: SVGICON.LetterCard, slidervalue:35},
]

const AIMenu = () => {
    const [data, setData] = useState(
        AccordArray
    );
    const  handleChange = (index, value) => {       
       setData(
        data.map(item => 
            item.id === index
            ? {...item, slidervalue: value}
            : item
        )
       )
    };
    return (
        <>
            <PageTitle activeMenu={'AI Menu Prompts'} motherMenu={'Dashboard'} />
            <div className="container-fluid">
                <div className="row">
					<div className="col-xl-12">                        
                        <MainContent  detail="This is a demo of AIKit plugin made for you to test the experience of using the plugin." 
                            subtitle={`Here you can edit or add new prompts that would appear in the "AI" dropdown menu. You can also reorder the prompts by dragging and dropping them in the order you wish. There are lots of online resources that could help and give you tips & trick on how to best edit prompts. Simply search YouTube/Google for "Prompt engineering" to gain more knowledge on the topic. Add PromptReset Prompts` }
                        />
						<TopMenus  id={7}/>
                        <div className="d-flex align-items-center justify-content-between mb-3">
							<div className="clearfix">
								<Link to={"#"} className="btn btn-primary btn-sm">Save Settings</Link>{" "}
								<Link to={"#"} className="btn btn-secondary btn-sm" data-bs-toggle="modal" data-bs-target="#exampleModal">Add Prompt</Link>
                            </div>
							<Link to={"#"} className="btn-danger btn btn-sm">Reset Prompts</Link>
						</div>
						<Accordion className="accordion-no-active accordion-indicator-none mb-3"  defaultActiveKey="0">
                            {data.map((item, index)=>(                            
                                <Accordion.Item className=" border-0" eventKey={`${index}`} key={index}>
                                    <Accordion.Header >                                         
                                        {item.icon}
                                        {item.title}
                                        <span className="accordion-close">
                                            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M10.0003 18.3337C14.6027 18.3337 18.3337 14.6027 18.3337 10.0003C18.3337 5.39795 14.6027 1.66699 10.0003 1.66699C5.39795 1.66699 1.66699 5.39795 1.66699 10.0003C1.66699 14.6027 5.39795 18.3337 10.0003 18.3337Z" stroke="var(--bs-danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M12.5 7.5L7.5 12.5" stroke="var(--bs-danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                                <path d="M7.5 7.5L12.5 12.5" stroke="var(--bs-danger)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>
                                        </span>                                        
                                    </Accordion.Header>                               
                                    <Accordion.Collapse eventKey={`${index}`}>
                                        <div className="accordion-body py-3">                                           
                                                <div className="row">
                                                    <div className="col-xl-6 col-sm-6">
                                                        <div className="form-check mb-2">
                                                            <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                            <label className="form-check-label" htmlFor="flexCheckDefault">
                                                                Requires text selection
                                                            </label>
                                                        </div>
                                                        <div  className="form-text">Choose this option if you want to enforce text selection in the text editor. Most of the time you will want to leave this option selected. Deselect it only if you are adding a prompt that doesn't require input from author, like if you want OpenAI to generate text about random topic for example.</div>
                                                    </div>
                                                    <div className="col-xl-6 col-sm-6 mb-3 mt-sm-0 mt-3">
                                                        <div className="mb-3 mt-sm-0 mt-3">
                                                        <label htmlFor="exampleFormControlInput1" className="form-label me-2">Default view:</label>
                                                        <div className="d-flex align-items-center flex-wrap">
                                                            <input type="number" className="form-control w-25" id="exampleFormControlInput1" placeholder="10" />
                                                            <div id="emailHelp-1" className="form-text ms-ms-3 ms-0">Controls randomness: Lowering results in less random completions. As the temperature approaches zero, the model will become deterministic and repetitive.</div>
                                                            </div>
                                                        </div>
                                                        
                                                    </div>
                                                    <div className="col-xl-8 col-xxl-8 mt-3">                                                       
                                                       <h5 className="mb-2">Number of words to generate</h5>
                                                        <div className="d-md-flex d-block align-items-center">                                                           
                                                            <div className="form-check-card mb-2">
                                                                <input className="form-check-input" type="radio" name="AiKitPrompt" id="inputAiKit3" defaultChecked />
                                                                <div className="form-check-body">
                                                                    <label htmlFor="inputAiKit3" className="form-check-label mb-3">Number of words</label>
                                                                    <div className="clearfix">
                                                                        <label className="form-label">Fixed number of words</label>
                                                                        <input type="number" className="form-control type-number w-50" placeholder="" defaultChecked/>
                                                                        <div className="form-text fs-12">Choose this option if you want to generate a fixed number of words, regardless of how long the selected text is. This is helpful for certain types of prompts, like generating a paragraph on a certain topic for example.</div>
                                                                    </div>	
                                                                </div>	
                                                            </div>
                                                            <div className="form-check-card mb-2 ms-md-3">
                                                                <input className="form-check-input" type="radio" name="AiKitPrompt" id="inputAiKit4" />
                                                                <div className="form-check-body">
                                                                    <label htmlFor="inputAiKit4" className="form-check-label mb-3">Relative to length of text selected</label>
                                                                    <div className="clearfix">
                                                                        <div className="d-flex justify-content-between mb-3">
                                                                            <label className="form-label">Multiplier</label>
                                                                            <span>2.7x</span>
                                                                        </div>                                                                        
                                                                        <Slider
                                                                            progress                                                                                
                                                                            className="single-thumb mb-4 ai-slider menu-slider"
                                                                            value={item.slidervalue}
                                                                            onChange={value => {
                                                                                handleChange(index, value);
                                                                            }}
                                                                            defaultValue={item.slidervalue}
                                                                        />
                                                                        
                                                                        <div className="form-text fs-12">Choose this option if you want to generate a fixed number of words, regardless of how long the selected text is. This is helpful for certain types of prompts, like generating a paragraph on a certain topic for example.</div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>                                                       
                                                    </div>
                                                    
                                                </div>
                                                
                                                <div className="mt-4 pt-3 border-top">
                                                    <h6>Prompts</h6>
                                                    <div className="d-flex flex-wrap gap-2">
														{CountryList.map((item, ind)=>(															
															<Link to={"#"} key={ind} className="btn btn-sm btn-outline-primary">{item.name}</Link>															
														))}                                                        
                                                    </div>
                                                    <div className="my-3">
                                                        <label htmlFor="exampleInputEmail1" className="form-label">Menu Title</label>
                                                        <input type="text" className="form-control" id="exampleInputEmail1" placeholder="Skriv et afsnit om dette"  />
                                                        <div id="emailHelp-3" className="form-text">This is title that will appear in the AI menu for this prompt.</div>
                                                    </div>
                                                    <div className="mb-3">                                                    
<textarea className="form-control" id="exampleFormControlTextarea1" rows="4"
defaultValue="
Skriv en paragraf om dette emne:

[[text]]

----
Skriv paragraf:
"
/>                                                    
            
                                                    
                                                    <div className="form-text">If this prompt requires text selection, the phrase will be replaced by the selected <span className="badge badge-sm badge-danger light">text</span> before doing the request. Make sure to include it in your prompt.</div>                                                    </div>
                                        
                                                </div>
                                            
                                        </div>
                                    </Accordion.Collapse>
                                </Accordion.Item>
                            ))}
						</Accordion>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AIMenu;