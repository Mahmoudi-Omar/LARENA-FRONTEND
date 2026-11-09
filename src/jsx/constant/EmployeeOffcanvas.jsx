import { useState, forwardRef, useImperativeHandle } from "react";
import { useNavigate } from "react-router-dom";
import { Offcanvas } from "react-bootstrap";
import DatePicker from "react-datepicker";
import { SVGICON } from "./theme";
import axios from "axios";
import membersApi from "../../api/membersApi";
import { toast } from "react-toastify";

const EmployeeOffcanvas = forwardRef((props, ref) => {
  const [joinDate, setJoinDate] = useState(new Date());
  const [birthDate, setBirthDate] = useState();
  const [addEmploye, setAddEmploye] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [sport, setSport] = useState("");
  const [weight, setWeight] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [about, setAbout] = useState("");
  const [editId, setEditId] = useState(null);
  const [isDraft, setIsDraft] = useState(false);

  useImperativeHandle(ref, () => ({
    showEmployeModal(data) {
      setAddEmploye(true);
      if (data) {
        setEditId(data._id);
        setFirstName(data.firstName);
        setLastName(data.lastName);
        setSport(data.sport);
        setWeight(data.weight);
        setPhone(data.phone);
        setGender(data.gender);
        setAbout(data.about || "");
        setBirthDate(data.birthDate ? new Date(data.birthDate) : null);
        setJoinDate(data.joinDate ? new Date(data.joinDate) : new Date());
        setIsDraft(data.isDraft || false);
      } else {
        setEditId(null);
        setFirstName("");
        setLastName("");
        setSport("");
        setWeight("");
        setPhone("");
        setGender("");
        setAbout("");
        setBirthDate(null);
        setJoinDate(new Date());
        setIsDraft(false);
      }
    },
  }));
  const nav = useNavigate();
  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const data = {
        firstName,
        lastName,
        sport,
        weight,
        phone,
        gender,
        about,
        birthDate,
        joinDate,
        isDraft,
      };
      if (editId) {
        await membersApi.updateMember(editId, data);
        toast.success("✅ Member updated successfully!");
      } else {
        await membersApi.postNewMember(data);
        toast.success("✅ Member added successfully!");
      }
      if (props.onMemberAdded) props.onMemberAdded();
      setAddEmploye(false);
      setFirstName("");
      setLastName("");
      setSport("");
      setWeight("");
      setPhone("");
      setGender("");
      setAbout("");
      setIsDraft(false);
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        error.response?.data?.errmsg ||
        "Failed to add member. Please try again.";

      toast.error(`❌ Cannot add member: ${errorMsg}`);
      return error;
    }
  };
  return (
    <>
      <Offcanvas
        show={addEmploye}
        onHide={setAddEmploye}
        className="offcanvas-end custom-offcanvas"
        placement="end"
      >
        <div className="offcanvas-header pb-0">
          <h5 className="modal-title fs-5" id="#gridSystemModal">
            {editId ? "Edit Member" : props.Title}
          </h5>
          <button
            type="button"
            className="btn btn-square btn-danger light btn-sm ms-auto"
            onClick={() => setAddEmploye(false)}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="offcanvas-body">
          <div className="mb-3">
            <label>Profile Picture</label>
            <form action="#" className="dropzone dz-clickable">
              <div className="dropzone-content">{SVGICON.DownloadSvg}</div>
              <div className="dz-default dz-message text-center">
                <input name="file" type="file" multiple className="" />
              </div>
            </form>
          </div>
          <form>
            <div className="row">
              <div className="col-xl-6 mb-3">
                <label
                  htmlFor="exampleFormControlInput1"
                  className="form-label"
                >
                  First Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleFormControlInput1"
                  placeholder=""
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="col-xl-6 mb-3">
                <label
                  htmlFor="exampleFormControlInput2"
                  className="form-label"
                >
                  Last Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleFormControlInput2"
                  placeholder=""
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>

              <div className="col-xl-6 mb-3">
                <label className="form-label">
                  Sport <span className="text-danger">*</span>
                </label>
                <select
                  className="default-select form-control"
                  value={sport}
                  onChange={(e) => setSport(e.target.value)}
                >
                  <option data-display="Select">Please select</option>
                  <option value="Taekwondo">Taekwondo</option>
                  <option value="Taekwondo Kids">Taekwondo Kids</option>
                  <option value="Gymnastics">Gymnastics</option>
                  <option value="Kickboxing">Kickboxing</option>
                  <option value="Grappling">Grappling</option>
                  <option value="Aerobics">Aerobics</option>
                </select>
              </div>
              <div className="col-xl-6 mb-3">
                <label
                  htmlFor="exampleFormControlInput3"
                  className="form-label"
                >
                  Weight (kg) <span className="text-danger">*</span>
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="exampleFormControlInput3"
                  placeholder=""
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>
              <div className="col-xl-6 mb-3">
                <label
                  htmlFor="exampleFormControlInput4"
                  className="form-label"
                >
                  Phone Number <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="exampleFormControlInput4"
                  placeholder=""
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="col-xl-6 mb-3">
                <label className="form-label">
                  Gender <span className="text-danger">*</span>
                </label>
                <select
                  className="default-select form-control"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option data-display="Select">Please select</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="col-xl-6 mb-3">
                <label
                  htmlFor="exampleFormControlInput99"
                  className="form-label"
                >
                  Joining Date<span className="text-danger">*</span>
                </label>
                <DatePicker
                  className="form-control"
                  selected={joinDate}
                  onChange={(date) => setJoinDate(date)}
                />
              </div>
              <div className="col-xl-6 mb-3">
                <label
                  htmlFor="exampleFormControlInput8"
                  className="form-label"
                >
                  Date of Birth <span className="text-danger">*</span>
                </label>
                <DatePicker
                  className="form-control"
                  selected={birthDate}
                  onChange={(date) => setBirthDate(date)}
                />
              </div>
              <div className="col-xl-12 mb-3">
                <label className="form-label">
                  About <span className="text-danger">*</span>
                </label>
                <textarea rows="2" className="form-control" value={about} onChange={(e) => setAbout(e.target.value)}></textarea>
              </div>
              <div className="col-xl-12 mb-3">
                <div className="form-check custom-checkbox">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="isDraftCheck"
                    checked={isDraft}
                    onChange={(e) => setIsDraft(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="isDraftCheck">
                    Save as Draft (Member not training currently)
                  </label>
                </div>
              </div>
            </div>
            <div>
              <button
                onClick={() => setAddEmploye(false)}
                className="btn btn-danger light me-1"
              >
                Cancel
              </button>
              <button
                onClick={(e) => handleSubmit(e)}
                className="btn btn-primary ms-2"
              >
                {editId ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </div>
      </Offcanvas>
    </>
  );
});

export default EmployeeOffcanvas;
