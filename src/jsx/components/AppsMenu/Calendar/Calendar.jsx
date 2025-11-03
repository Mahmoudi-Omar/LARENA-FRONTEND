import EventCalendar from "./EventCalendar";
import PageTitle from "../../../layouts/PageTitle";

const Calendar = () => {
   return (
      <>        
         <PageTitle activeMenu="Calendar" motherMenu="Dashboard" />
         <div className="container-fluid">
            <EventCalendar />
         </div>         
      </>
   );
};

export default Calendar;
