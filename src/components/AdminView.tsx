"use client";

import React, { useState } from "react";
import {
  TIME_SLOTS,
  type Facility,
  type FacilityId,
  type NotificationLog,
  type Reservation,
  type UserPersona,
} from "@/lib/data";
import { SportIllustration } from "./SportArt";

export function AdminView({
  currentUser,
  facilities,
  reservations,
  notifications,
  today,
  tomorrow,
  onSwitchToAdmin,
  onToggleFacilityStatus,
  onBlockSlotMaintenance,
}: {
  currentUser: UserPersona;
  facilities: Facility[];
  reservations: Reservation[];
  notifications: NotificationLog[];
  today: string;
  tomorrow: string;
  onSwitchToAdmin: () => void;
  onToggleFacilityStatus: (id: FacilityId) => void;
  onBlockSlotMaintenance: (
    facilityId: FacilityId,
    date: string,
    slotId: string
  ) => void;
}) {
  const [activeTab, setActiveTab] = useState<"maintenance" | "reports">(
    "maintenance"
  );
  const [blockFacility, setBlockFacility] = useState<FacilityId>("FAC-BSK");
  const [blockDate, setBlockDate] = useState<string>(tomorrow);
  const [blockSlot, setBlockSlot] = useState<string>("16:00-17:00");

  const [reportMode, setReportMode] = useState<"daily" | "all">("daily");
  const [reportDate, setReportDate] = useState<string>(tomorrow);

  // Compute utilization report rows & KPIs
  const filteredReservations =
    reportMode === "daily"
      ? reservations.filter((r) => r.date === reportDate)
      : reservations;

  const activeBookings = filteredReservations.filter(
    (r) => r.status === "ACTIVE"
  );
  const cancelledBookings = filteredReservations.filter(
    (r) => r.status === "CANCELLED"
  );

  // Total operational slots: 5 arenas * 13 slots = 65 per day (2 days = 130 for all period)
  const uniqueDatesCount =
    reportMode === "daily"
      ? 1
      : Math.max(2, new Set(reservations.map((r) => r.date)).size);
  const totalSlots = facilities.length * 13 * uniqueDatesCount;
  const utilizationPct =
    totalSlots > 0
      ? ((activeBookings.length / totalSlots) * 100).toFixed(1)
      : "0.0";

  const studentCount = activeBookings.filter(
    (r) => r.userRole === "STUDENT"
  ).length;
  const lecturerCount = activeBookings.filter(
    (r) => r.userRole === "LECTURER"
  ).length;
  const staffCount = activeBookings.filter(
    (r) => r.userRole === "STAFF"
  ).length;

  function handleExportCsv() {
    const header = ["Booking ID", "Facility", "Date", "Slot", "User", "Role", "Status"];
    const rows = filteredReservations.map((r) => {
      const fac = facilities.find((f) => f.id === r.facilityId)?.shortName ?? r.facilityId;
      return [r.id, fac, r.date, r.slotId, r.userName, r.userRole, r.status];
    });
    const csv = [header, ...rows]
      .map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `binus-sport-center-${reportMode === "daily" ? reportDate : "all-period"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header + Sub-tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div>
          <p className="font-mono-code text-xs tracking-[0.16em] text-blue-200 uppercase">
            FR-05 &amp; FR-06 · Facility Operations &amp; Analytics
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-white uppercase mt-1">
            ADMIN CONSOLE &amp; UTILIZATION
          </h1>
        </div>

        <div className="inline-flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("maintenance")}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === "maintenance"
                ? "bg-[#FAF8F3] text-[#00356B] shadow-md"
                : "bg-white/10 text-white border border-white/25 hover:bg-white/20"
            }`}
          >
            Maintenance &amp; Status
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("reports")}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === "reports"
                ? "bg-[#FAF8F3] text-[#00356B] shadow-md"
                : "bg-white/10 text-white border border-white/25 hover:bg-white/20"
            }`}
          >
            Utilization Report
          </button>
        </div>
      </div>

      {/* RBAC Guard for Non-Admin */}
      {currentUser.role !== "ADMIN" ? (
        <div className="max-w-2xl mx-auto rounded-3xl bg-[#FAF8F3] p-8 sm:p-10 text-center shadow-xl border border-white/70">
          <span className="inline-block px-4 py-1 rounded-full bg-[#D9232E] text-white font-mono-code text-[11px] font-bold tracking-wider uppercase">
            RBAC · FR-05.1 &amp; FR-06.1
          </span>
          <h2 className="font-display text-4xl text-[#00356B] uppercase mt-4">
            ADMINISTRATORS ONLY
          </h2>
          <p className="text-sm text-slate-600 mt-3 max-w-md mx-auto leading-relaxed">
            Facility maintenance controls and utilization reports are restricted
            to authenticated <strong>ADMIN</strong> accounts. Switch to the Admin
            demo persona below to inspect the live console.
          </p>
          <button
            type="button"
            onClick={onSwitchToAdmin}
            className="btn-red mt-6 px-7 py-3 rounded-full font-bold text-sm cursor-pointer"
          >
            Switch to Admin Demo (ADM-001)
          </button>
        </div>
      ) : activeTab === "maintenance" ? (
        /* TAB A: MAINTENANCE & STATUS */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Manage 5 Campus Arenas */}
          <div className="lg:col-span-7 rounded-3xl bg-[#FAF8F3] p-6 shadow-xl border border-white/70">
            <p className="font-mono-code text-xs font-bold tracking-wider text-[#0055A6] uppercase">
              FR-05.2 · Facility Operational Status
            </p>
            <h2 className="font-display text-3xl text-[#0A2540] uppercase mt-0.5 mb-5">
              MANAGE 5 CAMPUS ARENAS
            </h2>

            <div className="divide-y divide-slate-200/80">
              {facilities.map((fac) => {
                const isOpen = fac.status === "OPEN";
                return (
                  <div
                    key={fac.id}
                    className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-16 h-12 rounded-xl overflow-hidden shrink-0 border border-slate-200">
                        <SportIllustration
                          sport={fac.sportKey}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 text-sm truncate">
                          {fac.name}
                        </p>
                        <p className="font-mono-code text-[11px] text-slate-500">
                          {fac.id} · {fac.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-3 py-1 rounded-full font-mono-code text-[10px] font-bold tracking-wider uppercase text-white ${
                          isOpen ? "bg-[#158A5E]" : "bg-[#D9232E]"
                        }`}
                      >
                        {fac.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFacilityStatus(fac.id)}
                        className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                          isOpen ? "btn-terracotta" : "btn-blue"
                        }`}
                      >
                        {isOpen ? "Set Maintenance" : "Reopen Arena"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Slot Maintenance Blocker + Notification Logs */}
          <div className="lg:col-span-5 rounded-3xl bg-[#FAF8F3] p-6 shadow-xl border border-white/70 flex flex-col justify-between">
            <div>
              <p className="font-mono-code text-xs font-bold tracking-wider text-[#D9232E] uppercase">
                FR-05.3 · Slot Maintenance Blocker
              </p>
              <h2 className="font-display text-3xl text-[#0A2540] uppercase mt-0.5 mb-5">
                BLOCK SLOT &amp; AUTO-NOTIFY
              </h2>

              <div className="space-y-3.5">
                <div>
                  <label className="block font-mono-code text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-1">
                    Facility
                  </label>
                  <select
                    value={blockFacility}
                    onChange={(e) => setBlockFacility(e.target.value as FacilityId)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0055A6]"
                  >
                    {facilities.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono-code text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={blockDate}
                    onChange={(e) => setBlockDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0055A6]"
                  />
                </div>

                <div>
                  <label className="block font-mono-code text-[11px] font-bold tracking-wider text-slate-500 uppercase mb-1">
                    1-Hour Slot
                  </label>
                  <select
                    value={blockSlot}
                    onChange={(e) => setBlockSlot(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0055A6]"
                  >
                    {TIME_SLOTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onBlockSlotMaintenance(blockFacility, blockDate, blockSlot)
                  }
                  className="btn-red w-full py-3 rounded-full font-bold text-sm cursor-pointer mt-1"
                >
                  Mark Slot as Maintenance
                </button>
              </div>
            </div>

            {/* notification_logs */}
            <div className="mt-6 pt-5 border-t border-slate-200">
              <p className="font-mono-code text-xs font-bold tracking-wider text-slate-500 uppercase mb-2.5">
                notification_logs ({notifications.length})
              </p>
              <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="rounded-xl bg-white border border-slate-200 p-3 text-xs"
                  >
                    <p className="font-mono-code font-bold text-[#0055A6]">
                      {n.id} · To {n.toUserId} · {n.timestamp}
                    </p>
                    <p className="text-slate-600 mt-1 leading-relaxed">
                      {n.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* TAB B: UTILIZATION REPORT */
        <div className="space-y-5">
          {/* Controls Bar */}
          <div className="rounded-3xl bg-[#FAF8F3] p-4 sm:p-5 shadow-xl flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setReportMode("daily")}
                className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                  reportMode === "daily"
                    ? "bg-[#0055A6] text-white"
                    : "bg-[#EAE6DC] text-slate-800 hover:bg-[#DFD9CC]"
                }`}
              >
                Daily Report
              </button>
              <button
                type="button"
                onClick={() => setReportMode("all")}
                className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                  reportMode === "all"
                    ? "bg-[#0055A6] text-white"
                    : "bg-[#EAE6DC] text-slate-800 hover:bg-[#DFD9CC]"
                }`}
              >
                All Active Period
              </button>
              {reportMode === "daily" && (
                <input
                  type="date"
                  value={reportDate}
                  onChange={(e) => setReportDate(e.target.value)}
                  className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-slate-800"
                />
              )}
            </div>

            <div className="flex items-center gap-2.5 no-print">
              <button
                type="button"
                onClick={handleExportCsv}
                className="btn-cyan px-4 py-2 rounded-full text-xs font-bold cursor-pointer"
              >
                Export CSV (Excel)
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-blue px-4 py-2 rounded-full text-xs font-bold cursor-pointer"
              >
                Print PDF
              </button>
            </div>
          </div>

          {/* 4 KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-3xl bg-[#FAF8F3] p-5 shadow-lg">
              <p className="font-mono-code text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Active Bookings
              </p>
              <p className="font-display text-4xl text-[#00356B] mt-2">
                {activeBookings.length}
              </p>
            </div>
            <div className="rounded-3xl bg-[#FAF8F3] p-5 shadow-lg">
              <p className="font-mono-code text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Cancelled
              </p>
              <p className="font-display text-4xl text-[#D9232E] mt-2">
                {cancelledBookings.length}
              </p>
            </div>
            <div className="rounded-3xl bg-[#FAF8F3] p-5 shadow-lg">
              <p className="font-mono-code text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Utilization Rate
              </p>
              <p className="font-display text-4xl text-[#158A5E] mt-2">
                {utilizationPct}%
              </p>
            </div>
            <div className="rounded-3xl bg-[#FAF8F3] p-5 shadow-lg">
              <p className="font-mono-code text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                Student / Lect / Staff
              </p>
              <p className="font-display text-4xl text-[#00356B] mt-2">
                {studentCount} / {lecturerCount} / {staffCount}
              </p>
            </div>
          </div>

          {/* Horizontal Bar Chart */}
          <div className="rounded-3xl bg-[#FAF8F3] p-6 shadow-xl">
            <p className="font-mono-code text-xs font-bold tracking-wider text-[#0055A6] uppercase mb-5">
              FR-06.3 · Utilization = (Total Jam Terpakai / Total Slot Operasional Tersedia) × 100%
            </p>
            <div className="space-y-4">
              {facilities.map((fac) => {
                const count = activeBookings.filter(
                  (r) => r.facilityId === fac.id
                ).length;
                const denom = 13 * uniqueDatesCount;
                const pct = Math.round((count / denom) * 100);
                return (
                  <div
                    key={fac.id}
                    className="grid grid-cols-12 items-center gap-3 text-sm"
                  >
                    <span className="col-span-3 sm:col-span-2 font-bold text-slate-800">
                      {fac.shortName}
                    </span>
                    <div className="col-span-6 sm:col-span-8 h-3.5 rounded-full bg-[#E8E4DA] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0055A6] transition-all duration-300"
                        style={{ width: `${Math.max(pct, count > 0 ? 4 : 0)}%` }}
                      />
                    </div>
                    <span className="col-span-3 sm:col-span-2 text-right font-mono-code text-xs font-bold text-slate-700">
                      {pct}% ({count}h)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reservation Log Table */}
          <div className="rounded-3xl bg-[#FAF8F3] p-6 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl text-[#00356B] uppercase">
                RESERVATION LOG ({filteredReservations.length})
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 font-mono-code text-[11px] text-slate-500 uppercase">
                    <th className="py-2.5 pr-4">Booking ID</th>
                    <th className="py-2.5 pr-4">Facility</th>
                    <th className="py-2.5 pr-4">Date &amp; Slot</th>
                    <th className="py-2.5 pr-4">User</th>
                    <th className="py-2.5 pr-4">Role</th>
                    <th className="py-2.5 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70">
                  {filteredReservations.map((r) => {
                    const fac = facilities.find((f) => f.id === r.facilityId);
                    return (
                      <tr key={r.id} className="hover:bg-white/60">
                        <td className="py-3 pr-4 font-mono-code font-bold text-slate-900">
                          {r.id}
                        </td>
                        <td className="py-3 pr-4 font-semibold text-slate-800">
                          {fac?.shortName ?? r.facilityId}
                        </td>
                        <td className="py-3 pr-4 font-mono-code text-slate-700">
                          {r.date} · {r.slotId.replace("-", " - ")}
                        </td>
                        <td className="py-3 pr-4 text-slate-800">
                          {r.userName}
                        </td>
                        <td className="py-3 pr-4 font-mono-code text-xs text-slate-600">
                          {r.userRole}
                        </td>
                        <td className="py-3 text-right">
                          <span
                            className={`inline-block px-3 py-0.5 rounded-full font-mono-code text-[10px] font-bold tracking-wider uppercase text-white ${
                              r.status === "ACTIVE"
                                ? "bg-[#158A5E]"
                                : "bg-[#D9232E]"
                            }`}
                          >
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
