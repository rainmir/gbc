/**
 * ==========================================================================
 * Bucheon ON - Core JavaScript Application
 * Features: Dark/Light Mode, SPA Router, Spot Finder, Dynamic Schedule Planner,
 *           Preset Course Loader, LocalStorage Sync, High-fidelity Print/PDF Engine.
 * ==========================================================================
 */

// 1. ATTRACTIONS DATABASE
const ATTRACTIONS_DB = [
  {
    id: "spot_manhwa",
    name: "한국만화박물관",
    category: "culture",
    categoryKo: "🎨 문화/예술",
    rating: 4.7,
    duration: "2시간 30분",
    price: "성인 5,000원 (만 36개월 미만 무료)",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80",
    address: "경기도 부천시 원미구 길주로 1 (상동)",
    hours: "09:00 ~ 18:00 (매주 월요일, 신정, 설·추석 당일 휴관)",
    desc: "한국 만화의 100년 역사와 소중한 만화 원화들을 한눈에 볼 수 있는 국내 최대 만화 전문 박물관입니다. 3D 만화 영화 상영관, 방대한 자료를 자랑하는 만화도서관, 디지털 웹툰 체험 공간 등이 있어 아이부터 키덜트족까지 상상의 나래를 펼칠 수 있는 부천의 대표 문화 성지입니다.",
    tips: "4층 웹툰 체험존에서는 태블릿을 사용해 웹툰 작가처럼 캐릭터 그리기 체험을 할 수 있어 인기가 아주 많습니다. 야외 광장의 귀여운 조형물들과 옆에 위치한 한옥마을도 함께 묶어 둘러보기에 아주 좋습니다.",
    tags: ["만화", "박물관", "웹툰", "어린이", "가족", "실내"]
  },
  {
    id: "spot_ecology",
    name: "부천자연생태공원",
    category: "nature",
    categoryKo: "🌳 자연/생태",
    rating: 4.8,
    duration: "3시간",
    price: "공원 산책 무료 (식물원·박물관 관람은 소액 유료)",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
    address: "경기도 부천시 원미구 길주로 660 (춘의동)",
    hours: "09:00 ~ 18:00 (매주 월요일, 신정, 설·추석 당일 휴관)",
    desc: "부천식물원, 자연생태박물관, 무릉도원수목원, 농경유물전시관이 자연과 조화를 이루고 있는 부천 최고의 자연 휴식공간입니다. 형형색색의 정원과 웅장한 인공폭포, 아늑한 생태 연못이 어우러져 지친 일상 속에서 편안하게 초록을 감상할 수 있는 가족 친화형 힐링 명소입니다.",
    tips: "봄에는 수십만 송이의 튤립 페스티벌이, 가을에는 울긋불긋한 국화 전시회가 공원을 가득 채웁니다. 수목원 잔디밭 그늘이 피크닉 매트를 깔고 도란도란 도시락을 먹으며 쉬어가기 아주 좋은 스폿입니다.",
    tags: ["식물원", "수목원", "튤립", "자연", "힐링", "피크닉", "가족"]
  },
  {
    id: "spot_lake",
    name: "상동호수공원",
    category: "nature",
    categoryKo: "🌳 자연/생태",
    rating: 4.7,
    duration: "2시간",
    price: "무료",
    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80",
    address: "경기도 부천시 원미구 조마루로 15 (상동)",
    hours: "연중무휴 (24시간 개방)",
    desc: "도심 한가운데 조성된 거대한 호수와 수변 나무 데크가 아름다운 랜드마크 공원입니다. 시민들의 건강을 책임지는 조깅 코스와 호수 분수쇼, 대형 놀이터가 잘 가꾸어져 있습니다. 또한 넓은 꽃밭 필드가 있어 계절에 따라 보리, 양귀비, 메밀꽃 등이 만개해 출사 명소로도 매우 유명합니다.",
    tips: "공원 내부에 위치한 대형 온실 실내 카페인 '수피아'는 사계절 내내 울창한 열대식물 속에서 커피를 마실 수 있는 이색 카페입니다. 또한 호수 너머로 저무는 노을빛이 특히 아름답기로 소문나 있습니다.",
    tags: ["호수", "공원", "노을", "산책", "수피아", "온실카페", "자전거"]
  },
  {
    id: "spot_arts",
    name: "부천아트센터 (BAC)",
    category: "culture",
    categoryKo: "🎨 문화/예술",
    rating: 4.9,
    duration: "2시간",
    price: "기본 시설 및 로비 입장 무료 (공연 예매별 상이)",
    image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=800&q=80",
    address: "경기도 부천시 원미구 길주로 210 (중동)",
    hours: "09:00 ~ 22:00 (진행 공연에 따라 유동적)",
    desc: "세계 최정상급 음향 설계를 갖추고, 국내 지자체 공연장 최초로 4,576개의 파이프가 돋보이는 대형 파이프 오르간을 도입한 명품 클래식 전용 콘서트홀입니다. 클래식 거장들의 숨소리까지 완벽하게 전달하는 음향 수준과 현대적인 미학이 빛나는 하이엔드 건축 외관으로 새로운 문화 랜드마크로 급부상하고 있습니다.",
    tips: "공연이 없는 날이어도 건축물 자체의 아름다움을 관람하러 오기 좋습니다. 통유리로 빛이 들어오는 세련된 2층 로비에서 부천시청 잔디광장 전경을 감상하며 1층 고즈넉한 카페에서 차 한 잔을 즐겨 보시기 바랍니다.",
    tags: ["클래식", "오케스트라", "공연", "파이프오르간", "실내데이트", "건축미"]
  },
  {
    id: "spot_rose",
    name: "백만송이장미원",
    category: "nature",
    categoryKo: "🌳 자연/생태",
    rating: 4.8,
    duration: "1시간 30분",
    price: "무료",
    image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80",
    address: "경기도 부천시 오정구 성곡로 63번길 99 (도당동)",
    hours: "연중무휴 (24시간 개방)",
    desc: "매년 5월 말에서 6월 초가 되면 형형색색의 수백만 송이 장미가 만개하여 감탄을 자아내는 장미 테마 공원입니다. 국내뿐 아니라 유럽 명품 품종 등 희귀 장미들이 울타리와 터널을 만들며 눈부시게 피어납니다. 화려하고 이국적인 조형물들과 조명이 더해져 밤에도 눈이 부신 로맨틱한 연인들의 산책 코스입니다.",
    tips: "장미 축제 절정기인 5~6월 주말에는 인근 도로 교통이 혼잡하므로 지하철 7호선 까치울역이나 춘의역에서 시내버스를 타고 방문하는 것이 훨씬 수월합니다. 조명이 켜지는 은은한 해질녘 방문을 권장합니다.",
    tags: ["장미", "축제", "꽃길", "인생샷", "야간데이트", "도당산"]
  },
  {
    id: "spot_lenoburg",
    name: "레노부르크 뮤지엄",
    category: "entertainment",
    categoryKo: "🎠 액티비티/도심",
    rating: 4.6,
    duration: "2시간",
    price: "성인 12,000원 / 청소년 9,000원",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    address: "경기도 부천시 오정구 신흥로 511",
    hours: "10:00 ~ 21:00 (입장 마감 20:00)",
    desc: "'빛과 소리, 그리고 자연'의 본질적인 감정을 현대 디지털 미디어 기술로 구현해 낸 감각적인 체험형 전시 공간입니다. 관객의 실시간 손길이나 디딤 발걸음에 맞춰 화려하게 우주적인 빛의 연출을 선보여 남녀노소 누구나 황홀하게 즐기는 인생 사진 맛집으로 널리 인정받고 있습니다.",
    tips: "디지털 스크린 및 거울 반사가 많은 구조이므로 가급적 편안한 바지 착용이 관람에 유용합니다. 빛을 반사해 아름답게 빛날 수 있는 밝은 파스텔톤 계열의 옷을 입었을 때 압도적인 인생 사진을 남기실 수 있습니다.",
    tags: ["미디어아트", "전시", "빛축제", "이색체험", "실내데이트", "핫플레이스"]
  },
  {
    id: "spot_hanok",
    name: "부천한옥마을",
    category: "family",
    categoryKo: "🛖 역사/가족",
    rating: 4.5,
    duration: "1시간",
    price: "무료 (전통차 시음 및 장인 클래스 참여 비용 별도)",
    image: "https://images.unsplash.com/photo-1548115184-bc6544d06a58?auto=format&fit=crop&w=800&q=80",
    address: "경기도 부천시 원미구 길주로 1",
    hours: "09:30 ~ 18:00 (매주 월요일 휴관)",
    desc: "현대적인 복합 쇼핑 문화 중심지 상동 한복판에 고아하고 고즈넉하게 위치한 한옥 문화 단지입니다. 무형문화재 전통 장인들이 실제 한옥 안에서 공방을 운영하여 다도 클래스, 전통 혼례, 예절 교육, 짚공예 등의 전통 프로그램을 진행해 도심 속 한국 고유의 멋과 쉼을 동시에 체험할 수 있습니다.",
    tips: "한국만화박물관 바로 옆에 붙어 있어서 차를 따로 옮길 필요 없이 걸어서 2분 만에 두 문화를 오갈 수 있는 편리한 연계 스폿입니다. 한옥 마루에 걸터앉아 고소하고 깊은 맛의 한방 전통차를 마셔 보시는 걸 추천합니다.",
    tags: ["한옥", "전통체험", "다도", "역사", "가족여행", "한국전통"]
  },
  {
    id: "spot_central_park",
    name: "부천 중앙공원",
    category: "entertainment",
    categoryKo: "🎠 액티비티/도심",
    rating: 4.7,
    duration: "1시간 30분",
    price: "무료",
    image: "bucheon_central_park.png",
    address: "경기도 부천시 원미구 소향로 162",
    hours: "연중무휴 (24시간 개방)",
    desc: "부천 한복판 중동 신도시의 허파 역할을 하는 도심형 종합 대형 근린공원입니다. 빼곡하게 차오른 솔숲 산책길, 탁 트인 대형 잔디밭 광장, 시원한 호수와 분수대, 야외 조각마당, 배드민턴장 등이 조성되어 있습니다. 부천국제판타지영화제 개막과 다양한 축제 및 콘서트의 무대로도 사랑받는 시민의 요람입니다.",
    tips: "한여름에는 대형 물놀이 광장이 열려 아이들과 피서를 즐기기 완벽합니다. 근처의 7호선 부천시청역 인근 백화점이나 대형 마트와 인접해 있으며, 주변의 화려한 중동 먹자골목에서 식사를 해결하기 아주 용이한 연결 허브입니다.",
    tags: ["도심공원", "분수", "잔디밭", "산책코스", "축제현장", "지하철역세권"]
  }
];

// 2. PRESET SIGNATURE COURSES (Theme Preset Data)
const SIGNATURE_PRESETS = {
  culture: {
    title: "만화와 예술, 상상력 투어 (당일)",
    notes: "웹툰/애니메이션 문화 예술의 정수인 한국만화박물관과 고즈넉한 한옥마을, 신선한 자극을 주는 미디어아트 레노부르크를 차례대로 즐기며 상상력을 불태우는 당일치기 강추 루트입니다. (중간 이동 시 시내버스로 15분 내외)",
    spots: [
      { id: "spot_manhwa", note: "오전 10시 입장! 4층 웹툰 드로잉 존에서 태블릿 드로잉 체험을 해보세요." },
      { id: "spot_hanok", note: "걸어서 바로 옆 한옥마을로 이동. 고즈넉한 툇마루에서 대추차 한 잔의 힐링 여유!" },
      { id: "spot_lenoburg", note: "오후 3시쯤 이동하여 화려하게 반짝이는 디지털 미디어아트 속에서 최고의 인생 사진을 수십 장 건져 보세요!" }
    ]
  },
  healing: {
    title: "싱그러운 숲 & 공원 힐링 투어 (1박 2일 추천)",
    notes: "바쁜 대도시의 일상 소음에서 완벽하게 탈출하여 생태 식물원, 수변 테크 산책로, 드넓은 도심 솔숲을 밟으며 깊게 숲호흡을 할 수 있는 힐링 코스입니다. 공원 벤치에 누워 음악을 듣거나 책을 읽기에 아주 좋은 코스입니다.",
    spots: [
      { id: "spot_ecology", note: "식물원과 무릉도원 수목원을 한가로이 2~3시간 여유 산책. 숲이 주는 상쾌함을 만끽합니다." },
      { id: "spot_lake", note: "호수공원에 들어선 초대형 실내 온실인 '수피아' 식물원 카페에서 아기자기한 식물들을 보며 힐링 휴식." },
      { id: "spot_central_park", note: "해질녘 도심 한가운데의 중앙공원 솔숲을 산책하고, 밤바람을 맞으며 근처 중동 먹거리 골목으로 연결!" }
    ]
  },
  romantic: {
    title: "설렘 가득, 로맨틱 데이트 코스 (당일)",
    notes: "연인들이 부천에서 잊지 못할 낭만적인 밤과 웅장한 감성을 나눌 수 있는 프리미엄 데이트 코스입니다. 장미와 오케스트라 선율, 그리고 맛있는 감성 외식을 함께 엮었습니다.",
    spots: [
      { id: "spot_rose", note: "장미가 아름다운 백만송이장미원에서 서로의 모습을 카메라에 찰칵! 예쁜 장미 아치 아래서 커플 사진 필수!" },
      { id: "spot_arts", note: "웅장한 월드클래스 부천아트센터 콘서트홀 내부 투어 또는 저녁 클래식 공연 관람하기." },
      { id: "spot_central_park", note: "공연이 끝난 후 손을 마주 잡고 환하게 불이 켜진 중앙공원 분수대를 걸으며 도심 속 밤 노을 감상하기." }
    ]
  }
};

// 3. APPLICATION STATE ENGINE
let plannerState = {
  days: [
    [] // Array of spots for Day 1
  ],
  activeDayIndex: 0,
  generalNotes: ""
};

// 4. INITIATE APPLICATION ON LOAD
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  // A. Load Local Storage state if present
  loadStateFromLocalStorage();

  // B. Run basic setup routines
  setupTheme();
  setupTabRouting();
  setupMobileDrawer();
  
  // C. Render UI Dynamic content
  renderExploreSpots();
  renderPlanner();
  setupPlannerActionBindings();
  setupFestivalSubTabs();

  // D. Create Initial Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ================= SETUP FUNCTIONS =================

// Dynamic Theme switcher (Dark / Light Mode)
function setupTheme() {
  const themeToggleBtn = document.getElementById("theme-toggle-btn");
  const htmlEl = document.documentElement;

  // Retrieve saved theme or default to 'dark'
  const currentTheme = localStorage.getItem("bucheon_theme") || "dark";
  htmlEl.setAttribute("data-theme", currentTheme);

  themeToggleBtn.addEventListener("click", () => {
    const activeTheme = htmlEl.getAttribute("data-theme");
    const nextTheme = activeTheme === "dark" ? "light" : "dark";
    
    htmlEl.setAttribute("data-theme", nextTheme);
    localStorage.setItem("bucheon_theme", nextTheme);
  });
}

// Single-Page Application Tab Navigation with Smooth Animations
function setupTabRouting() {
  const navBtns = document.querySelectorAll(".nav-btn, .drawer-btn");
  const sections = document.querySelectorAll(".tab-section");
  const heroStartBtn = document.getElementById("hero-start-btn");
  const heroExploreBtn = document.getElementById("hero-explore-btn");
  const logoButton = document.getElementById("logo-button");

  function switchTab(tabId) {
    // 1. Remove active state from all buttons
    navBtns.forEach(btn => {
      if (btn.getAttribute("data-tab") === tabId) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // 2. Hide other sections with animation delay
    sections.forEach(section => {
      if (section.id === `sect-${tabId}`) {
        section.style.display = "block";
        // Force reflow for CSS transition to trigger smoothly
        section.offsetHeight;
        section.classList.add("active");
      } else {
        section.classList.remove("active");
        section.style.display = "none";
      }
    });

    // Close mobile drawer just in case
    closeMobileDrawer();

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Bind clicks on standard navigation tabs
  navBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const tabId = btn.getAttribute("data-tab");
      switchTab(tabId);
    });
  });

  // Logo button takes back to Home
  logoButton.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab("home");
  });

  // Hero Actions bindings
  if (heroStartBtn) {
    heroStartBtn.addEventListener("click", () => switchTab("planner"));
  }
  if (heroExploreBtn) {
    heroExploreBtn.addEventListener("click", () => switchTab("explore"));
  }
}

// Mobile side navigation drawer controllers
function setupMobileDrawer() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("close-drawer-btn");
  const drawer = document.getElementById("mobile-nav-drawer");
  const overlay = document.getElementById("drawer-overlay");

  menuBtn.addEventListener("click", openMobileDrawer);
  closeBtn.addEventListener("click", closeMobileDrawer);
  overlay.addEventListener("click", closeMobileDrawer);
}

function openMobileDrawer() {
  const drawer = document.getElementById("mobile-nav-drawer");
  const overlay = document.getElementById("drawer-overlay");
  
  overlay.style.display = "block";
  // Small timeout to allow display block to align before transition
  setTimeout(() => {
    overlay.style.opacity = "1";
    drawer.classList.add("open");
  }, 10);
}

function closeMobileDrawer() {
  const drawer = document.getElementById("mobile-nav-drawer");
  const overlay = document.getElementById("drawer-overlay");
  
  drawer.classList.remove("open");
  overlay.style.opacity = "0";
  setTimeout(() => {
    overlay.style.display = "none";
  }, 300);
}

// Internal sub-tabs for Festivals and Food Guide page
function setupFestivalSubTabs() {
  const subBtns = document.querySelectorAll(".int-tab-btn");
  const subContents = document.querySelectorAll(".subtab-content");

  subBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const subTabId = btn.getAttribute("data-subtab");

      subBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      subContents.forEach(content => {
        if (content.id === `sub-${subTabId}`) {
          content.style.display = "block";
          content.offsetHeight;
          content.classList.add("active");
        } else {
          content.classList.remove("active");
          content.style.display = "none";
        }
      });
    });
  });
}

// ================= EXPLORE SPOT HANDLERS =================

function renderExploreSpots() {
  const gridContainer = document.getElementById("spots-grid-container");
  const searchInput = document.getElementById("spot-search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const filterPills = document.querySelectorAll("#explore-filters .filter-pill");
  const searchStatusText = document.getElementById("search-status-text");

  let activeCategory = "all";
  let searchKeyword = "";

  function getFilteredSpots() {
    return ATTRACTIONS_DB.filter(spot => {
      const matchesCategory = activeCategory === "all" || spot.category === activeCategory;
      const matchesKeyword = !searchKeyword || 
        spot.name.toLowerCase().includes(searchKeyword) || 
        spot.desc.toLowerCase().includes(searchKeyword) ||
        spot.address.toLowerCase().includes(searchKeyword) ||
        spot.tags.some(tag => tag.toLowerCase().includes(searchKeyword));
      return matchesCategory && matchesKeyword;
    });
  }

  function displaySpots() {
    const filtered = getFilteredSpots();
    gridContainer.innerHTML = "";

    if (filtered.length === 0) {
      gridContainer.innerHTML = `
        <div class="empty-state">
          <i data-lucide="frown"></i>
          <h3>일치하는 명소가 없습니다.</h3>
          <p>다른 검색어를 입력하시거나 카테고리 필터를 변경해 보세요.</p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      searchStatusText.textContent = `검색 결과가 없습니다.`;
      return;
    }

    // Update result status message
    if (searchKeyword) {
      searchStatusText.textContent = `'${searchKeyword}'에 대한 검색 결과 ${filtered.length}건이 발견되었습니다.`;
    } else {
      searchStatusText.textContent = "";
    }

    filtered.forEach(spot => {
      const card = document.createElement("article");
      card.className = "spot-card";
      card.id = `card_${spot.id}`;
      card.innerHTML = `
        <div class="spot-card-img-wrapper">
          <div class="spot-card-img" style="background-image: url('${spot.image}')"></div>
          <span class="spot-card-category cat-${spot.category}">${spot.categoryKo}</span>
          <span class="spot-card-rating"><i data-lucide="star"></i> ${spot.rating}</span>
        </div>
        <div class="spot-card-body">
          <h3>${spot.name}</h3>
          <p>${spot.desc}</p>
          <div class="spot-card-meta">
            <div class="spot-meta-left">
              <span class="spot-meta-item"><i data-lucide="clock"></i> ${spot.duration}</span>
              <span class="spot-meta-item" title="${spot.address}"><i data-lucide="map-pin"></i> ${spot.address.substring(0, 16)}...</span>
            </div>
            <div class="spot-actions">
              <button class="btn-spot-detail btn-secondary btn-sm" data-id="${spot.id}">자세히</button>
              <button class="btn-spot-add btn-primary btn-sm" data-id="${spot.id}">+ 담기</button>
            </div>
          </div>
        </div>
      `;
      gridContainer.appendChild(card);
    });

    // Rebind Lucide Icons
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Bind Detail click
    gridContainer.querySelectorAll(".btn-spot-detail").forEach(btn => {
      btn.addEventListener("click", () => {
        const spotId = btn.getAttribute("data-id");
        openDetailModal(spotId);
      });
    });

    // Bind Add click
    gridContainer.querySelectorAll(".btn-spot-add").forEach(btn => {
      btn.addEventListener("click", () => {
        const spotId = btn.getAttribute("data-id");
        addSpotToActiveDay(spotId);
      });
    });
  }

  // Search input events
  searchInput.addEventListener("input", (e) => {
    searchKeyword = e.target.value.trim().toLowerCase();
    clearSearchBtn.style.display = searchKeyword ? "block" : "none";
    displaySpots();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchKeyword = "";
    clearSearchBtn.style.display = "none";
    displaySpots();
    searchInput.focus();
  });

  // Filter pills events
  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      filterPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeCategory = pill.getAttribute("data-category");
      displaySpots();
    });
  });

  // Initial draw
  displaySpots();
}

// Opens the Quick Detail Modal Overlay
function openDetailModal(spotId) {
  const spot = ATTRACTIONS_DB.find(s => s.id === spotId);
  if (!spot) return;

  const modal = document.getElementById("spot-detail-modal");
  const modalHero = document.getElementById("modal-hero-img");
  const modalCategory = document.getElementById("modal-spot-category");
  const modalTitle = document.getElementById("modal-spot-title");
  const modalRating = document.getElementById("modal-spot-rating");
  const modalDuration = document.getElementById("modal-spot-duration");
  const modalPrice = document.getElementById("modal-spot-price");
  const modalDesc = document.getElementById("modal-spot-desc");
  const modalAddress = document.getElementById("modal-spot-address");
  const modalHours = document.getElementById("modal-spot-hours");
  const modalTips = document.getElementById("modal-spot-tips");
  const modalAddBtn = document.getElementById("modal-add-planner-btn");

  modalHero.style.backgroundImage = `url('${spot.image}')`;
  modalCategory.textContent = spot.categoryKo;
  modalCategory.className = `modal-category-badge cat-${spot.category}`;
  modalTitle.textContent = spot.name;
  modalRating.textContent = spot.rating;
  modalDuration.textContent = spot.duration;
  modalPrice.textContent = spot.price;
  modalDesc.textContent = spot.desc;
  modalAddress.textContent = spot.address;
  modalHours.textContent = spot.hours;
  modalTips.textContent = spot.tips;

  // Add click to modal add button (clears previous listeners first)
  const newAddBtn = modalAddBtn.cloneNode(true);
  modalAddBtn.parentNode.replaceChild(newAddBtn, modalAddBtn);
  newAddBtn.addEventListener("click", () => {
    addSpotToActiveDay(spot.id);
    closeDetailModal();
  });

  // Show Modal
  modal.style.display = "flex";
  setTimeout(() => {
    modal.classList.add("open");
  }, 10);

  // Close bindings
  document.getElementById("modal-close-btn").onclick = closeDetailModal;
  modal.onclick = (e) => {
    if (e.target === modal) closeDetailModal();
  };
}

function closeDetailModal() {
  const modal = document.getElementById("spot-detail-modal");
  modal.classList.remove("open");
  setTimeout(() => {
    modal.style.display = "none";
  }, 300);
}

// ================= PLANNER SECTION LOGIC =================

function renderPlanner() {
  const tabsContainer = document.getElementById("day-tabs-container");
  const scheduleContainer = document.getElementById("schedule-items-container");
  const activeDayTitle = document.getElementById("active-day-title");
  const routeVisual = document.getElementById("route-line-visual");
  const generalNotesTextarea = document.getElementById("planner-general-notes");

  // Validate active day index bounds
  if (plannerState.activeDayIndex >= plannerState.days.length) {
    plannerState.activeDayIndex = Math.max(0, plannerState.days.length - 1);
  }

  const activeDayIndex = plannerState.activeDayIndex;
  const currentDaySpots = plannerState.days[activeDayIndex] || [];

  // A. Render Day Tabs (Day 1, Day 2...)
  tabsContainer.innerHTML = "";
  plannerState.days.forEach((_, idx) => {
    const tab = document.createElement("button");
    tab.className = `day-tab ${idx === activeDayIndex ? "active" : ""}`;
    tab.textContent = `${idx + 1}일차`;
    tab.setAttribute("id", `day-tab-btn-${idx}`);
    tab.addEventListener("click", () => {
      plannerState.activeDayIndex = idx;
      renderPlanner();
    });
    tabsContainer.appendChild(tab);
  });

  activeDayTitle.textContent = `${activeDayIndex + 1}일차 일정표`;

  // B. Sync general notes textarea
  generalNotesTextarea.value = plannerState.generalNotes;

  // C. Render Current Day Schedule Items
  scheduleContainer.innerHTML = "";

  if (currentDaySpots.length === 0) {
    scheduleContainer.innerHTML = `
      <div class="schedule-empty-alert">
        <i data-lucide="calendar-plus"></i>
        <p>일정이 비어 있습니다.<br>오른쪽의 명소 풀에서 <b>'+'</b> 버튼을 눌러 담아보세요!</p>
      </div>
    `;
    routeVisual.innerHTML = `<div class="route-placeholder">일정에 명소를 추가하면 동선이 여기에 표시됩니다.</div>`;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  // D. Render Route Map (Spot 1 -> Spot 2 -> Spot 3 flow)
  routeVisual.innerHTML = "";
  const flowWrapper = document.createElement("div");
  flowWrapper.className = "route-nodes-flow";
  
  currentDaySpots.forEach((daySpot, idx) => {
    const spot = ATTRACTIONS_DB.find(s => s.id === daySpot.id);
    if (!spot) return;

    const node = document.createElement("div");
    node.className = "route-node";
    node.innerHTML = `<span>${idx + 1}</span> ${spot.name}`;
    flowWrapper.appendChild(node);

    if (idx < currentDaySpots.length - 1) {
      const connector = document.createElement("div");
      connector.className = "route-connector";
      connector.innerHTML = `<i data-lucide="chevrons-right"></i>`;
      flowWrapper.appendChild(connector);
    }
  });
  routeVisual.appendChild(flowWrapper);

  // E. Render Schedule Card Lists
  currentDaySpots.forEach((daySpot, idx) => {
    const spot = ATTRACTIONS_DB.find(s => s.id === daySpot.id);
    if (!spot) return;

    const itemCard = document.createElement("div");
    itemCard.className = "schedule-item-card";
    itemCard.id = `sched_item_${idx}`;
    itemCard.innerHTML = `
      <div class="item-card-top">
        <div class="item-card-index">${idx + 1}</div>
        <div class="item-card-title-area">
          <h4>${spot.name}</h4>
          <span class="item-card-category-badge cat-${spot.category}">${spot.categoryKo}</span>
        </div>
        <div class="item-card-actions">
          <button class="btn-sort-arrow btn-up" data-idx="${idx}" ${idx === 0 ? "disabled" : ""} title="위로"><i data-lucide="arrow-up"></i></button>
          <button class="btn-sort-arrow btn-down" data-idx="${idx}" ${idx === currentDaySpots.length - 1 ? "disabled" : ""} title="아래로"><i data-lucide="arrow-down"></i></button>
          <button class="btn-item-delete" data-idx="${idx}" title="일정에서 삭제"><i data-lucide="trash-2"></i></button>
        </div>
      </div>
      <div class="item-card-note">
        <i data-lucide="message-square"></i>
        <textarea placeholder="메모를 작성해 보세요 (예: 11:30 맛집 근처, 주차 팁 등)" class="item-note-input" data-idx="${idx}">${daySpot.note || ""}</textarea>
      </div>
    `;
    scheduleContainer.appendChild(itemCard);
  });

  // Rebind Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // F. Bind Card Sorters, Removers and Notes change
  scheduleContainer.querySelectorAll(".btn-up").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-idx"));
      swapScheduleItems(idx, idx - 1);
    });
  });

  scheduleContainer.querySelectorAll(".btn-down").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-idx"));
      swapScheduleItems(idx, idx + 1);
    });
  });

  scheduleContainer.querySelectorAll(".btn-item-delete").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-idx"));
      removeSpotFromActiveDay(idx);
    });
  });

  scheduleContainer.querySelectorAll(".item-note-input").forEach(textarea => {
    textarea.addEventListener("input", (e) => {
      const idx = parseInt(textarea.getAttribute("data-idx"));
      plannerState.days[activeDayIndex][idx].note = e.target.value;
      saveStateToLocalStorage();
    });
  });

  // G. Redraw the right side compact Selector List
  renderCompactSelectorList();
}

// Renders the mini Selector Drawer on the right panel
function renderCompactSelectorList() {
  const container = document.getElementById("selector-spots-container");
  const searchInput = document.getElementById("planner-spot-search");
  const categorySelect = document.getElementById("planner-spot-category");

  const query = searchInput.value.trim().toLowerCase();
  const activeCategory = categorySelect.value;

  const filtered = ATTRACTIONS_DB.filter(spot => {
    const matchesCategory = activeCategory === "all" || spot.category === activeCategory;
    const matchesQuery = !query || 
      spot.name.toLowerCase().includes(query) || 
      spot.desc.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  container.innerHTML = "";

  if (filtered.length === 0) {
    container.innerHTML = `<div class="route-placeholder">일치하는 관광지가 없습니다.</div>`;
    return;
  }

  filtered.forEach(spot => {
    const tile = document.createElement("div");
    tile.className = "selector-tile";
    tile.innerHTML = `
      <div class="tile-img" style="background-image: url('${spot.image}')"></div>
      <div class="tile-info">
        <h4>${spot.name}</h4>
        <div class="tile-category-row">
          <span class="tile-category-tag cat-${spot.category}">${spot.categoryKo.split(" ").slice(-1)}</span>
          <span class="tile-time"><i data-lucide="clock" style="width:10px;height:10px;display:inline-block;margin-right:2px;"></i>${spot.duration}</span>
        </div>
      </div>
      <button class="btn-tile-add" data-id="${spot.id}" title="현재 일차 일정에 추가"><i data-lucide="plus"></i></button>
    `;
    container.appendChild(tile);
  });

  // Re-bind click for selector tiles
  container.querySelectorAll(".btn-tile-add").forEach(btn => {
    btn.addEventListener("click", () => {
      const spotId = btn.getAttribute("data-id");
      addSpotToActiveDay(spotId);
    });
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Planner button handlers and input synchronization
function setupPlannerActionBindings() {
  const addDayBtn = document.getElementById("add-day-btn");
  const removeDayBtn = document.getElementById("remove-day-btn");
  const clearDayBtn = document.getElementById("clear-day-btn");
  const resetAllBtn = document.getElementById("btn-reset-all");
  const printPlanBtn = document.getElementById("btn-print-plan");
  const generalNotesTextarea = document.getElementById("planner-general-notes");
  const selectorSearch = document.getElementById("planner-spot-search");
  const selectorCategory = document.getElementById("planner-spot-category");

  // Load theme course buttons (both inside Home and top of Planner)
  const presetBtns = document.querySelectorAll(".btn-preset-load, .btn-preset-link");

  // Days modification bindings
  addDayBtn.addEventListener("click", () => {
    plannerState.days.push([]);
    plannerState.activeDayIndex = plannerState.days.length - 1;
    saveStateToLocalStorage();
    renderPlanner();
  });

  removeDayBtn.addEventListener("click", () => {
    if (plannerState.days.length <= 1) {
      alert("최소 1일차 일정표는 존재해야 합니다!");
      return;
    }
    if (confirm(`마지막 ${plannerState.days.length}일차 일정을 정말로 삭제하시겠습니까? 데이터가 복구되지 않습니다.`)) {
      plannerState.days.pop();
      plannerState.activeDayIndex = Math.max(0, plannerState.days.length - 1);
      saveStateToLocalStorage();
      renderPlanner();
    }
  });

  clearDayBtn.addEventListener("click", () => {
    const day = plannerState.activeDayIndex + 1;
    if (confirm(`${day}일차 담은 장소들을 모두 지우시겠습니까?`)) {
      plannerState.days[plannerState.activeDayIndex] = [];
      saveStateToLocalStorage();
      renderPlanner();
    }
  });

  resetAllBtn.addEventListener("click", () => {
    if (confirm("플래너의 모든 일정 데이터와 일차, 메모를 완벽히 초기화하시겠습니까?")) {
      plannerState = {
        days: [[]],
        activeDayIndex: 0,
        generalNotes: ""
      };
      saveStateToLocalStorage();
      renderPlanner();
      alert("플래너가 초기화되었습니다.");
    }
  });

  // Notes synchronization
  generalNotesTextarea.addEventListener("input", (e) => {
    plannerState.generalNotes = e.target.value;
    saveStateToLocalStorage();
  });

  // Selector Search events
  selectorSearch.addEventListener("input", renderCompactSelectorList);
  selectorCategory.addEventListener("change", renderCompactSelectorList);

  // Preset Courses injection binding
  presetBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const courseTheme = btn.getAttribute("data-preset");
      loadPresetCourse(courseTheme);
    });
  });

  // Export & Print triggers
  printPlanBtn.addEventListener("click", () => {
    triggerPrinterWindow();
  });
}

// Appends a spot to the active day schedule
function addSpotToActiveDay(spotId) {
  const activeIndex = plannerState.activeDayIndex;
  if (!plannerState.days[activeIndex]) {
    plannerState.days[activeIndex] = [];
  }

  // Prevent double adding in immediate clicks if needed, or allow it for multiple visits.
  // We'll allow multiple visits but alert them or keep it simple.
  plannerState.days[activeIndex].push({
    id: spotId,
    note: ""
  });

  saveStateToLocalStorage();
  renderPlanner();
  
  // Show a subtle toast or visual confirmation
  const targetBtn = document.querySelector(`#spots-grid-container button[data-id="${spotId}"].btn-spot-add`);
  if (targetBtn) {
    const originalText = targetBtn.textContent;
    targetBtn.textContent = "담김! ✓";
    targetBtn.style.background = "var(--accent-green)";
    setTimeout(() => {
      targetBtn.textContent = originalText;
      targetBtn.style.background = "";
    }, 1200);
  }
}

// Removes a spot from active day schedule array
function removeSpotFromActiveDay(idx) {
  const activeIndex = plannerState.activeDayIndex;
  plannerState.days[activeIndex].splice(idx, 1);
  saveStateToLocalStorage();
  renderPlanner();
}

// Swaps order of items within active day array (For Up/Down ordering)
function swapScheduleItems(index1, index2) {
  const activeIndex = plannerState.activeDayIndex;
  const dayArray = plannerState.days[activeIndex];
  
  if (index1 >= 0 && index1 < dayArray.length && index2 >= 0 && index2 < dayArray.length) {
    const temp = dayArray[index1];
    dayArray[index1] = dayArray[index2];
    dayArray[index2] = temp;
    
    saveStateToLocalStorage();
    renderPlanner();
  }
}

// Loads predefined courses and redirects to the planner
function loadPresetCourse(theme) {
  const course = SIGNATURE_PRESETS[theme];
  if (!course) return;

  if (confirm(`'${course.title}' 코스를 플래너에 새로 로드하시겠습니까?\n주의: 기존의 일자별 계획표 내용이 모두 대체됩니다.`)) {
    plannerState.days = [
      [] // Reset Day 1
    ];
    plannerState.activeDayIndex = 0;
    plannerState.generalNotes = `[추천 코스 메모]\n테마: ${course.title}\n\n${course.notes}`;

    course.spots.forEach(presetSpot => {
      plannerState.days[0].push({
        id: presetSpot.id,
        note: presetSpot.note
      });
    });

    saveStateToLocalStorage();
    renderPlanner();

    // Direct user smoothly to the Planner Tab
    const plannerNavBtn = document.getElementById("nav-planner-btn");
    if (plannerNavBtn) {
      plannerNavBtn.click();
    }
  }
}

// ================= LOCAL STORAGE MANAGEMENT =================

function saveStateToLocalStorage() {
  localStorage.setItem("bucheon_planner_state", JSON.stringify(plannerState));
}

function loadStateFromLocalStorage() {
  const stored = localStorage.getItem("bucheon_planner_state");
  if (stored) {
    try {
      plannerState = JSON.parse(stored);
    } catch (e) {
      console.error("Local storage planner data corrupted. Resetting...", e);
    }
  }
}

// ================= PRINT & PDF EXPORT SYSTEM =================

function triggerPrinterWindow() {
  const printContent = document.getElementById("print-content-area");
  const printTimeSpan = document.getElementById("print-time");
  
  // Set current time stamp
  const now = new Date();
  printTimeSpan.textContent = now.toLocaleString();

  let htmlBuffer = "";

  // Render Days Table
  plannerState.days.forEach((daySpots, idx) => {
    htmlBuffer += `
      <div class="print-day-section">
        <div class="print-day-title">${idx + 1}일차 여행 일정</div>
    `;

    if (daySpots.length === 0) {
      htmlBuffer += `<p style="font-size:13px; color:#666; margin-bottom: 20px;">이 날의 작성된 일정이 없습니다.</p></div>`;
      return;
    }

    htmlBuffer += `
      <table class="print-table">
        <thead>
          <tr>
            <th>순서 / 명소명</th>
            <th class="spot-desc-cell">주소 & 소개</th>
            <th class="spot-note-cell">나만의 여행 메모</th>
          </tr>
        </thead>
        <tbody>
    `;

    daySpots.forEach((daySpot, sIdx) => {
      const spot = ATTRACTIONS_DB.find(s => s.id === daySpot.id);
      if (!spot) return;

      htmlBuffer += `
        <tr>
          <td>
            <strong>${sIdx + 1}. ${spot.name}</strong><br>
            <span style="font-size:11px; color:#666;">(${spot.categoryKo})</span>
          </td>
          <td class="spot-desc-cell">
            <span style="font-weight:600; font-size:11px;">주소:</span> ${spot.address}<br>
            <span style="font-weight:600; font-size:11px;">체류시간:</span> ${spot.duration} | <span style="font-weight:600; font-size:11px;">관람료:</span> ${spot.price}<br>
            <p style="margin-top:6px; font-size:11px; color:#444;">${spot.desc.substring(0, 100)}...</p>
          </td>
          <td class="spot-note-cell">
            ${daySpot.note ? daySpot.note.replace(/\n/g, "<br>") : "<span style='color:#bbb;'>기록된 메모 없음</span>"}
          </td>
        </tr>
      `;
    });

    htmlBuffer += `
        </tbody>
      </table>
      </div>
    `;
  });

  // Add General Notes
  if (plannerState.generalNotes.trim()) {
    htmlBuffer += `
      <div class="print-memo-area">
        <h3>준비물 및 전체 일정 종합 메모</h3>
        <p style="white-space: pre-wrap; font-size: 12px; line-height: 1.5;">${plannerState.generalNotes}</p>
      </div>
    `;
  }

  printContent.innerHTML = htmlBuffer;

  // Open system printer dialog
  window.print();
}
