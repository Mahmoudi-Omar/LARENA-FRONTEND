import { Fragment } from "react";

function ActivityBlog() {
    return (
        <Fragment>
            <div className="card">
                <div className="card-header">
                    <h4 className="card-title mb-0">Activity</h4>
                </div>
                <div className="card-body ic-scroll height370">
                    <div className="widget-timeline1">
                        <ul className="timeline">
                            <li>
                                <span className="timeline-status">08:30</span>
                                <div className="timeline-badge border-dark"></div>
                                <div className="timeline-panel">
                                    <span>Started the day with a fresh perspective—embracing challenges like a pro.</span>
                                </div>
                            </li>
                            <li>
                                <span className="timeline-status">11:25</span>
                                <div className="timeline-badge border-success"></div>
                                <div className="timeline-panel">
                                    <span><span className="text-secondary fs-14 fw-semibold">Video uploaded</span> and shared with the world.</span>
                                </div>
                            </li>
                            <li>
                                <span className="timeline-status">09:28</span>
                                <div className="timeline-badge border-danger"></div>
                                <div className="timeline-panel">
                                    <span className="text-secondary fs-14 fw-semibold">John made a smart move—grabbed a deal worth <span className="text-primary">$350</span></span>
                                </div>
                            </li>
                            <li>
                                <span className="timeline-status">15:40</span>
                                <div className="timeline-badge border-info"></div>
                                <div className="timeline-panel">
                                    <span>Mashable, a news website and blog, goes live.</span>
                                </div>
                            </li>
                            <li>
                                <span className="timeline-status">23:12</span>
                                <div className="timeline-badge border-warning"></div>
                                <div className="timeline-panel">
                                    <span><span className="text-secondary fs-14 fw-semibold">Breaking news:</span> Mashable emerges as a go-to hub for all things trending.</span>
                                </div>
                            </li>
                            <li>
                                <span className="timeline-status">02:40</span>
                                <div className="timeline-badge border-primary"></div>
                                <div className="timeline-panel">
                                    <span>Revisited an old memory—shared this on my FB wall a while ago.</span>
                                </div>
                            </li>
                            <li>
                                <span className="timeline-status">10:30</span>
                                <div className="timeline-badge border-success"></div>
                                <div className="timeline-panel">
                                    <span>Another video making rounds—content is king!</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </Fragment>
    )
}
export default ActivityBlog;