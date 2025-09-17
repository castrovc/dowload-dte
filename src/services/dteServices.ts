
const PDF_URL = "/api/pdf/fexe-dte/7";
const JSON_URL =
  "";


export const downloadFile = (url: string, fileName: string) => {
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};


export const fetchPdfBlobUrl = async (): Promise<string> => {
  const response = await fetch(PDF_URL, { method: "GET" });

  if (!response.ok) throw new Error("Error al obtener el PDF");

  const blob = await response.blob();

  if (blob.type !== "application/pdf") {
    throw new Error(`El servidor no devolvió un PDF, devolvió: ${blob.type}`);
  }

  return URL.createObjectURL(blob);
};

export const DteService = {
  PDF_URL,
  JSON_URL,
  downloadFile,
  fetchPdfBlobUrl,
};
