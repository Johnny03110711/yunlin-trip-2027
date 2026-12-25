const STORAGE_KEY = "antigravity_trip_planner_v1";

const CATEGORY_META = {
  spot: { label: "景點", className: "cat-spot" },
  food: { label: "美食", className: "cat-food" },
  transport: { label: "交通", className: "cat-transport" },
  hotel: { label: "住宿", className: "cat-hotel" },
  shopping: { label: "購物", className: "cat-shopping" },
  other: { label: "其他", className: "cat-other" },
};

function createId() {
  return "id_" + Math.random().toString(36).slice(2, 10);
}

function getYunlinTrip() {
  return {
    id: "yunlin_cny_2027",
    name: "2027過年出遊",
    destination: "台灣・雲林（彰化田尾自駕出發｜咖啡×美景×網美打卡）",
    startDate: "2027-01-30",
    budget: 18500,
    note: "從彰化田尾下午 1 點開車出發！專為太太打造的「咖啡 × 山林美景 × 網美打卡」3 天 2 夜浪漫路線：峇里島湖畔咖啡、童話城堡、360° 高山茶園、清水模山林行館夜景，加上週一平日類包場拍落羽松＆水中教堂！",
    days: [
      {
        id: "yl_day_1",
        items: [
          {
            id: createId(),
            time: "13:00",
            category: "transport",
            title: "從彰化田尾開車出發",
            location: "彰化縣田尾鄉",
            cost: 400,
            notes: "走國道 1 號南下轉台 78 或走省道往斗六，車程約 35～40 分鐘（預估整趟油錢先記在這裡）。",
          },
          {
            id: createId(),
            time: "13:45",
            category: "food",
            title: "近水樓台湖畔森林咖啡（南洋湖畔網美下午茶）",
            location: "近水樓台湖畔森林咖啡",
            cost: 700,
            notes: "雲林超夯 IG 打卡勝地！峇里島風水上鳥巢盪鞦韆、透明泡泡椅、水上發呆亭，一開場就喝咖啡拍美照。（建議出發前先確認假日候位或預約）",
          },
          {
            id: createId(),
            time: "15:45",
            category: "spot",
            title: "摩爾花園（西班牙童話城堡）或 雲中街凹凸咖啡館",
            location: "斗六摩爾花園",
            cost: 400,
            notes: "摩爾花園像走進高第童話城堡（建議先查週六下午入園／下午茶時段）；若偏愛日式老宅文青感，可改去「斗六雲中街生活聚落・凹凸咖啡館」散步拍照。",
          },
          {
            id: createId(),
            time: "17:15",
            category: "hotel",
            title: "入住：斗六三好國際酒店",
            location: "三好國際酒店",
            cost: 4200,
            notes: "斗六指標性星級飯店，免費好停車、房間寬敞舒適，放行李休息充電。（備選：緻麗伯爵酒店／御品王朝旅店）",
          },
          {
            id: createId(),
            time: "19:00",
            category: "food",
            title: "週六限定！斗六人文觀光夜市（或市區老店美食）",
            location: "斗六人文觀光夜市",
            cost: 700,
            notes: "1/30 剛好遇上週六最熱鬧的大夜市，就在飯店附近！若想安靜用餐也可去斗六市區質感餐酒館，或吃魷魚嘴羹＋長興圓仔冰。",
          },
        ],
      },
      {
        id: "yl_day_2",
        items: [
          {
            id: createId(),
            time: "09:00",
            category: "transport",
            title: "飯店早餐後退房，驅車前往古坑高山秘境",
            location: "雲林古坑草嶺",
            cost: 0,
            notes: "上山車程約 1 小時，山路好開但彎道多；沿途風景很美，1 月底山區較涼記得帶保暖外套。",
          },
          {
            id: createId(),
            time: "10:15",
            category: "spot",
            title: "雲嶺之丘 ＆ 五元二角（360° 高山茶園＋台版小嵐山）",
            location: "古坑雲嶺之丘",
            cost: 150,
            notes: "海拔 1,637 公尺無敵 360 度茶園雲海＋純白藝術地標與朱銘雕像！旁邊「五元二角」孟宗竹林超仙氣。（不想開山路可改：林內九芎村落羽松→古坑綠色隧道）",
          },
          {
            id: createId(),
            time: "13:00",
            category: "food",
            title: "桂林映象會館（泰式南洋風莊園午餐＆咖啡）",
            location: "古坑桂林映象會館",
            cost: 800,
            notes: "下山途中順遊！秒飛泰國的金色涼亭、大象雕像、吊橋與山林景觀咖啡，吃泰式簡餐配冰美式繼續拍大片。",
          },
          {
            id: createId(),
            time: "15:30",
            category: "hotel",
            title: "入住：華山觀止・虫二行館（一泊二食）",
            location: "華山觀止虫二行館",
            cost: 6800,
            notes: "清水模建築本身就是頂級網美打卡點！大草坪與落地窗直接看嘉南平原夕陽與百萬夜景，週日入住清幽又有度假儀式感。（備選：劍湖山渡假大飯店）",
          },
          {
            id: createId(),
            time: "18:00",
            category: "food",
            title: "華山觀止浪漫晚餐（選配續攤：雲頂咖啡看夜景）",
            location: "古坑雲頂咖啡",
            cost: 400,
            notes: "晚餐含在一泊二食內；飯後若還想喝杯熱咖啡拍露營風百萬夜景，開車幾分鐘就是超紅的「雲頂咖啡」或「56 號藍色公路咖啡」！",
          },
        ],
      },
      {
        id: "yl_day_3",
        items: [
          {
            id: createId(),
            time: "09:30",
            category: "food",
            title: "山嵐晨景早餐＆悠閒退房",
            location: "華山觀止虫二行館",
            cost: 0,
            notes: "睡到自然醒看山霧、在館內補拍早晨光影美照後退房下山。",
          },
          {
            id: createId(),
            time: "11:00",
            category: "spot",
            title: "澄霖沉香味道森林館（日式落羽松庭園＆水中教堂）",
            location: "澄霖沉香味道森林館",
            cost: 500,
            notes: "趁 2/1 週一平日人少「類包場」！台版兼六園、愛心落羽松水池與水中教堂，1 月底～2 月初正逢橘紅落羽松浪漫季（門票可折抵館內消費）。",
          },
          {
            id: createId(),
            time: "12:45",
            category: "food",
            title: "虎尾青埔落羽松秘境（免費順拍）＋ 虎尾在地午餐",
            location: "虎尾青埔落羽松秘境",
            cost: 450,
            notes: "落羽松水面倒影超夢幻，順路拍 20 分鐘！午餐可吃暖胃的「王家當歸鴨肉麵線」或虎尾文青早午餐。",
          },
          {
            id: createId(),
            time: "14:15",
            category: "shopping",
            title: "土庫驛可可莊園（歐式白色莊園下午茶＆伴手禮）",
            location: "土庫驛可可莊園",
            cost: 1200,
            notes: "離虎尾只要 10 分鐘！純白歐式莊園超好拍，喝杯咖啡配職人巧克力霜淇淋，順手買質感巧克力禮盒回家過年。",
          },
          {
            id: createId(),
            time: "15:45",
            category: "transport",
            title: "輕鬆開車返回彰化田尾",
            location: "彰化縣田尾鄉",
            cost: 0,
            notes: "從土庫／虎尾走國道 1 號北上回田尾只要約 30～35 分鐘，下午 4 點多就能舒服到家休息！",
          },
        ],
      },
    ],
    packing: [
      { id: createId(), text: "身分證 / 健保卡 / 駕照與行照", done: false },
      { id: createId(), text: "拍照穿搭（推薦淺色、米白或大地色，搭落羽松與清水模超顯氣質）", done: false },
      { id: createId(), text: "保暖洋蔥式外套（雲嶺之丘與華山入夜偏冷）", done: false },
      { id: createId(), text: "手機充電器、行動電源、車充＆腳架／自拍棒（拍夫妻合照必備！）", done: false },
      { id: createId(), text: "好走的平底鞋／靴子、太陽眼鏡與折疊傘", done: false },
      { id: createId(), text: "現金零錢（夜市、小吃與部分咖啡廳使用）", done: false },
      { id: createId(), text: "保冷袋（裝巧克力伴手禮或冰品）", done: false },
    ],
  };
}

function getSampleData() {
  return {
    activeTripId: "yunlin_cny_2027",
    yunlinPlanVersion: 2,
    trips: [
      getYunlinTrip(),
      {
        id: "sample_tainan",
        name: "台南 2 天 1 夜慢旅（範例）",
        destination: "台灣・台南",
        startDate: "2027-01-16",
        budget: 6000,
        note: "美食散步＋老屋咖啡廳，輕鬆不趕行程！你可以直接修改這份範例，或點右上角「＋ 新行程」建立自己的旅程。",
        days: [
          {
            id: "day_1",
            items: [
              {
                id: createId(),
                time: "09:30",
                category: "transport",
                title: "抵達台南火車站・租機車",
                location: "台南火車站",
                cost: 450,
                notes: "記得帶駕照與安全帽內襯，先寄放行李再去吃早餐。",
              },
              {
                id: createId(),
                time: "10:30",
                category: "food",
                title: "溫體牛肉湯＋肉燥飯",
                location: "台南中西區牛肉湯",
                cost: 220,
                notes: "早點去比較不用排隊，推薦加點炒青菜。",
              },
              {
                id: createId(),
                time: "13:00",
                category: "spot",
                title: "台南市美術館二館＆孔廟商圈散步",
                location: "臺南市美術館2館",
                cost: 200,
                notes: "建築光影很適合拍照，逛完順路去府中街喝一杯。",
              },
              {
                id: createId(),
                time: "16:00",
                category: "hotel",
                title: "老屋民宿 Check-in 休息",
                location: "台南中西區神農街",
                cost: 2400,
                notes: "稍作休息充電，傍晚散步去神農街看燈籠。",
              },
              {
                id: createId(),
                time: "19:00",
                category: "food",
                title: "花園夜市大吃一頓",
                location: "台南花園夜市",
                cost: 500,
                notes: "必吃：地瓜球、炭烤雞排、木瓜牛奶（注意營業時間：週四、六、日）。",
              },
            ],
          },
          {
            id: "day_2",
            items: [
              {
                id: createId(),
                time: "09:30",
                category: "food",
                title: "國華街小吃巡禮",
                location: "台南國華街永樂市場",
                cost: 300,
                notes: "碗粿、春捲、割包與古早味紅茶。",
              },
              {
                id: createId(),
                time: "12:00",
                category: "spot",
                title: "漁光島看海＆安平老街",
                location: "台南漁光島",
                cost: 100,
                notes: "帶防曬與太陽眼鏡，下午微風很舒服。",
              },
              {
                id: createId(),
                time: "15:30",
                category: "shopping",
                title: "採買伴手禮（蜜餞、布丁）",
                location: "台南安平老街",
                cost: 600,
                notes: "買布丁記得跟店家索取保冷袋。",
              },
              {
                id: createId(),
                time: "17:30",
                category: "transport",
                title: "還車・搭車賦歸",
                location: "台南火車站",
                cost: 450,
                notes: "提早 20 分鐘還車，檢查隨身物品有沒有遺漏。",
              },
            ],
          },
        ],
        packing: [
          { id: createId(), text: "身分證 / 健保卡 / 駕照", done: true },
          { id: createId(), text: "手機充電器＆行動電源", done: true },
          { id: createId(), text: "換洗衣物與輕便外套", done: false },
          { id: createId(), text: "防曬乳、太陽眼鏡、折疊傘", done: false },
          { id: createId(), text: "常備藥品與個人盥洗用品", done: false },
        ],
      },
    ],
  };
}

let state = loadState();
let activeDayIndex = 0;
let toastTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getSampleData();
    const parsed = JSON.parse(raw);
    if (!parsed.trips || !Array.isArray(parsed.trips) || parsed.trips.length === 0) {
      return getSampleData();
    }
    if (parsed.yunlinPlanVersion !== 2) {
      const idx = parsed.trips.findIndex((t) => t.id === "yunlin_cny_2027");
      const updatedTrip = getYunlinTrip();
      if (idx !== -1) {
        parsed.trips[idx] = updatedTrip;
      } else {
        parsed.trips.unshift(updatedTrip);
      }
      parsed.activeTripId = "yunlin_cny_2027";
      parsed.yunlinPlanVersion = 2;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return getSampleData();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getActiveTrip() {
  let trip = state.trips.find((t) => t.id === state.activeTripId);
  if (!trip) {
    trip = state.trips[0];
    state.activeTripId = trip.id;
  }
  if (activeDayIndex >= trip.days.length) {
    activeDayIndex = Math.max(0, trip.days.length - 1);
  }
  return trip;
}

function formatCurrency(amount) {
  return "NT$ " + Number(amount || 0).toLocaleString("zh-TW");
}

function formatDayDate(startDate, offsetDays) {
  if (!startDate) return "";
  const base = new Date(startDate + "T00:00:00");
  if (Number.isNaN(base.getTime())) return "";
  base.setDate(base.getDate() + offsetDays);
  const weekDays = ["日", "一", "二", "三", "四", "五", "六"];
  const m = base.getMonth() + 1;
  const d = base.getDate();
  const w = weekDays[base.getDay()];
  return `${m}/${d} (${w})`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 2400);
}

function escapeHtml(str) {
  return String(str || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderAll() {
  const trip = getActiveTrip();
  renderTripSelect(trip);
  renderHero(trip);
  renderDayTabs(trip);
  renderTimeline(trip);
  renderCategoryBreakdown(trip);
  renderPackingList(trip);
}

function renderTripSelect(activeTrip) {
  const select = document.getElementById("tripSelect");
  select.innerHTML = state.trips
    .map(
      (t) =>
        `<option value="${escapeHtml(t.id)}" ${t.id === activeTrip.id ? "selected" : ""}>${escapeHtml(
          t.name
        )}</option>`
    )
    .join("");
}

function renderHero(trip) {
  document.getElementById("tripTitle").textContent = trip.name;
  document.getElementById("tripDestination").textContent =
    "📍 " + (trip.destination || "未設定目的地");

  let dateText = "📅 未設定出發日期";
  if (trip.startDate) {
    const endLabel = formatDayDate(trip.startDate, trip.days.length - 1);
    const startLabel = formatDayDate(trip.startDate, 0);
    dateText = trip.days.length > 1 ? `📅 ${startLabel} – ${endLabel}` : `📅 ${startLabel}`;
  }
  document.getElementById("tripDates").textContent = dateText;
  document.getElementById("tripDaysCount").textContent = `🗓️ 共 ${trip.days.length} 天`;
  document.getElementById("tripNote").textContent = trip.note || "";

  // Budget stats
  const totalSpent = trip.days.reduce(
    (sum, day) => sum + day.items.reduce((s, item) => s + Number(item.cost || 0), 0),
    0
  );
  const budget = Number(trip.budget || 0);
  document.getElementById("totalSpent").textContent = formatCurrency(totalSpent);

  const budgetBar = document.getElementById("budgetBar");
  const budgetStatus = document.getElementById("budgetStatus");
  if (budget > 0) {
    const pct = Math.round((totalSpent / budget) * 100);
    const remaining = budget - totalSpent;
    budgetBar.style.width = Math.min(pct, 100) + "%";
    if (remaining < 0) {
      budgetBar.classList.add("over-budget");
      budgetStatus.textContent = `超出預算 ${formatCurrency(Math.abs(remaining))}（預算 ${formatCurrency(budget)}）`;
    } else {
      budgetBar.classList.remove("over-budget");
      budgetStatus.textContent = `剩餘 ${formatCurrency(remaining)} / 預算 ${formatCurrency(budget)}`;
    }
  } else {
    budgetBar.style.width = "0%";
    budgetBar.classList.remove("over-budget");
    budgetStatus.textContent = "尚未設定總預算";
  }

  // Packing stats
  const totalPack = trip.packing.length;
  const donePack = trip.packing.filter((p) => p.done).length;
  const packPct = totalPack ? Math.round((donePack / totalPack) * 100) : 0;
  document.getElementById("packingPercent").textContent = packPct + "%";
  document.getElementById("packingCount").textContent = `${donePack} / ${totalPack} 項已完成`;
  document.getElementById("packingBar").style.width = packPct + "%";
}

function renderDayTabs(trip) {
  const container = document.getElementById("dayTabs");
  container.innerHTML = trip.days
    .map((_, idx) => {
      const dateStr = formatDayDate(trip.startDate, idx);
      const label = dateStr ? `Day ${idx + 1} · ${dateStr}` : `Day ${idx + 1}`;
      return `<button type="button" class="day-tab ${idx === activeDayIndex ? "active" : ""}" data-day-index="${idx}">${escapeHtml(
        label
      )}</button>`;
    })
    .join("");
}

function renderTimeline(trip) {
  const day = trip.days[activeDayIndex];
  const dateStr = formatDayDate(trip.startDate, activeDayIndex);
  document.getElementById("currentDayLabel").textContent = dateStr
    ? `Day ${activeDayIndex + 1} — ${dateStr}`
    : `Day ${activeDayIndex + 1}`;

  const dayCost = day.items.reduce((sum, item) => sum + Number(item.cost || 0), 0);
  document.getElementById("currentDayCost").textContent = `當日小計 ${formatCurrency(dayCost)}`;

  const list = document.getElementById("timelineList");
  if (day.items.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <strong>這一天還沒有安排行程</strong>
        <p>點右上角的「＋ 新增行程項目」，把想去的景點或美食加進來吧！</p>
      </div>
    `;
    return;
  }

  list.innerHTML = day.items
    .map((item, index) => {
      const cat = CATEGORY_META[item.category] || CATEGORY_META.other;
      const mapUrl = item.location
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`
        : "";
      return `
        <article class="timeline-item" data-item-id="${escapeHtml(item.id)}">
          <div class="item-time-col">
            <span class="item-time">${escapeHtml(item.time || "--:--")}</span>
            <span class="item-dot" aria-hidden="true"></span>
          </div>
          <div class="item-content">
            <div class="item-body-top">
              <div class="item-title-wrap">
                <h4 class="item-title">${escapeHtml(item.title)}</h4>
                <span class="cat-badge ${cat.className}">${cat.label}</span>
              </div>
              <div class="item-actions no-print">
                <button class="icon-btn" data-action="up" data-index="${index}" title="往上移動" ${
                  index === 0 ? "disabled" : ""
                }>↑</button>
                <button class="icon-btn" data-action="down" data-index="${index}" title="往下移動" ${
                  index === day.items.length - 1 ? "disabled" : ""
                }>↓</button>
                <button class="icon-btn" data-action="edit" data-id="${escapeHtml(item.id)}" title="編輯">✎</button>
                <button class="icon-btn danger" data-action="delete" data-id="${escapeHtml(item.id)}" title="刪除">✕</button>
              </div>
            </div>
            <div class="item-details">
              ${
                item.location
                  ? `<span>📍 ${escapeHtml(item.location)} <a class="map-link no-print" href="${mapUrl}" target="_blank" rel="noopener">地圖 ↗</a></span>`
                  : ""
              }
              <span class="item-cost">💵 ${formatCurrency(item.cost)}</span>
            </div>
            ${item.notes ? `<p class="item-notes">${escapeHtml(item.notes)}</p>` : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCategoryBreakdown(trip) {
  const container = document.getElementById("categoryBreakdown");
  const totals = {};
  let grandTotal = 0;

  trip.days.forEach((day) => {
    day.items.forEach((item) => {
      const cost = Number(item.cost || 0);
      if (cost > 0) {
        totals[item.category] = (totals[item.category] || 0) + cost;
        grandTotal += cost;
      }
    });
  });

  if (grandTotal === 0) {
    container.innerHTML = `<p class="subtitle">尚未填寫任何花費金額。</p>`;
    return;
  }

  const rows = Object.entries(totals)
    .sort((a, b) => b[1] - a[1])
    .map(([key, val]) => {
      const meta = CATEGORY_META[key] || CATEGORY_META.other;
      const pct = Math.round((val / grandTotal) * 100);
      return `
        <div>
          <div class="breakdown-row">
            <span><span class="cat-badge ${meta.className}">${meta.label}</span></span>
            <span><strong>${formatCurrency(val)}</strong> <small class="subtitle">(${pct}%)</small></span>
          </div>
          <div class="breakdown-bar-wrap">
            <div class="breakdown-bar" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    });

  container.innerHTML = rows.join("");
}

function renderPackingList(trip) {
  const list = document.getElementById("packingList");
  if (trip.packing.length === 0) {
    list.innerHTML = `<li class="subtitle">目前沒有打包項目，從上方新增吧！</li>`;
    return;
  }
  list.innerHTML = trip.packing
    .map(
      (item) => `
      <li class="packing-item ${item.done ? "done" : ""}">
        <label class="packing-label">
          <input type="checkbox" data-pack-toggle="${escapeHtml(item.id)}" ${item.done ? "checked" : ""} />
          <span class="packing-text">${escapeHtml(item.text)}</span>
        </label>
        <button class="icon-btn danger no-print" type="button" data-pack-delete="${escapeHtml(item.id)}" title="刪除">✕</button>
      </li>
    `
    )
    .join("");
}

/* Modal helpers */
function openModal(id) {
  document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function openItemModal(item = null) {
  const titleEl = document.getElementById("itemModalTitle");
  if (item) {
    titleEl.textContent = "編輯行程項目";
    document.getElementById("itemId").value = item.id;
    document.getElementById("itemTime").value = item.time || "09:00";
    document.getElementById("itemCategory").value = item.category || "spot";
    document.getElementById("itemTitle").value = item.title || "";
    document.getElementById("itemLocation").value = item.location || "";
    document.getElementById("itemCost").value = item.cost || 0;
    document.getElementById("itemNotes").value = item.notes || "";
  } else {
    titleEl.textContent = `新增行程項目（Day ${activeDayIndex + 1}）`;
    document.getElementById("itemForm").reset();
    document.getElementById("itemId").value = "";
    document.getElementById("itemTime").value = "10:00";
    document.getElementById("itemCost").value = 0;
  }
  openModal("itemModal");
  document.getElementById("itemTitle").focus();
}

function openTripModal(mode) {
  const trip = getActiveTrip();
  document.getElementById("tripMode").value = mode;
  const daysGroup = document.getElementById("tripDaysGroup");

  if (mode === "edit") {
    document.getElementById("tripModalTitle").textContent = "編輯行程資訊";
    document.getElementById("tripNameInput").value = trip.name;
    document.getElementById("tripDestInput").value = trip.destination || "";
    document.getElementById("tripBudgetInput").value = trip.budget || 0;
    document.getElementById("tripStartInput").value = trip.startDate || "";
    document.getElementById("tripNoteInput").value = trip.note || "";
    daysGroup.style.display = "none";
  } else {
    document.getElementById("tripModalTitle").textContent = "建立新行程";
    document.getElementById("tripForm").reset();
    document.getElementById("tripBudgetInput").value = 10000;
    document.getElementById("tripDaysInput").value = 3;
    daysGroup.style.display = "flex";
  }
  openModal("tripModal");
  document.getElementById("tripNameInput").focus();
}

/* Event Listeners */
document.getElementById("tripSelect").addEventListener("change", (e) => {
  state.activeTripId = e.target.value;
  activeDayIndex = 0;
  saveState();
  renderAll();
});

document.getElementById("newTripBtn").addEventListener("click", () => openTripModal("create"));
document.getElementById("editTripBtn").addEventListener("click", () => openTripModal("edit"));

document.getElementById("deleteTripBtn").addEventListener("click", () => {
  if (state.trips.length <= 1) {
    if (!confirm("這是最後一份行程，確定要重置為預設範例嗎？")) return;
    state = getSampleData();
    activeDayIndex = 0;
    saveState();
    renderAll();
    showToast("已重置為範例行程");
    return;
  }
  const trip = getActiveTrip();
  if (!confirm(`確定要刪除「${trip.name}」嗎？此動作無法復原。`)) return;
  state.trips = state.trips.filter((t) => t.id !== trip.id);
  state.activeTripId = state.trips[0].id;
  activeDayIndex = 0;
  saveState();
  renderAll();
  showToast("已刪除行程");
});

document.getElementById("dayTabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".day-tab");
  if (!btn) return;
  activeDayIndex = Number(btn.dataset.dayIndex);
  renderAll();
});

document.getElementById("addDayBtn").addEventListener("click", () => {
  const trip = getActiveTrip();
  trip.days.push({ id: createId(), items: [] });
  activeDayIndex = trip.days.length - 1;
  saveState();
  renderAll();
  showToast(`已新增 Day ${trip.days.length}`);
});

document.getElementById("removeDayBtn").addEventListener("click", () => {
  const trip = getActiveTrip();
  if (trip.days.length <= 1) {
    showToast("行程至少需要保留 1 天");
    return;
  }
  if (!confirm(`確定要刪除 Day ${activeDayIndex + 1} 及其中的所有項目嗎？`)) return;
  trip.days.splice(activeDayIndex, 1);
  activeDayIndex = Math.max(0, activeDayIndex - 1);
  saveState();
  renderAll();
  showToast("已刪除該日行程");
});

document.getElementById("addItemBtn").addEventListener("click", () => openItemModal());

document.getElementById("timelineList").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const trip = getActiveTrip();
  const day = trip.days[activeDayIndex];
  const action = btn.dataset.action;

  if (action === "edit") {
    const item = day.items.find((i) => i.id === btn.dataset.id);
    if (item) openItemModal(item);
  } else if (action === "delete") {
    if (!confirm("確定要刪除這個行程項目嗎？")) return;
    day.items = day.items.filter((i) => i.id !== btn.dataset.id);
    saveState();
    renderAll();
    showToast("已刪除項目");
  } else if (action === "up" || action === "down") {
    const idx = Number(btn.dataset.index);
    const target = action === "up" ? idx - 1 : idx + 1;
    if (target < 0 || target >= day.items.length) return;
    [day.items[idx], day.items[target]] = [day.items[target], day.items[idx]];
    saveState();
    renderAll();
  }
});

document.getElementById("itemForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const trip = getActiveTrip();
  const day = trip.days[activeDayIndex];
  const id = document.getElementById("itemId").value;

  const itemData = {
    id: id || createId(),
    time: document.getElementById("itemTime").value,
    category: document.getElementById("itemCategory").value,
    title: document.getElementById("itemTitle").value.trim(),
    location: document.getElementById("itemLocation").value.trim(),
    cost: Math.max(0, Number(document.getElementById("itemCost").value || 0)),
    notes: document.getElementById("itemNotes").value.trim(),
  };

  if (!itemData.title) return;

  if (id) {
    const idx = day.items.findIndex((i) => i.id === id);
    if (idx !== -1) day.items[idx] = itemData;
    showToast("已更新行程項目");
  } else {
    day.items.push(itemData);
    day.items.sort((a, b) => (a.time || "").localeCompare(b.time || ""));
    showToast("已新增行程項目");
  }

  saveState();
  closeModal("itemModal");
  renderAll();
});

document.getElementById("tripForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const mode = document.getElementById("tripMode").value;
  const name = document.getElementById("tripNameInput").value.trim();
  const destination = document.getElementById("tripDestInput").value.trim();
  const budget = Math.max(0, Number(document.getElementById("tripBudgetInput").value || 0));
  const startDate = document.getElementById("tripStartInput").value;
  const note = document.getElementById("tripNoteInput").value.trim();

  if (!name) return;

  if (mode === "edit") {
    const trip = getActiveTrip();
    trip.name = name;
    trip.destination = destination;
    trip.budget = budget;
    trip.startDate = startDate;
    trip.note = note;
    showToast("已更新行程資訊");
  } else {
    const numDays = Math.min(30, Math.max(1, Number(document.getElementById("tripDaysInput").value || 3)));
    const newTrip = {
      id: createId(),
      name,
      destination,
      startDate,
      budget,
      note,
      days: Array.from({ length: numDays }, () => ({ id: createId(), items: [] })),
      packing: [
        { id: createId(), text: "證件 / 錢包 / 信用卡", done: false },
        { id: createId(), text: "手機充電器＆行動電源", done: false },
        { id: createId(), text: "換洗衣物", done: false },
      ],
    };
    state.trips.push(newTrip);
    state.activeTripId = newTrip.id;
    activeDayIndex = 0;
    showToast(`已建立新行程「${name}」`);
  }

  saveState();
  closeModal("tripModal");
  renderAll();
});

document.getElementById("packingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("packingInput");
  const text = input.value.trim();
  if (!text) return;
  const trip = getActiveTrip();
  trip.packing.push({ id: createId(), text, done: false });
  input.value = "";
  saveState();
  renderAll();
});

document.getElementById("packingList").addEventListener("change", (e) => {
  const id = e.target.dataset.packToggle;
  if (!id) return;
  const trip = getActiveTrip();
  const item = trip.packing.find((p) => p.id === id);
  if (item) {
    item.done = e.target.checked;
    saveState();
    renderAll();
  }
});

document.getElementById("packingList").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-pack-delete]");
  if (!btn) return;
  const trip = getActiveTrip();
  trip.packing = trip.packing.filter((p) => p.id !== btn.dataset.packDelete);
  saveState();
  renderAll();
});

document.querySelectorAll(".close-modal").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.close));
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) backdrop.classList.add("hidden");
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal("itemModal");
    closeModal("tripModal");
  }
});

/* Export / Import / Print */
document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `trip-planner-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("已匯出行程備份檔");
});

document.getElementById("importInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!imported.trips || !Array.isArray(imported.trips) || imported.trips.length === 0) {
        throw new Error("格式不符");
      }
      state = imported;
      activeDayIndex = 0;
      saveState();
      renderAll();
      showToast("成功匯入行程！");
    } catch {
      alert("匯入失敗：請確認選擇的是本工具匯出的 JSON 備份檔。");
    } finally {
      e.target.value = "";
    }
  };
  reader.readAsText(file);
});

document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});

renderAll();
