"use client";

import React from "react";
import {
  countOpenSlots,
  findUserSimultaneousConflict,
  getSlotState,
  TIME_SLOTS,
  type Facility,
  type FacilityId,
  type MaintenanceBlock,
  type Reservation,
  type SlotState,
  type UserPersona,
} from "@/lib/data";
import { SportIllustration } from "./SportArt";

export function LiveScheduleView({
  facilities,
  selectedFacilityId,
  onSelectFacility,
  selectedDate,
  onSelectDate,
  selectedSlotId,
  onSelectSlot,
  currentUser,
  reservations,
  maintenanceBlocks,
  today,
  tomorrow,
  currentHour,
  onConfirmBooking,
}: {
  facilities: Facility[];
  selectedFacilityId: FacilityId;
  onSelectFacility: (id: FacilityId) => void;
  selectedDate: string;
  onSelectDate: (date: string) => void;
  selectedSlotId: string | null;
  onSelectSlot: (slotId: string | null) => void;
  currentUser: UserPersona;
  reservations: Reservation[];
  maintenanceBlocks: MaintenanceBlock[];
  today: string;
  tomorrow: string;
  currentHour: number;
  onConfirmBooking: () => void;
}) {
  const facility = facilities.find((f) => f.id === selectedFacilityId)!;
  const selectedSlot = TIME_SLOTS.find((s) => s.id === selectedSlotId) ?? null;

  const isEligibleRole = currentUser.role !== "ADMIN" && currentUser.status === "ACTIVE";
  const isFacilityOpen = facility.status === "OPEN";

  const selectedSlotState: SlotState | null = selectedSlot
    ? getSlotState({
        facility,
        date: selectedDate,
        slot: selectedSlot,
        currentUserId: currentUser.id,
        reservations,
        maintenanceBlocks,
        today,
        currentHour,
      })
    : null;

  const simultaneousConflict = selectedSlot
    ? findUserSimultaneousConflict({
        userId: currentUser.id,
        date: selectedDate,
        slotId: selectedSlot.id,
        reservations,
      })
    : undefined;

  const conflictFacility = simultaneousConflict
    ? facilities.find((f) => f.id === simultaneousConflict.facilityId)
    : undefined;

  const canConfirm =
    isEligibleRole &&
    isFacilityOpen &&
    selectedSlot !== null &&
    selectedSlotState === "AVAILABLE" &&
    !simultaneousConflict;

  const slotGroups: {
    key: "morning" | "midday" | "afternoon";
    title: string;
    tag: string;
  }[] = [
    {
      key: "morning",
      title: "Morning Peak (06:00 - 10:00)",
      tag: "43.3% Campus Demand",
    },
    {
      key: "midday",
      title: "Midday Sessions (10:00 - 15:00)",
      tag: "Quieter Hours",
    },
    {
      key: "afternoon",
      title: "Afternoon Peak (15:00 - 19:00)",
      tag: "43.3% Campus Demand",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-6">
        <p className="font-mono-code text-xs tracking-[0.16em] text-blue-200 uppercase">
          FR-02 &amp; FR-03 · Real-Time Court Availability
        </p>
        <h1 className="font-display text-4xl sm:text-5xl text-white uppercase mt-1">
          LIVE SCHEDULE &amp; RESERVATION
        </h1>
      </div>

      {/* Sport Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-7">
        {facilities.map((fac) => {
          const openCount = countOpenSlots({
            facility: fac,
            date: selectedDate,
            currentUserId: currentUser.id,
            reservations,
            maintenanceBlocks,
            today,
            currentHour,
          });
          const active = fac.id === selectedFacilityId;
          return (
            <button
              key={fac.id}
              type="button"
              onClick={() => {
                onSelectFacility(fac.id);
                onSelectSlot(null);
              }}
              className={`flex items-center gap-3 p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                active
                  ? "bg-[#FAF8F3] border-white text-[#00356B] shadow-lg"
                  : "bg-white/10 border-white/20 text-white hover:bg-white/15"
              }`}
            >
              <div className="w-12 h-10 rounded-xl overflow-hidden shrink-0 border border-black/10">
                <SportIllustration sport={fac.sportKey} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-lg leading-none uppercase truncate">
                  {fac.shortName}
                </p>
                <p
                  className={`font-mono-code text-[11px] mt-1 ${
                    active ? "text-slate-500" : "text-blue-200"
                  }`}
                >
                  {fac.status === "MAINTENANCE"
                    ? "MAINTENANCE"
                    : `${openCount}/13 OPEN`}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Cream Card: Date + Slot Grid */}
      <div className="rounded-3xl bg-[#FAF8F3] p-5 sm:p-7 shadow-xl border border-white/70">
        {/* Top Row: Arena Title & Date Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
          <div>
            <p className="font-mono-code text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Select Date (bookingDate ≥ Today)
            </p>
            <h2 className="font-display text-3xl text-[#00356B] uppercase mt-0.5">
              {facility.number} · {facility.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onSelectDate(today);
                onSelectSlot(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                selectedDate === today
                  ? "bg-[#0055A6] text-white shadow-sm"
                  : "bg-[#EAE6DC] text-slate-800 hover:bg-[#DFD9CC]"
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectDate(tomorrow);
                onSelectSlot(null);
              }}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                selectedDate === tomorrow
                  ? "bg-[#0055A6] text-white shadow-sm"
                  : "bg-[#EAE6DC] text-slate-800 hover:bg-[#DFD9CC]"
              }`}
            >
              Tomorrow
            </button>
            <input
              type="date"
              min={today}
              value={selectedDate}
              onChange={(e) => {
                if (e.target.value >= today) {
                  onSelectDate(e.target.value);
                  onSelectSlot(null);
                }
              }}
              className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0055A6]"
            />
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4 text-xs text-slate-600 font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded border-2 border-[#158A5E] bg-white" />
            Available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-[#0055A6]" />
            Selected
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-[#F5D0D2] border border-[#E6A3A8]" />
            Booked
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-[#BEE0FF] border border-[#7AB8F5]" />
            Your Booking
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-[#F8C268]" />
            Maintenance
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-[#DDD9CE]" />
            Passed
          </span>
        </div>

        {/* Slot Groups */}
        <div className="space-y-6 mt-2">
          {slotGroups.map((group) => {
            const slots = TIME_SLOTS.filter((s) => s.group === group.key);
            return (
              <div key={group.key}>
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className="font-mono-code text-xs font-bold tracking-wider text-slate-600 uppercase">
                    {group.title}
                  </h3>
                  <span className="font-mono-code text-[11px] font-bold tracking-wider text-[#0055A6] uppercase">
                    {group.tag}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3">
                  {slots.map((slot) => {
                    const state = getSlotState({
                      facility,
                      date: selectedDate,
                      slot,
                      currentUserId: currentUser.id,
                      reservations,
                      maintenanceBlocks,
                      today,
                      currentHour,
                    });
                    const isSelected = selectedSlotId === slot.id;
                    const isClickable = state === "AVAILABLE";

                    let cardStyle =
                      "bg-white border-slate-300/90 hover:border-[#0055A6] hover:bg-blue-50/40 cursor-pointer";
                    let statusText = "AVAILABLE";
                    let statusColor = "text-[#158A5E]";
                    let timeStyle = "text-slate-900";

                    if (isSelected) {
                      cardStyle =
                        "bg-[#0055A6] border-[#00356B] text-white shadow-md cursor-pointer ring-2 ring-[#0055A6]/30";
                      statusText = "SELECTED";
                      statusColor = "text-blue-100";
                      timeStyle = "text-white";
                    } else if (state === "BOOKED") {
                      cardStyle =
                        "bg-[#FCECEE] border-[#EAB8BE] cursor-not-allowed";
                      statusText = "BOOKED";
                      statusColor = "text-[#C6202A]";
                      timeStyle = "text-slate-500 line-through";
                    } else if (state === "YOUR_BOOKING") {
                      cardStyle =
                        "bg-[#E6F3FF] border-[#7DBBF7] cursor-not-allowed";
                      statusText = "YOUR BOOKING";
                      statusColor = "text-[#0055A6]";
                      timeStyle = "text-[#00356B]";
                    } else if (state === "MAINTENANCE") {
                      cardStyle =
                        "bg-[#FFF4DF] border-[#F2C374] cursor-not-allowed";
                      statusText = "MAINTENANCE";
                      statusColor = "text-[#B86900]";
                      timeStyle = "text-amber-900/80";
                    } else if (state === "PASSED") {
                      cardStyle =
                        "bg-[#ECE9E1] border-[#D8D3C7] cursor-not-allowed";
                      statusText = "PASSED";
                      statusColor = "text-slate-400";
                      timeStyle = "text-slate-400";
                    }

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={!isClickable}
                        onClick={() =>
                          onSelectSlot(isSelected ? null : slot.id)
                        }
                        className={`rounded-2xl border p-3.5 text-left transition-all ${cardStyle}`}
                      >
                        <p className={`font-mono-code text-sm font-bold ${timeStyle}`}>
                          {slot.label}
                        </p>
                        <p
                          className={`font-mono-code text-[11px] font-bold mt-1 tracking-wider ${statusColor}`}
                        >
                          {statusText}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Reservation Summary Panel */}
        <div className="mt-8 pt-6 border-t-2 border-slate-200/80">
          <p className="font-mono-code text-xs font-bold tracking-wider text-slate-500 uppercase mb-3">
            Reservation Summary
          </p>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-dashed border-slate-300/80 pb-2.5">
              <span className="text-slate-500">Facility</span>
              <span className="font-bold text-slate-900">
                {facility.name} ({facility.location})
              </span>
            </div>
            <div className="flex justify-between border-b border-dashed border-slate-300/80 pb-2.5">
              <span className="text-slate-500">Date</span>
              <span className="font-mono-code font-bold text-slate-900">
                {selectedDate}
              </span>
            </div>
            <div className="flex justify-between border-b border-dashed border-slate-300/80 pb-2.5">
              <span className="text-slate-500">1-Hour Slot</span>
              <span className="font-mono-code font-bold text-slate-900">
                {selectedSlot ? `${selectedSlot.label} WIB` : "Pick an available slot"}
              </span>
            </div>
            <div className="flex justify-between border-b border-dashed border-slate-300/80 pb-2.5">
              <span className="text-slate-500">Campus Member</span>
              <span className="font-bold text-slate-900">
                {currentUser.name} ({currentUser.id})
              </span>
            </div>
            <div className="flex justify-between pb-1">
              <span className="text-slate-500">Account Role</span>
              <span className="font-mono-code font-bold text-slate-900">
                {currentUser.role} · {currentUser.status}
              </span>
            </div>
          </div>

          {/* 4-Point Live Validation Checklist */}
          <div className="mt-4 rounded-2xl bg-[#F1F4F9] border border-slate-200/90 p-4 space-y-2 text-xs sm:text-sm">
            <div
              className={`flex items-start gap-2 font-medium ${
                isEligibleRole ? "text-[#158A5E]" : "text-[#C6202A]"
              }`}
            >
              <span className="font-bold">{isEligibleRole ? "✓" : "✕"}</span>
              <span>
                {isEligibleRole
                  ? `Eligible member (${currentUser.role})`
                  : "RBAC Restriction: ADMIN accounts manage arenas and cannot place personal court bookings. Switch to Student/Lecturer persona."}
              </span>
            </div>

            <div
              className={`flex items-start gap-2 font-medium ${
                isFacilityOpen ? "text-[#158A5E]" : "text-[#C6202A]"
              }`}
            >
              <span className="font-bold">{isFacilityOpen ? "✓" : "✕"}</span>
              <span>
                Facility operational status:{" "}
                <strong>{facility.status}</strong>
              </span>
            </div>

            <div
              className={`flex items-start gap-2 font-medium ${
                selectedSlot && selectedSlotState === "AVAILABLE"
                  ? "text-[#158A5E]"
                  : "text-slate-500"
              }`}
            >
              <span className="font-bold">
                {selectedSlot && selectedSlotState === "AVAILABLE" ? "✓" : "○"}
              </span>
              <span>
                {selectedSlot && selectedSlotState === "AVAILABLE"
                  ? `Court slot ${selectedSlot.label}: OPEN (No Court Conflict)`
                  : "Waiting for time slot selection"}
              </span>
            </div>

            <div
              className={`flex items-start gap-2 font-medium ${
                simultaneousConflict
                  ? "text-[#C6202A]"
                  : selectedSlot
                  ? "text-[#158A5E]"
                  : "text-slate-500"
              }`}
            >
              <span className="font-bold">
                {simultaneousConflict ? "✕" : selectedSlot ? "✓" : "○"}
              </span>
              <span>
                {simultaneousConflict
                  ? `Conflict Detected (FR-03.3): You already hold an active reservation on ${
                      conflictFacility?.name ?? simultaneousConflict.facilityId
                    } at ${selectedSlot?.label} on ${selectedDate}.`
                  : "No simultaneous user booking conflict"}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={!canConfirm}
            onClick={onConfirmBooking}
            className="btn-amber w-full mt-5 py-3.5 rounded-full font-bold text-sm sm:text-base cursor-pointer"
          >
            Confirm &amp; Generate QR Pass
          </button>

          <p className="text-center text-xs text-slate-500 mt-3">
            Free campus access for active BINUSIANs · Self-cancelable prior to play time.
          </p>
        </div>
      </div>
    </div>
  );
}
