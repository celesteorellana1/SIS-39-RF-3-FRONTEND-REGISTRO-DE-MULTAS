import { useState } from "react";
import { recuperarPassword } from "../services/AuthService";
import "../components/Auth.css";

function ForgotPasswordPage() {
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const limpiarMensaje = () => {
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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    limpiarMensaje();

    if (!correo.trim()) {
      mostrarError("El correo es obligatorio.");
      return;
    }

    const correoValido = /\S+@\S+\.\S+/.test(correo);
    if (!correoValido) {
      mostrarError("Debe ingresar un correo válido.");
      return;
    }

    try {
      setCargando(true);
      await recuperarPassword({ correo });
      mostrarExito("Se procesó correctamente la recuperación de contraseña.");
      setCorreo("");
    } catch {
      mostrarError("No se pudo procesar la recuperación de contraseña.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Recuperar Contraseña</h1>
        <p>Ingrese su correo para recuperar el acceso.</p>

        <form onSubmit={handleSubmit}>
          <label>Correo electrónico</label>
          <input
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="Ingrese su correo"
          />

          <button type="submit" disabled={cargando}>
            {cargando ? "Procesando..." : "Recuperar contraseña"}
          </button>
        </form>

        {mensaje && <div className={`auth-message ${tipoMensaje}`}>{mensaje}</div>}
      </div>
    </div>
  );
}

export default ForgotPasswordPage;