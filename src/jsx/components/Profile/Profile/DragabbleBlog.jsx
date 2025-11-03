import { Component, Fragment } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { SVGICON } from "../../../constant/theme";

const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    return result;
};

class DraggableBlog extends Component {
    constructor(props) {
        super(props);
        this.state = {
            items: [
                { id: "input1", title: 'Compete this projects Monday', styleChange: 'text-warning', icon: SVGICON.Stopboard },
                { id: "input2", title: 'Compete this projects Sunday', styleChange: 'text-success', icon: SVGICON.RightClick },
                { id: "input3", title: 'Compete this projects Tuesday', styleChange: 'text-warning', icon: SVGICON.Stopboard },
                { id: "input4", title: 'Compete this projects Monday', styleChange: 'text-success', icon: SVGICON.RightClick },
                { id: "input5", title: 'Compete this projects Friday', styleChange: 'text-warning', icon: SVGICON.Stopboard }
            ]
        };
        this.onDragEnd = this.onDragEnd.bind(this);
    }

    onDragEnd(result) {
        if (!result.destination) {
            return;
        }

        const items = reorder(
            this.state.items,
            result.source.index,
            result.destination.index
        );

        this.setState({
            items
        });
    }
    render() {
        return (
            <Fragment>                
                <DragDropContext onDragEnd={this.onDragEnd}>
                    <Droppable droppableId="droppable">
                        {(provided, _) => (
                            <div
                                {...provided.droppableProps}
                                ref={provided.innerRef}
                            >
                                {this.state.items.map((item, index) => (
                                    <Draggable key={item.id} draggableId={item.id} index={index}>
                                        {(provided, _) => (
                                            <div
                                                ref={provided.innerRef}
                                                {...provided.draggableProps}
                                                {...provided.dragHandleProps}
                                                className="list-group-item draggable p-3"
                                            >                                              
                                                <span className={`d-block mb-2 ${item.styleChange}`}>
                                                    {item.icon}
                                                    {" "}Latest to do's
                                                </span>
                                                <div className="d-flex justify-content-between flex-wrap">
                                                    <div className="d-flex gap-3">
                                                        <div className="draggable-handle">
                                                            {SVGICON.Dotes}
                                                        </div>
                                                        <div className="clearfix">
                                                            <div className="form-check">
                                                                <input type="checkbox" className="form-check-input" id={`customCheckBox ${item.id}`} required />
                                                                <label className="form-check-label text-black" htmlFor={`customCheckBox ${item.id}`}>{item.title}</label>
                                                            </div>
                                                            <span>2023-12-26 07:15:00</span>
                                                        </div>
                                                    </div>
                                                    <div className="clearfix">
                                                        <div className="btn btn-square btn-danger light btn-sm">
                                                            <i className="fa-regular fa-trash-can" />
                                                        </div>
                                                        <div className="btn btn-square btn-primary light btn-sm ms-1">
                                                            <i className="fa fa-pen"/>
                                                        </div>
                                                    </div>
                                                </div>                                              
                                            </div>

                                        )}
                                    </Draggable>
                                ))}
                                {provided.placeholder}
                            </div>
                        )}
                    </Droppable>
                </DragDropContext>
            </Fragment>
        );
    }
}
export default DraggableBlog;