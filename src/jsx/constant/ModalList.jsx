import React, { useState, forwardRef, useImperativeHandle } from "react";
import { Modal } from "react-bootstrap";
import DatePicker from "react-datepicker";
import Select from "react-select";
import paymentsApi from "../../api/paymentsApi";
import { toast } from "react-toastify";

const InviteCustomer = forwardRef((props, ref) => {
  const [isClearable, setIsClearable] = useState(true);
  const [selectedMember, setSelectedMember] = useState(null);
  const members = props.members;
  let options = {};
  const [paymentDate, setPaymentDate] = useState(new Date());
  const [amount, setAmount] = useState(0);
  const [inviteModal, setInviteModal] = useState(false);
  useImperativeHandle(ref, () => ({
    showInviteModal() {
      setInviteModal(true);
    },
  }));

  if (props.members) {
    options = members.map((member) => ({
      value: member._id,
      label: `${member.firstName} ${member.lastName}`,
    }));
  }

  const savePayment = async () => {
    try {
      const data = {
        member: selectedMember.value,
        paymentDate,
        amount,
      };
      console.log("###########");
      console.log(data);
      await paymentsApi.postPayment(data);
      toast.success("✅ Payment added successfully!");
      if (props.onPaymentAdded) props.onPaymentAdded();
    } catch (error) {
      console.log("error");
      console.log(error);
      const errorMsg =
        error.response?.data?.message ||
        error.response?.data?.errmsg ||
        "Failed to add member. Please try again.";

      toast.error(`❌ Cannot add member: ${errorMsg}`);
      return error;
    } finally {
      setInviteModal(false);
    }
  };

  return (
    <>
      <Modal
        id="exampleModal1"
        show={inviteModal}
        onHide={setInviteModal}
        centered
      >
        <>
          <div className="modal-header">
            <h1 className="modal-title fs-5" id="exampleModalLabel1">
              {props.Title}
            </h1>
            <button
              type="button"
              className="btn-close"
              onClick={() => setInviteModal(false)}
            ></button>
          </div>
          <div className="modal-body">
            <div className="row">
              <div className="col-xl-12 mb-3">
                <label className="form-label">
                  Member<span className="text-danger">*</span>
                </label>
                <Select
                  isClearable={isClearable}
                  options={options}
                  value={selectedMember} // <-- show selected value
                  onChange={(option) => setSelectedMember(option)} // <-- update state
                  styles={{
                    control: (baseStyles, state) => ({
                      ...baseStyles,
                      backgroundColor: "transparent",
                      borderColor: state.isFocused ? "#007bff" : "#ced4da",
                      boxShadow: "none",
                      "&:hover": {
                        borderColor: "#007bff",
                      },
                      color: "#fff",
                    }),
                    menu: (base) => ({
                      ...base,
                      border: "1px solid #fff", // 👈 white border
                      backgroundColor: "#1E2126", // transparent dropdown background
                      color: "#fff",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: "#fff", // text color inside input
                    }),
                    input: (base) => ({
                      ...base,
                      color: "#fff", // typing text color
                    }),
                    placeholder: (base) => ({
                      ...base,
                      color: "#bbb",
                    }),
                  }}
                />
              </div>

              <div className="col-xl-6 mb-3 modal-datepicker">
                <label className="form-label">
                  Payment Date<span className="text-danger">*</span>
                </label>
                <DatePicker
                  className="form-control"
                  selected={paymentDate}
                  onChange={(date) => setPaymentDate(date)}
                />
              </div>
              <div className="col-xl-6 mb-3">
                <label className="form-label">
                  Amount<span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-danger light"
              onClick={() => setInviteModal(false)}
            >
              Close
            </button>
            <button
              onClick={() => savePayment()}
              type="button"
              className="btn btn-primary"
            >
              Save changes
            </button>
          </div>
        </>
      </Modal>
    </>
  );
});
export default InviteCustomer;
