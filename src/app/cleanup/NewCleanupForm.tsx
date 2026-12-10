"use client";

import { useActionState, useCallback, useState } from "react";
import { RouteDrawer } from "@/components/RouteDrawer";
import { HIDE_ENDS_M as HIDE_M, type LngLat } from "@/lib/geo";
import { createCleanup, type CleanupState } from "./actions";

// The latest day the server accepts (it checks in UTC, which is never behind anyone in the Americas).
const today = () => new Date().toISOString().slice(0, 10);
// The default is the day it is in Cleveland: in the evening, UTC is already tomorrow, and the form used to
// suggest a day that hadn't happened yet. Pinned to one zone so the server render and the browser agree.
const localToday = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });

export function NewCleanupForm() {
  const [state, action, pending] = useActionState<CleanupState, FormData>(createCleanup, {});
  const v = state.values;
  const [hideEnds, setHideEnds] = useState(v?.hideEnds ?? true);
  const [isPrivate, setIsPrivate] = useState(v?.isPrivate ?? false);
  const [line, setLine] = useState<LngLat[]>([]);
  const onChange = useCallback((l: LngLat[]) => setLine(l), []);

  return (
    <form action={action} className="admin-form cleanup-form">
      <RouteDrawer hideEnds={hideEnds && !isPrivate} onChange={onChange} />
      <input type="hidden" name="route" value={JSON.stringify(line)} />
      <label>Name this clean-up<input type="text" name="title" required maxLength={80} defaultValue={v?.title} placeholder="Rocky River, north bank" /></label>
      <div className="cleanup-pair">
        <label>The day<input type="date" name="cleanedOn" required max={today()} defaultValue={v?.cleanedOn || localToday()} /></label>
        <label>Bags filled (optional)<input type="number" name="bags" min={0} max={500} inputMode="numeric" defaultValue={v?.bags ?? "0"} /></label>
      </div>
      <label>Anything to add? (optional)<textarea name="note" rows={3} maxLength={400} defaultValue={v?.note} placeholder="What you found, who came along, where the bags went." /></label>
      <label>
        <input type="checkbox" name="hideEnds" checked={hideEnds && !isPrivate} disabled={isPrivate} onChange={(e) => setHideEnds(e.target.checked)} />
        Hide where I started and finished ({HIDE_M} m at each end), so my home isn&apos;t on a public map
      </label>
      <label>
        <input type="checkbox" name="isPrivate" checked={isPrivate} onChange={(e) => setIsPrivate(e.target.checked)} />
        Keep this one private: its miles count toward the totals, but the route is never saved or shown
      </label>
      {state.error && <p className="form-error" role="alert">{state.error}</p>}
      <button className="btn" disabled={pending || line.length < 2}>{pending ? "Saving…" : "Add to the map"}</button>
    </form>
  );
}
