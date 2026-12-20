export type UserRole = "STUDENT" | "LECTURER" | "STAFF" | "ADMIN";
export type AccountStatus = "ACTIVE" | "INACTIVE";
export type FacilityId = "FAC-BSK" | "FAC-BDM" | "FAC-SOC" | "FAC-VOL" | "FAC-TEN";
export type FacilityStatus = "OPEN" | "MAINTENANCE";
export type ReservationStatus = "ACTIVE" | "CANCELLED";

export interface UserPersona {
  id: string;
  name: string;
  shortName: string;
  initials: string;
  role: UserRole;
  status: AccountStatus;
  password: string;
}

export interface Facility {
  id: FacilityId;
  number: string;
  sportKey: "basketball" | "badminton" | "soccer" | "volleyball" | "tennis";
  shortName: string;
  name: string;
  category: "INDOOR" | "OUTDOOR";
  location: string;
  capacity: string;
  description: string;
  status: FacilityStatus;
}

export interface TimeSlot {
  id: string; // e.g. "06:00-07:00"
  label: string; // e.g. "06:00 - 07:00"
  startHour: number;
  group: "morning" | "midday" | "afternoon";
}

export interface Reservation {
  id: string;
  facilityId: FacilityId;
  date: string; // YYYY-MM-DD
  slotId: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  status: ReservationStatus;
  bookedAt: string;
}

export interface MaintenanceBlock {
  id: string;
  facilityId: FacilityId;
  date: string;
  slotId: string;
  reason: string;
}

export interface NotificationLog {
  id: string;
  toUserId: string;
  timestamp: string;
  message: string;
}

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getTodayDate(): string {
  return formatIsoDate(new Date());
}

export function getTomorrowDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return formatIsoDate(d);
}

export const DEMO_USERS: UserPersona[] = [
  {
    id: "2702210481",
    name: "Fadillah Fahri Putra",
    shortName: "Fadillah",
    initials: "FF",
    role: "STUDENT",
    status: "ACTIVE",
    password: "binus123",
  },
  {
    id: "LEC-012",
    name: "Dr. Milkha Taufiq",
    shortName: "Dr. Milkha",
    initials: "MT",
    role: "LECTURER",
    status: "ACTIVE",
    password: "binus123",
  },
  {
    id: "ADM-001",
    name: "Admin Sport Center",
    shortName: "Admin",
    initials: "AS",
    role: "ADMIN",
    status: "ACTIVE",
    password: "binus123",
  },
  {
    id: "2702299999",
    name: "Test Inactive User",
    shortName: "Inactive",
    initials: "TI",
    role: "STUDENT",
    status: "INACTIVE",
    password: "binus123",
  },
];

export const INITIAL_FACILITIES: Facility[] = [
  {
    id: "FAC-BSK",
    number: "01",
    sportKey: "basketball",
    shortName: "Basketball",
    name: "Basketball Arena",
    category: "INDOOR",
    location: "Main Sports Hall · L1",
    capacity: "10 Players",
    description:
      "Full-length indoor maple hardwood arena with electronic scoreboard, bleacher seating, and high-bay daylighting.",
    status: "OPEN",
  },
  {
    id: "FAC-BDM",
    number: "02",
    sportKey: "badminton",
    shortName: "Badminton",
    name: "Badminton Hall",
    category: "INDOOR",
    location: "Sports Wing B · Courts 1–4",
    capacity: "4 Players / Court",
    description:
      "Anti-glare overhead lighting and cushioned cobalt BWF-grade mats engineered for rapid footwork and rallies.",
    status: "OPEN",
  },
  {
    id: "FAC-SOC",
    number: "03",
    sportKey: "soccer",
    shortName: "Soccer",
    name: "Soccer & Futsal Field",
    category: "OUTDOOR",
    location: "North Campus Pitch",
    capacity: "14 Players",
    description:
      "Lush outdoor artificial pitch ringed by an athletic blue running track with evening stadium floodlights.",
    status: "OPEN",
  },
  {
    id: "FAC-VOL",
    number: "04",
    sportKey: "volleyball",
    shortName: "Volleyball",
    name: "Volleyball Court",
    category: "INDOOR",
    location: "Sports Wing A · Court 1",
    capacity: "12 Players",
    description:
      "Competition-height indoor court with cushioned blue-and-terracotta flooring and high-clearance ceiling.",
    status: "OPEN",
  },
  {
    id: "FAC-TEN",
    number: "05",
    sportKey: "tennis",
    shortName: "Tennis",
    name: "Tennis Hardcourt",
    category: "OUTDOOR",
    location: "East Campus Court",
    capacity: "4 Players",
    description:
      "Sun-lit outdoor hardcourt featuring high-contrast cobalt inner lines and terracotta perimeter apron.",
    status: "OPEN",
  },
];

export const TIME_SLOTS: TimeSlot[] = Array.from({ length: 13 }, (_, idx) => {
  const start = 6 + idx;
  const end = start + 1;
  const startStr = `${String(start).padStart(2, "0")}:00`;
  const endStr = `${String(end).padStart(2, "0")}:00`;
  const group: TimeSlot["group"] =
    start < 10 ? "morning" : start < 15 ? "midday" : "afternoon";
  return {
    id: `${startStr}-${endStr}`,
    label: `${startStr} - ${endStr}`,
    startHour: start,
    group,
  };
});

export function createInitialSeed(today: string, tomorrow: string): {
  reservations: Reservation[];
  maintenanceBlocks: MaintenanceBlock[];
  notifications: NotificationLog[];
} {
  const reservations: Reservation[] = [
    // Tomorrow's reservations (11 active, 2 cancelled — matches prototype KPIs!)
    {
      id: "BNS-MLG-4012",
      facilityId: "FAC-BSK",
      date: tomorrow,
      slotId: "16:00-17:00",
      userId: "2702210481",
      userName: "Fadillah Fahri Putra",
      userRole: "STUDENT",
      status: "ACTIVE",
      bookedAt: "Today, 08:15",
    },
    {
      id: "BNS-MLG-4018",
      facilityId: "FAC-BDM",
      date: tomorrow,
      slotId: "08:00-09:00",
      userId: "2702210481",
      userName: "Fadillah Fahri Putra",
      userRole: "STUDENT",
      status: "ACTIVE",
      bookedAt: "Today, 08:22",
    },
    {
      id: "BNS-MLG-4001",
      facilityId: "FAC-BSK",
      date: tomorrow,
      slotId: "07:00-08:00",
      userId: "2702210482",
      userName: "Zulfikar Ahmad Syachbany",
      userRole: "STUDENT",
      status: "ACTIVE",
      bookedAt: "Today, 07:10",
    },
    {
      id: "BNS-MLG-4002",
      facilityId: "FAC-BSK",
      date: tomorrow,
      slotId: "17:00-18:00",
      userId: "LEC-012",
      userName: "Dr. Milkha Taufiq",
      userRole: "LECTURER",
      status: "ACTIVE",
      bookedAt: "Today, 07:30",
    },
    {
      id: "BNS-MLG-4005",
      facilityId: "FAC-BDM",
      date: tomorrow,
      slotId: "15:00-16:00",
      userId: "2702210484",
      userName: "Yehezkiel Caesar Venri",
      userRole: "STUDENT",
      status: "ACTIVE",
      bookedAt: "Today, 07:45",
    },
    {
      id: "BNS-MLG-4006",
      facilityId: "FAC-BDM",
      date: tomorrow,
      slotId: "16:00-17:00",
      userId: "2702210482",
      userName: "Zulfikar Ahmad Syachbany",
      userRole: "STUDENT",
      status: "ACTIVE",
      bookedAt: "Today, 07:50",
    },
    {
      id: "BNS-MLG-4007",
      facilityId: "FAC-SOC",
      date: tomorrow,
      slotId: "15:00-16:00",
      userId: "2702210483",
      userName: "Xaviryo Eleventh Vito",
      userRole: "STUDENT",
      status: "ACTIVE",
      bookedAt: "Today, 08:02",
    },
    {
      id: "BNS-MLG-4008",
      facilityId: "FAC-SOC",
      date: tomorrow,
      slotId: "16:00-17:00",
      userId: "STF-004",
      userName: "Budi Santoso",
      userRole: "STAFF",
      status: "ACTIVE",
      bookedAt: "Today, 08:04",
    },
    {
      id: "BNS-MLG-4009",
      facilityId: "FAC-VOL",
      date: tomorrow,
      slotId: "09:00-10:00",
      userId: "2702210484",
      userName: "Yehezkiel Caesar Venri",
      userRole: "STUDENT",
      status: "ACTIVE",
      bookedAt: "Today, 08:11",
    },
    {
      id: "BNS-MLG-4010",
      facilityId: "FAC-TEN",
      date: tomorrow,
      slotId: "06:00-07:00",
      userId: "LEC-012",
      userName: "Dr. Milkha Taufiq",
      userRole: "LECTURER",
      status: "ACTIVE",
      bookedAt: "Today, 08:12",
    },
    {
      id: "BNS-MLG-4011",
      facilityId: "FAC-TEN",
      date: tomorrow,
      slotId: "17:00-18:00",
      userId: "2702210482",
      userName: "Zulfikar Ahmad Syachbany",
      userRole: "STUDENT",
      status: "ACTIVE",
      bookedAt: "Today, 08:18",
    },
    {
      id: "BNS-MLG-3998",
      facilityId: "FAC-BDM",
      date: tomorrow,
      slotId: "11:00-12:00",
      userId: "2702210483",
      userName: "Xaviryo Eleventh Vito",
      userRole: "STUDENT",
      status: "CANCELLED",
      bookedAt: "Yesterday, 19:40",
    },
    {
      id: "BNS-MLG-3999",
      facilityId: "FAC-BSK",
      date: tomorrow,
      slotId: "12:00-13:00",
      userId: "2702210484",
      userName: "Yehezkiel Caesar Venri",
      userRole: "STUDENT",
      status: "CANCELLED",
      bookedAt: "Yesterday, 20:10",
    },
    // Today's reservations (3 active)
    {
      id: "BNS-MLG-3981",
      facilityId: "FAC-BSK",
      date: today,
      slotId: "15:00-16:00",
      userId: "2702210482",
      userName: "Zulfikar Ahmad Syachbany",
      userRole: "STUDENT",
      status: "ACTIVE",
      bookedAt: "Yesterday, 14:15",
    },
    {
      id: "BNS-MLG-3982",
      facilityId: "FAC-BDM",
      date: today,
      slotId: "16:00-17:00",
      userId: "LEC-012",
      userName: "Dr. Milkha Taufiq",
      userRole: "LECTURER",
      status: "ACTIVE",
      bookedAt: "Yesterday, 16:00",
    },
    {
      id: "BNS-MLG-3983",
      facilityId: "FAC-SOC",
      date: today,
      slotId: "17:00-18:00",
      userId: "2702210483",
      userName: "Xaviryo Eleventh Vito",
      userRole: "STUDENT",
      status: "ACTIVE",
      bookedAt: "Yesterday, 17:30",
    },
  ];

  const maintenanceBlocks: MaintenanceBlock[] = [
    {
      id: "MNT-01",
      facilityId: "FAC-VOL",
      date: tomorrow,
      slotId: "13:00-14:00",
      reason: "Routine net inspection",
    },
  ];

  const notifications: NotificationLog[] = [
    {
      id: "NTF-01",
      toUserId: "2702210483",
      timestamp: "Today, 08:05",
      message:
        "Maintenance notice: Volleyball Court 13:00-14:00 blocked for routine net inspection.",
    },
  ];

  return { reservations, maintenanceBlocks, notifications };
}

export type SlotState =
  | "AVAILABLE"
  | "BOOKED"
  | "YOUR_BOOKING"
  | "MAINTENANCE"
  | "PASSED";

export function getSlotState(params: {
  facility: Facility;
  date: string;
  slot: TimeSlot;
  currentUserId: string;
  reservations: Reservation[];
  maintenanceBlocks: MaintenanceBlock[];
  today: string;
  currentHour: number;
}): SlotState {
  const {
    facility,
    date,
    slot,
    currentUserId,
    reservations,
    maintenanceBlocks,
    today,
    currentHour,
  } = params;

  if (facility.status === "MAINTENANCE") {
    return "MAINTENANCE";
  }

  const isBlocked = maintenanceBlocks.some(
    (b) =>
      b.facilityId === facility.id && b.date === date && b.slotId === slot.id
  );
  if (isBlocked) {
    return "MAINTENANCE";
  }

  if (date < today || (date === today && slot.startHour <= currentHour)) {
    return "PASSED";
  }

  const activeBooking = reservations.find(
    (r) =>
      r.status === "ACTIVE" &&
      r.facilityId === facility.id &&
      r.date === date &&
      r.slotId === slot.id
  );

  if (activeBooking) {
    return activeBooking.userId === currentUserId ? "YOUR_BOOKING" : "BOOKED";
  }

  return "AVAILABLE";
}

export function countOpenSlots(params: {
  facility: Facility;
  date: string;
  currentUserId: string;
  reservations: Reservation[];
  maintenanceBlocks: MaintenanceBlock[];
  today: string;
  currentHour: number;
}): number {
  return TIME_SLOTS.filter(
    (slot) => getSlotState({ ...params, slot }) === "AVAILABLE"
  ).length;
}

export function findUserSimultaneousConflict(params: {
  userId: string;
  date: string;
  slotId: string;
  reservations: Reservation[];
}): Reservation | undefined {
  return params.reservations.find(
    (r) =>
      r.status === "ACTIVE" &&
      r.userId === params.userId &&
      r.date === params.date &&
      r.slotId === params.slotId
  );
}

export function generateBookingId(existing: Reservation[]): string {
  let num = 5600 + existing.length * 7;
  let candidate = `BNS-MLG-${num}`;
  while (existing.some((r) => r.id === candidate)) {
    num += 1;
    candidate = `BNS-MLG-${num}`;
  }
  return candidate;
}
