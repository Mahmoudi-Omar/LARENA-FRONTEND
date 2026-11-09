import Form from "react-bootstrap/Form";
import { Link } from "react-router-dom";
import { useState, useRef, useEffect, useContext } from "react";
import { IMAGES } from "../../constant/theme";
import RevenueChart from "./elements/RevenueChart";
import ChartTotalSales from "./elements/ChartTotalSales";
import ChartSpendingStatistic from "./elements/ChartSpendingStatistic";
import ChartSalesAnalytics from "./elements/ChartSalesAnalytics";
import ReviewSlider from "./elements/ReviewSlider";
import CountUp from "react-countup";
import { CSVLink } from "react-csv";
import CustomerTransactionTable from "./elements/CustomerTransactionTable";
import axios from "axios";
import membersApi from "../../../api/membersApi";
import axiosClient from "../../../api/axiosClient";
import paymentsApi from "../../../api/paymentsApi";
import expensesApi from "../../../api/expensesApi";
import RevenueBySportChart from "./elements/RevenueBySportChart";
import statisticsApi from "../../../api/statisticsApi";
import DatePicker from "react-datepicker";
import { DateRangeContext } from "../../../context/DateRangeContext";
import PaymentMemberList from "../../constant/paymentMemberList";


const DashboardContent = () => {
  const { dateRange } = useContext(DateRangeContext);
  const { startDate, endDate } = dateRange;
  const [range, setRange] = useState("30"); // default last 30 days
  const [customDays, setCustomDays] = useState("");
  const [cardCounter, setCardCounter] = useState([]);
  const [revenue, setRevenue] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const [seriesData, setSeriesData] = useState([0, 0, 0, 0]);
  const [expensesData, setExpensesData] = useState([0, 0, 0, 0]);
  const [percentage, setPercentage] = useState(0);
  const [expensePercentage, setExpensePercentage] = useState(0);
  const [revenueBySportData, setRevenueBySportData] = useState([]);
  const [revenueBySportLabels, setRevenueBySportLabels] = useState([]);
  const [monthsStatistics, setMonthsStatistics] = useState([]);
  const [incomeStatistics, setIncomeStatistics] = useState([]);
  const [expensesStatistics, setExpenseStatistics] = useState([]);
  const [lastMonthIncome, setLastMonthIncome] = useState();
  const [lastMonthExpense, setLastMonthExpense] = useState();
  const [lastMonthNet, setLastMonthNet] = useState();
  const [selectedSport, setSelectedSport] = useState(null);
  const [showMembersModal, setShowMembersModal] = useState(false);

  const colors = {
    Taekwondo: "primary",
    Kickboxing: "danger",
    Aerobics: "purple",
  };

  const getTotalActiveMembers = async () => {
    try {
      const activeMembersCount = await membersApi.getTotalActiveMembers();
      setCardCounter((prev) => [
        ...prev,
        {
          number: `${activeMembersCount.data}`,
          countText: "primary",
          title: "Active Members",
        },
      ]);
    } catch (error) {
      console.error("Error fetching active members:", error);
    }
  };

  const getTotalExpiredMembers = async () => {
    try {
      const expiredMembersCount = await membersApi.getTotalExpiredMembers();
      setCardCounter((prev) => [
        ...prev,
        {
          number: `${expiredMembersCount.data}`,
          countText: "purple",
          title: "Expired Members",
        },
      ]);
    } catch (error) {
      console.error(error);
      return error;
    }
  };

  const getSportsMembersCount = async () => {
    try {
      const response = await membersApi.getMembersCountBySport();
      const sportsData = response.data;

      const sportsCards = sportsData.map((sport) => ({
        number: sport.count,
        countText: colors[sport.sport],
        title: sport.sport,
      }));

      setCardCounter((prev) => [...prev, ...sportsCards]);
    } catch (error) {
      console.error(error);
      return error;
    }
  };

  const getNewMembersThisMonth = async () => {
    try {
      const newMembersCount = await membersApi.getNewMembersThisMonth();
      setCardCounter((prev) => [
        ...prev,
        {
          number: `${newMembersCount.data}`,
          countText: "warning",
          title: "New Members",
        },
      ]);
    } catch (error) {
      console.error(error);
      return error;
    }
  };

  const handleSelectChange = (e) => {
    setRange(e.target.value);
    setCustomDays(""); // reset custom input if user selects predefined
  };

  const handleCustomChange = (e) => {
    setCustomDays(e.target.value);
    setRange("custom"); // mark as custom
  };

  const fetchRevenue = async () => {
    try {
      const response = await statisticsApi.getRevenue(startDate, endDate);
      setRevenue(response.data.totalRevenue);
    } catch (error) {
      console.error("Error fetching revenue:", error);
    }
  };

  // const fetchRevenue = async () => {
  //   try {
  //     const response = await paymentsApi.currentCycleRevenue();
  //     setRevenue(response.data.totalRevenue);
  //   } catch (error) {
  //     console.error("Error fetching revenue:", error);
  //   }
  // };

  const fetchRevenueCycles = async () => {
    try {
      const response = await paymentsApi.lastFourCycles();
      setSeriesData(response.data.revenues.cycles);
      setPercentage(response.data.revenues.percentageChange);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchExpensesCycle = async () => {
    try {
      const response = await expensesApi.lastFourCycles();
      setExpensesData(response.data.cycles);
      setExpensePercentage(response.data.percentageChange);
    } catch (error) {
      console.error(error);
    }
  };
  const fetchCurrentExpensesCycle = async () => {
    try {
      const response = await expensesApi.currentExpensesCycle();
      setExpenses(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const getRevenueBySport = async () => {
    try {
      const response = await statisticsApi.getRevenueBySport(
        startDate,
        endDate,
      );
      setRevenueBySportData(response.data);
    } catch (error) {
      console.error(error);
      return error;
    }
  };

  const getNetIncomeLast7Months = async () => {
    try {
      const res = await statisticsApi.getNetIncomeLast7Months(
        startDate,
        endDate,
      );
      const data = res.data;
      const months = data.map((item) => item.month);
      const income = data.map((item) => item.totalIncome);
      const expense = data.map((item) => item.totalExpense);
      const lastMonthNet = data[data.length - 1].netIncome;
      const lastMonthExpense = data[data.length - 1].totalExpense;
      const lastMonthIncome = data[data.length - 1].totalIncome;
      setIncomeStatistics(income);
      setExpenseStatistics(expense);
      setMonthsStatistics(months);
      setLastMonthNet(lastMonthNet);
      setLastMonthExpense(lastMonthExpense);
      setLastMonthIncome(lastMonthIncome);
    } catch (error) {
      console.error("Error fetching net income data:", error);
    }
  };

  useEffect(() => {
    fetchRevenue();
    getRevenueBySport();
    getNetIncomeLast7Months();
  }, [startDate, endDate]);

  useEffect(() => {
    const fetchCards = async () => {
      await getTotalActiveMembers();
      await getTotalExpiredMembers();
      await getSportsMembersCount();
      await getNewMembersThisMonth();
    };
    fetchRevenueCycles();
    fetchCards();
    fetchCurrentExpensesCycle();
    fetchExpensesCycle();
  }, []);

  return (
    <>
    <div className="row">
      <div className="col-xl-12">
        <div className="card">
          <div className="card-body overflow-hidden">
            <div className="row gx-5 gy-3">
              {cardCounter.map((item, index) => (
                <div className="col-xl-2 col-sm-4 col-6 border-end" key={index}>
                  <div className="task-summary">
                    <div className="d-flex align-items-baseline">
                      <CountUp
                        className={`my-0 fs-3 me-2 text-${item.countText}`}
                        end={item.number}
                        duration={"5"}
                      />
                      <span className="text-secondary fw-medium fs-5">
                        {item.title}
                      </span>
                    </div>
                    {/* <span>Tasks assigne</span> */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="col-xxl-4 col-xl-12">
        <div className="row">
          <div className="col-xxl-12 col-md-6">
            <div className="card text-bg-primary overflow-hidden z-1">
              <img
                src={IMAGES.CardBg1}
                alt=""
                className="position-absolute top-0 start-0 z-n1"
              />
              <div className="card-header pb-0 border-0 align-items-start pt-4">
                <h4 className="card-title">Revenue This Month</h4>
              </div>
              <div className="card-body pt-1">
                <h3 className="display-4 text-white fw-semibold mb-2">
                  {revenue} TND
                </h3>
                <div className="d-flex justify-content-between align-items-end">
                  <div className="clearfix">
                    <span
                      className={`fw-medium fs-lg ${
                        percentage > 0 ? "text-success" : "text-danger"
                      }`}
                    >
                      {percentage}%
                    </span>
                    <span className="text-white fs-lg"> prev month</span>
                  </div>

                  <div id="chartRevenue">
                    <RevenueChart
                      percentage={percentage}
                      seriesData={seriesData}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-12 col-md-6">
            <div className="card overflow-hidden z-1">
              <img
                src={IMAGES.CardBg1}
                alt=""
                className="position-absolute top-0 start-0 z-n1"
              />
              <div className="card-header pb-0 border-0 align-items-start pt-4">
                <h4 className="card-title">Expenses This Month</h4>
              </div>
              <div className="card-body pt-1">
                <h3 className="display-4 fw-semibold mb-2">
                  {lastMonthExpense} TND
                </h3>
                <div className="d-flex justify-content-between align-items-end">
                  <div className="clearfix">
                    <span
                      className={`fw-medium fs-lg ${
                        expensePercentage > 0 ? "text-danger" : "text-success"
                      }`}
                    >
                      {expensePercentage}%
                    </span>
                    <span className="text-white fs-lg"> prev month</span>
                  </div>
                  <div id="chartTotalSales">
                    <ChartTotalSales data={expensesData} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-xxl-3 col-xl-4 col-md-6">
        <div className="card text-center custom-card-1">
          {revenueBySportData.length > 0 && (
            <RevenueBySportChart
              data={revenueBySportData}
              onSliceClick={(sport) => {
                setSelectedSport(sport);
                setShowMembersModal(true);
              }}
            />
          )}
        </div>
      </div>


      <div className="col-xxl-5 col-xl-8">
        <div className="card">
          <div className="card-header pb-0 border-0 align-items-start">
            <h4 className="card-title">Statistic Per Month </h4>
            <div className="clearfix">
              <Link to={"#"} className="btn btn-primary light">
                <i className="fi fi-rr-download"></i> Download
              </Link>
            </div>
          </div>
          <div className="card-body py-0">
            <span className="fs-lg">Net of this month</span>
            <h3 className="display-5 fw-semibold mb-0">
              {lastMonthNet} TND
              {/* <span className="text-success fw-medium fs-lg">+8.50%</span> */}
            </h3>
          </div>
          <div id="chartSpendingStatistic">
            <ChartSpendingStatistic
              income={incomeStatistics}
              expenses={expensesStatistics}
              months={monthsStatistics}
            />
          </div>
          <div className="card-footer p-2 pt-0 border-0">
            <div className="row g-2">
              <div className="col-sm-4 col-6 col-xl-4">
                <div className="border rounded px-3 py-2">
                  <span className="fs-sm text-gray-500">Total Revenue</span>
                  <h4 className="mb-2 fw-semibold">{lastMonthIncome} TND</h4>
                  {/* <span className="fs-sm text-success">+6.32%</span> */}
                </div>
              </div>
              <div className="col-sm-4 col-6 col-xl-4">
                <div className="border rounded px-3 py-2">
                  <span className="fs-sm text-gray-500">Total Expenses</span>
                  <h4 className="mb-2 fw-semibold">{lastMonthExpense} TND</h4>
                  {/* <span className="fs-sm text-danger">-2.05%</span> */}
                </div>
              </div>
              <div className="col-sm-4 col-12 col-xl-4">
                <div className="border rounded px-3 py-2">
                  <span className="fs-sm text-gray-500">Total Profit</span>
                  <h4 className="mb-2 fw-semibold">{lastMonthNet} TND</h4>
                  {/* <span className="fs-sm text-success">+2.01%</span> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <div className="col-xxl-8 col-xl-8 order-md-1 order-xl-0">
        <div className="card">
          <div className="card-header border-0 align-items-center pb-2">
            <h4 className="card-title">Customer Transaction</h4>
            <Link to={"#"} className="btn-link btn-link-sm link-hover-end">
              <span className="text-decoration-underline link-offset-1 me-1">
                View All
              </span>
              <i className="fi fi-rr-sign-in-alt"></i>
            </Link>
          </div>
          <div className="card-body px-2 pt-0 pb-2">
            <div className="table-responsive check-wrapper">
              <CustomerTransactionTable />
            </div>
          </div>
        </div>
      </div> */}

      {/* <div className="col-xxl-4 col-xl-4 col-md-6">
        <div className="card custom-card-2">
          <div className="card-header border-0 align-items-center pb-2">
            <div className="clearfix">
              <h4 className="card-title">Recent Reviews</h4>
              <p className="card-subtitle fs-md text-gray-500">
                2k+ 5 Star Review
              </p>
            </div>
            <Link to={"#"} className="btn-link btn-link-sm link-hover-end">
              <span className="text-decoration-underline link-offset-1 me-1">
                View All
              </span>
              <i className="fi fi-rr-sign-in-alt"></i>
            </Link>
          </div>
          <div className="card-body">
            <div className="card-reviews-wrapper">
              <div className="reviews-swiper-pagination"></div>
              <ReviewSlider />
            </div>
          </div>
          <div className="card-footer border-0 d-flex justify-content-between align-items-center pb-4 pt-1">
            <div className="d-flex gap-2">
              <div className="avatar-list avatar-list-stacked">
                <img
                  src={IMAGES.smallavatar6}
                  className="avatar avatar-xs rounded-circle border border-2 border-white"
                  alt="avatar6"
                />
                <img
                  src={IMAGES.smallavatar7}
                  className="avatar avatar-xs rounded-circle border border-2 border-white"
                  alt="avatar7"
                />
                <img
                  src={IMAGES.smallavatar8}
                  className="avatar avatar-xs rounded-circle border border-2 border-white"
                  alt="avatar8"
                />
                <img
                  src={IMAGES.smallavatar9}
                  className="avatar avatar-xs rounded-circle border border-2 border-white"
                  alt="avatar9"
                />
              </div>
              <div className="clearfix">
                <h3 className="mb-0 fw-bold lh-1">2k+</h3>
                <span className="fs-xs d-block fw-medium text-gray-600">
                  5 Star Review
                </span>
              </div>
            </div>
            <div className="clearfix">
              <Link to="#" className="btn btn-primary">
                Report
              </Link>
            </div>
          </div>
        </div>
      </div> */}

      {/* <div className="col-xxl-7 col-xl-7">
        <div className="card">
          <div className="card-header pb-0 border-0 align-items-start">
            <h4 className="card-title">Sales Analytics</h4>
            <div className="clearfix form-select-style">
              <Form.Select size="sm">
                <option value="1">Monthly</option>
                <option value="2">Weekly</option>
                <option value="3">Yearly</option>
              </Form.Select>
            </div>
          </div>
          <div className="card-body ps-0 pt-2 pe-1 pb-1">
            <div id="chartSalesAnalytics">
              <ChartSalesAnalytics />
            </div>
          </div>
        </div>
      </div> */}

      {/* <div className="col-xxl-5 col-xl-5">
        <div className="card">
          <div className="card-header border-0 pb-0 d-block">
            <h4 className="card-title">World Sales</h4>
            <p className="card-subtitle">Top Selling Countries</p>
          </div>
          <div className="card-body pb-2">
            <div id="worldMap" className="worldMap">
              <img src={IMAGES.MapPng} alt="map" className="w-100" />
            </div>
          </div>
        </div>
      </div>  */}
    </div>

      <PaymentMemberList
        show={showMembersModal}
        onHide={() => setShowMembersModal(false)}
        sport={selectedSport}
        startDate={startDate}
        endDate={endDate}
      />
    </>
  );
};

export default DashboardContent;

