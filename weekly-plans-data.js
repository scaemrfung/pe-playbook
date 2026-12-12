/* Teacher download list for weekly PE plans (from PE Game Ideas).
   Newest → oldest. `week` is the Monday of the school week the plan is for (YYYY-MM-DD).
   The home page “What’s New This Week” box picks the plan for the current week by date
   (school-year.js, rolling over on Saturday like Games of the Week; ?today=YYYY-MM-DD
   to preview another date). No need to mark one as featured.
   A week with no PE (for example concert practice) may omit `file`; the week page
   shows the note only, with no Word download. */
window.WEEKLY_PLANS = [
  {
    week: "2026-12-14",
    title: "Dec 14–18 2026 · Big-Group Games Week 15",
    month: "December 2026",
    theme: "Big-Group Games",
    file: "weekly-plans/PE-Weekly-Plan-Dec-14-18-2026-Big-Group-Games-Week-15.docx",
    note: "Full teaching week · Wed Dec 16 early dismissal (25-minute Chicken Checkers day) · Big-Group Games Week 15 (December W2): Survivor Tag, Hoop Pass and Chicken Checkers, Low-ball, Medic Dodgeball"
  },
  {
    week: "2026-12-07",
    title: "Dec 7–11 2026 · Christmas Concert practice week",
    month: "December 2026",
    theme: "Christmas Concert practice",
    note: "This week is Christmas Concert practice week. There is no PE this week."
  },
  {
    week: "2026-11-30",
    title: "Nov 30–Dec 4 2026 · Tag Games Week 13",
    month: "November 2026",
    theme: "Tag Games",
    file: "weekly-plans/PE-Weekly-Plan-Nov-30-Dec-4-2026-Tag-Games-Week-13.docx",
    note: "Full teaching week · Wed Dec 2 early dismissal (25-minute Keeper of the Castle day) · Tag Games Week 13 (November W4), lessons from the December plan: Hospital Tag, Everybody’s It, Wolf’s Den, Massive 10 Second Tag, Friday new game per band"
  },
  {
    week: "2026-11-23",
    title: "Nov 23–27 2026 · Floor Hockey Week 12",
    month: "November 2026",
    theme: "Floor Hockey",
    file: "weekly-plans/PE-Weekly-Plan-Nov-23-27-2026-Floor-Hockey-Week-12.docx",
    note: "Full teaching week · Wed Nov 25 early dismissal (25-minute Goalies Galore day) · Floor Hockey Week 12 (November W3), last floor hockey week: weaker-side handle, power play, Goalies Galore, November stations, Friday hockey showcase"
  },
  {
    week: "2026-11-16",
    title: "Nov 16–20 2026 · Floor Hockey Week 11",
    month: "November 2026",
    theme: "Floor Hockey",
    file: "weekly-plans/PE-Weekly-Plan-Nov-16-20-2026-Floor-Hockey-Week-11.docx",
    note: "Full teaching week · first week back after November Break · Wed Nov 18 early dismissal (25-minute non-stick day) · Floor Hockey Week 11 (November W2): defend the lane, small-sided hockey where everyone touches the ball, co-operation closer, November fitness update and class-favourite game, Friday stations and mini game"
  },
  {
    week: "2026-11-02",
    title: "Nov 2–6 2026 · Floor Hockey Week 10",
    month: "November 2026",
    theme: "Floor Hockey",
    file: "weekly-plans/PE-Weekly-Plan-Nov-2-6-2026-Floor-Hockey-Week-10.docx",
    note: "Full teaching week · Wed Nov 4 early dismissal · November Break follows (no school Nov 9–13) · Floor Hockey Week 10 (November W1): receive and move, low shot to a hurdle goal, 2v1 pass before a shot, hockey games day, Friday stations and mini game"
  },
  {
    week: "2026-10-26",
    title: "Oct 26–30 2026 · Floor Hockey Week 9",
    month: "October 2026",
    theme: "Floor Hockey",
    file: "weekly-plans/PE-Weekly-Plan-Oct-26-30-2026-Floor-Hockey-Week-9.docx",
    note: "Full teaching week (no holidays) · Wed Oct 28 early dismissal · Floor Hockey Week 9 (October W4): stick on the floor, dribble in a space, push-pass, hockey fair play, Friday stations and fair-play mini game"
  },
  {
    week: "2026-10-19",
    title: "Oct 19–23 2026 · Circus Week 8",
    month: "October 2026",
    theme: "Circus",
    file: "weekly-plans/PE-Weekly-Plan-Oct-19-23-2026-Circus-Week-8.docx",
    note: "Full teaching week (no holidays) · Wed Oct 21 early dismissal · Circus Week 8 (October W3): toss and catch, balance, roll and plate, partner acts, Friday stations and showcase"
  },
  {
    week: "2026-10-12",
    title: "Oct 13–16 2026 · Parachute Week 7",
    month: "October 2026",
    theme: "Parachute",
    file: "weekly-plans/PE-Weekly-Plan-Oct-13-16-2026-Parachute-Week-7.docx",
    note: "Short week · Mon Oct 12 Thanksgiving (no school) · Wed Oct 14 early dismissal · Parachute Week 7 (October W2): ripples and dome, popcorn, change-places, number games"
  },
  {
    week: "2026-10-05",
    title: "Oct 5–9 2026 · Football Week 6",
    month: "October 2026",
    theme: "Football",
    file: "weekly-plans/PE-Weekly-Plan-Oct-5-9-2026-Football-Week-6.docx",
    note: "Full teaching week (no holidays) · Wed Oct 7 early dismissal · Football Week 6: pitch and hand-off, defend the passing lane, small-sided flag, jail-catch football"
  },
  {
    week: "2026-09-28",
    title: "Sept 28–Oct 2 2026 · Football Week 5",
    month: "September 2026",
    theme: "Football",
    file: "weekly-plans/PE-Weekly-Plan-Sept-28-Oct-2-2026-Football-Week-5.docx",
    note: "Short week · Wed Sept 30 Truth and Reconciliation Day (no school) · Fri Oct 2 PL Day (no classes) · Football Week 5: flag/two-hand touch, routes, end-zone catch"
  },
  {
    week: "2026-09-21",
    title: "Sept 21–25 2026 · Football Week 4",
    month: "September 2026",
    theme: "Football",
    file: "weekly-plans/PE-Weekly-Plan-Sept-21-25-2026-Football-Week-4.docx",
    note: "Football intro · Perfect Pass, Mat Football, optional Football Frenzy · Horse and Jockey warm-up"
  },
  {
    week: "2026-09-14",
    title: "Sept 14–18 2026 · Soccer Week 3",
    month: "September 2026",
    theme: "Soccer",
    file: "weekly-plans/PE-Weekly-Plan-Sept-14-18-2026-Soccer-Week-3.docx",
    note: "Mon–Thu soccer Week 3 · Fri Sept 18 Terry Fox Day / Run (no gym soccer PE)"
  },
  {
    week: "2026-09-07",
    title: "Sept 8–11 2026 · Soccer Week 2",
    month: "September 2026",
    theme: "Soccer",
    file: "weekly-plans/PE-Weekly-Plan-Sept-8-11-2026-Soccer.docx",
    note: "Short week (Labour Day Mon) · Week 2 soccer"
  }
];
