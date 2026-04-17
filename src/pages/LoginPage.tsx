import { useState } from "react";
import { iniciarSesion } from "../services/AuthService";
import "../components/Auth.css";

function LoginPage() {
  const [formData, setFormData] = useState({
    usuarioCorreo: "",
    password: "",
  });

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validarFormulario = () => {
    if (!formData.usuarioCorreo.trim() || !formData.password.trim()) {
      mostrarError("Todos los campos son obligatorios.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    limpiarMensaje();

    if (!validarFormulario()) return;

    try {
      setCargando(true);

      await iniciarSesion({
        usuario_correo: formData.usuarioCorreo,
        password: formData.password,
      });

      mostrarExito("Inicio de sesión exitoso.");
    } catch {
      mostrarError("Las credenciales son incorrectas.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Inicio de Sesión</h1>
        <p>Ingrese sus credenciales para acceder al sistema.</p>

        <form onSubmit={handleSubmit}>
          <label>Usuario o correo</label>
          <input
            type="text"
            name="usuarioCorreo"
            value={formData.usuarioCorreo}
            onChange={handleChange}
            placeholder="Ingrese usuario o correo"
          />

          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Ingrese su contraseña"
          />

          <button type="submit" disabled={cargando}>
            {cargando ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>

        {mensaje && <div className={`auth-message ${tipoMensaje}`}>{mensaje}</div>}
      </div>
    </div>
  );
}

export default LoginPage;