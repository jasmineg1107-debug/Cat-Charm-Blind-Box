const starterCoins = 900;
const charmsPerBox = 3;
const stateVersion = 2;
const legacyStateKey = "catCharmBlindBoxState";
const accountsKey = "catCharmBlindBoxAccounts";
const accountStatePrefix = "catCharmBlindBoxState:";
const spinCooldownMs = 60 * 60 * 1000;
const lockedImage =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

function catPhoto(lock) {
  const fixedCatPhotos = {
    201: "https://cdn2.thecatapi.com/images/2ca.jpg",
    202: "https://cdn2.thecatapi.com/images/7-1CtKMRr.jpg",
    203: "https://cdn2.thecatapi.com/images/6lc.jpg",
    204: "https://cdn2.thecatapi.com/images/EZRMwvax_.jpg",
    205: "https://cdn2.thecatapi.com/images/3rK7HGo7r.jpg",
    206: "https://cdn2.thecatapi.com/images/b4paC3RGM.jpg",
    207: "assets/hearth-hazel-snow.png",
    301: "https://25.media.tumblr.com/tumblr_lx34278BUg1qi23vmo1_250.jpg",
    302: "https://24.media.tumblr.com/tumblr_m4rqezkwrT1qkk65ko1_250.jpg",
    303: "https://cdn2.thecatapi.com/images/VQ_DGs4R8.jpg",
    304: "https://27.media.tumblr.com/tumblr_m2y7is5sjr1r1rxd0o1_250.jpg",
    305: "https://cdn2.thecatapi.com/images/edn.jpg",
    306: "https://cdn2.thecatapi.com/images/abg.jpg",
    307: "https://cdn2.thecatapi.com/images/xNuSF5YWY.jpg",
    401: "https://24.media.tumblr.com/tumblr_m2c435th4p1qhsuv2o1_250.jpg",
    402: "https://cdn2.thecatapi.com/images/4G_bcp35K.jpg",
    403: "https://cdn2.thecatapi.com/images/e3d.jpg",
    404: "https://cdn2.thecatapi.com/images/h3ima-Zx3.jpg",
    405: "https://cdn2.thecatapi.com/images/BB18hZT2z.jpg",
    406: "https://cdn2.thecatapi.com/images/-ATvkFxvA.jpg",
    407: "https://cdn2.thecatapi.com/images/dk1.jpg"
  };
  return fixedCatPhotos[lock];
}

const packs = [
  {
    id: "cozy",
    name: "Cozy Cafe Pack",
    tagline: "Sleepy window cats and warm little loaf charms.",
    cost: 100,
    accent: "#3a907c",
    cats: [
      {
        id: "sunbeam-tabby",
        name: "Sunbeam Tabby",
        theme: "Morning nap charm",
        rarity: "Common",
        weight: 25,
        image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "window-whisker",
        name: "Window Whisker",
        theme: "Daydream keychain",
        rarity: "Common",
        weight: 25,
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "garden-marmalade",
        name: "Garden Marmalade",
        theme: "Tiny explorer charm",
        rarity: "Uncommon",
        weight: 14,
        image: "https://images.unsplash.com/photo-1494256997604-768d1f608cac?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "tuxedo-button",
        name: "Tuxedo Button",
        theme: "Formal paws charm",
        rarity: "Uncommon",
        weight: 14,
        image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "bluebell-gaze",
        name: "Bluebell Gaze",
        theme: "Bright eyes charm",
        rarity: "Rare",
        weight: 7,
        image: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "snowdrop-fluff",
        name: "Snowdrop Fluff",
        theme: "Cloud-soft keychain",
        rarity: "Rare",
        weight: 7,
        image: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "velvet-moon",
        name: "Velvet Moon",
        theme: "Midnight charm",
        rarity: "Epic",
        weight: 6,
        image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "biscuit-purr",
        name: "Biscuit Purr",
        theme: "Bakery counter charm",
        rarity: "Common",
        weight: 25,
        image: catPhoto(201)
      },
      {
        id: "cocoa-loaf",
        name: "Cocoa Loaf",
        theme: "Warm mug charm",
        rarity: "Common",
        weight: 25,
        image: catPhoto(202)
      },
      {
        id: "honey-mug",
        name: "Honey Mug",
        theme: "Sweet table charm",
        rarity: "Common",
        weight: 25,
        image: catPhoto(203)
      },
      {
        id: "cardigan-clover",
        name: "Cardigan Clover",
        theme: "Cozy sweater charm",
        rarity: "Uncommon",
        weight: 14,
        image: catPhoto(204)
      },
      {
        id: "espresso-blink",
        name: "Espresso Blink",
        theme: "Tiny caffeine charm",
        rarity: "Uncommon",
        weight: 14,
        image: catPhoto(205)
      },
      {
        id: "porcelain-paws",
        name: "Porcelain Paws",
        theme: "Teacup shelf charm",
        rarity: "Rare",
        weight: 7,
        image: catPhoto(206)
      },
      {
        id: "hearth-hazel",
        name: "Hearth Hazel",
        theme: "Firelight charm",
        rarity: "Epic",
        weight: 6,
        image: catPhoto(207)
      },
      {
        id: "crown-bean",
        name: "Crown Bean",
        theme: "Secret chase charm",
        rarity: "Legendary",
        weight: 2,
        image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=900&q=85"
      }
    ]
  },
  {
    id: "city",
    name: "City Strays Pack",
    tagline: "Street-smart cats, stoop sitters, and neon-night charms.",
    cost: 120,
    accent: "#2878b8",
    cats: [
      {
        id: "stoop-stripe",
        name: "Stoop Stripe",
        theme: "Brownstone buddy charm",
        rarity: "Common",
        weight: 25,
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "market-miso",
        name: "Market Miso",
        theme: "Snack-stall charm",
        rarity: "Common",
        weight: 25,
        image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "alley-pepper",
        name: "Alley Pepper",
        theme: "Night patrol charm",
        rarity: "Uncommon",
        weight: 14,
        image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "metro-mochi",
        name: "Metro Mochi",
        theme: "Commuter charm",
        rarity: "Uncommon",
        weight: 14,
        image: "https://images.unsplash.com/photo-1548802673-380ab8ebc7b7?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "lantern-leo",
        name: "Lantern Leo",
        theme: "Festival lights charm",
        rarity: "Rare",
        weight: 7,
        image: "https://images.unsplash.com/photo-1561948955-570b270e7c36?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "crosswalk-cocoa",
        name: "Crosswalk Cocoa",
        theme: "Lucky crossing charm",
        rarity: "Rare",
        weight: 7,
        image: "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "rooftop-onyx",
        name: "Rooftop Onyx",
        theme: "Skyline charm",
        rarity: "Epic",
        weight: 6,
        image: "https://images.unsplash.com/photo-1536589961747-e239b2abbec2?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "stoop-socks",
        name: "Stoop Socks",
        theme: "Front-step charm",
        rarity: "Common",
        weight: 25,
        image: catPhoto(301)
      },
      {
        id: "deli-pickle",
        name: "Deli Pickle",
        theme: "Corner-shop charm",
        rarity: "Common",
        weight: 25,
        image: catPhoto(302)
      },
      {
        id: "signal-sable",
        name: "Signal Sable",
        theme: "Crosswalk light charm",
        rarity: "Common",
        weight: 25,
        image: catPhoto(303)
      },
      {
        id: "taxi-taffy",
        name: "Taxi Taffy",
        theme: "Yellow cab charm",
        rarity: "Uncommon",
        weight: 14,
        image: catPhoto(304)
      },
      {
        id: "brick-basil",
        name: "Brick Basil",
        theme: "Wall-top charm",
        rarity: "Uncommon",
        weight: 14,
        image: catPhoto(305)
      },
      {
        id: "fire-escape-finch",
        name: "Fire Escape Finch",
        theme: "Balcony lookout charm",
        rarity: "Rare",
        weight: 7,
        image: catPhoto(306)
      },
      {
        id: "midnight-meter",
        name: "Midnight Meter",
        theme: "After-hours charm",
        rarity: "Epic",
        weight: 6,
        image: catPhoto(307)
      },
      {
        id: "neon-nova",
        name: "Neon Nova",
        theme: "Secret city chase",
        rarity: "Legendary",
        weight: 2,
        image: "https://images.unsplash.com/photo-1570824104453-508955ab713e?auto=format&fit=crop&w=900&q=85"
      }
    ]
  },
  {
    id: "royal",
    name: "Royal Fluff Pack",
    tagline: "Fancy floofs, portrait poses, and crown-worthy charms.",
    cost: 140,
    accent: "#8654bd",
    cats: [
      {
        id: "parlor-puff",
        name: "Parlor Puff",
        theme: "Velvet chair charm",
        rarity: "Common",
        weight: 25,
        image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "duchess-dot",
        name: "Duchess Dot",
        theme: "Polka bow charm",
        rarity: "Common",
        weight: 25,
        image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "silk-saffron",
        name: "Silk Saffron",
        theme: "Golden cushion charm",
        rarity: "Uncommon",
        weight: 14,
        image: "https://images.unsplash.com/photo-1571566882372-1598d88abd90?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "countess-cloud",
        name: "Countess Cloud",
        theme: "Powder room charm",
        rarity: "Uncommon",
        weight: 14,
        image: "https://images.unsplash.com/photo-1574231164645-d6f0e8553590?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "opal-prince",
        name: "Opal Prince",
        theme: "Pearl collar charm",
        rarity: "Rare",
        weight: 7,
        image: "https://images.unsplash.com/photo-1583795128727-6ec3642408f8?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "marble-majesty",
        name: "Marble Majesty",
        theme: "Palace window charm",
        rarity: "Rare",
        weight: 7,
        image: "https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "velour-violet",
        name: "Velour Violet",
        theme: "Throne room charm",
        rarity: "Epic",
        weight: 6,
        image: "https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: "ribbon-rose",
        name: "Ribbon Rose",
        theme: "Gift bow charm",
        rarity: "Common",
        weight: 25,
        image: catPhoto(401)
      },
      {
        id: "lace-latte",
        name: "Lace Latte",
        theme: "Cream ruffle charm",
        rarity: "Common",
        weight: 25,
        image: catPhoto(402)
      },
      {
        id: "pearl-pebble",
        name: "Pearl Pebble",
        theme: "Vanity table charm",
        rarity: "Common",
        weight: 25,
        image: catPhoto(403)
      },
      {
        id: "baron-biscotti",
        name: "Baron Biscotti",
        theme: "Tea service charm",
        rarity: "Uncommon",
        weight: 14,
        image: catPhoto(404)
      },
      {
        id: "tulle-tango",
        name: "Tulle Tango",
        theme: "Ballroom charm",
        rarity: "Uncommon",
        weight: 14,
        image: catPhoto(405)
      },
      {
        id: "scepter-snow",
        name: "Scepter Snow",
        theme: "Royal wave charm",
        rarity: "Rare",
        weight: 7,
        image: catPhoto(406)
      },
      {
        id: "gilded-glimmer",
        name: "Gilded Glimmer",
        theme: "Gold frame charm",
        rarity: "Epic",
        weight: 6,
        image: catPhoto(407)
      },
      {
        id: "empress-aurora",
        name: "Empress Aurora",
        theme: "Secret crown chase",
        rarity: "Legendary",
        weight: 2,
        image: "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?auto=format&fit=crop&w=900&q=85"
      }
    ]
  }
];

const rarityClass = {
  Common: "common",
  Uncommon: "uncommon",
  Rare: "rare",
  Epic: "epic",
  Legendary: "legendary"
};

const rarityRank = {
  Common: 1,
  Uncommon: 2,
  Rare: 3,
  Epic: 4,
  Legendary: 5
};

const rarityOrder = ["Common", "Uncommon", "Rare", "Epic", "Legendary"];

const sellValues = {
  Common: 20,
  Uncommon: 35,
  Rare: 75,
  Epic: 140,
  Legendary: 300
};

const allCats = packs.flatMap(pack => pack.cats.map(cat => ({ ...cat, packId: pack.id })));

let accountData = {
  activeId: "",
  accounts: []
};

function accountStateKey(accountId) {
  return `${accountStatePrefix}${accountId}`;
}

function defaultState() {
  return {
    version: stateVersion,
    coins: starterCoins,
    pulls: {},
    lastDaily: "",
    lastSpin: 0,
    freeBoxes: 0,
    wheelRotation: 0,
    activePack: packs[0].id
  };
}

let state = defaultState();

const els = {
  accountSelect: document.querySelector("#accountSelect"),
  accountName: document.querySelector("#accountNameInput"),
  createAccount: document.querySelector("#createAccountBtn"),
  deleteAccount: document.querySelector("#deleteAccountBtn"),
  coins: document.querySelector("#coinCount"),
  boxStage: document.querySelector("#boxStage"),
  openBox: document.querySelector("#openBoxBtn"),
  buyBox: document.querySelector("#buyBoxBtn"),
  reset: document.querySelector("#resetBtn"),
  status: document.querySelector("#statusLine"),
  emptyResult: document.querySelector("#emptyResult"),
  resultCard: document.querySelector("#resultCard"),
  resultBundle: document.querySelector("#resultBundle"),
  resultName: document.querySelector("#resultName"),
  resultTheme: document.querySelector("#resultTheme"),
  resultRarity: document.querySelector("#resultRarity"),
  pullNote: document.querySelector("#pullNote"),
  dailyBtn: document.querySelector("#dailyBtn"),
  dailyBadge: document.querySelector("#dailyBadge"),
  spinBtn: document.querySelector("#spinBtn"),
  spinBadge: document.querySelector("#spinBadge"),
  wheel: document.querySelector("#wheel"),
  packGrid: document.querySelector("#packGrid"),
  packSummary: document.querySelector("#packSummary"),
  collection: document.querySelector("#collectionGrid"),
  progress: document.querySelector("#collectionProgress"),
  template: document.querySelector("#collectionTemplate"),
  catModal: document.querySelector("#catModal"),
  catModalClose: document.querySelector("#catModalClose"),
  catModalImage: document.querySelector("#catModalImage"),
  catModalPack: document.querySelector("#catModalPack"),
  catModalName: document.querySelector("#catModalName"),
  catModalRarity: document.querySelector("#catModalRarity"),
  catModalIntro: document.querySelector("#catModalIntro"),
  catModalOwned: document.querySelector("#catModalOwned")
};

function newAccountId() {
  return `player-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function cleanAccountName(name) {
  return name.trim().replace(/\s+/g, " ").slice(0, 18);
}

function saveAccounts() {
  localStorage.setItem(accountsKey, JSON.stringify(accountData));
}

function createAccount(name, savedState = null) {
  const account = {
    id: newAccountId(),
    name: cleanAccountName(name) || `Player ${accountData.accounts.length + 1}`
  };
  accountData.accounts.push(account);
  accountData.activeId = account.id;
  localStorage.setItem(accountStateKey(account.id), JSON.stringify(savedState || defaultState()));
  saveAccounts();
  return account;
}

function loadAccounts() {
  const savedAccounts = localStorage.getItem(accountsKey);
  if (savedAccounts) {
    try {
      const parsed = JSON.parse(savedAccounts);
      if (Array.isArray(parsed.accounts) && parsed.accounts.length) {
        accountData = {
          activeId: parsed.activeId || parsed.accounts[0].id,
          accounts: parsed.accounts
            .filter(account => account && account.id && account.name)
            .map(account => ({ id: account.id, name: cleanAccountName(account.name) || "Player" }))
        };
      }
    } catch {
      localStorage.removeItem(accountsKey);
    }
  }

  if (!accountData.accounts.length) {
    let legacyState = null;
    const legacySaved = localStorage.getItem(legacyStateKey);
    if (legacySaved) {
      try {
        legacyState = JSON.parse(legacySaved);
      } catch {
        legacyState = null;
      }
    }
    createAccount("Player 1", legacyState);
  }

  if (!accountData.accounts.some(account => account.id === accountData.activeId)) {
    accountData.activeId = accountData.accounts[0].id;
  }
  saveAccounts();
}

function loadState() {
  const saved = localStorage.getItem(accountStateKey(accountData.activeId));
  if (!saved) return;
  try {
    const parsed = JSON.parse(saved);
    const savedVersion = parsed.version || 1;
    state = { ...defaultState(), ...parsed };
    if (!packs.some(pack => pack.id === state.activePack)) state.activePack = packs[0].id;
    if (savedVersion < stateVersion) {
      state.coins += starterCoins - 250;
      state.version = stateVersion;
      saveState();
    }
  } catch {
    localStorage.removeItem(accountStateKey(accountData.activeId));
    state = defaultState();
  }
}

function saveState() {
  localStorage.setItem(accountStateKey(accountData.activeId), JSON.stringify(state));
}

function todayKey() {
  return new Date().toLocaleDateString("en-CA");
}

function activePack() {
  return packs.find(pack => pack.id === state.activePack) || packs[0];
}

function findCat(catId) {
  return allCats.find(cat => cat.id === catId);
}

function packForCat(cat) {
  return packs.find(pack => pack.id === cat.packId);
}

function catIntro(cat) {
  const pack = packForCat(cat);
  const packStories = {
    cozy: `${cat.name} is a cafe regular who knows the warmest windowsill and the exact sound of a treat bag opening.`,
    city: `${cat.name} patrols the city with tiny confident steps, collecting sidewalk sunbeams and secret snack spots.`,
    royal: `${cat.name} carries themself like palace royalty, graciously accepting admiration from every room they enter.`
  };
  const rarityStories = {
    Common: "This charm is easy to love and perfect for filling out a happy keychain bunch.",
    Uncommon: "This charm has a little extra personality, the kind collectors notice right away.",
    Rare: "This charm is harder to find and feels like a lucky pull when it appears.",
    Epic: "This charm is a standout treasure with big main-character energy.",
    Legendary: "This secret chase charm is the kind of pull everyone hopes to see."
  };
  return `${packStories[cat.packId] || `${cat.name} is ready for a tiny adventure.`} ${cat.theme}. ${rarityStories[cat.rarity]} Found in the ${pack.name}.`;
}

function chooseWeighted(pool) {
  const total = pool.reduce((sum, cat) => sum + cat.weight, 0);
  let roll = Math.random() * total;
  for (const cat of pool) {
    roll -= cat.weight;
    if (roll <= 0) return cat;
  }
  return pool[pool.length - 1];
}

function openBox(options = {}) {
  const pack = activePack();
  const forceRarePlus = options.forceRarePlus || false;
  const prizeBox = options.prizeBox || false;
  const canUseFreeBox = state.freeBoxes > 0;

  if (!prizeBox && !canUseFreeBox && state.coins < pack.cost) {
    els.status.textContent = `Not enough coins for ${pack.name}. Sell duplicates, claim daily, or try the lucky spin.`;
    return;
  }

  if (prizeBox) {
    els.status.textContent = "Prize bundle unlocked. Opening...";
  } else if (canUseFreeBox) {
    state.freeBoxes -= 1;
    els.status.textContent = "Free bundle used. Opening...";
  } else {
    state.coins -= pack.cost;
    els.status.textContent = `${pack.name} purchased. Opening...`;
  }

  const packCats = allCats.filter(cat => cat.packId === pack.id);
  const pool = forceRarePlus ? packCats.filter(cat => rarityRank[cat.rarity] >= 3) : packCats;
  const pulls = Array.from({ length: charmsPerBox }, () => {
    const cat = chooseWeighted(pool);
    const ownedBefore = state.pulls[cat.id] || 0;
    state.pulls[cat.id] = ownedBefore + 1;
    return { ...cat, isDuplicate: ownedBefore > 0, ownedAfter: state.pulls[cat.id] };
  });

  saveState();
  els.boxStage.classList.remove("opening");
  void els.boxStage.offsetWidth;
  els.boxStage.classList.add("opening");

  window.setTimeout(() => {
    renderResult(pulls, pack);
    render();
  }, 720);
}

function renderResult(pulls, pack) {
  const best = pulls.reduce((winner, cat) =>
    rarityRank[cat.rarity] > rarityRank[winner.rarity] ? cat : winner
  );
  const duplicateCount = pulls.filter(cat => cat.isDuplicate).length;
  const rarityList = pulls.map(cat => cat.rarity).join(", ");

  els.emptyResult.classList.add("hidden");
  els.resultCard.classList.remove("hidden");
  els.resultBundle.innerHTML = "";
  els.resultName.textContent = `${pack.name} Opened`;
  els.resultTheme.textContent = `${charmsPerBox} charms revealed`;
  els.resultRarity.textContent = best.rarity;
  els.resultRarity.className = `rarity-pill ${rarityClass[best.rarity]}`;
  els.pullNote.textContent =
    `${rarityList}. ${duplicateCount} duplicate${duplicateCount === 1 ? "" : "s"} in this box.`;

  pulls.forEach(cat => {
    const card = document.createElement("article");
    card.className = "bundle-charm";
    card.innerHTML = `
      <img src="${cat.image}" alt="${cat.name}, a real cat photo keychain charm">
      <div>
        <h3>${cat.name}</h3>
        <p>${cat.theme}${cat.isDuplicate ? ` - duplicate x${cat.ownedAfter - 1}` : " - new"}</p>
        <span class="${rarityClass[cat.rarity]}">${cat.rarity}</span>
      </div>
    `;
    els.resultBundle.append(card);
  });
  els.status.textContent = `${pack.name}: best pull was ${best.name} (${best.rarity}).`;
}

function claimDaily() {
  if (state.lastDaily === todayKey()) return;
  state.lastDaily = todayKey();
  state.coins += 300;
  saveState();
  els.status.textContent = "Daily reward claimed: +300 coins.";
  render();
}

function spinWheel() {
  const now = Date.now();
  if (now - state.lastSpin < spinCooldownMs) return;

  const prizes = [
    { label: "+400 coins", segment: 0, action: () => { state.coins += 400; } },
    { label: "+550 coins", segment: 1, action: () => { state.coins += 550; } },
    { label: "1 free bundle", segment: 2, action: () => { state.freeBoxes += 1; } },
    { label: "+700 coins", segment: 3, action: () => { state.coins += 700; } },
    { label: "+900 coins", segment: 4, action: () => { state.coins += 900; } },
    { label: "Rare+ bundle", segment: 5, action: () => openBox({ forceRarePlus: true, prizeBox: true }) }
  ];

  const prize = prizes[Math.floor(Math.random() * prizes.length)];
  state.lastSpin = now;
  state.wheelRotation += 1440 + (360 - prize.segment * 60 - 30);
  els.wheel.style.transform = `rotate(${state.wheelRotation}deg)`;
  els.spinBtn.disabled = true;
  els.status.textContent = "Lucky spin is rolling...";

  window.setTimeout(() => {
    prize.action();
    saveState();
    if (prize.segment !== 5) {
      els.status.textContent = `Lucky spin prize: ${prize.label}.`;
      render();
    }
  }, 2800);
}

function sellDuplicate(catId) {
  const cat = findCat(catId);
  if (!cat || (state.pulls[cat.id] || 0) <= 1) return;
  state.pulls[cat.id] -= 1;
  state.coins += sellValues[cat.rarity];
  saveState();
  els.status.textContent = `Sold 1 duplicate ${cat.name} for ${sellValues[cat.rarity]} coins.`;
  render();
}

function timeRemaining(ms) {
  const totalMinutes = Math.max(1, Math.ceil(ms / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours <= 0) return `${minutes}m`;
  return `${hours}h ${minutes}m`;
}

function renderPacks() {
  els.packGrid.innerHTML = "";
  packs.forEach(pack => {
    const foundInPack = pack.cats.filter(cat => state.pulls[cat.id]).length;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `pack-card pack-${pack.id}${pack.id === state.activePack ? " active" : ""}`;
    button.style.setProperty("--pack-accent", pack.accent);
    button.dataset.packId = pack.id;
    button.innerHTML = `
      <div>
        <h3>${pack.name}</h3>
        <p>${pack.tagline}</p>
      </div>
      <div class="pack-meta">
        <span>${pack.cost} coins</span>
        <span>${foundInPack}/${pack.cats.length} found</span>
      </div>
    `;
    els.packGrid.append(button);
  });

  const pack = activePack();
  els.packSummary.textContent = `${pack.name}: ${charmsPerBox} charms per box, ${pack.cost} coins.`;
}

function renderAccounts() {
  els.accountSelect.innerHTML = "";
  accountData.accounts.forEach(account => {
    const option = document.createElement("option");
    option.value = account.id;
    option.textContent = account.name;
    option.selected = account.id === accountData.activeId;
    els.accountSelect.append(option);
  });
  els.deleteAccount.disabled = accountData.accounts.length <= 1;
}

function renderCollection() {
  els.collection.innerHTML = "";
  const found = allCats.filter(cat => state.pulls[cat.id]).length;
  els.progress.textContent = `${found} / ${allCats.length} charms found`;

  packs.forEach(pack => {
    const foundInPack = pack.cats.filter(cat => state.pulls[cat.id]).length;
    const packDivider = document.createElement("div");
    packDivider.className = "pack-divider";
    packDivider.innerHTML = `<strong>${pack.name}</strong><span>${foundInPack}/${pack.cats.length} found</span>`;
    els.collection.append(packDivider);

    rarityOrder.forEach(rarityName => {
      const catsInRarity = pack.cats
        .filter(cat => cat.rarity === rarityName)
        .sort((a, b) => a.name.localeCompare(b.name));

      catsInRarity.forEach(cat => {
        const item = els.template.content.firstElementChild.cloneNode(true);
        const owned = state.pulls[cat.id] || 0;
        const duplicates = Math.max(0, owned - 1);
        const img = item.querySelector("img");
        const sellButton = item.querySelector(".sell-btn");

        item.classList.toggle("locked", owned === 0);
        if (owned) {
          item.dataset.catId = cat.id;
          item.tabIndex = 0;
        } else {
          item.removeAttribute("data-cat-id");
          item.removeAttribute("tabindex");
        }
        img.src = owned ? cat.image : lockedImage;
        img.alt = owned ? `${cat.name} cat keychain charm` : "";
        item.querySelector("h3").textContent = owned ? cat.name : "Mystery Charm";
        item.querySelector("p").textContent = owned
          ? `${cat.theme} - owned x${owned} - duplicates x${duplicates}`
          : "Open boxes to discover";

        const rarity = item.querySelector("span");
        rarity.textContent = cat.rarity;
        rarity.className = rarityClass[cat.rarity];

        sellButton.dataset.catId = cat.id;
        sellButton.disabled = duplicates <= 0;
        sellButton.textContent = duplicates > 0
          ? `Sell duplicate +${sellValues[cat.rarity]}`
          : "No duplicate to sell";

        els.collection.append(item);
      });
    });
  });
}

function renderPackTheme(pack) {
  const opening = els.boxStage.classList.contains("opening");
  els.boxStage.className = `box-stage pack-${pack.id}${opening ? " opening" : ""}`;
  els.openBox.className = `blind-box pack-${pack.id}`;
  const stageRect = els.boxStage.getBoundingClientRect();
  const boxRect = els.openBox.getBoundingClientRect();
  els.openBox.style.setProperty("--grid-x", `${stageRect.left - boxRect.left}px`);
  els.openBox.style.setProperty("--grid-y", `${stageRect.top - boxRect.top}px`);
}

function render() {
  const pack = activePack();
  renderAccounts();
  renderPackTheme(pack);
  els.coins.textContent = state.coins;
  els.buyBox.textContent = state.freeBoxes > 0
    ? `Open free bundle (${state.freeBoxes})`
    : `Open ${charmsPerBox} charms - ${pack.cost}`;

  const dailyReady = state.lastDaily !== todayKey();
  els.dailyBtn.disabled = !dailyReady;
  els.dailyBtn.textContent = dailyReady ? "Claim reward" : "Claimed today";
  els.dailyBadge.textContent = dailyReady ? "Ready" : "Done";

  const spinLeft = spinCooldownMs - (Date.now() - state.lastSpin);
  const spinReady = spinLeft <= 0;
  els.spinBtn.disabled = !spinReady;
  els.spinBtn.textContent = spinReady ? "Spin" : `Wait ${timeRemaining(spinLeft)}`;
  els.spinBadge.textContent = spinReady ? "Ready" : "Cooling";
  els.wheel.style.transform = `rotate(${state.wheelRotation}deg)`;

  renderPacks();
  renderCollection();
}

function openCatModal(catId) {
  const cat = findCat(catId);
  const owned = cat ? state.pulls[cat.id] || 0 : 0;
  if (!cat || owned <= 0) return;

  const pack = packForCat(cat);
  const duplicates = Math.max(0, owned - 1);
  els.catModalImage.src = cat.image;
  els.catModalImage.alt = `${cat.name} cat keychain charm`;
  els.catModalPack.textContent = pack.name;
  els.catModalName.textContent = cat.name;
  els.catModalRarity.textContent = cat.rarity;
  els.catModalRarity.className = `rarity-pill ${rarityClass[cat.rarity]}`;
  els.catModalIntro.textContent = catIntro(cat);
  els.catModalOwned.textContent = `Owned x${owned} - duplicates x${duplicates} - sell value ${sellValues[cat.rarity]} coins`;
  els.catModal.classList.remove("hidden");
  els.catModalClose.focus();
}

function closeCatModal() {
  els.catModal.classList.add("hidden");
}

function resetGame() {
  state = defaultState();
  saveState();
  els.emptyResult.classList.remove("hidden");
  els.resultCard.classList.add("hidden");
  els.status.textContent = "Progress reset. Fresh packs are ready.";
  render();
}

function switchAccount(accountId) {
  if (!accountData.accounts.some(account => account.id === accountId)) return;
  accountData.activeId = accountId;
  saveAccounts();
  state = defaultState();
  loadState();
  els.emptyResult.classList.remove("hidden");
  els.resultCard.classList.add("hidden");
  els.status.textContent = `${accountData.accounts.find(account => account.id === accountId).name} is playing now.`;
  render();
}

function addAccount() {
  const account = createAccount(els.accountName.value);
  els.accountName.value = "";
  state = defaultState();
  loadState();
  els.emptyResult.classList.remove("hidden");
  els.resultCard.classList.add("hidden");
  els.status.textContent = `${account.name} created. Fresh packs are ready.`;
  render();
}

function deleteCurrentAccount() {
  if (accountData.accounts.length <= 1) return;
  const account = accountData.accounts.find(item => item.id === accountData.activeId);
  localStorage.removeItem(accountStateKey(accountData.activeId));
  accountData.accounts = accountData.accounts.filter(item => item.id !== accountData.activeId);
  accountData.activeId = accountData.accounts[0].id;
  saveAccounts();
  state = defaultState();
  loadState();
  els.emptyResult.classList.remove("hidden");
  els.resultCard.classList.add("hidden");
  els.status.textContent = `${account.name} was deleted. ${accountData.accounts[0].name} is playing now.`;
  render();
}

loadAccounts();
loadState();
els.accountSelect.addEventListener("change", event => switchAccount(event.target.value));
els.createAccount.addEventListener("click", addAccount);
els.accountName.addEventListener("keydown", event => {
  if (event.key === "Enter") addAccount();
});
els.deleteAccount.addEventListener("click", deleteCurrentAccount);
els.openBox.addEventListener("click", () => openBox());
els.buyBox.addEventListener("click", () => openBox());
els.dailyBtn.addEventListener("click", claimDaily);
els.spinBtn.addEventListener("click", spinWheel);
els.reset.addEventListener("click", resetGame);
els.packGrid.addEventListener("click", event => {
  const packButton = event.target.closest(".pack-card");
  if (!packButton) return;
  state.activePack = packButton.dataset.packId;
  saveState();
  els.status.textContent = `${activePack().name} selected.`;
  render();
});
els.collection.addEventListener("click", event => {
  const sellButton = event.target.closest(".sell-btn");
  if (sellButton) {
    sellDuplicate(sellButton.dataset.catId);
    return;
  }

  const charm = event.target.closest(".mini-charm:not(.locked)");
  if (charm) openCatModal(charm.dataset.catId);
});
els.collection.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const charm = event.target.closest(".mini-charm:not(.locked)");
  if (!charm || event.target.closest(".sell-btn")) return;
  event.preventDefault();
  openCatModal(charm.dataset.catId);
});
els.catModalClose.addEventListener("click", closeCatModal);
els.catModal.addEventListener("click", event => {
  if (event.target === els.catModal) closeCatModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !els.catModal.classList.contains("hidden")) closeCatModal();
});
render();
