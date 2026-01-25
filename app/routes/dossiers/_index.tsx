import { Link } from "react-router";
import { useEffect, useState } from "react";
import api from "../../utils/axiosInstance"; 
import type { Dossier, VisaFile } from "~/utils/types";
function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: "#f59e0b",   // orange
    approved: "#10b981",  // vert
    rejected: "#ef4444",  // rouge
  };

  return (
    <span
      style={{
        backgroundColor: colors[status] || "#6b7280", // fallback gris si status inconnu
        color: "white",
        padding: "4px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: 500,
      }}
    >
      {status}
    </span>
  );
}

export default function DossiersList() {
  const [dossiers, setDossiers] = useState<Dossier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDossiers() {
      try {
        const res = await api.get<Dossier[]>("/visa-dossiers");
        setDossiers(res.data);
      } catch (err) {
        console.error("Erreur API :", err);
      } finally {
        setLoading(false);
      }
    }

    fetchDossiers();
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Chargement...</p>;
  if (dossiers.length === 0) return <p style={{ textAlign: "center" }}>Aucun dossier trouvé.</p>;

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 16px" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>Visa Dossiers</h1>

      <div style={{ display: "grid", gap: 16 }}>
        {dossiers.map((dossier) => (
          <div
            key={dossier.id}
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 12,
              padding: 16,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#fff",
            }}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: 16 }}>
                {dossier.applicant_name}
              </div>
              <div style={{ color: "#6b7280", fontSize: 14 }}>
                {dossier.country}
              </div>
            </div>

            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <StatusBadge status={dossier.status} /> {/* badge dynamique avec les mêmes couleurs */}
              <Link
                to={`/dossiers/${dossier.id}`}
                style={{ color: "#2563eb", fontWeight: 500, textDecoration: "none" }}
              >
                View →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
