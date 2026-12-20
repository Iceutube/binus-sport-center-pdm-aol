"use client";

import React, { useState } from "react";
import {
  DEMO_USERS,
  type Facility,
  type Reservation,
  type UserPersona,
} from "@/lib/data";
import { BinusLogoBadge, QrCodeSvg } from "./SportArt";

export function QrPassModal({
  reservation,
  facility,
  onClose,
}: {
  reservation: Reservation | null;
  facility: Facility | undefined;
  onClose: () => void;
}) {
  if (!reservation || !facility) return null;
  const isConfirmed = reservation.status === "ACTIVE";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#001D3D]/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl overflow-hidden bg-[#FAF8F3] shadow-2xl border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Navy header */}
        <div className="bg-[#00356B] px-6 py-5 flex items-start justify-between text-white">
          <div>
            <p className="font-mono-code text-[11px] tracking-[0.14em] text-[#8EC5FF] uppercase">
              Instant Digital Receipt
            </p>
            <h2 className="font-display text-3xl tracking-wide mt-0.5">
              BINUS ARENA PASS
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white text-lg transition-colors cursor-pointer"
          >
            ×
          </button>
        </div>

        {/* Ticket body */}
        <div className="p-6">
          <div className="rounded-2xl border-2 border-dashed border-[#D3CFC4] bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <BinusLogoBadge compact />
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase text-white ${
                  isConfirmed ? "bg-[#158A5E]" : "bg-[#D9232E]"
                }`}
              >
                {isConfirmed ? "CONFIRMED" : "CANCELLED"}
              </span>
            </div>

            <div className="text-center mb-4">
              <h3 className="font-display text-3xl text-[#00356B] uppercase">
                {facility.name}
              </h3>
              <p className="font-mono-code text-xs text-slate-500 mt-0.5">
                {facility.location}
              </p>
            </div>

            <div className="flex flex-col items-center mb-5">
              <QrCodeSvg value={reservation.id} />
              <p className="font-mono-code text-sm font-bold tracking-[0.16em] text-slate-800 mt-3">
                {reservation.id}
              </p>
            </div>

            <div className="space-y-2.5 text-sm border-t border-slate-100 pt-4">
              <div className="flex justify-between border-b border-dashed border-slate-200 pb-2">
                <span className="text-slate-500">Play Date</span>
                <span className="font-mono-code font-bold text-slate-900">
                  {reservation.date}
                </span>
              </div>
              <div className="flex justify-between border-b border-dashed border-slate-200 pb-2">
                <span className="text-slate-500">Time Slot</span>
                <span className="font-mono-code font-bold text-slate-900">
                  {reservation.slotId.replace("-", " - ")} WIB
                </span>
              </div>
              <div className="flex justify-between border-b border-dashed border-slate-200 pb-2">
                <span className="text-slate-500">Reserved By</span>
                <span className="font-bold text-slate-900">
                  {reservation.userName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">ID / Role</span>
                <span className="font-mono-code font-bold text-slate-900">
                  {reservation.userId} · {reservation.userRole}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-blue flex-1 py-3 px-4 rounded-full font-bold text-sm cursor-pointer"
            >
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-full font-bold text-sm bg-[#EAE6DC] hover:bg-[#DFD9CC] text-slate-800 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CancelModal({
  reservation,
  facility,
  onConfirm,
  onClose,
}: {
  reservation: Reservation | null;
  facility: Facility | undefined;
  onConfirm: (id: string) => void;
  onClose: () => void;
}) {
  if (!reservation || !facility) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#001D3D]/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl overflow-hidden bg-[#FAF8F3] shadow-2xl border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#D9232E] px-6 py-5 flex items-start justify-between text-white">
          <div>
            <p className="font-mono-code text-[11px] tracking-[0.14em] text-red-100 uppercase">
              FR-04.3 · Explicit Confirmation
            </p>
            <h2 className="font-display text-3xl tracking-wide mt-0.5">
              CANCEL RESERVATION?
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white text-lg transition-colors cursor-pointer"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          <p className="text-sm text-slate-600 leading-relaxed">
            Are you sure you want to cancel booking{" "}
            <strong className="font-mono-code text-slate-900">
              {reservation.id}
            </strong>
            ? This action immediately releases the slot back to{" "}
            <strong className="text-slate-900">AVAILABLE</strong> for other
            BINUSIANs.
          </p>

          <div className="mt-4 rounded-2xl bg-[#F2F4F8] border border-slate-200/80 p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Facility</span>
              <span className="font-bold text-slate-900">{facility.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Schedule</span>
              <span className="font-mono-code font-bold text-slate-900">
                {reservation.date} · {reservation.slotId.replace("-", " - ")}
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onConfirm(reservation.id)}
              className="btn-red flex-1 py-3 px-4 rounded-full font-bold text-sm cursor-pointer"
            >
              Yes, Cancel Booking
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-full font-bold text-sm bg-[#EAE6DC] hover:bg-[#DFD9CC] text-slate-800 transition-colors cursor-pointer"
            >
              Keep Slot
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SignInModal({
  open,
  currentUser,
  onSelectUser,
  onClose,
}: {
  open: boolean;
  currentUser: UserPersona;
  onSelectUser: (user: UserPersona) => void;
  onClose: () => void;
}) {
  const [userId, setUserId] = useState(currentUser.id);
  const [password, setPassword] = useState("binus123");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!open) return null;

  const isLocked = failedAttempts >= 3;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isLocked) {
      setErrorMsg("Account locked after 3 failed attempts. Click Reset Lock.");
      return;
    }

    const found = DEMO_USERS.find(
      (u) => u.id.toLowerCase() === userId.trim().toLowerCase()
    );

    if (!found || password !== found.password) {
      const next = failedAttempts + 1;
      setFailedAttempts(next);
      setErrorMsg(
        next >= 3
          ? "Too many failed attempts (3/3). Login temporarily locked."
          : "Invalid BINUS User ID or password."
      );
      return;
    }

    if (found.status === "INACTIVE") {
      const next = failedAttempts + 1;
      setFailedAttempts(next);
      setErrorMsg("Account is not active. Please contact BINUS IT.");
      return;
    }

    setErrorMsg(null);
    setFailedAttempts(0);
    onSelectUser(found);
    onClose();
  }

  function handleQuickSwitch(persona: UserPersona) {
    setUserId(persona.id);
    setPassword("binus123");
    if (persona.status === "INACTIVE") {
      const next = Math.min(3, failedAttempts + 1);
      setFailedAttempts(next);
      setErrorMsg("Account is not active. Please contact BINUS IT.");
      return;
    }
    setErrorMsg(null);
    setFailedAttempts(0);
    onSelectUser(persona);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#001D3D]/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl overflow-hidden bg-[#FAF8F3] shadow-2xl border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#00356B] px-6 py-5 flex items-start justify-between text-white">
          <div>
            <p className="font-mono-code text-[11px] tracking-[0.14em] text-[#8EC5FF] uppercase">
              FR-01 · Campus Authentication
            </p>
            <h2 className="font-display text-3xl tracking-wide mt-0.5">
              BINUS SSO SIGN IN
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white text-lg transition-colors cursor-pointer"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block font-mono-code text-xs font-semibold tracking-wider text-slate-500 uppercase mb-1.5">
              BINUS User ID / NIM
            </label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1659C7]"
              placeholder="e.g. 2702210481 or ADM-001"
            />
          </div>

          <div>
            <label className="block font-mono-code text-xs font-semibold tracking-wider text-slate-500 uppercase mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1659C7]"
            />
          </div>

          {errorMsg && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-[#C6202A]">
              {errorMsg}
            </div>
          )}

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">
              Failed attempts: <strong className="text-slate-800">{failedAttempts} / 3</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                setFailedAttempts(0);
                setErrorMsg(null);
              }}
              className="font-bold text-[#0055A6] hover:underline cursor-pointer"
            >
              Reset Lock
            </button>
          </div>

          <button
            type="submit"
            disabled={isLocked}
            className="btn-blue w-full py-3 rounded-full font-bold text-sm cursor-pointer disabled:opacity-50"
          >
            Sign In to Sport Center
          </button>

          <div className="pt-3 border-t border-slate-200">
            <p className="font-mono-code text-[11px] font-semibold tracking-wider text-slate-500 uppercase mb-2.5">
              Quick Switch Demo Personas (Password: binus123)
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {DEMO_USERS.map((u) => {
                const roleColor =
                  u.status === "INACTIVE"
                    ? "text-slate-500"
                    : u.role === "ADMIN"
                    ? "text-[#D9232E]"
                    : u.role === "LECTURER"
                    ? "text-[#158A5E]"
                    : "text-[#0055A6]";
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => handleQuickSwitch(u)}
                    className={`text-left rounded-xl border px-3 py-2.5 bg-white hover:border-[#0055A6] hover:bg-blue-50/40 transition-colors cursor-pointer ${
                      currentUser.id === u.id
                        ? "border-[#0055A6] ring-1 ring-[#0055A6]"
                        : "border-slate-200"
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {u.name.replace(" Putra", "")}
                    </p>
                    <p className={`font-mono-code text-[10px] font-bold mt-0.5 ${roleColor}`}>
                      {u.role} · {u.status}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
