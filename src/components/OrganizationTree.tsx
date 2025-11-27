import React, { useMemo, useState, useEffect } from "react";
import { Tree, TreeNode } from "react-organizational-chart";
import OrgNode from "./OrgNode";
import JobNode from "./JobNode";
import { Organization, Job, Candidate } from "../types";
import { loadDB, saveDB, defaultDB } from "../services/storage";

function uid(prefix = "") {
  return prefix + Math.random().toString(36).slice(2, 9);
}

export default function OrganizationTree() {
  const [db, setDb] = useState(() => {
    try {
      return loadDB();
    } catch {
      return defaultDB();
    }
  });
  useEffect(() => saveDB(db), [db]);

  const addOrg = (o: Organization) =>
    setDb((prev) => ({ ...prev, organizations: [...prev.organizations, o] }));
  const addJob = (j: Job) =>
    setDb((prev) => ({ ...prev, jobs: [...prev.jobs, j] }));
  const addCandidate = (c: Candidate) =>
    setDb((prev) => ({ ...prev, candidates: [...prev.candidates, c] }));

  const orgMap = useMemo(() => {
    const map = new Map<string, Organization[]>();
    db.organizations.forEach((o) => {
      const parent = o.parentId ?? "root";
      if (!map.has(parent)) map.set(parent, []);
      map.get(parent)!.push(o);
    });
    return map;
  }, [db.organizations]);

  const renderChildren = (parentId: string) => {
    const children = orgMap.get(parentId) ?? [];
    const nodes: React.ReactNode[] = [];

    children.forEach((child) => {
      nodes.push(
        <TreeNode
          key={child.id}
          label={<OrgNode org={child} onAddOrg={addOrg} onAddJob={addJob} />}
        >
          {renderChildren(child.id)}
          {renderJobs(child.id)}
        </TreeNode>
      );
    });

    return nodes;
  };

  const renderJobs = (orgId: string) => {
    const jobs = db.jobs.filter((j) => j.orgId === orgId);
    return jobs.map((job) => (
      <TreeNode
        key={job.id}
        label={
          <JobNode
            job={job}
            candidates={db.candidates.filter((c) => c.jobId === job.id)}
            onAddCandidate={addCandidate}
          />
        }
      />
    ));
  };

  const roots = orgMap.get("root") ?? [];

  const [showAddTop, setShowAddTop] = useState(false);
  const [topName, setTopName] = useState("");

  const [topError, setTopError] = useState("");

  const addTopOrg = () => {
    if (!topName.trim()) {
      setTopError("Organization name is required");
      return;
    }

    addOrg({ id: uid("org_"), name: topName.trim(), parentId: null });
    setTopName("");
    setTopError("");
    setShowAddTop(false);
  };

  return (
    <div className="container-root">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <button
            className="btn btn-sm btn-outline-primary me-2"
            onClick={() => setShowAddTop(true)}
          >
            Add Organization
          </button>
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={() => {
              localStorage.removeItem("candidate-eval-db-v3");
              setDb(defaultDB());
            }}
          >
            Reset DB
          </button>
        </div>
      </div>

      {showAddTop && (
        <div className="mb-3" style={{ maxWidth: 420 }}>
          <input
            className={`form-control ${topError ? "is-invalid" : ""}`}
            placeholder="Organization name"
            value={topName}
            onChange={(e) => {
              setTopError("");
              setTopName(e.target.value);
            }}
          />
          {topError && (
            <div className="invalid-feedback d-block">{topError}</div>
          )}
          <button className="btn btn-primary mt-2" onClick={addTopOrg}>
            Add
          </button>
        </div>
      )}

      <div className="tree-wrapper">
        {roots.length === 0 && (
          <div className="text-muted">
            No organizations yet. Click Add Organization.
          </div>
        )}

        {roots.map((root) => (
          <Tree
            key={root.id}
            lineColor="#2f9d58"
            label={<OrgNode org={root} onAddOrg={addOrg} onAddJob={addJob} />}
          >
            {renderChildren(root.id)}
            {renderJobs(root.id)}
          </Tree>
        ))}
      </div>
    </div>
  );
}
