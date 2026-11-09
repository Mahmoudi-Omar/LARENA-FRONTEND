import { useState, useEffect } from "react";
import { Offcanvas } from "react-bootstrap";
import statisticsApi from "../../api/statisticsApi";

const PaymentMemberList = ({ show, onHide, sport, startDate, endDate }) => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!show || !sport) return;

    const fetchMembers = async () => {
      setLoading(true);
      try {
        const response = await statisticsApi.getMembersBySport(
          sport,
          startDate,
          endDate
        );
        setMembers(response.data);
      } catch (error) {
        console.error("Error fetching members by sport:", error);
        setMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMembers();
  }, [show, sport, startDate, endDate]);

  return (
    <Offcanvas
      show={show}
      onHide={onHide}
      className="offcanvas-end custom-offcanvas"
      placement="end"
    >
      <div className="offcanvas-header">
        <h5 className="modal-title" id="addOrderModalLabel">
          {sport} Members
        </h5>
        <button
          type="button"
          className="btn-close"
          onClick={onHide}
        ></button>
      </div>
      <div className="offcanvas-body">
        {loading ? (
          <div className="d-flex justify-content-center align-items-center h-100">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : members.length === 0 ? (
          <p className="text-center text-muted mt-4">
            No members found for <strong>{sport}</strong> in this period.
          </p>
        ) : (
          <>
            <p className="text-muted mb-3">
              <strong>{members.length}</strong> member
              {members.length !== 1 ? "s" : ""} paid for{" "}
              <strong>{sport}</strong>
            </p>
            <div className="table-responsive">
              <table className="table table-sm table-hover">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Payment Date</th>
                    <th>Expiry Date</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member, index) => {
                    const paymentDate = member.paymentDate
                      ? new Date(member.paymentDate).toLocaleDateString()
                      : "-";
                    const expiryDate = member.expiryDate
                      ? new Date(member.expiryDate).toLocaleDateString()
                      : "-";

                    return (
                      <tr key={member._id || index}>
                        <td>{index + 1}</td>
                        <td>
                          <strong>
                            {member.firstName} {member.lastName}
                          </strong>
                        </td>
                        <td>{member.phone || "-"}</td>
                        <td>{paymentDate}</td>
                        <td>{expiryDate}</td>
                        <td>
                          <span className="badge badge-success light border-0">
                            {member.amount} TND
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </Offcanvas>
  );
};

export default PaymentMemberList;
