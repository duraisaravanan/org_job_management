import { Candidate } from "../types";

export default function CandidateListModal({
  visible,
  onClose,
  candidates,
}: {
  visible: boolean;
  onClose: () => void;
  candidates: Candidate[];
}) {
  if (!visible) return null;

  return (
    <div
      className="modal show"
      style={{
        display: "block",
        background: "rgba(0,0,0,0.3)",
      }}
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Candidates List</h5>
            <button className="btn-close" onClick={onClose} />
          </div>

          <div
            className="modal-body"
            style={{ maxHeight: "70vh", overflowY: "auto" }}
          >
            {candidates.length === 0 && (
              <div className="text-muted">No candidates yet</div>
            )}

            {candidates.map((c) => (
              <div key={c.id} className="border rounded p-3 mb-3">
                <div className="row">
                  <div className="col-3 text-center">
                    {c.resumeDataUrl ? (
                      <img
                        src={c.resumeDataUrl}
                        alt="profile"
                        style={{
                          width: "100%",
                          maxWidth: "120px",
                          height: "120px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid #ddd",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          maxWidth: "120px",
                          height: "120px",
                          borderRadius: "50%",
                          background: "#e9ecef",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          margin: "0 auto",
                          fontSize: "14px",
                          border: "2px solid #ccc",
                          color: "#555",
                        }}
                      >
                        No Image
                      </div>
                    )}
                  </div>

                  <div className="col-9" style={{ textAlign: "left" }}>
                    <div
                      style={{ fontSize: 15, marginBottom: 6, fontWeight: 600 }}
                    >
                      {c.name}
                      {"  "} |{" "}
                      <span style={{ fontWeight: 500 }}>{c.email}</span>
                      {"  "} | <span style={{ fontWeight: 500 }}>Phone: </span>
                      <span>{c.phone}</span>
                    </div>

                    <div style={{ fontSize: 14, marginBottom: 8 }}>
                      <strong>Experience:</strong> {c.experienceYears ?? "N/A"}{" "}
                      years
                      {"  "} | {"  "}
                      <strong>Expected Salary:</strong>{" "}
                      {c.expectedSalary ?? "N/A"}
                    </div>

                    {c.description && (
                      <div style={{ fontSize: 14 }}>
                        <strong>Description:</strong>
                        <p style={{ margin: "4px 0" }}>{c.description}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
