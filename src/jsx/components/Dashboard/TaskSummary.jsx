import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { SVGICON } from '../../constant/theme';
import TaskSummaryBlog from './TaskSummaryBlog';
import EmployeeOffcanvas from '../../constant/EmployeeOffcanvas';
import PageTitle from '../../layouts/PageTitle';


const TaskSummary = () => {
	const task = useRef();
    return (
        <>            
			<PageTitle motherMenu={"Dashboard"} activeMenu={"Task Summary"} />
            <div className="container-fluid">				
				<div className='clearfix'>
					<div className="row kanban-bx g-3">						
						<TaskSummaryBlog />						
					</div>
				</div>
            </div>
			<EmployeeOffcanvas 
                ref={task}
                Title="New Task"
            />

        </>
    );
};

export default TaskSummary;