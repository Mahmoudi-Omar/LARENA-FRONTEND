import { Link } from "react-router-dom";

const PageTitle = ({ motherMenu, activeMenu }) => {
  let path = window.location.pathname.split("/");

  return (
		<>			
			<div className="page-title">
				<nav aria-label="breadcrumb">
				<ol className="breadcrumb">
					<li className="breadcrumb-item">
						<Link to={`/${path[path.length - 1]}`}>{motherMenu}</Link>
					</li>
					<li className="breadcrumb-item active" aria-current="page">{activeMenu}</li>
				</ol>
			</nav>
		</div>
		</>
    	
  );
};

export default PageTitle;
