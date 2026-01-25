import { Link } from "react-router-dom";
import type { Dossier } from "../utils/types";

interface Props {
  dossier: Dossier;
}

export default function DossierCard({ dossier }: Props) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "12px",
      marginBottom: "10px",
      borderRadius: "6px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <div>
        <strong>{dossier.applicant_name}</strong>
        <div style={{ fontSize: "14px", color: "#555" }}>
          {dossier.country} — {dossier.status}
        </div>
      </div>
      <Link to={`/dossiers/${dossier.id}`}>View →</Link>
    </div>
  );
}
