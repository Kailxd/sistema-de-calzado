/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, Role } from '../types';
import { INITIAL_USERS } from '../initialData';
import { KeyRound, User as UserIcon, LogIn, Sparkles, CheckCircle2 } from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('12345');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Por favor ingresa un usuario');
      return;
    }

    const foundUser = INITIAL_USERS.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase()
    );

    if (foundUser) {
      setError('');
      onLoginSuccess(foundUser);
    } else {
      setError('Usuario no registrado. Intenta con "gerente", "admin" o "empleado"');
    }
  };

  const handleQuickLogin = (userObj: User) => {
    setUsername(userObj.username);
    setPassword('12345');
    onLoginSuccess(userObj);
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-gray-50 font-sans" id="login-container">
      {/* LEFT HALF: Title & Branding Panel */}
      <div 
        id="login-branding-panel"
        className="w-full md:w-1/2 bg-gradient-to-br from-neutral-900 via-neutral-800 to-stone-900 text-white p-8 md:p-16 flex flex-col justify-between relative overflow-hidden"
      >
        {/* Subtle decorative background glow */}
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl" />

        {/* Small top-left logo tag */}
        <div className="flex items-center gap-2 relative z-10" id="login-logo-tag">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
            <span className="font-display font-bold text-amber-400 text-sm">SDC</span>
          </div>
          <span className="font-display tracking-widest font-semibold text-xs text-stone-300">CALZADO PREMIUM</span>
        </div>

        {/* Core Big Title in the middle/half */}
        <div className="my-auto py-12 md:py-0 relative z-10" id="login-branding-text">
          <p className="text-amber-400 font-mono text-xs tracking-widest uppercase mb-3 font-semibold">Almacén & Catálogo</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight leading-tight mb-6">
            Sistema de <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-stone-100 to-white">
              Distribución de Calzado
            </span>
          </h1>
          <p className="text-stone-400 text-sm sm:text-base max-w-md leading-relaxed">
            Plataforma integral para el control de inventarios, gestión de existencias en tiempo real, catálogo de productos, tallas, colores y marcas de calzado.
          </p>

          <div className="mt-8 space-y-3 border-t border-white/10 pt-8" id="features-highlights">
            <div className="flex items-center gap-2 text-stone-300 text-xs">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Control exacto de stock mínimo y máximo por talla/color</span>
            </div>
            <div className="flex items-center gap-2 text-stone-300 text-xs">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Doble filtrado interactivo de existencias en almacén</span>
            </div>
            <div className="flex items-center gap-2 text-stone-300 text-xs">
              <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Privilegios definidos por roles (Gerente, Admin, Empleado)</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright info */}
        <div className="text-stone-500 text-xs relative z-10" id="login-footer-branding">
          © 2026 BigHunters.
        </div>
      </div>

      {/* RIGHT HALF: Login Form Panel */}
      <div 
        id="login-form-panel"
        className="w-full md:w-1/2 bg-white flex flex-col justify-center p-8 sm:p-12 md:p-16 lg:p-24"
      >
        <div className="max-w-md w-full mx-auto" id="login-form-content">
          <div className="mb-8" id="login-form-header">
            <h2 className="text-2xl font-display font-bold text-stone-900 tracking-tight">Iniciar Sesión</h2>
            <p className="text-stone-500 text-sm mt-1">Ingresa tus credenciales para acceder al sistema de calzado.</p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-lg flex items-center gap-2" id="login-error-alert">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5" id="login-form-element">
            <div>
              <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider mb-2">
                Usuario del Sistema
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <UserIcon className="h-4 w-4 text-stone-400" />
                </div>
                <input
                  id="login-username-input"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="ej. gerente, admin, empleado"
                  className="block w-full pl-10 pr-3 py-2.5 border border-stone-200 rounded-lg text-sm bg-stone-50/50 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-semibold text-stone-700 uppercase tracking-wider">
                  Contraseña / PIN
                </label>
                <span className="text-[11px] text-stone-400">Por defecto: 12345</span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <KeyRound className="h-4 w-4 text-stone-400" />
                </div>
                <input
                  id="login-password-input"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-3 py-2.5 border border-stone-200 rounded-lg text-sm bg-stone-50/50 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-lg text-sm font-medium text-white bg-neutral-900 hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all shadow-md shadow-stone-900/10 active:scale-[0.98]"
            >
              <LogIn className="w-4 h-4" />
              <span>Ingresar al Sistema</span>
            </button>
          </form>

          {/* QUICK PRESETS SECTION - Incredibly helpful for direct testing */}
          <div className="mt-10 pt-8 border-t border-stone-100" id="quick-login-presets">
            <div className="flex items-center gap-1 text-xs text-stone-500 mb-4 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Acceso rápido simulado (Selecciona un rol de prueba):</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" id="presets-grid">
              {INITIAL_USERS.map((user) => {
                let badgeColor = '';
                if (user.role === 'Gerente') badgeColor = 'bg-amber-50 text-amber-700 hover:bg-amber-100/70 border-amber-200';
                else if (user.role === 'Administrador') badgeColor = 'bg-blue-50 text-blue-700 hover:bg-blue-100/70 border-blue-200';
                else badgeColor = 'bg-stone-100 text-stone-700 hover:bg-stone-200/70 border-stone-300';

                return (
                  <button
                    key={user.id}
                    id={`quick-login-${user.role.toLowerCase()}`}
                    type="button"
                    onClick={() => handleQuickLogin(user)}
                    className={`flex flex-col items-start p-3 border text-left rounded-lg transition-all ${badgeColor}`}
                  >
                    <span className="text-xs font-bold font-display">{user.role}</span>
                    <span className="text-[10px] opacity-80 truncate w-full mt-0.5">{user.name}</span>
                    <span className="text-[9px] font-mono opacity-60 mt-1">user: {user.username}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
