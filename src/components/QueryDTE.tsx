import { useState, useEffect } from "react";
import { DteService } from "../services/dteServices";
import "../styles/global.css";
import { X } from "lucide-react";

const ConsultaDTE: React.FC = () => {
  const [showPdf, setShowPdf] = useState(false);
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleShowPdf = async () => {
    if (isMobile) {
      window.open(DteService.PDF_URL, "_blank");
      return;
    }

    try {
      const blobUrl = await DteService.fetchPdfBlobUrl();

      if (pdfBlobUrl) URL.revokeObjectURL(pdfBlobUrl);

      setPdfBlobUrl(blobUrl);
      setShowPdf(true);
    } catch (error) {
      console.error(error);
      alert("No se pudo cargar el PDF");
    }
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-6">
      <header className="flex items-center justify-between mb-8">
        <img src="/logo.png" alt="Mi Logo" className="h-20 w-auto" />
        <div className="text-center flex-1">
          <h1 className="text-2xl font-bold text-gray-800">Consulta DTE</h1>
        </div>
      </header>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Ingrese los datos solicitados
        </h2>

        <form className="space-y-5">
          {/* Fecha */}
          <div>
            <label htmlFor="fecha" className="block text-sm font-medium text-gray-700 mb-1">
              Fecha de Generación:
            </label>
            <input
              id="fecha"
              type="date"
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Código */}
          <div>
            <label htmlFor="codigo" className="block text-sm font-medium text-gray-700 mb-1">
              Código de Generación:
            </label>
            <input
              id="codigo"
              type="text"
              placeholder="00000000-0000-0000-0000-000000000000"
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Botones */}
          <div className="flex gap-3">
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              Realizar Búsqueda
            </button>
            <button type="reset" className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600">
              Limpiar
            </button>
            <button
              type="button"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              onClick={() => DteService.downloadFile(DteService.JSON_URL, "DTE.json")}
            >
              Descargar JSON
            </button>
            <button
              type="button"
              onClick={handleShowPdf}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              {showPdf ? "Ocultar PDF" : "Ver PDF"}
            </button>
          </div>
        </form>

        {/* PDF modal */}
        {showPdf && pdfBlobUrl && !isMobile && (
          <div className="fixed inset-0 z-50 bg-opacity-90">
            <button
              onClick={() => setShowPdf(false)}
              className="absolute top-4 right-4 bg-red-400 text-white p-2 rounded-full shadow-lg transition z-50"
              aria-label="Cerrar PDF"
            >
              <X size={24} />
            </button>

            <iframe src={pdfBlobUrl} className="w-full h-full" style={{ border: "none" }} title="PDF Viewer" />
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsultaDTE;
