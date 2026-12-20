import { IconCalendar, IconClock, IconHome, IconUsers } from "@tabler/icons-react";

export function Deadline() {
  return <time dateTime="2027-01-20">20 January 2027</time>;
}

export function RoleFacts() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-bold text-ink-2 sm:text-base">
      <li className="flex items-center gap-2"><IconHome aria-hidden size={18} />Work from home</li>
      <li className="flex items-center gap-2"><IconClock aria-hidden size={18} />Part-time</li>
      <li className="flex items-center gap-2"><IconCalendar aria-hidden size={18} />3 months</li>
      <li className="flex items-center gap-2"><IconUsers aria-hidden size={18} />2 openings</li>
    </ul>
  );
}
