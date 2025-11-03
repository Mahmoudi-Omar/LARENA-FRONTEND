
import PageTitle from "../../../layouts/PageTitle";
import { Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";

function DropdonBlog() {
  return (
    <>
      <Dropdown>
        <Dropdown.Toggle as="div" variant="" className="i-false btn btn-sm btn-primary light btn-square">
          <i className="fa-solid fa-ellipsis-vertical" />
        </Dropdown.Toggle>
        <Dropdown.Menu className="border py-0" align="end">
          <div className="py-2">
            <Link className="dropdown-item" to="/ecom-product-order">Completed</Link>
            <Link className="dropdown-item" to="/ecom-product-order">Processing</Link>
            <Link className="dropdown-item" to="/ecom-product-order">On Hold</Link>
            <Link className="dropdown-item" to="/ecom-product-order">Pending</Link>
            <div className="dropdown-divider m-0" />
            <Link className="dropdown-item text-danger" to="/ecom-product-order">Delete</Link>
          </div>
        </Dropdown.Menu>
      </Dropdown>
    </>
  )
}

const ProductOrder = () => {
  const chackboxFun = (type) => {
    setTimeout(() => {
      const chackbox = document.querySelectorAll(".product_order");
      const motherChackBox = document.querySelector(".product_order_single");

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


  return (
    <>
      <PageTitle activeMenu="Product Order" motherMenu="Dashboard" />
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-12">
            <div className="card">
              <div className="card-body">
                <div className="table-responsive check-wrapper">
                  <table className="table mb-0 table-bottom-borderless ">
                    <thead>
                      <tr>
                        <th className="mw-50">
                          <div className="form-check custom-checkbox ms-1">
                            <input type="checkbox" onClick={() => chackboxFun("all")} className="form-check-input  product_order_single" id="checkAll" />
                          </div>
                        </th>
                        <th className="mw-250">Order</th>
                        <th className="mw-120">Date</th>
                        <th className="mw-300">Ship To</th>
                        <th className="mw-120 text-end">Status</th>
                        <th className="mw-120 text-end">Amount</th>
                        <th className="no-sort" >Action</th>
                      </tr>
                    </thead>                   
                    <tbody id="orders">
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox checkbox-success">
                            <input type="checkbox" className="form-check-input check-input product_order" required="" onClick={() => chackboxFun()} />
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#181</Link> by Ricky Antony<br />
                          <a href="mailto:ricky@example.com">ricky@example.com</a>
                        </td>
                        <td>20/04/2020</td>
                        <td>Ricky Antony, 2392 Main Avenue, Penasauka, New Jersey 02149 Via Flat Rate</td>
                        <td className="text-end">
                          <span className="badge text-bg-success badge-sm">Completed<span className="ms-1 fa fa-check"></span></span>
                        </td>
                        <td className="text-end">$99</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox">
                            <input type="checkbox" className="form-check-input check-input product_order" required=""  onClick={() => chackboxFun()}/>
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#182</Link> by Kin Rossow<br />
                          <a href="mailto:kin@example.com">kin@example.com</a>
                        </td>
                        <td>20/04/2020</td>
                        <td>Kin Rossow, 1 Hollywood Blvd,Beverly Hills, California 90210 Via Free Shipping</td>
                        <td className="text-end"><span className="badge text-bg-primary badge-sm">Processing<span className="ms-1 fa fa-redo"></span></span></td>
                        <td className="text-end">$120</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox checkbox-secondary">
                            <input type="checkbox" className="form-check-input check-input product_order" required="" onClick={() => chackboxFun()} />
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#183</Link> by Merry Diana<br />
                          <a href="mailto:merry@example.com">merry@example.com</a>
                        </td>
                        <td>30/04/2020</td>
                        <td>Merry Diana, 1 Infinite Loop, Cupertino, California 90210 Via Link Road</td>
                        <td className="text-end"><span className="badge text-bg-secondary badge-sm">On Hold<span className="ms-1 fa fa-ban"></span></span></td>
                        <td className="text-end">$70</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox checkbox-warning">
                            <input type="checkbox" className="form-check-input check-input product_order" required=""  onClick={() => chackboxFun()}/>
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#184</Link> by Bucky Robert<br />
                          <a href="mailto:bucky@example.com">bucky@example.com</a>
                        </td>
                        <td>30/04/2020</td>
                        <td>Bucky Robert, 1 Infinite Loop, Cupertino, California 90210 Via Free Shipping</td>
                        <td className="text-end"><span className="badge text-bg-warning badge-sm">Pending <span className="ms-1 fas fa-stream"></span></span></td>
                        <td className="text-end">$92</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox checkbox-secondary">
                            <input type="checkbox" className="form-check-input check-input product_order" required=""  onClick={() => chackboxFun()}/>
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#185</Link> by Rocky Zampa<br />
                          <a href="mailto:rocky@example.com">rocky@example.com</a>
                        </td>
                        <td>30/04/2020</td>
                        <td>Rocky Zampa, 1 Infinite Loop, Cupertino, California 90210 Via Free Road</td>
                        <td className="text-end"><span className="badge text-bg-secondary badge-sm">On Hold<span className="ms-1 fa fa-ban"></span></span></td>
                        <td className="text-end">$120</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox">
                            <input type="checkbox" className="form-check-input check-input product_order" required=""  onClick={() => chackboxFun()}/>
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#186</Link> by Ricky John<br />
                          <a href="mailto:ricky@example.com">ricky@example.com</a>
                        </td>
                        <td>30/04/2020</td>
                        <td>Ricky John, 1 Infinite Loop, Cupertino, California 90210 Via Free Shipping</td>
                        <td className="text-end"><span className="badge text-bg-primary badge-sm">Processing<span className="ms-1 fa fa-redo"></span></span></td>
                        <td className="text-end">$145</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox checkbox-success">
                            <input type="checkbox" className="form-check-input check-input product_order" required="" onClick={() => chackboxFun()} />
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#187</Link> by Cristofer Henric<br />
                          <a href="mailto:cristofer@example.com">cristofer@example.com</a>
                        </td>
                        <td>30/04/2020</td>
                        <td>Cristofer Henric, 1 Infinite Loop, Cupertino, California 90210 Via Flat Rate</td>
                        <td className="text-end"><span className="badge text-bg-success badge-sm">Completed<span className="ms-1 fa fa-check"></span></span></td>
                        <td className="text-end">$55</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox checkbox-secondary">
                            <input type="checkbox" className="form-check-input check-input product_order" required="" onClick={() => chackboxFun()} />
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#188</Link> by Brate Lee<br />
                          <a href="mailto:lee@example.com">lee@example.com</a>
                        </td>
                        <td>29/04/2020</td>
                        <td>Brate Lee, 1 Infinite Loop, Cupertino, California 90210 Via Link Road</td>
                        <td className="text-end"><span className="badge text-bg-secondary badge-sm">On Hold<span className="ms-1 fa fa-ban"></span></span></td>
                        <td className="text-end">$90</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox">
                            <input type="checkbox" className="form-check-input check-input product_order" required="" onClick={() => chackboxFun()} />
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#189</Link> by Thomas Stephenson<br />
                          <a href="mailto:Stephenson@example.com">Stephenson@example.com</a>
                        </td>
                        <td>29/04/2020</td>
                        <td>Thomas Stephenson, 116 Ballifeary Road, Bamff Via Flat Rate</td>
                        <td className="text-end"><span className="badge text-bg-primary badge-sm">Processing<span className="ms-1 fa fa-redo"></span></span></td>
                        <td className="text-end">$52</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox checkbox-success">
                            <input type="checkbox" className="form-check-input check-input product_order" required="" onClick={() => chackboxFun()}/>
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#190</Link> by Evie Singh<br/>
                            <a href="mailto:eviewsing@example.com">eviewsing@example.com</a>
                        </td>
                        <td>29/04/2020</td>
                        <td>Evie Singh, 54 Castledore Road, Tunstead Via Flat Rate</td>
                        <td className="text-end"><span className="badge text-bg-success badge-sm">Completed<span className="ms-1 fa fa-check"></span></span></td>
                        <td className="text-end">$90</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox checkbox-success">
                            <input type="checkbox" className="form-check-input check-input product_order" required="" onClick={() => chackboxFun()}/>
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#191</Link> by David Peters<br/>
                            <a href="mailto:peter@example.com">peter@example.com</a>
                        </td>
                        <td>29/04/2020</td>
                        <td>David Peters, Rhyd Y Groes, Rhosgoch, LL66 0AT Via Link Road</td>
                        <td className="text-end"><span className="badge text-bg-success badge-sm">Completed<span className="ms-1 fa fa-check"></span></span></td>
                        <td className="text-end">$69</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <div className="form-check custom-checkbox">
                            <input type="checkbox" className="form-check-input check-input product_order" required="" onClick={() => chackboxFun()} />
                          </div>
                        </td>
                        <td>
                          <Link to={"#"}>#192</Link> by Jennifer Johnson<br/>
                            <a href="mailto:jennifer@example.com">jennifer@example.com</a>
                        </td>
                        <td>28/04/2020</td>
                        <td>Jennifer Johnson, Rhyd Y Groes, Rhosgoch, LL66 0AT Via Flat Rate</td>
                        <td className="text-end"><span className="badge text-bg-primary badge-sm">Processing<span className="ms-1 fa fa-redo"></span></span></td>
                        <td className="text-end">$112</td>
                        <td className="text-end">
                          <DropdonBlog />
                        </td>
                      </tr>                      
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductOrder;
