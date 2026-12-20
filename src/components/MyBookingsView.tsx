"use client";

import React from "react";
import type { Facility, Reservation, UserPersona } from "@/lib/data";
import { SportIllustration } from "./SportArt";

export function MyBookingsView({
  currentUser,
  reservations,
  facilities,
  onBookNew,
  onViewPass,
  onRequestCancel,
}: {
  currentUser: UserPersona;
  reservations: Reservation[];
  facilities: Facility[];
  onBookNew: () => void;
  onViewPass: (res: Reservation) => void;
  onRequestCancel: (res: Reservation) => void;
}) {
  const userBookings = reservations.filter((r) => r.userId === currentUser.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="font-mono-code text-xs tracking-[0.16em] text-blue-200 uppercase">
            FR-04 · Self-Service Management &amp; Digital Passes
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-white uppercase mt-1">
            MY RESERVATIONS
          </h1>
        </div>

        <button
          type="button"
          onClick={onBookNew}
          className="btn-amber px-5 py-2.5 rounded-full font-bold text-sm cursor-pointer self-start sm:self-auto"
        >
          + Book New Slot
        </button>
      </div>

      {userBookings.length === 0 ? (
        <div className="rounded-3xl bg-[#FAF8F3] p-10 text-center shadow-xl">
          <p className="font-display text-3xl text-[#00356B] uppercase">
            NO RESERVATIONS YET
          </p>
          <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
            {currentUser.role === "ADMIN"
              ? "Admin accounts manage campus facilities and do not hold personal court bookings."
              : "Pick an arena and reserve a 1-hour conflict-free court slot to receive your instant QR pass."}
          </p>
          {currentUser.role !== "ADMIN" && (
            <button
              type="button"
              onClick={onBookNew}
              className="btn-blue mt-5 px-6 py-2.5 rounded-full font-bold text-sm cursor-pointer"
            >
              Browse Live Slots →
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {userBookings.map((booking) => {
            const fac = facilities.find((f) => f.id === booking.facilityId);
            if (!fac) return null;
            const isActive = booking.status === "ACTIVE";

            return (
              <div
                key={booking.id}
                className="rounded-3xl overflow-hidden bg-[#FAF8F3] shadow-xl border border-white/70 flex flex-col"
              >
                {/* Card top navy bar */}
                <div className="bg-[#00356B] px-5 py-3 flex items-center justify-between">
                  <span className="font-mono-code text-xs font-bold tracking-[0.12em] text-white">
                    {booking.id}
                  </span>
                  <span
                    className={`px-3 py-0.5 rounded-full font-mono-code text-[10px] font-bold tracking-wider uppercase text-white ${
                      isActive ? "bg-[#158A5E]" : "bg-[#D9232E]"
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>

                {/* Card middle */}
                <div className="p-5 flex items-center gap-4 flex-1">
                  <div className="w-24 h-20 rounded-2xl overflow-hidden shrink-0 border border-slate-200 shadow-sm">
                    <SportIllustration
                      sport={fac.sportKey}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl text-[#00356B] uppercase leading-tight">
                      {fac.name}
                    </h2>
                    <p className="font-mono-code text-xs font-bold text-slate-800 mt-1">
                      {booking.date} · {booking.slotId.replace("-", " - ")} WIB
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      {fac.location} · Booked {booking.bookedAt}
                    </p>
                  </div>
                </div>

                {/* Card footer actions */}
                <div className="bg-[#E8E4DA] px-5 py-3.5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onViewPass(booking)}
                    className="btn-blue px-4 py-2 rounded-full text-xs font-bold cursor-pointer"
                  >
                    View QR Pass
                  </button>

                  {isActive ? (
                    <button
                      type="button"
                      onClick={() => onRequestCancel(booking)}
                      className="btn-terracotta px-4 py-2 rounded-full text-xs font-bold cursor-pointer"
                    >
                      Cancel Booking
                    </button>
                  ) : (
                    <span className="font-mono-code text-xs font-semibold text-slate-500">
                      Slot Released
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
