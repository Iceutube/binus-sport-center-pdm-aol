"use client";

import React, { useState } from "react";
import {
  countOpenSlots,
  type Facility,
  type FacilityId,
  type MaintenanceBlock,
  type Reservation,
} from "@/lib/data";
import { SportIllustration } from "./SportArt";

export function HomeView({
  facilities,
  reservations,
  maintenanceBlocks,
  currentUserId,
  today,
  tomorrow,
  currentHour,
  onNavigateSchedule,
}: {
  facilities: Facility[];
  reservations: Reservation[];
  maintenanceBlocks: MaintenanceBlock[];
  currentUserId: string;
  today: string;
  tomorrow: string;
  currentHour: number;
  onNavigateSchedule: (facilityId: FacilityId, date: string) => void;
}) {
  const [quickFacility, setQuickFacility] = useState<FacilityId>("FAC-BSK");
  const [quickDate, setQuickDate] = useState<string>(tomorrow);
  const [filter, setFilter] = useState<"ALL" | "INDOOR" | "OUTDOOR">("ALL");

  const basketball = facilities.find((f) => f.id === "FAC-BSK")!;
  const basketballOpen = countOpenSlots({
    facility: basketball,
    date: tomorrow,
    currentUserId,
    reservations,
    maintenanceBlocks,
    today,
    currentHour,
  });

  const filteredFacilities = facilities.filter((f) =>
    filter === "ALL" ? true : f.category === filter
  );

  return (
    <div>
      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 text-white">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="inline-flex gap-1">
                <span className="w-1.5 h-3.5 -skew-x-12 bg-[#00A8E8]" />
                <span className="w-1.5 h-3.5 -skew-x-12 bg-white" />
                <span className="w-1.5 h-3.5 -skew-x-12 bg-[#F39200]" />
                <span className="w-1.5 h-3.5 -skew-x-12 bg-[#D9232E]" />
              </span>
              <span className="font-mono-code text-xs tracking-[0.16em] text-blue-100 uppercase">
                BINUS @Malang · Official Athletic Booking
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl leading-[0.98] uppercase">
              <span className="block text-white">GO THE DISTANCE.</span>
              <span className="block text-[#FFC857]">BOOK YOUR COURT.</span>
            </h1>

            <p className="mt-4 text-sm sm:text-base text-blue-100/95 max-w-xl leading-relaxed">
              Real-time reservation for BINUS University&apos;s five signature sports
              arenas — Basketball, Badminton, Soccer, Volleyball, and Tennis.
              Conflict-free 1-hour slots from 06:00 to 19:00 with instant QR pass.
            </p>

            {/* Quick-Search Bar */}
            <div className="mt-7 rounded-2xl bg-[#FAF8F3] p-4 shadow-xl text-slate-900">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-5">
                  <label className="block font-mono-code text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1">
                    Sport Facility
                  </label>
                  <select
                    value={quickFacility}
                    onChange={(e) => setQuickFacility(e.target.value as FacilityId)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0055A6]"
                  >
                    {facilities.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.number} · {f.name} ({f.category === "INDOOR" ? "Indoor" : "Outdoor"})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-4">
                  <label className="block font-mono-code text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1">
                    Play Date
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={quickDate}
                    onChange={(e) => setQuickDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0055A6]"
                  />
                </div>

                <div className="sm:col-span-3">
                  <button
                    type="button"
                    onClick={() => onNavigateSchedule(quickFacility, quickDate)}
                    className="btn-amber w-full py-2.5 px-4 rounded-full font-bold text-sm cursor-pointer whitespace-nowrap"
                  >
                    Check Slots →
                  </button>
                </div>
              </div>
            </div>

            {/* Stats Strip */}
            <div className="mt-7 pt-5 border-t border-white/15 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="font-display text-3xl text-white">13</p>
                <p className="font-mono-code text-[10px] tracking-wider text-blue-200 uppercase">
                  Hourly Slots / Day
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-white">05</p>
                <p className="font-mono-code text-[10px] tracking-wider text-blue-200 uppercase">
                  Campus Arenas
                </p>
              </div>
              <div>
                <p className="font-display text-3xl text-white">0%</p>
                <p className="font-mono-code text-[10px] tracking-wider text-blue-200 uppercase">
                  Double-Book Risk
                </p>
              </div>
            </div>
          </div>

          {/* Right Bento Column */}
          <div className="lg:col-span-5 grid grid-cols-12 gap-3.5">
            {/* Large Basketball card */}
            <button
              type="button"
              onClick={() => onNavigateSchedule("FAC-BSK", tomorrow)}
              className="col-span-7 relative h-[320px] rounded-2xl overflow-hidden border-2 border-white/80 shadow-xl text-left group cursor-pointer"
            >
              <SportIllustration sport="basketball" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001D3D]/85 via-transparent to-transparent" />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#001D3D]/85 text-white font-mono-code text-[10px] font-bold tracking-wider">
                01 · INDOOR HARDWOOD
              </span>
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <p className="font-display text-2xl leading-none uppercase">
                  BASKETBALL
                  <br />
                  ARENA
                </p>
                <p className="text-xs text-blue-100 mt-1">
                  {basketballOpen} / 13 slots open tomorrow
                </p>
              </div>
            </button>

            {/* Right stacked cards */}
            <div className="col-span-5 flex flex-col gap-3.5">
              <button
                type="button"
                onClick={() => onNavigateSchedule("FAC-BDM", tomorrow)}
                className="relative h-[152px] rounded-2xl overflow-hidden border-2 border-white/80 shadow-xl text-left group cursor-pointer"
              >
                <SportIllustration sport="badminton" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#001D3D]/80 via-transparent to-transparent" />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-[#001D3D]/85 text-white font-mono-code text-[10px] font-bold">
                  02 · PRO MAT
                </span>
                <p className="absolute bottom-2.5 left-3 font-display text-xl text-white uppercase">
                  BADMINTON
                </p>
              </button>

              <div className="h-[154px] rounded-2xl bg-[#D9232E] border-2 border-white/80 shadow-xl p-4 flex flex-col justify-between text-white">
                <p className="font-display text-lg leading-[1.08] uppercase">
                  IT&apos;S NOT WHAT YOU WIN,
                  <br />
                  BUT HOW YOU CONQUER IT.
                </p>
                <div className="pt-2 border-t border-white/25 flex items-center justify-between font-mono-code text-[10px] text-red-100 uppercase">
                  <span>BINUS SPORT SPIRIT</span>
                  <span>06:00–19:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-COLOR ACCENT STRIPE */}
      <div className="grid grid-cols-4 h-1.5 w-full">
        <div className="bg-[#00A8E8]" />
        <div className="bg-white" />
        <div className="bg-[#F39200]" />
        <div className="bg-[#D9232E]" />
      </div>

      {/* CHOOSE YOUR ARENA SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <p className="font-mono-code text-xs tracking-[0.16em] text-blue-200 uppercase">
              Campus Facilities · Real-Time Availability
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-white uppercase mt-1">
              CHOOSE YOUR ARENA
            </h2>
          </div>

          <div className="inline-flex items-center gap-2">
            {(
              [
                { id: "ALL", label: "All 5 Sports" },
                { id: "INDOOR", label: "Indoor Courts" },
                { id: "OUTDOOR", label: "Outdoor Fields" },
              ] as const
            ).map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilter(pill.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  filter === pill.id
                    ? "bg-[#FAF8F3] text-[#00356B] shadow-md"
                    : "bg-white/10 text-white border border-white/25 hover:bg-white/20"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredFacilities.map((facility) => {
            const openCount = countOpenSlots({
              facility,
              date: tomorrow,
              currentUserId,
              reservations,
              maintenanceBlocks,
              today,
              currentHour,
            });
            const pct = Math.round((openCount / 13) * 100);
            const isOpen = facility.status === "OPEN";

            return (
              <div
                key={facility.id}
                className="rounded-3xl bg-[#FAF8F3] overflow-hidden shadow-xl flex flex-col border border-white/60"
              >
                {/* Art header */}
                <div className="relative h-44 w-full overflow-hidden">
                  <SportIllustration sport={facility.sportKey} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#001D3D]/90 text-white font-display text-sm">
                    {facility.number}
                  </span>
                  <span
                    className={`absolute top-3 right-3 px-2.5 py-1 rounded-full font-mono-code text-[10px] font-bold tracking-wider uppercase text-white ${
                      isOpen ? "bg-[#158A5E]" : "bg-[#D9232E]"
                    }`}
                  >
                    {isOpen ? "OPEN · 06–19" : "MAINTENANCE"}
                  </span>
                </div>

                {/* Body */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between font-mono-code text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    <span>{facility.category}</span>
                    <span>{facility.location}</span>
                  </div>

                  <h3 className="font-display text-2xl text-[#00356B] uppercase mt-1.5">
                    {facility.name}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed mt-1.5 flex-1">
                    {facility.description}
                  </p>

                  {/* Slot meter */}
                  <div className="mt-4 rounded-xl bg-[#EFECE3] p-3">
                    <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                      <span className="text-[#00356B]">
                        {openCount} of 13 slots open
                      </span>
                      <span className="font-mono-code text-[11px] text-slate-500">
                        {tomorrow}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-300 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#0095D9] transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-mono-code text-xs text-slate-500">
                      {facility.capacity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateSchedule(facility.id, tomorrow)}
                      className="btn-blue px-4 py-2 rounded-full text-xs font-bold cursor-pointer"
                    >
                      Book Court →
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Zero-Conflict Engine Feature Card */}
          <div className="rounded-3xl bg-[#00356B] border border-white/20 p-6 shadow-xl flex flex-col justify-between text-white">
            <div>
              <div className="inline-flex gap-1 mb-3">
                <span className="w-1.5 h-3.5 -skew-x-12 bg-[#00A8E8]" />
                <span className="w-1.5 h-3.5 -skew-x-12 bg-white" />
                <span className="w-1.5 h-3.5 -skew-x-12 bg-[#F39200]" />
                <span className="w-1.5 h-3.5 -skew-x-12 bg-[#D9232E]" />
              </div>
              <p className="font-mono-code text-[11px] tracking-[0.16em] text-blue-200 uppercase">
                Zero-Conflict Engine
              </p>
              <h3 className="font-display text-4xl leading-[1.02] uppercase mt-2">
                <span className="block text-white">PLAY FAIR.</span>
                <span className="block text-[#FFC857]">ZERO CLASH.</span>
              </h3>
              <p className="text-xs text-blue-100/90 leading-relaxed mt-3">
                Automatic server validation blocks court double-bookings and
                simultaneous overlapping sessions across all five BINUS @Malang
                arenas.
              </p>

              <ul className="mt-5 space-y-2.5 font-mono-code text-xs text-blue-50">
                <li className="flex items-center gap-2">
                  <span className="text-[#4ADE80] font-bold">✓</span>
                  06:00–19:00 WIB (13 Hourly Slots)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4ADE80] font-bold">✓</span>
                  Instant QR Arena Pass &amp; PDF Receipt
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4ADE80] font-bold">✓</span>
                  Auto-Release on Self-Cancellation
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onNavigateSchedule("FAC-BSK", tomorrow)}
              className="btn-amber w-full py-3 rounded-full font-bold text-sm mt-6 cursor-pointer"
            >
              Open Live Schedule →
            </button>
          </div>
        </div>
      </section>

      {/* 3-STEP GUIDE SECTION (CREAM) */}
      <section className="bg-[#F4F1EA] py-14 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono-code text-xs font-semibold tracking-[0.16em] text-[#0055A6] uppercase">
                NFR-05 · Mobile-First 3-Step Experience
              </p>
              <h2 className="font-display text-4xl sm:text-5xl text-[#00356B] uppercase mt-1">
                BUILT FOR SPEED &amp; FAIRNESS
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigateSchedule("FAC-BSK", tomorrow)}
              className="btn-blue px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer self-start sm:self-auto"
            >
              Open Live Schedule →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                num: "01",
                accent: "border-t-[#0055A6]",
                numColor: "text-[#0055A6]",
                title: "SIGN IN WITH BINUS ID",
                desc: "Verified campus access for active Students, Lecturers, and Staff. Protected with 3-attempt lockout and role-based permissions.",
              },
              {
                num: "02",
                accent: "border-t-[#F39200]",
                numColor: "text-[#F39200]",
                title: "LOCK A CONFLICT-FREE SLOT",
                desc: "Pick any 1-hour slot between 06:00 and 19:00. Automatic validation blocks court clashes and simultaneous double bookings across arenas.",
              },
              {
                num: "03",
                accent: "border-t-[#D9232E]",
                numColor: "text-[#D9232E]",
                title: "SHOW DIGITAL QR PASS",
                desc: "Receive an instant booking receipt with a unique Booking ID & QR code. Plans changed? Cancel yourself before tip-off to free the court.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className={`rounded-2xl bg-white border border-slate-200/80 border-t-4 ${step.accent} p-6 shadow-sm`}
              >
                <p className={`font-display text-3xl ${step.numColor}`}>
                  {step.num}
                </p>
                <h3 className="font-display text-xl text-[#0A2540] uppercase mt-2">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
