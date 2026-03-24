import { Fragment, useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { SVGICON } from "../../../constant/theme";
import paymentsApi from "../../../../api/paymentsApi";
import { toast } from "react-toastify";

const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

function DraggableBlog({ payments = [] }) {
  const [items, setItems] = useState([]);

  // Sync payments → local state
  useEffect(() => {
    setItems(payments);
  }, [payments]);

  const onDragEnd = (result) => {
    if (!result.destination) return;

    setItems((prev) =>
      reorder(prev, result.source.index, result.destination.index),
    );
  };

  const formatDate = (dateString) =>
    new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(new Date(dateString));

  const getPaymentStatus = (item) => {
    const now = new Date();
    const expiry = new Date(item.expiryDate);

    return expiry < now
      ? { text: "Done", className: "text-warning" }
      : { text: "In progress", className: "text-success" };
  };

  const removePayment = async (id) => {
    try {
      await paymentsApi.removePayment(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      toast.success("✅ Payment removed successfully!");
    } catch (error) {
      toast.error(`❌ Cannot remove payment: error`);
      return error;
    }
  };

  return (
    <Fragment>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="droppable">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef}>
              {items.map((item, index) => {
                const status = getPaymentStatus(item);

                return (
                  <Draggable
                    key={item._id}
                    draggableId={item._id}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="list-group-item draggable p-3"
                      >
                        <span className={`badge ${status.className}`}>
                          {status.text}
                        </span>

                        <div className="d-flex justify-content-between flex-wrap mt-2">
                          <div className="d-flex gap-3">
                            <div className="draggable-handle">
                              {SVGICON.Dotes}
                            </div>
                            <div className="clearfix">
                              <span>
                                {formatDate(item.paymentDate)} –{" "}
                                {formatDate(item.expiryDate)}
                              </span>
                            </div>
                          </div>

                          <div className="clearfix">
                            <div
                              onClick={() => removePayment(item._id)}
                              className="btn btn-square btn-danger light btn-sm"
                            >
                              <i className="fa-regular fa-trash-can" />
                            </div>
                            <div className="btn btn-square btn-primary light btn-sm ms-1">
                              <i className="fa fa-pen" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </Fragment>
  );
}

export default DraggableBlog;
