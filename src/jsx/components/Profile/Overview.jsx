import { Fragment, useState } from "react";
import PageTitle from "../../layouts/PageTitle";
import ProfileOverviewCard from "./ProfileOverviewCard";
import { IMAGES } from "../../constant/theme";
import CardOne from "./OverviewCard/CardOne";
import CardGalleryOne from "./OverviewCard/CardGalleryOne";
import CardGalleryTwo from "./OverviewCard/CardGalleryTwo";
import ParagraphCard from "./OverviewCard/ParagraphCard";
import BgParaCard from "./OverviewCard/BgParaCard";
import ImageCard from "./OverviewCard/ImageCard";
import VideoCard from "./OverviewCard/VideoCard";
import BigImageCard from "./OverviewCard/BigImageCard";
import YoutubeCard from "./OverviewCard/YoutubeCard";
import CommentCard from "./OverviewCard/CommentCard";
import Contributions from "./Profile/Contributions";
import ActivityBlog from "./Profile/ActivityBlog";
import SellingCategories from "./Profile/SellingCategories";
import DraggableBlog from "./Profile/DragabbleBlog";
import { Dropdown } from "react-bootstrap";
import ProjectStatusChart from "./Profile/ProjectStatusChart";
import { Link } from "react-router-dom";
import { useParams, useLocation } from "react-router-dom";
import EvaluationForm from "../Dashboard/elements/EvaluationForm";
import ReactApexChart from "react-apexcharts";
import evaluationsApi from "../../../api/evaluationsApi";
import { useEffect } from "react";

function Overview() {
  const [control, setControl] = useState("Today");
  const [showEvalForm, setShowEvalForm] = useState(false);
  const [evaluations, setEvaluations] = useState([]);
  const [member, setMember] = useState(null);

  const { fullName } = useParams();
  const { state } = useLocation();

  console.log(fullName);

  console.log(state?.memberId);

  const loadEvaluations = async () => {
    if (!state?.memberId) return;
    try {
      const res = await evaluationsApi.getLatest(state.memberId);
      setEvaluations(res.data);
      // We don't have the full member object here, so we construct a fake one for the form
      // The form just needs _id, firstName, lastName, sport
      if (!member) {
        const parts = fullName ? fullName.split("-") : [];
        setMember({
          _id: state.memberId,
          firstName: parts[0] || "Athlete",
          lastName: parts[1] || "",
          sport: "Member",
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadEvaluations();
  }, [state?.memberId]);

  // Radar chart Data
  const avg = (evals, key) => {
    const valid = evals.filter((e) => e[key] != null && e.attendance !== false);
    if (!valid.length) return 0;
    return parseFloat(
      (valid.reduce((s, e) => s + (e[key] || 0), 0) / valid.length).toFixed(1),
    );
  };

  const METRICS = [
    { key: "performanceScore", label: "Overall" },
    { key: "technique", label: "Technique" },
    { key: "speed", label: "Speed" },
    { key: "strength", label: "Strength" },
    { key: "discipline", label: "Discipline" },
    { key: "stamina", label: "Stamina" },
    { key: "teamwork", label: "Teamwork" },
  ];

  const radarSeries = [
    { name: "Avg Score", data: METRICS.map((m) => avg(evaluations, m.key)) },
  ];
  const radarOptions = {
    chart: { type: "radar", toolbar: { show: false } },
    xaxis: { categories: METRICS.map((m) => m.label) },
    yaxis: { min: 0, max: 5, tickAmount: 5 },
    fill: { opacity: 0.25 },
    stroke: { width: 2 },
    markers: { size: 3 },
    colors: ["#283593"],
  };

  return (
    <Fragment>
      <PageTitle activeMenu={"Overview"} motherMenu={"Dashboard"} />
      <div className="container-fluid">
        <div className="card">
          <ProfileOverviewCard
            memberId={state?.memberId}
            activePage="overview"
          />
        </div>
        {/* <div className="tab-content" id="tabContentMyProfileBottom">
                    <div className="row">
                        <div className="col-xxl-5 col-xl-6">
                            <div className="row">                            
                                <div className="col-lg-12">
                                    <CardOne Title="Amelia Rose" Image = {IMAGES.smallavatar1}/>
                                </div>                            
                                <div className="col-lg-12">
                                    <CardGalleryOne />
                                </div>                            
                                <div className="col-lg-12">
                                    <CardGalleryTwo />
                                </div>                            
                                <div className="col-lg-12">
                                    <ParagraphCard/>
                                </div>                            
                                <div className="col-lg-12">
                                    <BgParaCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <ImageCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <VideoCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <BigImageCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <YoutubeCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <CommentCard />
                                </div>                            
                                <div className="col-lg-12">
                                    <CardOne Title="Amelia Rose" Image={IMAGES.smallavatar3} />
                                </div>                            
                                <div className="col-lg-12">
                                    <button type="button" className="btn btn-primary w-100 mb-4">More Feeds</button>
                                </div>
                            </div> 
                        </div>
                        <div className="col-xxl-7 col-xl-6">
                            <div className="row sticky-top z-0">                                
                                <div className="col-xxl-6 col-xl-12 col-md-6">
                                    <Contributions />
                                </div>
                                
                                <div className="col-xxl-6 col-xl-12 col-md-6">
                                    <ActivityBlog />
                                </div>
                                
                                <div className="col-xxl-12 col-xl-12 col-md-12">
                                    <SellingCategories/> 
                                </div>
                                
                              
                                <div className="col-xxl-5 col-xl-12 col-md-6">
                                    <div className="card">
                                        <div className="card-header pb-0 border-0 align-items-center">
                                            <div>
                                                <h4 className="card-title">Projects Status</h4>                                        
                                            </div>
                                            <div>
                                                <Dropdown>
                                                    <Dropdown.Toggle as="button" className="btn btn-sm btn-primary border tp-btn-light d-flex align-items-center i-false">
                                                        {control}
                                                        <i className="fas fa-angle-down text-primary ms-1" />
                                                    </Dropdown.Toggle>
                                                    <Dropdown.Menu className="mt-1" align="end" size="sm">
                                                        <Dropdown.Item className="text-primary" onClick={() => setControl("Today")}>
                                                            Today
                                                        </Dropdown.Item>
                                                        <Dropdown.Item  onClick={() => setControl("Week")}>
                                                            Week
                                                        </Dropdown.Item>
                                                        <Dropdown.Item  onClick={() => setControl("Month")}>
                                                            Month
                                                        </Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </div>
                                        </div>
                                        <div className="card-body">
                                            <div id="chartProjectChart" className="d-flex justify-content-center">
                                                <ProjectStatusChart/>
                                            </div>
                                            <div className="clearfix mt-3">
                                                <div className="d-flex justify-content-between mb-3">
                                                    <div className="text-black">
                                                        <i className="fa-solid fa-square text-primary me-1"/> Completed Projects
                                                    </div>
                                                    <span>40 </span>
                                                </div>
                                                <div className="d-flex justify-content-between mb-3">
                                                    <div className="text-black">
                                                        <i className="fa-solid fa-square text-success me-1"/> Progress Projects
                                                    </div>
                                                    <span>20 </span>
                                                </div>
                                                <div className="d-flex justify-content-between mb-3">
                                                    <div className="text-black">
                                                        <i className="fa-solid fa-square text-danger me-1"/> Cancelled Projects
                                                    </div>
                                                    <span>10 </span>
                                                </div>
                                                <div className="d-flex justify-content-between mb-3">
                                                    <div className="text-black">
                                                        <i className="fa-solid fa-square text-warning me-1"/> Pending Projects
                                                    </div>
                                                    <span>30 </span>
                                                </div>
                                            </div>											
                                        </div>
                                    </div>
                                </div>
                                
                            </div>
                        </div>
                    </div>
                </div> */}
      </div>

      {member && (
        <EvaluationForm
          show={showEvalForm}
          onHide={() => setShowEvalForm(false)}
          member={member}
          onSaved={loadEvaluations}
        />
      )}
    </Fragment>
  );
}

export default Overview;
