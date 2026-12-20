import assert from "node:assert/strict";
import {
  countOpenSlots,
  createInitialSeed,
  findUserSimultaneousConflict,
  generateBookingId,
  getSlotState,
  INITIAL_FACILITIES,
  TIME_SLOTS,
} from "../src/lib/data.ts";

const today = "2026-12-21";
const tomorrow = "2026-12-22";
const seed = createInitialSeed(today, tomorrow);
const basketball = INITIAL_FACILITIES[0];
const volleyball = INITIAL_FACILITIES[3];

// 1. Seeded tomorrow open slot count for Basketball should be 10/13
const openCount = countOpenSlots({
  facility: basketball,
  date: tomorrow,
  currentUserId: "2702210481",
  reservations: seed.reservations,
  maintenanceBlocks: seed.maintenanceBlocks,
  today,
  currentHour: 10,
});
assert.equal(openCount, 10, "Basketball should have 10/13 open slots tomorrow");

// 2. FR-03.3 simultaneous user conflict: Fadillah holds Badminton 08:00-09:00 tomorrow
const conflict = findUserSimultaneousConflict({
  userId: "2702210481",
  date: tomorrow,
  slotId: "08:00-09:00",
  reservations: seed.reservations,
});
assert.equal(conflict?.facilityId, "FAC-BDM", "Should detect FR-03.3 conflict on Badminton");

// 3. Maintenance slot on Volleyball 13:00-14:00 tomorrow
const mntSlot = TIME_SLOTS.find((s) => s.id === "13:00-14:00")!;
const mntState = getSlotState({
  facility: volleyball,
  date: tomorrow,
  slot: mntSlot,
  currentUserId: "2702210481",
  reservations: seed.reservations,
  maintenanceBlocks: seed.maintenanceBlocks,
  today,
  currentHour: 10,
});
assert.equal(mntState, "MAINTENANCE", "Volleyball 13:00-14:00 should be MAINTENANCE");

// 4. Generated booking ID should be unique
const newId = generateBookingId(seed.reservations);
assert.ok(newId.startsWith("BNS-MLG-"), "Generated ID should use BNS-MLG- prefix");
assert.ok(!seed.reservations.some((r) => r.id === newId), "Generated ID must be unique");

console.log("All reservation engine checks passed!");
