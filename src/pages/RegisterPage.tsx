import { useState } from "react";
import { registrarUsuario } from "../services/AuthService";
import "../components/Auth.css";

function RegisterPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    usuario: "",
    correo: "",
    password: "",
    confirmarPassword: "",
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

  const passwordTieneLongitud = formData.password.length >= 8;
  const passwordTieneMayuscula = /[A-Z]/.test(formData.password);
  const passwordTieneNumero = /\d/.test(formData.password);
  const passwordTieneEspecial = /[!@#$%^&*(),.?":{}|<>_\-\\/\[\];'+=]/.test(
    formData.password
  );

  const passwordValida =
    passwordTieneLongitud &&
    passwordTieneMayuscula &&
    passwordTieneNumero &&
    passwordTieneEspecial;

  const validarFormulario = () => {
    if (
      !formData.nombre.trim() ||
      !formData.usuario.trim() ||
      !formData.correo.trim() ||
      !formData.password.trim() ||
      !formData.confirmarPassword.trim()
    ) {
      mostrarError("Todos los campos son obligatorios.");
      return false;
    }

    const correoValido = /\S+@\S+\.\S+/.test(formData.correo);
    if (!correoValido) {
      mostrarError("Debe ingresar un correo válido.");
      return false;
    }

    if (!passwordValida) {
      mostrarError("La contraseña no cumple con los requisitos de seguridad.");
      return false;
    }

    if (formData.password !== formData.confirmarPassword) {
      mostrarError("Las contraseñas no coinciden.");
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

      await registrarUsuario({
        nombre: formData.nombre,
        usuario: formData.usuario,
        correo: formData.correo,
        password: formData.password,
      });

      mostrarExito("Registro exitoso. El usuario fue creado correctamente.");

      setFormData({
        nombre: "",
        usuario: "",
        correo: "",
        password: "",
        confirmarPassword: "",
      });
    } catch (error: any) {
      const mensajeError = String(error.message || "").toLowerCase();

      if (
        mensajeError.includes("usuario") ||
        mensajeError.includes("correo") ||
        mensajeError.includes("exists") ||
        mensajeError.includes("existe")
      ) {
        mostrarError("El usuario o correo ya existe.");
      } else {
        mostrarError("No se pudo completar el registro.");
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Registro de Usuario</h1>
        <p>Complete los datos para crear una cuenta.</p>

        <form onSubmit={handleSubmit}>
          <label>Nombre completo</label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ingrese su nombre"
          />

          <label>Usuario</label>
          <input
            type="text"
            name="usuario"
            value={formData.usuario}
            onChange={handleChange}
            placeholder="Ingrese su usuario"
          />

          <label>Correo electrónico</label>
          <input
            type="email"
            name="correo"
            value={formData.correo}
            onChange={handleChange}
            placeholder="Ingrese su correo"
          />

          <label>Contraseña</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Ingrese su contraseña"
          />

          <ul className="password-rules">
            <li className={passwordTieneLongitud ? "password-ok" : "password-bad"}>
              Mínimo 8 caracteres
            </li>
            <li className={passwordTieneMayuscula ? "password-ok" : "password-bad"}>
              Al menos una mayúscula
            </li>
            <li className={passwordTieneNumero ? "password-ok" : "password-bad"}>
              Al menos un número
            </li>
            <li className={passwordTieneEspecial ? "password-ok" : "password-bad"}>
              Al menos un carácter especial
            </li>
          </ul>

          <label>Confirmar contraseña</label>
          <input
            type="password"
            name="confirmarPassword"
            value={formData.confirmarPassword}
            onChange={handleChange}
            placeholder="Confirme su contraseña"
          />

          <button type="submit" disabled={cargando}>
            {cargando ? "Registrando..." : "Registrarse"}
          </button>
        </form>

        {mensaje && <div className={`auth-message ${tipoMensaje}`}>{mensaje}</div>}
      </div>
    </div>
  );
}

export default RegisterPage;