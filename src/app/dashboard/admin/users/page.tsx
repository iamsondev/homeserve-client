"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Loader2, Search } from "lucide-react";
import {
  useAdminUsers,
  useUpdateUserBlockStatus,
  useUpdateUserRole,
} from "@/hooks/use-admin";
import { useCurrentUser } from "@/hooks/use-auth";
import type { Role } from "@/types";

export default function AdminUsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "">("");

  const { data: currentUser } = useCurrentUser();
  const { data, isLoading, isError, error } = useAdminUsers({
    page,
    limit: 10,
    search: search.trim() || undefined,
    role: roleFilter || undefined,
  });

  const updateRole = useUpdateUserRole();
  const updateBlock = useUpdateUserBlockStatus();

  const users = data?.data ?? [];
  const meta = data?.meta;

  const handleRoleChange = (userId: string, newRole: Role) => {
    if (!window.confirm(`Change user role to ${newRole}?`)) return;
    updateRole.mutate({ id: userId, role: newRole });
  };

  const handleBlockToggle = (userId: string, currentlyBlocked: boolean) => {
    const action = currentlyBlocked ? "unblock" : "block";
    if (!window.confirm(`Are you sure you want to ${action} this user?`)) return;
    updateBlock.mutate({ id: userId, isBlocked: !currentlyBlocked });
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Manage Users
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View users, update roles, and manage account access.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search users..."
              className="h-10 rounded-md border bg-background pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <select
            aria-label="Filter by role"
            value={roleFilter}
            onChange={(e) => {
              setRoleFilter(e.target.value as Role | "");
              setPage(1);
            }}
            className="h-10 rounded-md border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">All Roles</option>
            <option value="CUSTOMER">Customer</option>
            <option value="SERVICE_PROVIDER">Service Provider</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>
      </div>

      {(updateRole.error || updateBlock.error) && (
        <div className="mt-4 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
          {(updateRole.error || updateBlock.error) instanceof Error
            ? ((updateRole.error || updateBlock.error) as Error).message
            : "Action failed."}
        </div>
      )}

      {isLoading ? (
        <div className="mt-10 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      ) : isError ? (
        <div className="mt-6 rounded-lg border border-destructive/30 bg-destructive/5 p-6 text-center text-sm text-destructive">
          {error instanceof Error ? error.message : "Failed to load users."}
        </div>
      ) : users.length === 0 ? (
        <div className="mt-6 rounded-lg border bg-card p-10 text-center text-sm text-muted-foreground">
          No users found.
        </div>
      ) : (
        <>
          <div className="mt-6 overflow-x-auto rounded-lg border bg-card">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-secondary/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {users.map((u) => {
                  const isSelf = currentUser?.id === u.id;
                  return (
                    <tr key={u.id}>
                      <td className="px-4 py-3 font-medium">{u.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                      <td className="px-4 py-3">
                        <select
                          aria-label={`Role for ${u.name}`}
                          value={u.role}
                          disabled={isSelf || updateRole.isPending}
                          onChange={(e) =>
                            handleRoleChange(u.id, e.target.value as Role)
                          }
                          className="h-8 rounded border bg-background px-2 text-xs disabled:opacity-50"
                        >
                          <option value="CUSTOMER">CUSTOMER</option>
                          <option value="SERVICE_PROVIDER">SERVICE_PROVIDER</option>
                          <option value="ADMIN">ADMIN</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            u.isBlocked
                              ? "bg-red-100 text-red-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {u.isBlocked ? "Blocked" : "Active"}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          disabled={isSelf || updateBlock.isPending}
                          onClick={() =>
                            handleBlockToggle(u.id, Boolean(u.isBlocked))
                          }
                          className="rounded border px-3 py-1 text-xs font-medium hover:bg-secondary disabled:opacity-50"
                        >
                          {u.isBlocked ? "Unblock" : "Block"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {meta && meta.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                disabled={meta.page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-sm font-medium disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" /> Previous
              </button>
              <span className="text-sm text-muted-foreground">
                Page {meta.page} of {meta.totalPages}
              </span>
              <button
                type="button"
                disabled={meta.page >= meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-sm font-medium disabled:opacity-50"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
