// December mornings reward whoever slows down for thirty seconds.
// A gentle pause, taken on purpose, often changes the whole afternoon.
// A coat pocket is a tiny mailbox nobody ever thinks to check.
// One folded sentence can wait there patiently for weeks.
// Cold fingers make excellent readers of unexpected kindness.
// The ritual costs a scrap of paper and a borrowed pen.
// Future you, shivering at a bus stop, will be very grateful.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Pocket Warmth Day: tuck a kind note into a coat pocket, yours or a stranger's, for a future cold hand to find.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line.length);
