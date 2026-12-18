const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// 30 Mafia boss questions (8 words each) with 4 replies (8 words each).
// Behind-the-scenes rank: index 0 = best (40 pts), 1 = 2nd (25 pts), 2 = 3rd (15 pts), 3 = 4th (5 pts).
const RANK_POINTS = [40, 25, 15, 5];

const MAFIA_SURVEY = [
  { q: "Rival crews test our docks every single midnight", opts: ["Deploy silent snipers across every pier before dawn", "Negotiate a temporary truce with dock union bosses", "Send rookie runners to count their incoming crates", "Ignore the noise and lock the warehouse gates"] },
  { q: "A trusted captain hides cash inside ledger books", opts: ["Audit every account quietly before confronting him alone", "Freeze his family accounts and seize his cars", "Ask another lieutenant to copy his missing pages", "Wait until the monthly payroll meeting to ask"] },
  { q: "Federal agents wiretap our downtown social club phone", opts: ["Burn the burner lines and relocate leadership immediately", "Feed false rumors about shipments to mislead them", "Keep talking normally so suspicion stays low tonight", "Shut down the club for a full week"] },
  { q: "Smuggled weapons sit delayed at the northern border", opts: ["Bribe customs clerks to clear crates before sunset", "Reroute trucks through mountain logging trails tonight", "Send couriers ahead to pay off local police", "Leave the shipment parked until fog clears"] },
  { q: "A street enforcer extorts shops outside our territory", opts: ["Summon him tonight and reclaim every stolen coin", "Fine his crew double and demote their leader", "Warn the shopkeepers not to call detectives", "Let him finish collecting before we respond"] },
  { q: "Casino vault cameras glitch during high stakes poker", opts: ["Cut power completely and inspect servers with specialists", "Escort whales out quietly before rumors start spreading", "Review backup tape with trusted floor managers now", "Blame dealer mistakes and comp everyone free drinks"] },
  { q: "An informant offers names for a safe passage", opts: ["Verify every claim independently before trusting his word", "Lock him inside until raids confirm his story", "Pay half now and promise the rest later", "Refuse contact and cut off the middleman"] },
  { q: "Mayor demands higher tribute before approving zoning permits", opts: ["Deliver clean donations through vetted legal counsel today", "Pressure council allies to stall his next bill", "Offer a smaller payment and delay construction plans", "Publicly criticize his campaign inside local newspapers"] },
  { q: "Two underbosses argue openly over shipping lane profits", opts: ["Call a closed sitdown and divide routes fairly", "Take direct control of lanes until peace returns", "Assign an elder consigliere to mediate both sides", "Let them settle margins on their own terms"] },
  { q: "Counterfeit bills flood our neighborhood poker tables tonight", opts: ["Pull all chips immediately and trace the printer", "Refund loyal players and ban suspicious guests quietly", "Have security check ultraviolet lamps every single hand", "Close tables early and blame bad luck"] },
  { q: "A rival don invites peace talks at harbor", opts: ["Bring armed perimeter guards and armored boats ready", "Send our consigliere first to test his sincerity", "Accept terms only if hostages return safely first", "Decline politely and reinforce every safe house"] },
  { q: "District prosecutor subpoenas our nightclub accounting records", opts: ["Hand over compliant filings prepared by senior lawyers", "Shred duplicates only where legally permitted by counsel", "Move cash reserves into offshore holding shells today", "Delay testimony using every available court motion"] },
  { q: "Courier vanishes carrying encrypted keys for syndicate vaults", opts: ["Rotate vault codes immediately and sweep last routes", "Track his last phone ping with street informants", "Alert allied crews to watch train stations closely", "Wait twenty four hours before changing any locks"] },
  { q: "Dockworkers strike right before our biggest luxury drop", opts: ["Pay hazard bonuses to clear priority containers fast", "Shift unloaders to neighboring private piers tonight", "Promise back pay once shipment clears customs", "Hold cargo on ships until union talks end"] },
  { q: "Young soldier posts flex photos near stolen cars", opts: ["Confiscate his phone and assign grunt cleanup duty", "Delete posts immediately and suspend his street cut", "Lecture him privately about operational security rules", "Reassign him away from high value targets"] },
  { q: "Corrupt detective leaks raid times for crooked price", opts: ["Buy the schedule and evacuate stash houses early", "Test his loyalty with fake warehouse coordinates first", "Pay double only after raids fail to materialize", "Sever ties and burn every contact slip"] },
  { q: "Hotel manager refuses rooms for our outcast guests", opts: ["Book the adjacent tower and tip concierge generously", "Switch meetings to private yachts offshore tonight", "Have associates leave polite complaints with corporate", "Cancel the trip and meet next month"] },
  { q: "Fuel prices spike across all armored transport routes", opts: ["Consolidate convoys and contract bulk refinery tankers", "Cut nonessential patrols until margins stabilize again", "Negotiate fuel vouchers with highway truck stops", "Raise delivery fees on low tier clients"] },
  { q: "Unknown hacker drains a small crypto escrow wallet", opts: ["Trace blockchain hops and freeze exchange cashouts", "Rotate signing keys across every syndicate treasury account", "Hire forensic analysts to patch exposed endpoints", "Write off the loss and stay quiet"] },
  { q: "Old ally asks asylum after betraying eastern bosses", opts: ["Verify his value before granting any sanctuary", "Keep him under watch far from core leadership", "Refuse shelter so eastern bosses stay calm", "Trade his location for debt forgiveness"] },
  { q: "Press publishes photos linking councilors to dinners", opts: ["Release calm statements framing charity gala attendance", "Flood feeds with counter stories from civic groups", "Pause public appearances until headlines cool down", "Deny everything without offering any explanation"] },
  { q: "Armored truck breaks down on highway bridge ramp", opts: ["Dispatch recovery crew with blockers within minutes", "Transfer cargo to vans under heavy escort", "Call tow dispatch using cover business names", "Guard perimeter until mechanics finish repairs"] },
  { q: "A lieutenant demands seat on commission right now", opts: ["Test his loyalty with one high risk assignment", "Grant advisory voice first before full vote", "Remind him promotions require years of service", "Reject his demand sharply in front of others"] },
  { q: "Export broker raises fees right before holiday rush", opts: ["Bypass broker using direct freight forwarders today", "Counter with volume guarantees across next quarter", "Split shipments across two smaller regional ports", "Accept increase to protect delivery deadlines"] },
  { q: "Suspicious van idles outside our bakery front door", opts: ["Photograph plates calmly and walk inside without panic", "Send scouts around block to check tailing cars", "Rotate shifts early and lock rear alleys", "Ignore vehicle unless someone steps out armed"] },
  { q: "Club DJ starts fight with visiting boxing champion", opts: ["Escort both outside quickly and settle tabs privately", "Comp fighter drinks and apologize for staff behavior", "Fire DJ immediately to protect venue reputation", "Let bouncers break it up without cameras"] },
  { q: "Treasury reserves sit idle inside low yield banks", opts: ["Move liquidity into short bills and gold bars", "Spread balances across insured regional institutions now", "Fund vetted local ventures with strict collateral", "Keep reserves untouched until interest rates shift"] },
  { q: "Witness recants statement right before grand jury vote", opts: ["Keep distance and let defense counsel handle filings", "Verify no family member made unauthorized contact", "Celebrate quietly while avoiding courthouse photo ops", "Assume prosecutors will still push indictment"] },
  { q: "Winter storm blocks mountain passes for two weeks", opts: ["Stock regional depots early and pause long hauls", "Shift distribution to coastal rail lines instead", "Offer discounts to buyers accepting delayed dates", "Wait out weather before scheduling next drop"] },
  { q: "Final succession vote arrives with tied family houses", opts: ["Call unanimous council oath honoring legacy rules", "Split operational spheres evenly under one banner", "Appoint neutral elder as temporary acting boss", "Hold revote after cooling off period ends"] }
];

const state = {
  index: 0,
  points: 0,
  triesLeft: 3,
  answers: [],
  year: new Date().getFullYear(),
  members: [],
  user: null
};

function isInsideTelegram() {
  const tg = window.Telegram && window.Telegram.WebApp;
  if (!tg) return false;
  return Boolean((tg.initData && tg.initData.length > 0) || (tg.initDataUnsafe && tg.initDataUnsafe.user));
}

function getInitData() {
  return (window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData) || "";
}

function renderQuestion() {
  const item = MAFIA_SURVEY[state.index];
  document.getElementById("question-counter").textContent = `Question ${state.index + 1} of ${MAFIA_SURVEY.length}`;
  document.getElementById("question-text").textContent = item.q;
  const list = document.getElementById("options-list");
  list.innerHTML = "";

  item.opts.forEach((opt, i) => {
    const label = document.createElement("label");
    label.className = "option-item";
    label.innerHTML = `<input type="checkbox" name="reply" value="${i}" /><span>${opt}</span>`;
    const cb = label.querySelector("input");
    cb.addEventListener("change", () => {
      list.querySelectorAll("input[type='checkbox']").forEach((el) => {
        if (el !== cb) el.checked = false;
      });
    });
    list.appendChild(label);
  });

  const btn = document.getElementById("submit-answer-btn");
  btn.textContent = state.index === MAFIA_SURVEY.length - 1 ? "Finish & Rank" : "Submit & Next";
}

function fadeToNext(callback) {
  const card = document.getElementById("survey-view");
  card.classList.add("fade-out");
  setTimeout(() => {
    callback();
    card.classList.remove("fade-out");
  }, 340);
}

async function loadMembersAndLeaderboard() {
  try {
    const [mRes, lRes] = await Promise.all([
      fetch("/api/members"),
      fetch("/api/leaderboard")
    ]);
    if (mRes.ok) {
      const mData = await mRes.json();
      state.members = mData.members || [];
      renderMembersDrawer();
    }
    if (lRes.ok) {
      const lData = await lRes.json();
      document.getElementById("prize-pool-amount").textContent = lData.prizePool || "$2,500";
      renderLeaderboard(lData.leaders || []);
    }
  } catch (e) {
    console.error("Sync error:", e);
  }
}

function renderMembersDrawer() {
  const container = document.getElementById("member-list");
  container.innerHTML = "";
  state.members.forEach((m) => {
    const card = document.createElement("div");
    card.className = "member-card";
    card.innerHTML = `
      <img class="member-avatar" src="${m.photoUrl || ""}" alt="${m.username}" onerror="this.style.background='#2b3d5c'" />
      <div>
        <div style="font-weight:700;">@${m.username}</div>
        <div style="font-size:12px;color:var(--muted);">Ads watched: ${m.adsWatched}</div>
      </div>
    `;
    card.addEventListener("click", () => openMemberCalendar(m));
    container.appendChild(card);
  });
}

function openMemberCalendar(member) {
  const year = member.year || state.year;
  document.getElementById("calendar-title").textContent = `@${member.username} — ${year} Calendar`;
  const grid = document.getElementById("calendar-grid");
  grid.innerHTML = "";

  const cal = member.calendar || {};
  MONTHS.forEach((monthName, idx) => {
    const key = `${year}-${String(idx + 1).padStart(2, "0")}`;
    const entry = cal[key] || { pts: 0, ads: 0 };
    const cell = document.createElement("div");
    cell.className = "month-cell";
    cell.innerHTML = `
      <div style="font-weight:700;color:var(--accent);">${monthName}</div>
      <div>pts +${entry.pts}</div>
      <div>ads ${entry.ads}</div>
    `;
    grid.appendChild(cell);
  });

  document.getElementById("calendar-modal").classList.add("open");
}

function renderLeaderboard(leaders) {
  const list = document.getElementById("leaderboard-list");
  list.innerHTML = "";
  leaders.forEach((row, i) => {
    const el = document.createElement("div");
    el.className = "leader-row";
    el.innerHTML = `<div><strong>#${i + 1}</strong> @${row.username}</div><div><strong>${row.points}</strong> pts</div>`;
    list.appendChild(el);
  });
}

function setDrawerOpen(open) {
  document.getElementById("member-drawer").classList.toggle("open", open);
  document.getElementById("drawer-backdrop").classList.toggle("open", open);
}

function initSwipeDrawer() {
  let startX = 0;
  let tracking = false;

  document.addEventListener("touchstart", (e) => {
    const x = e.touches[0].clientX;
    const drawerOpen = document.getElementById("member-drawer").classList.contains("open");
    if (x <= 28 || drawerOpen) {
      startX = x;
      tracking = true;
    }
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (!tracking) return;
    const endX = e.changedTouches[0].clientX;
    const delta = endX - startX;
    if (delta > 65) setDrawerOpen(true);
    if (delta < -65) setDrawerOpen(false);
    tracking = false;
  }, { passive: true });
}

async function handleSubmitAnswer() {
  const checked = document.querySelector("#options-list input[type='checkbox']:checked");
  if (!checked) return;

  const replyIdx = Number(checked.value);
  const pts = RANK_POINTS[replyIdx] ?? 0;
  state.points += pts;
  state.answers.push({ qIndex: state.index, replyIdx, pts });
  document.getElementById("session-points").textContent = String(state.points);

  if (state.index < MAFIA_SURVEY.length - 1) {
    fadeToNext(() => {
      state.index += 1;
      renderQuestion();
    });
    return;
  }

  // Final question submitted: send to Worker for ranking & leaderboard update
  const res = await fetch("/api/survey/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Telegram-Init-Data": getInitData()
    },
    body: JSON.stringify({ answers: state.answers, points: state.points })
  });
  const data = await res.json().catch(() => ({}));
  if (typeof data.triesLeft === "number") {
    state.triesLeft = data.triesLeft;
    document.getElementById("tries-left").textContent = String(state.triesLeft);
  }

  fadeToNext(() => {
    document.getElementById("survey-view").style.display = "none";
    document.getElementById("leaderboard-view").style.display = "block";
    document.getElementById("final-summary").textContent =
      `Survey complete. You scored ${data.points ?? state.points} pts. Weekly ad tries remaining: ${state.triesLeft}.`;
    if (data.leaders) renderLeaderboard(data.leaders);
  });
}

async function handleWatchAd() {
  const res = await fetch("/api/ad/claim", {
    method: "POST",
    headers: { "X-Telegram-Init-Data": getInitData() }
  });
  const data = await res.json().catch(() => ({}));
  if (res.ok && typeof data.triesLeft === "number") {
    state.triesLeft = data.triesLeft;
    document.getElementById("tries-left").textContent = String(state.triesLeft);
    await loadMembersAndLeaderboard();
  }
}

async function bootApp() {
  const splash = document.getElementById("splash-screen");
  const notice = document.getElementById("browser-telegram-notice");
  const appRoot = document.getElementById("app-root");

  // Remove any legacy browser login button
  const legacyBtn = document.getElementById("telegram-login-btn");
  if (legacyBtn) legacyBtn.remove();

  if (!isInsideTelegram()) {
    if (notice) {
      notice.style.display = "block";
      notice.textContent = "Mafia's Online only runs inside Telegram. Open this mini app in Telegram to enter.";
    }
    return;
  }

  const tg = window.Telegram.WebApp;
  tg.ready();
  tg.expand();
  state.user = tg.initDataUnsafe?.user || null;

  await loadMembersAndLeaderboard();
  renderQuestion();
  initSwipeDrawer();

  splash.classList.add("hidden");
  appRoot.style.display = "block";
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("open-drawer-btn").addEventListener("click", () => setDrawerOpen(true));
  document.getElementById("close-drawer-btn").addEventListener("click", () => setDrawerOpen(false));
  document.getElementById("drawer-backdrop").addEventListener("click", () => setDrawerOpen(false));
  document.getElementById("close-calendar-btn").addEventListener("click", () => {
    document.getElementById("calendar-modal").classList.remove("open");
  });
  document.getElementById("submit-answer-btn").addEventListener("click", handleSubmitAnswer);
  document.getElementById("watch-ad-btn").addEventListener("click", handleWatchAd);
  document.getElementById("refresh-leaderboard-btn").addEventListener("click", loadMembersAndLeaderboard);

  bootApp();
});