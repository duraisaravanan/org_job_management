import { useState } from "react";
import { Candidate } from "../types";

function uid(prefix = "") {
  return prefix + Math.random().toString(36).slice(2, 9);
}

export default function CandidateModal({
  visible,
  onClose,
  onCreate,
  jobId,
}: {
  visible: boolean;
  onClose: () => void;
  onCreate: (c: Candidate) => void;
  jobId: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [experience, setExperience] = useState<number | "">("");
  const [expectedSalary, setExpectedSalary] = useState<number | "">("");
  const [resumeDataUrl, setResumeDataUrl] = useState<string | null>(null);

  type Errors = {
    name?: string;
    email?: string;
    phone?: string;
    experience?: string;
    expectedSalary?: string;
  };
  const [errors, setErrors] = useState<Errors>({});

  const validate = () => {
    const e: Errors = {};

    if (!name.trim()) e.name = "Name is required";

    if (!email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter a valid email";

    if (!phone.trim()) e.phone = "Phone is required";
    else if (!/^[0-9]{10}$/.test(phone)) e.phone = "Phone must be 10 digits";

    if (experience !== "" && experience < 0)
      e.experience = "Experience cannot be negative";

    if (expectedSalary !== "" && expectedSalary < 0)
      e.expectedSalary = "Expected salary cannot be negative";

    setErrors(e);

    return Object.keys(e).length === 0;
  };

  const handleFile = (file?: File) => {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => setResumeDataUrl(String(r.result ?? null));
    r.readAsDataURL(file);
  };

  const submit = () => {
    if (!validate()) return;

    const cand: Candidate = {
      id: uid("cand_"),
      jobId,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      description: description.trim(),
      experienceYears: typeof experience === "number" ? experience : undefined,
      expectedSalary:
        typeof expectedSalary === "number" ? expectedSalary : undefined,
      resumeDataUrl,
    };

    onCreate(cand);
    onClose();

    setName("");
    setEmail("");
    setPhone("");
    setDescription("");
    setExperience("");
    setExpectedSalary("");
    setResumeDataUrl(null);
    setErrors({});
  };

  if (!visible) return null;

  return (
    <div
      className="modal show"
      style={{ display: "block", background: "rgba(0,0,0,.3)" }}
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5>Add Candidate</h5>
            <button className="btn-close" onClick={onClose} />
          </div>

          <div className="modal-body">
            <input
              className={`form-control mb-1 ${errors.name ? "is-invalid" : ""}`}
              placeholder="Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && (
              <div className="invalid-feedback d-block">{errors.name}</div>
            )}

            <input
              className={`form-control mb-1 ${
                errors.email ? "is-invalid" : ""
              }`}
              placeholder="Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && (
              <div className="invalid-feedback d-block">{errors.email}</div>
            )}

            <input
              className={`form-control mb-1 ${
                errors.phone ? "is-invalid" : ""
              }`}
              placeholder="Phone *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            {errors.phone && (
              <div className="invalid-feedback d-block">{errors.phone}</div>
            )}

            <textarea
              className="form-control mb-2"
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <div className="row g-2 mb-2">
              <div className="col">
                <input
                  className={`form-control ${
                    errors.experience ? "is-invalid" : ""
                  }`}
                  type="number"
                  placeholder="Experience (yrs)"
                  value={experience as number | ""}
                  onChange={(e) =>
                    setExperience(e.target.value ? Number(e.target.value) : "")
                  }
                />
                {errors.experience && (
                  <div className="invalid-feedback d-block">
                    {errors.experience}
                  </div>
                )}
              </div>

              <div className="col">
                <input
                  className={`form-control ${
                    errors.expectedSalary ? "is-invalid" : ""
                  }`}
                  type="number"
                  placeholder="Expected Salary"
                  value={expectedSalary as number | ""}
                  onChange={(e) =>
                    setExpectedSalary(
                      e.target.value ? Number(e.target.value) : ""
                    )
                  }
                />
                {errors.expectedSalary && (
                  <div className="invalid-feedback d-block">
                    {errors.expectedSalary}
                  </div>
                )}
              </div>
            </div>

            <input
              type="file"
              className="form-control"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={submit}>
              Add Candidate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
