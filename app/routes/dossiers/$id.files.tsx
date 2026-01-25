import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../utils/axiosInstance";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import type { VisaFile } from "~/utils/types";
import FileTable from "~/components/FileTable";

export default function FileManager() {
  const { id } = useParams<{ id: string }>();
  const dossierId = Number(id);

  const [files, setFiles] = useState<VisaFile[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // Récupérer les fichiers
  const fetchFiles = async () => {
    if (!dossierId) return;
    try {
      const res = await api.get(`/visa-dossiers/${dossierId}/files`);
      if (Array.isArray(res.data)) setFiles(res.data);
      else setFiles([]);
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors du chargement des fichiers");
    }
  };

  useEffect(() => {
    fetchFiles();
  }, [dossierId]);

  // Gestion de l'upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
    if (!allowedTypes.includes(selectedFile.type)) {
      toast.error("Type de fichier non autorisé (PDF, PNG, JPG seulement)");
      return;
    }
    if (selectedFile.size > 4 * 1024 * 1024) {
      toast.error("Taille maximale 4MB");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setLoading(true);
      await api.post(`/visa-dossiers/${dossierId}/files`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Fichier uploadé avec succès !");
      setSelectedFile(null);
      fetchFiles();
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de l'upload");
    } finally {
      setLoading(false);
    }
  };

  // Supprimer un fichier
  const handleDelete = async (file: VisaFile) => {
    if (!window.confirm(`Voulez-vous vraiment supprimer ${file.file_name} ?`))
      return;

    try {
      await api.delete(`/visa-dossiers/files/${file.id}`);
      toast.success("Fichier supprimé");
      setFiles((prev) => prev.filter((f) => f.id !== file.id));
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la suppression");
    }
  };

  // Grouper par type
  const groupedFiles: Record<string, VisaFile[]> = {
    Images: files.filter((f) => f.mime_type.startsWith("image/")),
    PDF: files.filter((f) => f.mime_type === "application/pdf"),
    Other: files.filter(
      (f) =>
        !f.mime_type.startsWith("image/") && f.mime_type !== "application/pdf",
    ),
  };

  return (
    <div className="max-w-4xl mx-auto mt-8">
      {/* Navigation */}
      <div className="flex justify-end mb-4">
        <Link
          to={`/dossiers/${dossierId}`}
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back to dossier details
        </Link>
      </div>

      {/* Upload */}
      <div className="p-4 border rounded shadow mb-6">
        <h2 className="text-xl font-bold mb-4">Fichiers du dossier</h2>
        <div className="flex items-center gap-2 mb-4">
          <label
            htmlFor="fileInput"
            className="cursor-pointer px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded border border-gray-300 transition"
          >
            {selectedFile ? selectedFile.name : "Select a file"}
          </label>
          <input
            id="fileInput"
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />
          <button
            onClick={handleUpload}
            disabled={!selectedFile || loading}
            className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50 hover:bg-blue-700 transition"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </div>

        {files.length === 0 ? (
          <p className="text-gray-500 italic">Aucun fichier</p>
        ) : (
          <FileTable groupedFiles={groupedFiles} onDelete={handleDelete} />
        )}
      </div>

      {/* Toast notifications */}
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}
