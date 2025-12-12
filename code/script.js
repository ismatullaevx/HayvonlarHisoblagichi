// Boshlang'ich ma'lumotlar
const initialAnimals = {
    mol: { name: "Mol", katta: 0, kichik: 0, priceKatta: 10000, priceKichik: 8000 },
    quy: { name: "Qo‘y", katta: 0, kichik: 0, priceKatta: 10000, priceKichik: 6000 },
    echki: { name: "Echki", katta: 0, kichik: 0, priceKatta: 10000, priceKichik: 5000 },
    ot: { name: "Ot", katta: 0, kichik: 0, priceKatta: 10000, priceKichik: 8000 },
};

let animals;
const prices = [10000, 15000, 20000, 25000, 30000, 35000, 40000]; // Narx variantlari

// --- LocalStorage funksiyalari ---

function saveDataToLocalStorage() {
    localStorage.setItem('animalsData', JSON.stringify(animals));
}

function loadDataFromLocalStorage() {
    const savedData = localStorage.getItem('animalsData');
    if (savedData) {
        animals = JSON.parse(savedData);

        // Yangi turdagi hayvonlar qo'shilgan bo'lsa, ularni tiklash
        for (let key in initialAnimals) {
            if (!animals.hasOwnProperty(key)) {
                animals[key] = initialAnimals[key];
            }
        }
    } else {
        animals = { ...initialAnimals };
    }
}

// --- Asosiy funksiyalar ---

function renderAnimals() {
    const container = document.getElementById("animals");
    container.innerHTML = "";
    for (let key in animals) {
        const a = animals[key];
        const div = document.createElement("div");
        div.className = "box";

        // Narx tanlash elementlarini yaratish uchun yordamchi funksiya
        const getPriceSelect = (type, currentPrice) => prices.map(p =>
            `<option value="${p}" ${p === currentPrice ? "selected" : ""}>${p.toLocaleString()} so‘m</option>`
        ).join("");

        div.innerHTML = `
            <h2>${a.name}</h2>
            <div class="row">
                <span>Katta:</span>
                <div style="display:flex; align-items:center; gap:8px;">
                    <button class="btn btn-minus" onclick="changeCount('${key}','katta',-1)">-</button>
                    <span id="${key}Katta">${a.katta}</span>
                    <button class="btn btn-plus" onclick="changeCount('${key}','katta',1)">+</button>
                </div>
                <label style="margin-left:12px;">
                    Narx:
                    <select onchange="setPrice('${key}','katta',this.value)">
                        ${getPriceSelect('katta', a.priceKatta)}
                    </select>
                </label>
            </div>
            <p>Katta jami: <b id="${key}KattaTotal">${(a.katta * a.priceKatta).toLocaleString()}</b> so‘m</p>
            
            <div class="row">
                <span>Kichik:</span>
                <div style="display:flex; align-items:center; gap:8px;">
                    <button class="btn btn-minus" onclick="changeCount('${key}','kichik',-1)">-</button>
                    <span id="${key}Kichik">${a.kichik}</span>
                    <button class="btn btn-plus" onclick="changeCount('${key}','kichik',1)">+</button>
                </div>
                <label style="margin-left:12px;">
                    Narx:
                    <select onchange="setPrice('${key}','kichik',this.value)">
                        ${getPriceSelect('kichik', a.priceKichik)}
                    </select>
                </label>
            </div>
            <p>Kichik jami: <b id="${key}KichikTotal">${(a.kichik * a.priceKichik).toLocaleString()}</b> so‘m</p>
            <p>Umumiy: <b id="${key}Total">${((a.katta * a.priceKatta) + (a.kichik * a.priceKichik)).toLocaleString()}</b> so‘m</p>
        `;
        container.appendChild(div);
    }
    updateSummary();
}

function changeCount(key, type, val) {
    animals[key][type] = Math.max(0, animals[key][type] + val);
    // Dinamik ID yaratish: 'katta' -> 'Katta', 'kichik' -> 'Kichik'
    const idSuffix = type.charAt(0).toUpperCase() + type.slice(1);
    document.getElementById(key + idSuffix).innerText = animals[key][type];

    updateSummary();
    saveDataToLocalStorage();
}

function setPrice(key, type, price) {
    const idSuffix = "price" + type.charAt(0).toUpperCase() + type.slice(1);
    animals[key][idSuffix] = parseInt(price, 10);

    updateSummary();
    saveDataToLocalStorage();
}

function updateSummary() {
    let totalAnimals = 0, totalPrice = 0;
    const countsList = document.getElementById("countsList");
    const valueList = document.getElementById("valueList");
    countsList.innerHTML = "";
    valueList.innerHTML = "";

    for (let key in animals) {
        const a = animals[key];
        const kattaTotal = a.katta * a.priceKatta;
        const kichikTotal = a.kichik * a.priceKichik;
        const totalForType = kattaTotal + kichikTotal;
        const countForType = a.katta + a.kichik;

        // Har bir hayvon blokidagi summalarni yangilash
        document.getElementById(key + "KattaTotal").innerText = kattaTotal.toLocaleString();
        document.getElementById(key + "KichikTotal").innerText = kichikTotal.toLocaleString();
        document.getElementById(key + "Total").innerText = totalForType.toLocaleString();

        totalAnimals += countForType;
        totalPrice += totalForType;

        // Hisobot kartochkalari (soni)
        countsList.innerHTML += `
            <div class="count-card">
                <div class="muted">${a.name} — Katta</div>
                <div style="font-weight:700; font-size:18px;">${a.katta}</div>
            </div>
            <div class="count-card">
                <div class="muted">${a.name} — Kichik</div>
                <div style="font-weight:700; font-size:18px;">${a.kichik}</div>
            </div>
        `;

        // Hisobot kartochkalari (narxi)
        valueList.innerHTML += `
            <div class="count-card">
                <div class="muted">${a.name} — Jami (so‘m)</div>
                <div style="font-weight:700; font-size:16px;">${totalForType.toLocaleString()}</div>
                <div class="muted" style="font-size:13px;">(${countForType} dona)</div>
            </div>
        `;
    }

    document.getElementById("totalAnimals").innerText = totalAnimals;
    document.getElementById("totalPrice").innerText = totalPrice.toLocaleString();
}

// --- Ilova ishga tushirilishi ---
loadDataFromLocalStorage();
renderAnimals();