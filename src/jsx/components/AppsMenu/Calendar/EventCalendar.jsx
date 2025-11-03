import React, { useEffect, useState, useRef } from "react";
import { Col, Row, Card, Modal } from "react-bootstrap";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin, { Draggable } from "@fullcalendar/interaction";
import Alert from "sweetalert2";
import { Link } from "react-router-dom";

const EventCalendar = () => {
   const [showModal, setShowModal] = useState(false);
   const [calendarEvents, setCalendarEvents] = useState([
      { title: "Atlanta Monster", start: new Date("2025-05-07 00:00"), id: "99999991" },
      { title: "My Favorite Movie", start: new Date("2025-05-11 00:00"), id: "99999992" },
      { title: "Enggement Function", start: new Date("2025-05-17 00:00"), id: "99999993" },
      { title: "Marrige Function", start: new Date("2025-05-23 00:00"), id: "99999994" },
      { title: "Party With Friends", start: new Date("2025-05-26 00:00"), id: "99999995" },
      { title: "Atlanta Monster", start: new Date("2025-06-07 00:00"), id: "99999991" },
      { title: "My Favorite Movie", start: new Date("2025-06-11 00:00"), id: "99999992" },
      { title: "Enggement Function", start: new Date("2025-06-17 00:00"), id: "99999993" },
      { title: "Marrige Function", start: new Date("2025-06-23 00:00"), id: "99999994" },
      { title: "Party With Friends", start: new Date("2025-06-26 00:00"), id: "99999995" },
   ]);
   const [events] = useState([
      { title: "New Theme Release", id: "1", style: "primary" },
      { title: "My Event", id: "2", style: "warning" },
      { title: "Meet Manager", id: "3", style: "danger" },
      { title: "Create New Theme", id: "4", style: "info" },
      { title: "Project Launch ", id: "5", style: "dark" },
      { title: "Meeting", id: "6", style: "secondary" },
   ]);

   const calendarRef = useRef(null);

   useEffect(() => {
      const draggableEl = document.getElementById("external-events");
      if (draggableEl) {
         new Draggable(draggableEl, {
            itemSelector: ".fc-event",
            eventData: (eventEl) => ({
               title: eventEl.getAttribute("title"),
               id: eventEl.getAttribute("data"),
            }),
         });
      }
   }, []);

   const handleEventClick = (eventClick) => {
      const event = eventClick.event;
      Alert.fire({
         title: event.title,
         html: `
            <div class="table-responsive">
               <table class="table">
                  <tbody>
                     <tr><td>Title</td><td><strong>${event.title}</strong></td></tr>
                     <tr><td>Start Time</td><td><strong>${event.start}</strong></td></tr>
                  </tbody>
               </table>
            </div>
         `,
         showCancelButton: true,
         confirmButtonColor: "#d33",
         cancelButtonColor: "#3085d6",
         confirmButtonText: "Remove Event",
         cancelButtonText: "Close",
      }).then((result) => {
         if (result.isConfirmed) {
            event.remove();
            Alert.fire("Deleted!", "Your Event has been deleted.", "success");
         }
      });
   };

   return (
      <>
         <Row>
            <Col xxl={3} xl={4}>
               <Card className="h-auto">
                  <div className="card-header d-block border-0 pb-0">
                     <h4 className="card-title">Calendar</h4>
                     <p className="mb-0">Drag and drop your event or click in the calendar</p>
                  </div>
                  <Card.Body>
                     <div id="external-events">
                        {events.map((event) => (
                           <div
                              key={event.id}
                              className={`fc-event external-event justify-content-start mb-2 light btn btn-${event.style}`}
                              title={event.title}
                              data={event.id}
                           >
                              <i className="fa-solid fa-circle" /> {event.title}
                           </div>
                        ))}
                     </div>
                     <div className="form-check checkbox-event my-4">
                        <input className="form-check-input" type="checkbox" id="drop-remove" />
                        <label className="form-check-label" htmlFor="drop-remove">Remove After Drop</label>
                     </div>
                     <Link to="#" className="btn-event btn btn-primary w-100" onClick={() => setShowModal(true)}>
                        <i className="fa fa-plus" /> Create New
                     </Link>
                  </Card.Body>
               </Card>
            </Col>
            <Col xxl={9} xl={8}>
               <Card>
                  <Card.Body>
                     <div className="app-fullcalendar" id="mycalendartest">
                        <FullCalendar
                           plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                           headerToolbar={{
                              start: "prev,next today",
                              center: "title",
                              end: "dayGridMonth,timeGridWeek,timeGridDay",
                           }}
                           editable
                           droppable
                           events={calendarEvents}
                           eventClick={handleEventClick}
                           ref={calendarRef}
                        />
                     </div>
                  </Card.Body>
               </Card>
            </Col>
         </Row>

         <Modal centered show={showModal} onHide={() => setShowModal(false)}>
            <div className="modal-header">
               <h4 className="modal-title">Add a Category</h4>
               <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
            </div>
            <div className="modal-body">
               <form>
                  <div className="row">
                     <div className="col-md-12 mb-3">
                        <label className="form-label">Category Name</label>
                        <input className="form-control" type="text" name="category-name" />
                     </div>
                     <div className="col-md-12 mb-3">
                        <label className="form-label">Choose Category Color</label>
                        <select className="form-select" name="category-color">
                           <option value="success">Success</option>
                           <option value="danger">Danger</option>
                           <option value="info">Info</option>
                           <option value="pink">Pink</option>
                           <option value="primary">Primary</option>
                           <option value="warning">Warning</option>
                        </select>
                     </div>
                  </div>
               </form>
            </div>
            <div className="modal-footer">
               <button type="button" className="btn btn-danger light" onClick={() => setShowModal(false)}>Close</button>
               <button type="button" className="btn btn-primary" onClick={() => setShowModal(false)}>Save</button>
            </div>
         </Modal>
      </>
   );
};

export default EventCalendar;