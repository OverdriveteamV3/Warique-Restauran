import { demoBusiness } from "@/config/business";

export function generateAvailableSlots(date: string, now = new Date()) {
  const selected = new Date(`${date}T12:00:00`);
  if (Number.isNaN(selected.getTime())) return [];
  const minimum = now.getTime() + demoBusiness.booking.minimumNoticeMinutes * 60000;
  const slots: string[] = [];
  for (let hour = 8; hour <= 16; hour++) {
    for (let minute = 0; minute < 60; minute += demoBusiness.booking.slotMinutes) {
      const local = new Date(selected); local.setHours(hour, minute, 0, 0);
      if (local.getTime() >= minimum && local.getTime() <= now.getTime() + demoBusiness.booking.advanceDays * 86400000) slots.push(`${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`);
    }
  }
  return slots;
}
