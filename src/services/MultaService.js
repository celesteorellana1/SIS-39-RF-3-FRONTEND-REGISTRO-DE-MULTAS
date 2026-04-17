const API_URL = "http://127.0.0.1:8000";

export const registrarMulta = async (multaData) => {
  const response = await fetch(`${API_URL}/multas`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(multaData),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Error al registrar la multa");
  }

  return await response.json();
};