import { useState } from "react";
import { buscarVehiculoPorPlaca } from "../services/VehiculoService";
import { registrarMulta } from "../services/MultaService";
import "./RegistroMulta.css";

type Vehiculo = {
  placa?: string;
  propietario?: string;
};

function RegistroMulta() {
  const [placa, setPlaca] = useState("");
  const [vehiculo, setVehiculo] = useState<Vehiculo | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("");
  const [cargandoBusqueda, setCargandoBusqueda] = useState(false);
  const [cargandoRegistro, setCargandoRegistro] = useState(false);

  const [formData, setFormData] = useState({
    fecha: "",
    tipo_infraccion: "",
    descripcion: "",
    monto_base: "",
    estado: "pendiente",
  });

  const limpiarMensajes = () => {
    setMensaje("");
    setTipoMensaje("");
  };

  const mostrarError = (texto: string) => {
    setMensaje(texto);
    setTipoMensaje("error");
  };

  const mostrarExito = (texto: string) => {
    setMensaje(texto);
    setTipoMensaje("exito");
  };

  const handleBuscarVehiculo = async () => {
    limpiarMensajes();
    setVehiculo(null);

    if (!placa.trim()) {
      mostrarError("Debe ingresar una placa.");
      return;
    }

    try {
      setCargandoBusqueda(true);
      const data = await buscarVehiculoPorPlaca(placa.trim().toUpperCase());
      setVehiculo(data);
      mostrarExito("Vehículo encontrado. Ya puede registrar la multa.");
    } catch {
      mostrarError("La placa no existe.");
    } finally {
      setCargandoBusqueda(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validarFormulario = () => {
    if (
      !formData.fecha.trim() ||
      !formData.tipo_infraccion.trim() ||
      !formData.descripcion.trim() ||
      !formData.monto_base.toString().trim()
    ) {
      mostrarError("Todos los campos son obligatorios.");
      return false;
    }

    if (Number(formData.monto_base) <= 0) {
      mostrarError("El monto base debe ser mayor que 0.");
      return false;
    }

    return true;
  };

  const handleRegistrarMulta = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    limpiarMensajes();

    if (!vehiculo) {
      mostrarError("Primero debe buscar una placa válida.");
      return;
    }

    if (!validarFormulario()) {
      return;
    }

    const payload = {
      placa: placa.trim().toUpperCase(),
      fecha: formData.fecha,
      tipo_infraccion: formData.tipo_infraccion,
      descripcion: formData.descripcion,
      monto_base: Number(formData.monto_base),
      estado: "pendiente",
    };

    try {
      setCargandoRegistro(true);
      await registrarMulta(payload);

      mostrarExito("Multa registrada correctamente. Estado inicial: pendiente.");

      setFormData({
        fecha: "",
        tipo_infraccion: "",
        descripcion: "",
        monto_base: "",
        estado: "pendiente",
      });
    } catch {
      mostrarError("Ocurrió un error al registrar la multa.");
    } finally {
      setCargandoRegistro(false);
    }
  };

  return (
    <div className="registro-multa-container">
      <h1>Registro de Multas</h1>

      <div className="card">
        <h2>Buscar Vehículo</h2>

        <div className="campo-busqueda">
          <input
            type="text"
            placeholder="Ingrese número de placa"
            value={placa}
            onChange={(e) => setPlaca(e.target.value)}
          />
          <button onClick={handleBuscarVehiculo} disabled={cargandoBusqueda}>
            {cargandoBusqueda ? "Buscando..." : "Buscar"}
          </button>
        </div>
      </div>

      {mensaje && <div className={`mensaje ${tipoMensaje}`}>{mensaje}</div>}

      {vehiculo && (
        <>
          <div className="card">
            <h2>Vehículo encontrado</h2>
            <p>
              <strong>Placa:</strong> {vehiculo.placa || placa.toUpperCase()}
            </p>
            <p>
              <strong>Propietario:</strong>{" "}
              {vehiculo.propietario || "No disponible"}
            </p>
          </div>

          <div className="card">
            <h2>Registrar Multa</h2>

            <form onSubmit={handleRegistrarMulta} className="formulario-multa">
              <label>Fecha</label>
              <input
                type="date"
                name="fecha"
                value={formData.fecha}
                onChange={handleChange}
              />

              <label>Tipo de infracción</label>
              <input
                type="text"
                name="tipo_infraccion"
                placeholder="Ej. Exceso de velocidad"
                value={formData.tipo_infraccion}
                onChange={handleChange}
              />

              <label>Descripción</label>
              <textarea
                name="descripcion"
                placeholder="Describa la infracción"
                value={formData.descripcion}
                onChange={handleChange}
              />

              <label>Monto base</label>
              <input
                type="number"
                name="monto_base"
                placeholder="Ej. 500"
                value={formData.monto_base}
                onChange={handleChange}
                min="0"
                step="0.01"
              />

              <label>Estado inicial</label>
              <input type="text" value="pendiente" disabled />

              <button type="submit" disabled={cargandoRegistro}>
                {cargandoRegistro ? "Registrando..." : "Registrar Multa"}
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}

export default RegistroMulta;