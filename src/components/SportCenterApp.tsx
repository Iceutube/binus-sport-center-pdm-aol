"use client";

import React, { useEffect, useState } from "react";
import {
  createInitialSeed,
  DEMO_USERS,
  generateBookingId,
  getTodayDate,
  getTomorrowDate,
  INITIAL_FACILITIES,
  type Facility,
  type FacilityId,
  type MaintenanceBlock,
  type NotificationLog,
  type Reservation,
  type UserPersona,
} from "@/lib/data";
import { AdminView } from "./AdminView";
import { HomeView } from "./HomeView";
import { LiveScheduleView } from "./LiveScheduleView";
import { CancelModal, QrPassModal, SignInModal } from "./Modals";
import { MyBookingsView } from "./MyBookingsView";
import { BinusLogoBadge } from "./SportArt";

type ActiveTab = "home" | "schedule" | "bookings" | "admin";

export default function SportCenterApp() {
  const [today] = useState(() => getTodayDate());
  const [tomorrow] = useState(() => getTomorrowDate());
  const [currentHour] = useState(() => new Date().getHours());

  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [currentUser, setCurrentUser] = useState<UserPersona>(DEMO_USERS[0]);
  const [facilities, setFacilities] = useState<Facility[]>(INITIAL_FACILITIES);

  const [seed] = useState(() => createInitialSeed(today, tomorrow));
  const [reservations, setReservations] = useState<Reservation[]>(
    seed.reservations
  );
  const [maintenanceBlocks, setMaintenanceBlocks] = useState<
    MaintenanceBlock[]
  >(seed.maintenanceBlocks);
  const [notifications, setNotifications] = useState<NotificationLog[]>(
    seed.notifications
  );

  // Schedule state
  const [selectedFacilityId, setSelectedFacilityId] =
    useState<FacilityId>("FAC-BSK");
  const [selectedDate, setSelectedDate] = useState<string>(tomorrow);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);

  // Modals & Toast
  const [qrPassReservation, setQrPassReservation] =
    useState<Reservation | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Reservation | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(t);
  }, [toast]);

  const activeUserBookingCount = reservations.filter(
    (r) => r.userId === currentUser.id && r.status === "ACTIVE"
  ).length;

  function showToast(message: string) {
    setToast(message);
  }

  function switchTab(tab: ActiveTab) {
    setActiveTab(tab);
    window.scrollTo({ top: 0 });
  }

  function handleNavigateSchedule(facilityId: FacilityId, date: string) {
    setSelectedFacilityId(facilityId);
    setSelectedDate(date);
    setSelectedSlotId(null);
    switchTab("schedule");
  }

  function handleConfirmBooking() {
    if (!selectedSlotId) return;
    const newId = generateBookingId(reservations);
    const newBooking: Reservation = {
      id: newId,
      facilityId: selectedFacilityId,
      date: selectedDate,
      slotId: selectedSlotId,
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      status: "ACTIVE",
      bookedAt: "Just now",
    };

    setReservations((prev) => [newBooking, ...prev]);
    setSelectedSlotId(null);
    setQrPassReservation(newBooking);
    showToast(`Confirmed! Booking ${newId} created.`);
  }

  function handleConfirmCancel(bookingId: string) {
    setReservations((prev) =>
      prev.map((r) => (r.id === bookingId ? { ...r, status: "CANCELLED" } : r))
    );
    setCancelTarget(null);
    showToast(`Booking ${bookingId} cancelled. Slot is open again.`);
  }

  function handleSwitchUser(user: UserPersona) {
    setCurrentUser(user);
    setSelectedSlotId(null);
    showToast(`Welcome, ${user.name} (${user.role})`);
  }

  function handleToggleFacilityStatus(id: FacilityId) {
    setFacilities((prev) =>
      prev.map((f) => {
        if (f.id !== id) return f;
        const next = f.status === "OPEN" ? "MAINTENANCE" : "OPEN";
        showToast(`${f.name} is now ${next}.`);
        return { ...f, status: next };
      })
    );
  }

  function handleBlockSlotMaintenance(
    facilityId: FacilityId,
    date: string,
    slotId: string
  ) {
    const fac = facilities.find((f) => f.id === facilityId);
    const alreadyBlocked = maintenanceBlocks.some(
      (b) => b.facilityId === facilityId && b.date === date && b.slotId === slotId
    );
    if (alreadyBlocked) {
      showToast("That slot is already marked as Maintenance.");
      return;
    }

    const blockId = `MNT-${String(maintenanceBlocks.length + 1).padStart(2, "0")}`;
    setMaintenanceBlocks((prev) => [
      ...prev,
      {
        id: blockId,
        facilityId,
        date,
        slotId,
        reason: "Scheduled facility maintenance",
      },
    ]);

    // Auto-cancel & notify any affected user holding that slot
    const affected = reservations.find(
      (r) =>
        r.status === "ACTIVE" &&
        r.facilityId === facilityId &&
        r.date === date &&
        r.slotId === slotId
    );

    if (affected) {
      setReservations((prev) =>
        prev.map((r) =>
          r.id === affected.id ? { ...r, status: "CANCELLED" } : r
        )
      );
      const ntfId = `NTF-${String(notifications.length + 1).padStart(2, "0")}`;
      setNotifications((prev) => [
        {
          id: ntfId,
          toUserId: affected.userId,
          timestamp: "Just now",
          message: `Maintenance notice: ${fac?.name ?? facilityId} ${slotId} on ${date} blocked. Booking ${affected.id} auto-cancelled.`,
        },
        ...prev,
      ]);
      showToast(
        `Slot blocked & notification sent to ${affected.userName} (${affected.userId}).`
      );
    } else {
      const ntfId = `NTF-${String(notifications.length + 1).padStart(2, "0")}`;
      setNotifications((prev) => [
        {
          id: ntfId,
          toUserId: "ALL-CAMPUS",
          timestamp: "Just now",
          message: `Maintenance notice: ${fac?.name ?? facilityId} ${slotId} on ${date} marked as maintenance.`,
        },
        ...prev,
      ]);
      showToast(
        `${fac?.shortName ?? facilityId} ${slotId} marked as Maintenance.`
      );
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0055A6]">
      {/* 4-COLOR TOP BAR */}
      <div className="grid grid-cols-4 h-1 w-full no-print">
        <div className="bg-[#00A8E8]" />
        <div className="bg-white" />
        <div className="bg-[#F39200]" />
        <div className="bg-[#D9232E]" />
      </div>

      {/* PERSISTENT BINUS NAVY HEADER */}
      <header className="sticky top-0 z-40 bg-[#00356B] border-b border-white/10 shadow-lg no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => switchTab("home")}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <BinusLogoBadge />
            <div>
              <p className="font-display text-xl text-white leading-none tracking-wide">
                SPORT CENTER
              </p>
              <p className="font-mono-code text-[10px] tracking-[0.12em] text-blue-200 uppercase mt-0.5">
                BINUS @MALANG · 06:00–19:00
              </p>
            </div>
          </button>

          {/* Primary Navigation */}
          <nav className="flex items-center gap-1 sm:gap-2">
            {(
              [
                { id: "home", label: "Home" },
                { id: "schedule", label: "Live Slots & Book" },
                { id: "bookings", label: "My Bookings" },
                { id: "admin", label: "Admin & Reports" },
              ] as const
            ).map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => switchTab(item.id)}
                  className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                    active
                      ? "bg-[#FAF8F3] text-[#00356B] shadow-sm"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === "bookings" && (
                    <span
                      className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[11px] font-extrabold text-white ${
                        active ? "bg-[#D9232E]" : "bg-[#F39200]"
                      }`}
                    >
                      {activeUserBookingCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Persona Pill */}
          <button
            type="button"
            onClick={() => setSignInOpen(true)}
            className="inline-flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white transition-colors cursor-pointer"
            title="Switch BINUS SSO Demo Account"
          >
            <span className="w-7 h-7 rounded-full bg-[#F39200] text-white font-bold text-xs flex items-center justify-center">
              {currentUser.initials}
            </span>
            <span className="text-xs font-bold">{currentUser.shortName}</span>
            <span
              className={`px-2 py-0.5 rounded font-mono-code text-[10px] font-bold uppercase ${
                currentUser.role === "ADMIN"
                  ? "bg-[#D9232E] text-white"
                  : currentUser.role === "LECTURER"
                  ? "bg-[#158A5E] text-white"
                  : "bg-[#0095D9] text-white"
              }`}
            >
              {currentUser.role}
            </span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1">
        {activeTab === "home" && (
          <HomeView
            facilities={facilities}
            reservations={reservations}
            maintenanceBlocks={maintenanceBlocks}
            currentUserId={currentUser.id}
            today={today}
            tomorrow={tomorrow}
            currentHour={currentHour}
            onNavigateSchedule={handleNavigateSchedule}
          />
        )}

        {activeTab === "schedule" && (
          <LiveScheduleView
            facilities={facilities}
            selectedFacilityId={selectedFacilityId}
            onSelectFacility={setSelectedFacilityId}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            selectedSlotId={selectedSlotId}
            onSelectSlot={setSelectedSlotId}
            currentUser={currentUser}
            reservations={reservations}
            maintenanceBlocks={maintenanceBlocks}
            today={today}
            tomorrow={tomorrow}
            currentHour={currentHour}
            onConfirmBooking={handleConfirmBooking}
          />
        )}

        {activeTab === "bookings" && (
          <MyBookingsView
            currentUser={currentUser}
            reservations={reservations}
            facilities={facilities}
            onBookNew={() => switchTab("schedule")}
            onViewPass={(res) => setQrPassReservation(res)}
            onRequestCancel={(res) => setCancelTarget(res)}
          />
        )}

        {activeTab === "admin" && (
          <AdminView
            currentUser={currentUser}
            facilities={facilities}
            reservations={reservations}
            notifications={notifications}
            today={today}
            tomorrow={tomorrow}
            onSwitchToAdmin={() => {
              const admin = DEMO_USERS.find((u) => u.role === "ADMIN")!;
              handleSwitchUser(admin);
            }}
            onToggleFacilityStatus={handleToggleFacilityStatus}
            onBlockSlotMaintenance={handleBlockSlotMaintenance}
          />
        )}
      </main>

      {/* PERSISTENT FOOTER */}
      <footer className="bg-[#002855] border-t border-white/10 text-white py-5 no-print">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BinusLogoBadge compact />
            <div>
              <p className="text-xs font-bold text-white">
                BINUS Sport Center @Malang
              </p>
              <p className="text-[11px] text-blue-200/80">
                Program Design Methods (LA20 · Kelompok 1) — Interactive Prototype
              </p>
            </div>
          </div>
          <p className="font-mono-code text-[10px] tracking-[0.14em] text-blue-200/80 uppercase">
            Operating Hours 06:00–19:00 WIB · 5 Arenas · Zero-Conflict Engine
          </p>
        </div>
      </footer>

      {/* MODALS */}
      <QrPassModal
        reservation={qrPassReservation}
        facility={facilities.find((f) => f.id === qrPassReservation?.facilityId)}
        onClose={() => setQrPassReservation(null)}
      />

      <CancelModal
        reservation={cancelTarget}
        facility={facilities.find((f) => f.id === cancelTarget?.facilityId)}
        onConfirm={handleConfirmCancel}
        onClose={() => setCancelTarget(null)}
      />

      <SignInModal
        open={signInOpen}
        currentUser={currentUser}
        onSelectUser={handleSwitchUser}
        onClose={() => setSignInOpen(false)}
      />

      {/* FLOATING TOAST */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl bg-[#0B172A] text-white px-4 py-3 shadow-2xl border-l-4 border-[#F39200] text-xs sm:text-sm font-semibold no-print">
          {toast}
        </div>
      )}
    </div>
  );
}
