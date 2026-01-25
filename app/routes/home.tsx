import { Navigate } from "react-router-dom";

export default function Home() {
  // Redirige automatiquement vers /dossiers
  return <Navigate to="/dossiers" replace />;
}
