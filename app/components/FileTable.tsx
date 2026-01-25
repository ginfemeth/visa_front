import type { VisaFile } from "~/utils/types";

interface FileTableProps {
  groupedFiles: Record<string, VisaFile[]>;
  onDelete: (file: VisaFile) => void;
}

export default function FileTable({
  groupedFiles,
  onDelete,
}: {
  groupedFiles: Record<string, VisaFile[]>;
  onDelete: (file: VisaFile) => void;
}) {
  return (
    <>
      {Object.entries(groupedFiles)
        .filter(([_, typeFiles]) => typeFiles.length > 0) // catégories non vides
        .map(([category, typeFiles]) => (
          <div key={category} className="mb-6">
            <h6 className="text-sm font-semibold mb-2">
              {category} ({typeFiles.length})
            </h6>
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-200 table-auto">
                <thead className="bg-gray-100 sticky top-0">
                  <tr>
                    <th className="px-4 py-2 text-left">Preview</th>
                    <th className="px-4 py-2 text-left">Nom</th>
                    <th className="px-4 py-2 text-left">Taille</th>
                    <th className="px-4 py-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {typeFiles.map((file, index) => (
                    <tr
                      key={file.id}
                      className={index % 2 === 0 ? "bg-white" : "bg-gray-50 hover:bg-gray-100"}
                    >
                      <td className="px-4 py-2">
                        {file.mime_type.startsWith("image/") ? (
                          <img
                            src={file.url}
                            alt={file.file_name}
                            className="w-16 h-16 object-cover rounded"
                          />
                        ) : (
                          <span className="text-xl">📄</span>
                        )}
                      </td>
                      <td className="px-4 py-2">{file.file_name}</td>
                      <td className="px-4 py-2">{(file.size / 1024).toFixed(0)} KB</td>
                      <td className="px-4 py-2 text-right">
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline mr-2"
                        >
                          View
                        </a>
                        <button
                          onClick={() => onDelete(file)}
                          className="px-2 py-1 bg-red-600 text-white text-xs rounded"
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
    </>
  );
}
