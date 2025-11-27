import React, { useState } from "react";
import { Organization, Job } from "../types";

function uid(prefix = "") {
  return prefix + Math.random().toString(36).slice(2, 9);
}

export default function OrgNode({
  org,
  onAddOrg,
  onAddJob,
}: {
  org: Organization;
  onAddOrg: (o: Organization) => void;
  onAddJob: (j: Job) => void;
}) {
  const [showAddOrg, setShowAddOrg] = useState(false);
  const [showAddJob, setShowAddJob] = useState(false);

  const [orgName, setOrgName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [jobDept, setJobDept] = useState("");

  const [orgErrors, setOrgErrors] = useState<Record<string, string>>({});
  const [jobErrors, setJobErrors] = useState<Record<string, string>>({});

  const validateOrg = () => {
    const e: Record<string, string> = {};
    if (!orgName.trim()) e.orgName = "Organization name is required";
    setOrgErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateJob = () => {
    const e: Record<string, string> = {};
    if (!jobTitle.trim()) e.jobTitle = "Job Title is required";
    setJobErrors(e);
    return Object.keys(e).length === 0;
  };

  const submitOrg = () => {
    if (!validateOrg()) return;

    onAddOrg({ id: uid("org_"), name: orgName.trim(), parentId: org.id });
    setOrgName("");
    setOrgErrors({});
    setShowAddOrg(false);
  };

  const submitJob = () => {
    if (!validateJob()) return;

    onAddJob({
      id: uid("job_"),
      orgId: org.id,
      title: jobTitle.trim(),
      department: jobDept.trim(),
    });

    setJobTitle("");
    setJobDept("");
    setJobErrors({});
    setShowAddJob(false);
  };

  return (
    <div className="org-node">
      <div style={{ fontWeight: 800, fontSize: 17 }}>{org.name}</div>

      <div
        className="mt-2"
        style={{ display: "flex", justifyContent: "center", gap: 8 }}
      >
        <button
          className="btn btn-sm btn-outline-success"
          onClick={() => setShowAddOrg(true)}
        >
          Add Sub-Org
        </button>
        <button
          className="btn btn sm btn-outline-primary"
          onClick={() => setShowAddJob(true)}
        >
          Add Job
        </button>
      </div>

      {showAddOrg && (
        <div
          className="modal show"
          style={{ display: "block", background: "rgba(0,0,0,.3)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Add Sub-Organization</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowAddOrg(false)}
                />
              </div>

              <div className="modal-body">
                <input
                  className={`form-control ${
                    orgErrors.orgName ? "is-invalid" : ""
                  }`}
                  placeholder="Sub-Organization Name"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                />

                {orgErrors.orgName && (
                  <div className="invalid-feedback d-block">
                    {orgErrors.orgName}
                  </div>
                )}
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowAddOrg(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={submitOrg}>
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAddJob && (
        <div
          className="modal show"
          style={{ display: "block", background: "rgba(0,0,0,.3)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Add Job</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowAddJob(false)}
                />
              </div>

              <div className="modal-body">
                <input
                  className={`form-control mb-1 ${
                    jobErrors.jobTitle ? "is-invalid" : ""
                  }`}
                  placeholder="Job Title *"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                />
                {jobErrors.jobTitle && (
                  <div className="invalid-feedback d-block">
                    {jobErrors.jobTitle}
                  </div>
                )}

                <input
                  className="form-control"
                  placeholder="Department (optional)"
                  value={jobDept}
                  onChange={(e) => setJobDept(e.target.value)}
                />
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowAddJob(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={submitJob}>
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
