/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { User, Role } from '../types';
import { Search, Plus, Edit2, Trash2, X, AlertTriangle, CheckCircle2, UserCheck, ShieldAlert } from 'lucide-react';

interface UserCrudProps {
  users: User[];
  onAddUser: (username: string, name: string, role: Role, email: string) => void;
  onEditUser: (id: string, name: string, role: Role, email: string) => void;
  onDeleteUser: (id: string) => void;
  currentUser: User;
}

export default function UserCrud({ users, onAddUser, onEditUser, onDeleteUser, currentUser }: UserCrudProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Form Fields
  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<Role>('Empleado');
  const [email, setEmail] = useState('');

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!username.trim() && !editingUser) {
      setError('El nombre de usuario es obligatorio.');
      return;
    }
    if (!name.trim()) {
      setError('El nombre completo es obligatorio.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Por favor ingresa un correo electrónico válido.');
      return;
    }

    if (!editingUser) {
      // Check if username exists
      const exists = users.some(
        (u) => u.username.toLowerCase() === username.trim().toLowerCase()
      );
      if (exists) {
        setError('El nombre de usuario ya se encuentra registrado.');
        return;
      }

      onAddUser(username.trim().toLowerCase(), name.trim(), role, email.trim());
      setSuccess('Empleado registrado con éxito.');
    } else {
      onEditUser(editingUser.id, name.trim(), role, email.trim());
      setSuccess('Información del empleado actualizada con éxito.');
    }

    setIsModalOpen(false);
    resetForm();
    setTimeout(() => setSuccess(''), 3000);
  };

  const resetForm = () => {
    setEditingUser(null);
    setUsername('');
    setName('');
    setRole('Empleado');
    setEmail('');
    setError('');
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setUsername(user.username);
    setName(user.name);
    setRole(user.role);
    setEmail(user.email);
    setError('');
    setIsModalOpen(true);
  };

  const handleDelete = (user: User) => {
    if (user.id === currentUser.id) {
      alert('No puedes eliminar tu propio usuario con el que tienes sesión iniciada.');
      return;
    }
    if (window.confirm(`¿Estás seguro de eliminar el acceso para el empleado ${user.name}?`)) {
      onDeleteUser(user.id);
      setSuccess('Usuario de empleado eliminado del sistema.');
      setTimeout(() => setSuccess(''), 3000);
    }
  };

  const openAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm" id="user-crud-view">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6" id="user-header-actions">
        <div>
          <h2 className="text-xl font-display font-bold text-stone-900 tracking-tight">Administración de Empleados</h2>
          <p className="text-stone-500 text-xs mt-1">
            Manten actualizada la información del personal del sistema de distribución de calzado.
          </p>
        </div>

        {currentUser.role === 'Administrador' ? (
          <button
            id="add-user-btn"
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-neutral-900 hover:bg-neutral-800 transition-all self-start sm:self-auto active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Registrar Empleado</span>
          </button>
        ) : (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-800 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Acceso de administración exclusivo para rol Administrador</span>
          </div>
        )}
      </div>

      {success && (
        <div className="mb-4 p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs rounded-xl flex items-center gap-2" id="user-success-banner">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{success}</span>
        </div>
      )}

      {/* SEARCH AND INFO BAR */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6" id="user-search-bar-container">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-stone-400" />
          </div>
          <input
            id="user-search-input"
            type="text"
            placeholder="Buscar empleados por nombre, usuario, rol o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-9 pr-3 py-2 border border-stone-200 rounded-xl text-xs bg-stone-50/50 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
          />
        </div>
        <div className="flex items-center text-stone-400 text-[11px] font-mono px-1">
          Usuarios registrados: {users.length}
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto border border-stone-100 rounded-xl" id="user-table-wrapper">
        <table className="w-full text-left border-collapse" id="user-table">
          <thead>
            <tr className="bg-stone-50/75 border-b border-stone-100 text-stone-500 text-[10px] font-semibold uppercase tracking-wider">
              <th className="py-3 px-4">Empleado</th>
              <th className="py-3 px-4">Nombre de Usuario</th>
              <th className="py-3 px-4">Rol en el Sistema</th>
              <th className="py-3 px-4">Contacto (Email)</th>
              <th className="py-3 px-4 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-xs text-stone-700">
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-stone-400 font-mono text-xs">
                  No se encontraron empleados registrados.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => {
                let badgeStyle = '';
                if (user.role === 'Gerente') badgeStyle = 'bg-amber-100 text-amber-800 border-amber-200';
                else if (user.role === 'Administrador') badgeStyle = 'bg-blue-100 text-blue-800 border-blue-200';
                else badgeStyle = 'bg-stone-100 text-stone-800 border-stone-200';

                return (
                  <tr key={user.id} className="hover:bg-stone-50/30 transition-colors" id={`user-item-row-${user.id}`}>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-stone-100 text-stone-600 font-bold flex items-center justify-center border border-stone-200 shrink-0 uppercase">
                          {user.name.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <span className="font-semibold text-stone-900 block truncate">{user.name}</span>
                          {user.id === currentUser.id && (
                            <span className="text-[9px] bg-neutral-900 text-white font-semibold py-0.5 px-1.5 rounded-md uppercase tracking-wider">
                              Tu Sesión
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium text-stone-600">
                      {user.username}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`inline-flex items-center gap-1 text-[9px] font-bold py-0.5 px-2.5 border rounded-full uppercase ${badgeStyle}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-stone-500 font-mono text-[11px]">
                      {user.email}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {currentUser.role !== 'Administrador' ? (
                        <span className="text-[10px] text-stone-400 italic">No permitido</span>
                      ) : (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            id={`edit-user-${user.id}`}
                            onClick={() => handleEdit(user)}
                            className="p-1.5 rounded-lg text-stone-500 hover:text-amber-600 hover:bg-amber-50 transition-all"
                            title="Editar Perfil"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            id={`delete-user-${user.id}`}
                            disabled={user.id === currentUser.id}
                            onClick={() => handleDelete(user)}
                            className="p-1.5 rounded-lg text-stone-400 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-stone-400 text-stone-500 hover:text-rose-600 hover:bg-rose-50 transition-all"
                            title="Eliminar Acceso"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* FORM MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="user-form-modal">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl border border-stone-100 flex flex-col gap-4 animate-scale-up">
            <div className="flex justify-between items-center pb-2 border-b border-stone-100" id="user-modal-header">
              <h3 className="text-base font-display font-bold text-stone-900">
                {editingUser ? 'Actualizar Cuenta' : 'Registrar Empleado'}
              </h3>
              <button
                id="close-user-modal"
                onClick={() => setIsModalOpen(false)}
                className="text-stone-400 hover:text-stone-600 p-1 rounded-lg hover:bg-stone-50 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {error && (
              <div className="p-2.5 bg-rose-50 border border-rose-100 text-rose-700 text-xs rounded-xl flex items-center gap-2" id="user-modal-error">
                <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" id="user-form">
              {/* Username - Disabled when editing */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  Nombre de Usuario (Para Iniciar Sesión)*
                </label>
                <input
                  id="user-username-input"
                  type="text"
                  required
                  disabled={!!editingUser}
                  value={username}
                  onChange={(e) => setUsername(e.target.value.replace(/\s+/g, ''))} // no spaces
                  placeholder="ej. sofia_calzado"
                  className="block w-full px-3 py-2 border border-stone-200 rounded-xl text-xs bg-stone-50/50 disabled:opacity-75 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-mono"
                />
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  Nombre Completo del Personal*
                </label>
                <input
                  id="user-name-input"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ej. Sofía Martínez"
                  className="block w-full px-3 py-2 border border-stone-200 rounded-xl text-xs bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
              </div>

              {/* Role */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  Rol del Sistema*
                </label>
                <select
                  id="user-role-select"
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="block w-full px-3 py-2 border border-stone-200 rounded-xl text-xs bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                >
                  <option value="Empleado">Empleado (Consulta Almacén)</option>
                  <option value="Gerente">Gerente (Catálogo & Almacén)</option>
                  <option value="Administrador">Administrador (Mantener Personal)</option>
                </select>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider mb-1.5">
                  Correo Electrónico de Contacto*
                </label>
                <input
                  id="user-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ej. sofia@calzadodist.com"
                  className="block w-full px-3 py-2 border border-stone-200 rounded-xl text-xs bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2" id="user-modal-footer">
                <button
                  id="cancel-user-form"
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-stone-200 rounded-xl text-xs font-semibold text-stone-500 hover:bg-stone-50 transition-all"
                >
                  Cancelar
                </button>
                <button
                  id="submit-user-form"
                  type="submit"
                  className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-semibold transition-all active:scale-95"
                >
                  {editingUser ? 'Guardar Cambios' : 'Registrar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
