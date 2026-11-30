"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

const destinos = {
  ADMIN: "/admin",
  RECEPTION: "/recepcao",
  CLIENT: "/cliente",
};

export default function Home() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function fazerLogin(event) {
    event.preventDefault();

    setErro("");
    setCarregando(true);

    try {
      const resposta = await axios.post(`${API_URL}/auth/login`, {
        email,
        password,
      });

      const { token, usuario } = resposta.data;

      if (!token || !usuario || !destinos[usuario.role]) {
        setErro("Dados de autenticação inválidos.");
        return;
      }

      sessionStorage.setItem("token", token);
      sessionStorage.setItem("usuario", JSON.stringify(usuario));

      router.replace(destinos[usuario.role]);
    } catch (error) {
      setErro(
        error.response?.data?.message ||
          "Não foi possível conectar ao servidor.",
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="login-page">
      <div className="login-decoration login-decoration-one"></div>
      <div className="login-decoration login-decoration-two"></div>

      <section className="login-panel">
        <div className="login-content">
          <div className="login-heading">
            <span className="login-overline">GESTÃO DE ESPAÇOS</span>

            <h1>Bem-vindo!</h1>

            <p>Acesse sua conta para continuar utilizando o sistema.</p>
          </div>

          <form onSubmit={fazerLogin} className="login-form">
            <div className="login-field">
              <label htmlFor="email">E-mail</label>

              <input
                id="email"
                type="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Senha</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={mostrarSenha ? "text" : "password"}
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setMostrarSenha(!mostrarSenha)}
                  aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                  title={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                >
                  {mostrarSenha ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M9.9 5.2A10.8 10.8 0 0112 5c5.5 0 9 7 9 7a15 15 0 01-3.1 3.8M6.2 6.2C3.9 7.7 3 12 3 12s3.5 7 9 7c1.1 0 2.1-.2 3-.6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {erro && (
              <p className="login-error" role="alert">
                {erro}
              </p>
            )}

            <button
              className="login-button"
              type="submit"
              disabled={carregando}
            >
              {carregando ? "Entrando..." : "Entrar na conta"}
            </button>
          </form>

          <div className="login-footer">
            <span>Sistema de Gestão de Espaços</span>
          </div>
        </div>
      </section>
    </main>
  );
}
