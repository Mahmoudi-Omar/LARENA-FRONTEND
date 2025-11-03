import { Fragment } from "react";
import { Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import { IMAGES } from "../../../../constant/theme";
import PageTitle from "../../../../layouts/PageTitle";

const Customers = () => {
   const drop = (
      <Dropdown>
         <Dropdown.Toggle as="div" variant="" className="btn btn-sm btn-primary light btn-square i-false">
            <i className="fa-solid fa-ellipsis" />
         </Dropdown.Toggle>
         <Dropdown.Menu align="end">
            <Dropdown.Item to="#">Edit</Dropdown.Item>
            <Dropdown.Item to="#" className="text-danger">
               Delete
            </Dropdown.Item>
         </Dropdown.Menu>
      </Dropdown>
   );
   const chackboxFun = (type) => {
      setTimeout(() => {
         const chackbox = document.querySelectorAll(".customer_shop_single input");
         const motherChackBox = document.querySelector(".customer_shop input");

         for (let i = 0; i < chackbox.length; i++) {
            const element = chackbox[i];
            if (type === "all") {
               if (motherChackBox.checked) {
                  element.checked = true;
               } else {
                  element.checked = false;
               }
            } else {
               if (!element.checked) {
                  motherChackBox.checked = false;
                  break;
               } else {
                  motherChackBox.checked = true;
               }
            }
         }

      }, 100);
   };
   const chack = (i) => (
      <div className={`form-check custom-checkbox ms-2`}>
         <input
            type="checkbox"
            className="form-check-input "
            id={`checkAll${i}`}
            required=""
            onClick={() => chackboxFun()}
         />        
      </div>
   );

   return (
      <Fragment>
         <PageTitle activeMenu="Customers" motherMenu="Dashboard" />
         <div className="container-fluid">
            <div className="row">
               <div className="col-lg-12">
                  <div className="card">
                     <div className="card-body table-card-body p-0 pt-2">
                        <div className="table-responsive check-wrapper">
                           <table className="table table-striped table-borderless">
                              <thead>
                                 <tr>
                                    <th className="customer_shop">
                                       <div className="form-check custom-checkbox mx-2">
                                          <input
                                             type="checkbox"
                                             className="form-check-input"
                                             id="checkAll"
                                             onClick={() => chackboxFun("all")}
                                          />
                                       </div>
                                    </th>
                                    <th className="mw-200">Name</th>
                                    <th className="mw-150">Email</th>
                                    <th className="mw-150">Phone</th>
                                    <th className="mw-250">Billing Address</th>
                                    <th className="mw-150">Joined</th>
                                    <th className="text-end">Action</th>
                                 </tr>
                              </thead>
                              <tbody id="customers">
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(1)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className="d-flex align-items-center">
                                             <div className="avatar rounded-circle avatar-xs me-2">
                                                <img src={IMAGES.middleavatar1} alt="" />
                                             </div>
                                             <h6 className="mb-0">Charlotte Mae</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td>
                                       <a href="mailto:ricky@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td>
                                       {" "}
                                       <a href="tel:2012001851">(201) 200-1851</a>
                                    </td>
                                    <td>
                                       2392 Main Avenue, Penasauka
                                    </td>
                                    <td>30/03/2021</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(2)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className="d-flex align-items-center">
                                             <div className="avatar rounded-circle avatar-xs me-2">
                                                <img src={IMAGES.middleavatar2} alt="" />
                                             </div>
                                             <h6 className="mb-0">Emma Watson</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td><a href="mailto:emma@example.com"> info@example.com</a>
                                    </td>
                                    <td><a className="text-body" href="tel:3026138829">(302) 613-8829</a></td>
                                    <td>
                                       2289 5th Avenue, New York
                                    </td>
                                    <td>11/07/2023</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(3)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className="d-flex align-items-center">
                                             <div className="avatar rounded-circle avatar-xs me-2">
                                                <img src={IMAGES.middleavatar5} alt="" />
                                             </div>
                                             <h6 className="mb-0">Evelyn Hope</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td><a href="mailto:jenkins@example.com">info@example.com</a></td>
                                    <td><a className="text-body" href="tel:3026138829">(302) 613-8829</a></td>
                                    <td>4678 Maud Street, Philadelphia</td>
                                    <td>15/06/2024</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(4)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className="d-flex align-items-center">
                                             <div className="avatar rounded-circle avatar-xs me-2">
                                                <img src={IMAGES.middleavatar7} alt="" />
                                             </div>
                                             <h6 className="mb-0">Abigail Faith</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td><a href="mailto:cadena@example.com">info@example.com</a></td>
                                    <td><a className="text-body" href="tel:3172737814">(317) 273-7814</a></td>
                                    <td>3412 Crestview Manor, Indianapolis</td>
                                    <td>15/04/2020</td>
                                    <td className="text-end">
                                       {drop}
                                    </td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(5)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className="d-flex align-items-center">
                                             <div className="avatar rounded-circle avatar-xs me-2">
                                                <img src={IMAGES.middleavatar9} alt="middle" />
                                             </div>
                                             <h6 className="mb-0">Emily Kate</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td >
                                       <a href="mailto:jennifer@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td >
                                       {" "}
                                       <a className="text-body" href="tel:8283829631">(828) 382-9631</a>
                                    </td>
                                    <td>
                                       659 Hannah Street, Charlotte
                                    </td>
                                    <td>17/03/2022</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(13)}
                                    </td>
                                    <td>
                                       <div className="d-flex align-items-center">
                                          <div className="avatar rounded-circle bg-info text-white avatar-xs me-2">H</div>
                                          <h6 className="mb-0">Henry Mason</h6>
                                       </div>
                                    </td>
                                    <td>
                                       <a href="mailto:raymond@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td>
                                       {" "}
                                       <a className="text-body" href="tel:5624685646">(562) 468-5646</a>
                                    </td>
                                    <td>
                                       2298 Locust Court, Artesia
                                    </td>
                                    <td>12/07/2021</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(6)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className="d-flex align-items-center">
                                             <div className="avatar rounded-circle avatar-xs me-2">
                                                <img src={IMAGES.middleavatar2} alt="" />
                                             </div>
                                             <h6 className="mb-0">Ethan Cole</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td>
                                       <a href="mailto:jenkins@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td>
                                       {" "}
                                       <a className="text-body" href="tel:3026138829">(302) 613-8829</a>
                                    </td>
                                    <td>
                                       4678 Maud Street, Philadelphia
                                    </td>
                                    <td>15/06/2019</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(14)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className="d-flex align-items-center">
                                             <div className="avatar rounded-circle bg-info text-white avatar-xs me-2">H</div>
                                             <h6 className="mb-0">Henry Mason</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td>
                                       <a href="mailto:cadena@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td>
                                       {" "}
                                       <a className="text-body" href="tel:3172737814">(317) 273-7814</a>
                                    </td>
                                    <td>
                                       3412 Crestview Manor, Indianapolis
                                    </td>
                                    <td>15/04/2023</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(7)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className="d-flex align-items-center">
                                             <div className="avatar rounded-circle avatar-xs me-2">
                                                <img src={IMAGES.middleavatar4} alt="middle" />
                                             </div>
                                             <h6 className="mb-0">Lucas Bennett</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td>
                                       <a href="mailto:ricky@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td>
                                       {" "}
                                       <a className="text-body" href="tel:2012001851">(201) 200-1851</a>
                                    </td>
                                    <td> 2392 Main Avenue, Penasauka</td>
                                    <td>30/03/2019</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(8)}
                                    </td>
                                    <td>
                                       <div className="d-flex align-items-center">
                                          <div className="avatar rounded-circle bg-success text-white avatar-xs me-2">J</div>
                                          <h6 className="mb-0">Jackson Miles</h6>
                                       </div>
                                    </td>
                                    <td>
                                       <a className="text-body" href="mailto:emma@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td>
                                       {" "}
                                       <a href="tel:2122288403">(212) 228-8403</a>
                                    </td>
                                    <td>
                                       2289 5th Avenue, New York
                                    </td>
                                    <td>11/07/2021</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(9)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className=" d-flex align-items-center">
                                             <div className="avatar rounded-circle avatar-xs me-2">
                                                <img src={IMAGES.middleavatar8} alt="" />
                                             </div>
                                             <h6 className="mb-0">Alexander Finn</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td>
                                       <a href="mailto:rown@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td>
                                       <a className="text-body" href="tel:2012001851">(201) 200-1851</a>
                                    </td>
                                    <td>
                                       112 Bostwick Avenue, Jersey City
                                    </td>
                                    <td>05/04/2016</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(10)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className="d-flex align-items-center">
                                             <div className="avatar rounded-circle avatar-xs me-2">
                                                <img src={IMAGES.middleavatar10} alt="avatar" />
                                             </div>
                                             <h6 className="mb-0">William Jasper</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td>
                                       <a href="mailto:antony@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td>
                                       {" "}
                                       <a href="tel:9013243127">(901) 324-3127</a>
                                    </td>
                                    <td>
                                       3448 Ile De France St #242
                                    </td>
                                    <td>05/04/2018</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(11)}
                                    </td>
                                    <td>
                                       <div className="d-flex align-items-center">
                                          <div className="avatar rounded-circle bg-success text-white avatar-xs me-2">
                                             S
                                          </div>
                                          <h6 className="mb-0">Scarlett Elise</h6>
                                       </div>
                                    </td>
                                    <td>
                                       <a href="mailto:jennifer@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td>
                                       {" "}
                                       <a href="tel:8283829631">(828) 382-9631</a>
                                    </td>
                                    <td>
                                       659 Hannah Street, Charlotte
                                    </td>
                                    <td>17/03/2016</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                                 <tr className="btn-reveal-trigger">
                                    <td className="customer_shop_single">
                                       {chack(12)}
                                    </td>
                                    <td>
                                       <Link to="/ecom-customers">
                                          <div className="d-flex align-items-center">
                                             <div className="avatar rounded-circle avatar-xs me-2">
                                                <img src={IMAGES.middleavatar5} alt="" />
                                             </div>
                                             <h6 className="mb-0">Evelyn Hope</h6>
                                          </div>
                                       </Link>
                                    </td>
                                    <td>
                                       <a href="mailto:raymond@example.com">
                                          info@example.com
                                       </a>
                                    </td>
                                    <td>
                                       {" "}
                                       <a href="tel:5624685646">(562) 468-5646</a>
                                    </td>
                                    <td>
                                       2298 Locust Court, Artesia
                                    </td>
                                    <td>12/07/2014</td>
                                    <td className="text-end">{drop}</td>
                                 </tr>
                              </tbody>
                           </table>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </Fragment>
   );
};
export default Customers;