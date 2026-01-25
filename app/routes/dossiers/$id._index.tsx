import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../utils/axiosInstance"; // ton instance axios
import type { Dossier } from "~/utils/types";

export default function DossierDetail() {
  const { id } = useParams<{ id: string }>();
  const dossierId = id || "";
  const [dossier, setDossier] = useState<Dossier | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
 
  useEffect(() => {
    if (!dossierId) return;

    const fetchDossier = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/visa-dossiers/${dossierId}`);
        setDossier(res.data);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement du dossier");
      } finally {
        setLoading(false);
      }
    };

    fetchDossier();
  }, [dossierId]);

  if (!dossierId) return <p>Invalid dossier ID</p>;
  if (loading) return <p>Loading dossier...</p>;
  if (error) return <p>{error}</p>;
  if (!dossier) return <p>Dossier introuvable</p>;

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 16px" }}>
      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <Link
          to="/dossiers"
          style={{ fontSize: 14, color: "#2563eb", textDecoration: "none" }}
        >
          ← Back to dossiers
        </Link>
      </div>

      {/* Header */}
      <div style={{ marginTop: 16, marginBottom: 24 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700 }}>Dossier #{dossier.id}</h1>
        <StatusBadge status={dossier.status} />
      </div>

      {/* Details card */}
      <div
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: 24,
          background: "#fff",
          marginBottom: 24,
        }}
      >
        <Field label="Applicant name" value={dossier.applicant_name} />
        <Field label="Country" value={dossier.country} />
        <Field label="Passport number" value={dossier.passport_number} />
        <Field label="Submitted at" value={dossier.submitted_at} />
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 12 }}>
        <Link
          to={`/dossiers/${dossier.id}/files`}
          style={{
            padding: "10px 16px",
            backgroundColor: "#2563eb",
            color: "white",
            borderRadius: 8,
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Manage files
        </Link>
      </div>
    </div>
  );
}

/* ---------- UI helpers ---------- */
function Field({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 16, fontWeight: 500 }}>{value}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: Dossier["status"] }) {
  const colors: Record<Dossier["status"], string> = {
    pending: "#f59e0b",
    approved: "#10b981",
    rejected: "#ef4444",
  };

  return (
    <span
      style={{
        display: "inline-block",
        marginTop: 8,
        backgroundColor: colors[status],
        color: "white",
        padding: "4px 12px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 500,
      }}
    >
      {status}
    </span>
  );
}
