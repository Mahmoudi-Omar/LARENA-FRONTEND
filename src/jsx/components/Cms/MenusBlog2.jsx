import { useState } from 'react';
import {Link} from 'react-router-dom';
import { Accordion, Collapse } from 'react-bootstrap';
import Nestable from 'react-nestable';

import {MenuAccordBlog1, MenuAccordBlog2} from './MenuAccord';


const AccordBlog1 = () =>{
   const  [nestableOpen, setNestableOpen] = useState(false);
   return(
    <>
        <div className="dd-header">
            <div className="dd-handle">
                <i className="fa-solid fa-arrows-up-down-left-right"></i>
            </div>
            <Link to={"#"} className={`dd-button ${nestableOpen ? "collapsed" : ""}`} 
                onClick={()=>setNestableOpen(!nestableOpen)}
            >
                Contact Us <i className="fa fa-angle-down collapse-indicator"/>
            </Link>
        </div>
        <Collapse in={nestableOpen}>
            <div className="dd-body">               
                <MenuAccordBlog1 />
            </div>
        </Collapse>
    </>
   )
}
const AccordBlog2= ({title}) =>{
    const  [nestableBlog2, setNestableBlog2] = useState(false);
   return(
    <>
        <div className="dd-header">            
            <div className="dd-handle">
                <i className="fa-solid fa-arrows-up-down-left-right" />
            </div>
            <Link to={"#"} className={`dd-button  ${nestableBlog2 ? "collapsed" : ""}`} 
                onClick={()=>setNestableBlog2(!nestableBlog2)}
            >
                {title} <i className="fa fa-angle-down collapse-indicator"/>
            </Link>
        </div>
       <Collapse in={nestableBlog2}>
            <div className="dd-body">
                <MenuAccordBlog2  title={title}/>                
            </div>
        </Collapse>
    </>
   )
}

const ItemList = [
    {id: 0 , text : <AccordBlog1  />}, 
    {id: 1, text : <AccordBlog2 title="Privacy Policy" subtitle="Fashion" />}, 
    {id: 2, text : <AccordBlog2  title = "Terms and Conditions" subtitle="Lifestyle" />}, 
    {id: 3, text : <AccordBlog2  title = "About Us" subtitle="Food" />}, 
    {id: 4, text : <AccordBlog2  title = "Important Information" subtitle="Beauty"/>}, 
];
const renderItem = ({ item }) => item.text;

const MenusBlog2 = () => {
    return (
        <>
            <div className="card">                
                <div className="card-header align-items-center gap-2 gap-sm-3 flex-wrap">
                    <h4 className="card-title">Menu Name</h4>
                    <input type="text" className="form-control w-auto" placeholder="information" />
                    <button type="button" className="btn btn-light ms-sm-auto">Save Menu</button>
                </div>
               
                <div className="card-body">
                    <h6 className="mb-0">Menu Structure</h6>
                    <p>Add menu items from the column on the left.</p>                    
                    <div className="dd nestable-style1" id="nestable">
                        <ol className="dd-list ps-0" id="accordionExample-1">                                    
                            <li className="dd-item menu-ac-item" >
                                <Nestable
                                    items={ItemList}
                                    renderItem={renderItem}
                                    className='ps-0'
                                />  
                                
                            </li>
                        </ol>
                    </div>                    
                </div>	
                <div className="card-footer d-flex justify-content-between">                    
                    <button type="button" className="btn text-danger">Delete Menu</button>								 
					<button type="button" className="btn btn-light">Save Menu</button>
                </div>
            </div>            
        </>
    );
};



export default MenusBlog2;