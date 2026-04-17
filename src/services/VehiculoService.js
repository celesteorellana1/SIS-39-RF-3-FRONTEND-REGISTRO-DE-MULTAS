const API_URL = "http://127.0.0.1:8000";

export const buscarVehiculoPorPlaca = async (placa) => {
  const response = await fetch(`${API_URL}/vehiculos/${placa}`);

  if (!response.ok) {
    throw new Error("La placa no existe");
  }

  return await response.json();
};