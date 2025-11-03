import {Link} from 'react-router-dom';

const TopMenus = ({id}) => {
    return (
        <ul className="nav nav-tabs-standard pt-4 mb-3 nav-scroll nav-scroll-auto-xl" id="pills-tab" role="tablist">
            <li className="nav-item">
                <Link to={"/aikit/auto-write"} className={`nav-link border-s-1 ${id === 1 ? 'active' : ''}`}>Auto Writer</Link>
            </li>
            <li className="nav-item">
                <Link to={"/aikit/scheduled"} className={`nav-link ${id === 2 ? 'active' : ''}`}>Scheduler</Link>
            </li>
            <li className="nav-item">
                <Link to={"/aikit/repurpose"} className={`nav-link ${id === 3 ? 'active' : ''}`}>Repurpose</Link>
            </li>
            <li className="nav-item">
                <Link to={"/aikit/rss"} className={`nav-link ${id === 4 ? 'active' : ''}`}>RSS</Link>
            </li>
            <li className="nav-item">
                <Link to={"/aikit/chatbot"} className={`nav-link ${id === 5 ? 'active' : ''}`}>Chatbot</Link>
            </li>
            <li className="nav-item">
                <Link to={"/aikit/fine-tune-models"} className={`nav-link ${id === 6 ? 'active' : ''}`}>Fine-tune Models</Link>
            </li>
            <li className="nav-item">
                <Link to={"/aikit/prompt"} className={`nav-link ${id === 7 ? 'active' : ''}`}>AI Menu Prompts</Link>
            </li>
            <li className="nav-item">
                <Link to={"/aikit/setting"} className={`nav-link ${id === 8 ? 'active' : ''}`}>Settings</Link>
            </li> 
            <li className="nav-item">
                <Link to={"/aikit/import"} className={`nav-link border-s-2 ${id === 9 ? 'active' : ''}`}>Export/Import Settings</Link>
            </li>
        </ul>
    );
};

export default TopMenus;