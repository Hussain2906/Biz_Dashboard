// ──────────────────────────────────────────────────────────────────────────────
// Imports
// ──────────────────────────────────────────────────────────────────────────────
import React, { useState } from "react";
import useClients from "./useClients";
import useCreateClient from "./useCreateClients";
import useUpdateClients from "./useUpdateClients";

// ──────────────────────────────────────────────────────────────────────────────
function Th({ children, className = "" }) {
  return (
    <th
      className={`px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider bg-gray-50 border-b ${className}`}
    >
      {children}
    </th>
  );
}

function Td({ children, className = "" }) {
  return (
    <td className={`px-6 py-4 text-sm text-gray-800 border-b ${className}`}>
      {children}
    </td>
  );
}

// ──────────────────────────────────────────────────────────────────────────────
// Page
// ──────────────────────────────────────────────────────────────────────────────
const ClientsPage = () => {
  // Data hooks
  const { rows, loading, error, refetch } = useClients();
  const {
    createClient,
    loading: creating,
    error: createError,
  } = useCreateClient();
  const {
    updateClient,
    loading: updating,
    error: updateError,
  } = useUpdateClients();

  // Local state
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    phone: "",
    description: "",
  });

  // ── Add Client
  const handleAddClient = async (e) => {
    e.preventDefault();
    if (creating) return;
    if (!form.name.trim()) return;

    const created = await createClient(form);
    if (created) {
      setForm({ name: "", email: "", phone: "", description: "" });
      await refetch();
    }
  };

  // ── Edit flow
  const startEdit = (row) => {
    setEditingId(row.id);
    setEditForm({
      name: row.name ?? "",
      email: row.email ?? "",
      phone: row.phone ?? "",
      description: row.description ?? "",
    });
  };

  const cancelEdit = () => setEditingId(null);

  const submitEdit = async (e) => {
    e.preventDefault();
    const patch = {
      name: editForm.name,
      email: editForm.email,
      phone: editForm.phone,
      description: editForm.description,
    };
    const ok = await updateClient(editingId, patch);
    if (ok) {
      await refetch();
      setEditingId(null);
    }
    // errors (if any) are shown from updateError
  };

  // ── Top-level states
  if (loading) {
    return (
      <div className="w-full max-w-sm p-4 mx-auto bg-white rounded-lg shadow">
        <div className="h-6 bg-gray-200 rounded animate-pulse" />
      </div>
    );
  }
  if (error) {
    return (
      <div className="p-4 text-sm font-medium text-red-800 bg-red-100 border border-red-300 rounded-lg shadow-sm">
        Error: {error}
      </div>
    );
  }

  // ── Render
  return (
    <div className="space-y-6">
      {/* ── Add Client Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Add New Client
        </h2>

        {/* First row: Name, Email, Phone, Button (same line) */}
        {/* Second row: Description (full width) */}
        <form
          onSubmit={handleAddClient}
          className="grid grid-cols-4 gap-3 max-w-5xl"
        >
          <input
            className="col-span-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Name *"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
          />
          <input
            className="col-span-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
          <input
            className="col-span-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          />
          <button
            type="submit"
            disabled={creating}
            className={`col-span-1 rounded-lg px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors ${
              creating
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            }`}
          >
            {creating ? "Adding…" : "Add"}
          </button>

          {/* Description on its own row, full width */}
          <input
            className="col-span-4 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            placeholder="Description for Client"
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
          />

          {createError && (
            <div className="col-span-4 text-sm text-red-600">{createError}</div>
          )}
        </form>
      </div>

      {/* ── Clients Table */}
      <h2 className="text-xl font-semibold">Clients</h2>

      <div className="overflow-x-auto">
        <table className="min-w-[600px] w-full border-separate border-spacing-0 rounded-xl overflow-hidden shadow-sm">
          <thead className="bg-gray-50">
            <tr>
              <Th>Name</Th>
              <Th>Email</Th>
              <Th>Phone</Th>
              <Th>Description</Th>
              <Th>Actions</Th>
            </tr>
          </thead>

          <tbody className="bg-white">
            {rows.map((r) => (
              <React.Fragment key={r.id}>
                {/* Data row */}
                <tr className="border-t hover:bg-gray-50 transition-colors duration-150">
                  <Td>{r.name}</Td>
                  <Td>{r.email}</Td>
                  <Td>{r.phone}</Td>
                  <Td>{r.description}</Td>
                  <Td>
                    <button
                      type="button"
                      className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors"
                      onClick={() => startEdit(r)}
                    >
                      Edit
                    </button>
                  </Td>
                </tr>

                {/* Accordion edit row */}
                {editingId === r.id && (
                  <tr className="border-t">
                    <td colSpan={5} className="p-0">
                      <div className="px-6 py-4 bg-gray-50">
                        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-semibold text-gray-800">
                              Edit Client
                            </h3>
                            <button
                              type="button"
                              className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors"
                              onClick={cancelEdit}
                            >
                              Cancel
                            </button>
                          </div>

                          {/* Edit form: first row 3 inputs + Save; second row description full width */}
                          <form
                            onSubmit={submitEdit}
                            className="grid grid-cols-4 gap-3 max-w-5xl"
                          >
                            <input
                              className="col-span-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                              placeholder="Name *"
                              value={editForm.name}
                              onChange={(e) =>
                                setEditForm((f) => ({
                                  ...f,
                                  name: e.target.value,
                                }))
                              }
                              required
                            />
                            <input
                              className="col-span-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                              placeholder="Email"
                              value={editForm.email}
                              onChange={(e) =>
                                setEditForm((f) => ({
                                  ...f,
                                  email: e.target.value,
                                }))
                              }
                            />
                            <input
                              className="col-span-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                              placeholder="Phone"
                              value={editForm.phone}
                              onChange={(e) =>
                                setEditForm((f) => ({
                                  ...f,
                                  phone: e.target.value,
                                }))
                              }
                            />
                            <button
                              type="submit"
                              disabled={updating}
                              className={`col-span-1 rounded-lg px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors ${
                                updating
                                  ? "bg-gray-400 cursor-not-allowed"
                                  : "bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                              }`}
                            >
                              {updating ? "Saving…" : "Save"}
                            </button>

                            {/* Description full width */}
                            <input
                              className="col-span-4 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                              placeholder="Description for Client"
                              value={editForm.description}
                              onChange={(e) =>
                                setEditForm((f) => ({
                                  ...f,
                                  description: e.target.value,
                                }))
                              }
                            />

                            {!!updateError && (
                              <div className="col-span-4 text-sm text-red-600">
                                {updateError}
                              </div>
                            )}
                          </form>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}

            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-4 text-sm text-gray-500 text-center"
                >
                  No clients yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientsPage;
