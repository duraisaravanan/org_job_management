import React, { useState } from "react";
import { Job, Candidate } from "../types";
import CandidateModal from "./CandidateModal";
import CandidateListModal from "./CandidateListModal";

export default function JobNode({
  job,
  candidates,
  onAddCandidate
}: {
  job: Job;
  candidates: Candidate[];
  onAddCandidate: (c: Candidate) => void;
}) {
  const [showAdd, setShowAdd] = useState(false);
  const [showList, setShowList] = useState(false);

  return (
    <div className="job-node">

      <div style={{ fontWeight: 700, fontSize: 16 }}>{job.title}</div>
      <div style={{ fontSize: 12, color: "#555" }}>{job.department}</div>

      <div className="mt-2">
        <button
          className="btn btn-sm btn-outline-primary me-2"
          onClick={() => setShowAdd(true)}
        >
          Assign Candidate
        </button>

        <button
          className="btn btn-sm btn-outline-secondary"
          onClick={() => setShowList(true)}
        >
          Show Candidates ({candidates.length})
        </button>
      </div>

      <CandidateModal
        visible={showAdd}
        onClose={() => setShowAdd(false)}
        onCreate={onAddCandidate}
        jobId={job.id}
      />

      <CandidateListModal
        visible={showList}
        onClose={() => setShowList(false)}
        candidates={candidates}
      />
    </div>
  );
}
