// Game variables
let coins = 0n; // Using BigInt for large numbers
let coinsPerSecond = 0n;
let clickPower = 1n;
let totalClicks = 0n;
let totalCoinsEarned = 0n;

// Buildings
let miners = 0n;
let bigMiners = 0n;
let superMiners = 0n;
let megaMiners = 0n;
let ultraMiners = 0n;
let quantumMiners = 0n;
let cosmicDrones = 0n;
let dysonSpheres = 0n;
let realityEngines = 0n;

// Upgrades
let clickUpgrades = 0n;
let efficiencyUpgrades = 0n;
let criticalClicks = 0n;
let incomeMultipliers = 0n;
let minerGuilds = 0n;
let goldenClicks = 0n;

// Prestige
let multiplier = 1.0;
let prestigePoints = 0n;

// Costs (Initial)
let clickUpgradeCost = 10n;
let minerCost = 100n;
let bigMinerCost = 350n;
let superMinerCost = 1000n;
let efficiencyUpgradeCost = 5000n;
let criticalClickCost = 10000n;
let megaMinerCost = 50000n;
let minerGuildCost = 50000n;
let incomeMultiplierCost = 100000n;
let ultraMinerCost = 500000n;
let goldenClicksCost = 1000000n;
let quantumMinerCost = 5000000n;
let cosmicDroneCost = 50000000n;
let dysonSphereCost = 5000000000n;
let realityEngineCost = 1000000000000n;

// DOM elements
const coinsDisplay = document.getElementById('coins');
const cpsDisplay = document.getElementById('cps');
const clickButton = document.getElementById('clickButton');
const prestigeButton = document.getElementById('prestigeButton');
const saveButton = document.getElementById('saveButton');
const loadButton = document.getElementById('loadButton');

// Building Buttons
const buyMinerButton = document.getElementById('buyMiner');
const buyBigMinerButton = document.getElementById('buyBigMiner');
const buySuperMinerButton = document.getElementById('buySuperMiner');
const buyMegaMinerButton = document.getElementById('buyMegaMiner');
const buyUltraMinerButton = document.getElementById('buyUltraMiner');
const buyQuantumMinerButton = document.getElementById('buyQuantumMiner');
const buyCosmicDroneButton = document.getElementById('buyCosmicDrone');
const buyDysonSphereButton = document.getElementById('buyDysonSphere');
const buyRealityEngineButton = document.getElementById('buyRealityEngine');

// Upgrade Buttons
const buyClickUpgradeButton = document.getElementById('buyClickUpgrade');
const buyEfficiencyUpgradeButton = document.getElementById('buyEfficiencyUpgrade');
const buyCriticalClickButton = document.getElementById('buyCriticalClick');
const buyIncomeMultiplierButton = document.getElementById('buyIncomeMultiplier');
const buyMinerGuildButton = document.getElementById('buyMinerGuild');
const buyGoldenClicksButton = document.getElementById('buyGoldenClicks');

// Bulk Buy
let buyAmount = 1; // 1, 5, 10, 100, or "max"

// Configuration
// factor: base scaling factor (1.1 means 10% increase)
// display: id of the cost element
const upgradeData = {
    clickUpgrade: { factor: 1.2, id: 'clickUpgradeCost' },
    miner: { factor: 1.1, id: 'minerCost' },
    bigMiner: { factor: 1.1, id: 'bigMinerCost' },
    superMiner: { factor: 1.1, id: 'superMinerCost' },
    efficiencyUpgrade: { factor: 1.5, id: 'efficiencyUpgradeCost' },
    criticalClick: { factor: 2.0, id: 'criticalClickCost' },
    megaMiner: { factor: 1.1, id: 'megaMinerCost' },
    incomeMultiplier: { factor: 2.5, id: 'incomeMultiplierCost' },
    ultraMiner: { factor: 1.1, id: 'ultraMinerCost' },
    quantumMiner: { factor: 1.1, id: 'quantumMinerCost' },
    minerGuild: { factor: 5.0, id: 'minerGuildCost' },
    goldenClicks: { factor: 10.0, id: 'goldenClicksCost' },
    cosmicDrone: { factor: 1.1, id: 'cosmicDroneCost' },
    dysonSphere: { factor: 1.1, id: 'dysonSphereCost' },
    realityEngine: { factor: 1.1, id: 'realityEngineCost' }
};

// DOM elements
const buyAmtButtons = document.querySelectorAll('.buy-amt-btn');
buyAmtButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active class
        buyAmtButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update state
        const amt = btn.getAttribute('data-amt');
        buyAmount = amt === 'max' ? 'max' : parseInt(amt);
        
        updateDisplays();
    });
});

// Update costs and owned displays
function updateDisplays() {
    recalculateCPS();
    
    // Helper to update specific cost display
    const updateCost = (key, currentCost) => {
        const data = upgradeData[key];
        const result = getBulkPrice(currentCost, data.factor, buyAmount);
        
        const el = document.getElementById(data.id);
        el.textContent = formatNumber(result.totalCost);
        
        if (buyAmount === 'max') {
             el.textContent = formatNumber(result.totalCost) + ' (' + result.count + ')';
        }
    };

    updateCost('clickUpgrade', clickUpgradeCost);
    updateCost('miner', minerCost);
    updateCost('bigMiner', bigMinerCost);
    updateCost('superMiner', superMinerCost);
    updateCost('efficiencyUpgrade', efficiencyUpgradeCost);
    updateCost('criticalClick', criticalClickCost);
    updateCost('megaMiner', megaMinerCost);
    updateCost('incomeMultiplier', incomeMultiplierCost);
    updateCost('ultraMiner', ultraMinerCost);
    updateCost('quantumMiner', quantumMinerCost);
    updateCost('minerGuild', minerGuildCost);
    updateCost('goldenClicks', goldenClicksCost);
    updateCost('cosmicDrone', cosmicDroneCost);
    updateCost('dysonSphere', dysonSphereCost);
    updateCost('realityEngine', realityEngineCost);

    // Owned
    document.getElementById('clickUpgradeOwned').textContent = formatNumber(clickUpgrades);
    document.getElementById('minerOwned').textContent = formatNumber(miners);
    document.getElementById('bigMinerOwned').textContent = formatNumber(bigMiners);
    document.getElementById('superMinerOwned').textContent = formatNumber(superMiners);
    document.getElementById('efficiencyUpgradeOwned').textContent = formatNumber(efficiencyUpgrades);
    document.getElementById('criticalClickOwned').textContent = formatNumber(criticalClicks);
    document.getElementById('megaMinerOwned').textContent = formatNumber(megaMiners);
    document.getElementById('incomeMultiplierOwned').textContent = formatNumber(incomeMultipliers);
    document.getElementById('ultraMinerOwned').textContent = formatNumber(ultraMiners);
    document.getElementById('quantumMinerOwned').textContent = formatNumber(quantumMiners);
    document.getElementById('minerGuildOwned').textContent = formatNumber(minerGuilds);
    document.getElementById('goldenClicksOwned').textContent = formatNumber(goldenClicks);
    document.getElementById('cosmicDroneOwned').textContent = formatNumber(cosmicDrones);
    document.getElementById('dysonSphereOwned').textContent = formatNumber(dysonSpheres);
    document.getElementById('realityEngineOwned').textContent = formatNumber(realityEngines);

    document.getElementById('multiplier').textContent = multiplier.toFixed(2) + 'x';
    document.getElementById('prestigePoints').textContent = formatNumber(prestigePoints);
    coinsDisplay.textContent = formatNumber(coins);
    cpsDisplay.textContent = formatNumber(coinsPerSecond);
    
    checkUnlocks();
}

// Calculate Bulk Price
// Returns { totalCost: BigInt, count: BigInt, nextOneCost: BigInt }
function getBulkPrice(currentOneCost, factor, amount) {
    if (amount === 'max') {
        return getMaxBulkPrice(currentOneCost, factor);
    }
    
    let total = 0n;
    let cost = currentOneCost;
    let count = 0n;
    const target = BigInt(amount);
    
    // Iterative calculation for accuracy with BigInt truncation
    while (count < target) {
        total += cost;
        // Calculate next cost: cost * factor
        // We use Math.round(factor * 100) / 100 logic
        const mult = BigInt(Math.round(factor * 100));
        cost = (cost * mult) / 100n;
        count++;
    }
    
    return { totalCost: total, count: count, nextOneCost: cost };
}

function getMaxBulkPrice(currentOneCost, factor) {
    let total = 0n;
    let cost = currentOneCost;
    let count = 0n;
    const mult = BigInt(Math.round(factor * 100));
    
    // Safety break for extremely high numbers (though coins limit prevents this usually)
    // 1000 iterations is plenty for most incremental games unless costs are flat
    while (total + cost <= coins && count < 1000n) {
        total += cost;
        cost = (cost * mult) / 100n;
        count++;
    }
    
    // If we can't afford even one
    if (count === 0n) {
        return { totalCost: currentOneCost, count: 1n, nextOneCost: (currentOneCost * mult) / 100n }; // Return cost of 1 (disabled state)
    }
    
    return { totalCost: total, count: count, nextOneCost: cost };
}

// Format large numbers
function formatNumber(num) {
    const suffixes = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
    let suffixIndex = 0;
    let value = Number(num);
    while (value >= 1000 && suffixIndex < suffixes.length - 1) {
        value /= 1000;
        suffixIndex++;
    }
    if (value >= 1000) return value.toExponential(2); // Fallback for huge numbers
    return value.toFixed(2) + suffixes[suffixIndex];
}

// Flash upgrade animation
function flashUpgrade(element) {
    element.classList.add('flash');
    setTimeout(() => {
        element.classList.remove('flash');
    }, 500);
}

// Recalculate coins per second
function recalculateCPS() {
    let minerProduction = miners * 1n;
    let bigMinerProduction = bigMiners * 5n;
    let superMinerProduction = superMiners * 25n;
    let megaMinerProduction = megaMiners * 500n;
    let ultraMinerProduction = ultraMiners * 10000n;
    let quantumMinerProduction = quantumMiners * 250000n;

    // Synergy: Miner Guild makes ALL miners 2x efficient per guild (exponential)
    if (minerGuilds > 0n) {
        // 2^minerGuilds
        let guildMult = 1n;
        for (let i = 0n; i < minerGuilds; i++) {
            guildMult *= 2n;
        }
        
        minerProduction *= guildMult;
        bigMinerProduction *= guildMult;
        superMinerProduction *= guildMult;
        megaMinerProduction *= guildMult;
        ultraMinerProduction *= guildMult;
        quantumMinerProduction *= guildMult;
    }

    let baseCPS = minerProduction + 
                  bigMinerProduction +
                  superMinerProduction + 
                  megaMinerProduction + 
                  ultraMinerProduction + 
                  quantumMinerProduction + 
                  cosmicDrones * 5000000n +
                  dysonSpheres * 500000000n +
                  realityEngines * 100000000000n;

    let incomeMult = 1 + Number(incomeMultipliers);
    
    coinsPerSecond = BigInt(Math.floor(Number(baseCPS) * incomeMult * multiplier));
}

// Check and unlock upgrades
function checkUnlocks() {
    const unlocks = [
        { id: 'miner', condition: coins >= 100n },
        { id: 'bigMiner', condition: miners >= 5n },
        { id: 'superMiner', condition: miners >= 10n },
        { id: 'efficiencyUpgrade', condition: superMiners >= 5n },
        { id: 'minerGuild', condition: miners >= 25n },
        { id: 'criticalClick', condition: totalClicks >= 100n },
        { id: 'megaMiner', condition: superMiners >= 10n },
        { id: 'incomeMultiplier', condition: megaMiners >= 5n },
        { id: 'ultraMiner', condition: megaMiners >= 10n },
        { id: 'goldenClicks', condition: coinsPerSecond >= 1000n },
        { id: 'quantumMiner', condition: ultraMiners >= 5n },
        { id: 'cosmicDrone', condition: ultraMiners >= 5n }, 
        { id: 'dysonSphere', condition: cosmicDrones >= 5n },
        { id: 'realityEngine', condition: dysonSpheres >= 3n }
    ];

    unlocks.forEach(item => {
        const div = document.getElementById(item.id);
        const buyBtn = div.querySelector('.buy-btn');
        
        // Unlock visibility
        if (item.condition && div.classList.contains('locked')) {
            div.classList.remove('locked');
        }
        
        // Check affordability (based on current bulk setting)
        if (!div.classList.contains('locked')) {
             let key = null;
             for (const [k, v] of Object.entries(upgradeData)) {
                 if (div.id === k) { // div id matches key (e.g. 'miner')
                     key = k;
                     break;
                 }
             }
             
             if (key) {
                 let currentCost = 0n;
                 if (key === 'miner') currentCost = minerCost;
                 else if (key === 'bigMiner') currentCost = bigMinerCost;
                 else if (key === 'clickUpgrade') currentCost = clickUpgradeCost;
                 else if (key === 'superMiner') currentCost = superMinerCost;
                 else if (key === 'efficiencyUpgrade') currentCost = efficiencyUpgradeCost;
                 else if (key === 'criticalClick') currentCost = criticalClickCost;
                 else if (key === 'megaMiner') currentCost = megaMinerCost;
                 else if (key === 'incomeMultiplier') currentCost = incomeMultiplierCost;
                 else if (key === 'ultraMiner') currentCost = ultraMinerCost;
                 else if (key === 'quantumMiner') currentCost = quantumMinerCost;
                 else if (key === 'minerGuild') currentCost = minerGuildCost;
                 else if (key === 'goldenClicks') currentCost = goldenClicksCost;
                 else if (key === 'cosmicDrone') currentCost = cosmicDroneCost;
                 else if (key === 'dysonSphere') currentCost = dysonSphereCost;
                 else if (key === 'realityEngine') currentCost = realityEngineCost;
                 
                 const factor = upgradeData[key].factor;
                 const priceData = getBulkPrice(currentCost, factor, buyAmount);
                 
                 if (coins >= priceData.totalCost) {
                     buyBtn.disabled = false;
                 } else {
                     buyBtn.disabled = true;
                 }
             }
        }
    });

    if (coins >= 1000000000000n) {
        prestigeButton.disabled = false;
    } else {
        prestigeButton.disabled = true;
    }
}

// Click to earn coins
clickButton.addEventListener('click', () => {
    let earned = clickPower;
    
    // Golden Clicks: +1% of CPS to click power
    if (goldenClicks > 0n) {
        earned += coinsPerSecond / 100n;
    }

    totalClicks += 1n;
    
    // Critical click chance
    if (Math.random() < 0.05 * Number(criticalClicks)) {
        earned *= 5n;
        // Maybe add visual effect
        const rect = clickButton.getBoundingClientRect();
        showFloatingText(rect.left + rect.width / 2, rect.top, "CRIT!");
    }
    
    coins += earned;
    updateDisplays();
});

function showFloatingText(x, y, text) {
    const el = document.createElement('div');
    el.textContent = text;
    el.style.position = 'absolute';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.color = '#ffcc00';
    el.style.fontWeight = 'bold';
    el.style.pointerEvents = 'none';
    el.style.animation = 'floatUp 1s ease-out forwards';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
}

// Generic Buy Function
// This needs to be robust for bulk buying
function processBuy(key, currentCost, currentCount, setCost, setCount) {
    const data = upgradeData[key];
    const priceData = getBulkPrice(currentCost, data.factor, buyAmount);
    
    if (coins >= priceData.totalCost) {
        coins -= priceData.totalCost;
        setCount(currentCount + priceData.count);
        setCost(priceData.nextOneCost);
        
        updateDisplays();
        flashUpgrade(document.getElementById(key));
    }
}


// -- BUY LISTENERS --

document.getElementById('buyClickUpgrade').addEventListener('click', () => {
    processBuy('clickUpgrade', clickUpgradeCost, clickUpgrades, (c) => clickUpgradeCost = c, (n) => {
        clickUpgrades = n;
        clickPower = 1n + n;
    });
});

document.getElementById('buyMiner').addEventListener('click', () => {
    processBuy('miner', minerCost, miners, (c) => minerCost = c, (n) => miners = n);
});

document.getElementById('buyBigMiner').addEventListener('click', () => {
    processBuy('bigMiner', bigMinerCost, bigMiners, (c) => bigMinerCost = c, (n) => bigMiners = n);
});

document.getElementById('buySuperMiner').addEventListener('click', () => {
    processBuy('superMiner', superMinerCost, superMiners, (c) => superMinerCost = c, (n) => superMiners = n);
});

document.getElementById('buyMegaMiner').addEventListener('click', () => {
    processBuy('megaMiner', megaMinerCost, megaMiners, (c) => megaMinerCost = c, (n) => megaMiners = n);
});

document.getElementById('buyUltraMiner').addEventListener('click', () => {
    processBuy('ultraMiner', ultraMinerCost, ultraMiners, (c) => ultraMinerCost = c, (n) => ultraMiners = n);
});

document.getElementById('buyQuantumMiner').addEventListener('click', () => {
    processBuy('quantumMiner', quantumMinerCost, quantumMiners, (c) => quantumMinerCost = c, (n) => quantumMiners = n);
});

document.getElementById('buyCosmicDrone').addEventListener('click', () => {
    processBuy('cosmicDrone', cosmicDroneCost, cosmicDrones, (c) => cosmicDroneCost = c, (n) => cosmicDrones = n);
});

document.getElementById('buyDysonSphere').addEventListener('click', () => {
    processBuy('dysonSphere', dysonSphereCost, dysonSpheres, (c) => dysonSphereCost = c, (n) => dysonSpheres = n);
});

document.getElementById('buyRealityEngine').addEventListener('click', () => {
    processBuy('realityEngine', realityEngineCost, realityEngines, (c) => realityEngineCost = c, (n) => realityEngines = n);
});

// -- SPECIAL UPGRADES --

document.getElementById('buyEfficiencyUpgrade').addEventListener('click', () => {
    const data = upgradeData['efficiencyUpgrade'];
    const priceData = getBulkPrice(efficiencyUpgradeCost, data.factor, buyAmount);
    
    if (coins >= priceData.totalCost) {
        coins -= priceData.totalCost;
        efficiencyUpgrades += priceData.count;
        efficiencyUpgradeCost = priceData.nextOneCost;
        
        const applyReduction = (cost, n) => {
            let c = cost;
            for(let i=0n; i<n; i++) {
                c = (c * 9n) / 10n;
            }
            return c;
        };
        
        minerCost = applyReduction(minerCost, priceData.count);
        bigMinerCost = applyReduction(bigMinerCost, priceData.count);
        superMinerCost = applyReduction(superMinerCost, priceData.count);
        megaMinerCost = applyReduction(megaMinerCost, priceData.count);
        ultraMinerCost = applyReduction(ultraMinerCost, priceData.count);
        quantumMinerCost = applyReduction(quantumMinerCost, priceData.count);
        
        updateDisplays();
        flashUpgrade(document.getElementById('efficiencyUpgrade'));
    }
});

document.getElementById('buyCriticalClick').addEventListener('click', () => {
    processBuy('criticalClick', criticalClickCost, criticalClicks, (c) => criticalClickCost = c, (n) => criticalClicks = n);
});

document.getElementById('buyIncomeMultiplier').addEventListener('click', () => {
    processBuy('incomeMultiplier', incomeMultiplierCost, incomeMultipliers, (c) => incomeMultiplierCost = c, (n) => incomeMultipliers = n);
});

document.getElementById('buyMinerGuild').addEventListener('click', () => {
    processBuy('minerGuild', minerGuildCost, minerGuilds, (c) => minerGuildCost = c, (n) => minerGuilds = n);
});

document.getElementById('buyGoldenClicks').addEventListener('click', () => {
    processBuy('goldenClicks', goldenClicksCost, goldenClicks, (c) => goldenClicksCost = c, (n) => goldenClicks = n);
});


// Game loop
setInterval(() => {
    coins += coinsPerSecond;
    totalCoinsEarned += coinsPerSecond;
    updateDisplays();
}, 1000);

// Prestige
prestigeButton.addEventListener('click', () => {
    if (coins >= 1000000000000n) {
        prestigePoints += coins / 1000000000000n;
        multiplier += 0.1 * Number(prestigePoints);
        
        // Reset everything
        coins = 0n;
        coinsPerSecond = 0n;
        clickPower = 1n;
        
        // Buildings
        miners = 0n;
        bigMiners = 0n;
        superMiners = 0n;
        megaMiners = 0n;
        ultraMiners = 0n;
        quantumMiners = 0n;
        cosmicDrones = 0n;
        dysonSpheres = 0n;
        realityEngines = 0n;
        
        // Upgrades
        clickUpgrades = 0n;
        efficiencyUpgrades = 0n;
        criticalClicks = 0n;
        incomeMultipliers = 0n;
        minerGuilds = 0n;
        goldenClicks = 0n;
        
        totalClicks = 0n;
        
        // Costs reset
        clickUpgradeCost = 10n;
        minerCost = 100n;
        bigMinerCost = 350n;
        superMinerCost = 1000n;
        efficiencyUpgradeCost = 5000n;
        criticalClickCost = 10000n;
        megaMinerCost = 50000n;
        minerGuildCost = 50000n;
        incomeMultiplierCost = 100000n;
        ultraMinerCost = 500000n;
        goldenClicksCost = 1000000n;
        quantumMinerCost = 5000000n;
        cosmicDroneCost = 50000000n;
        dysonSphereCost = 5000000000n;
        realityEngineCost = 1000000000000n;
        
        updateDisplays();
        alert('Prestiged! Multiplier increased!');
    }
});

// Save game
saveButton.addEventListener('click', () => {
    const saveData = {
        coins: coins.toString(),
        totalCoinsEarned: totalCoinsEarned.toString(),
        totalClicks: totalClicks.toString(),
        clickPower: clickPower.toString(),
        multiplier: multiplier.toString(),
        prestigePoints: prestigePoints.toString(),
        
        miners: miners.toString(),
        bigMiners: bigMiners.toString(),
        superMiners: superMiners.toString(),
        megaMiners: megaMiners.toString(),
        ultraMiners: ultraMiners.toString(),
        quantumMiners: quantumMiners.toString(),
        cosmicDrones: cosmicDrones.toString(),
        dysonSpheres: dysonSpheres.toString(),
        realityEngines: realityEngines.toString(),
        
        clickUpgrades: clickUpgrades.toString(),
        efficiencyUpgrades: efficiencyUpgrades.toString(),
        criticalClicks: criticalClicks.toString(),
        incomeMultipliers: incomeMultipliers.toString(),
        minerGuilds: minerGuilds.toString(),
        goldenClicks: goldenClicks.toString(),
        
        // Costs
        clickUpgradeCost: clickUpgradeCost.toString(),
        minerCost: minerCost.toString(),
        bigMinerCost: bigMinerCost.toString(),
        superMinerCost: superMinerCost.toString(),
        megaMinerCost: megaMinerCost.toString(),
        ultraMinerCost: ultraMinerCost.toString(),
        quantumMinerCost: quantumMinerCost.toString(),
        cosmicDroneCost: cosmicDroneCost.toString(),
        dysonSphereCost: dysonSphereCost.toString(),
        realityEngineCost: realityEngineCost.toString(),
        
        efficiencyUpgradeCost: efficiencyUpgradeCost.toString(),
        criticalClickCost: criticalClickCost.toString(),
        incomeMultiplierCost: incomeMultiplierCost.toString(),
        minerGuildCost: minerGuildCost.toString(),
        goldenClicksCost: goldenClicksCost.toString(),
    };
    localStorage.setItem('incrementalGameSave', JSON.stringify(saveData));
    alert('Game saved!');
});

// Load game
loadButton.addEventListener('click', () => {
    const json = localStorage.getItem('incrementalGameSave');
    if (json) {
        const saveData = JSON.parse(json);
        
        // Helper to load safely
        const loadBigInt = (key, defaultVal) => saveData[key] ? BigInt(saveData[key]) : BigInt(defaultVal);
        
        coins = loadBigInt('coins', 0);
        totalCoinsEarned = loadBigInt('totalCoinsEarned', 0);
        totalClicks = loadBigInt('totalClicks', 0);
        clickPower = loadBigInt('clickPower', 1);
        multiplier = parseFloat(saveData.multiplier || 1.0);
        prestigePoints = loadBigInt('prestigePoints', 0);
        
        miners = loadBigInt('miners', 0);
        bigMiners = loadBigInt('bigMiners', 0);
        superMiners = loadBigInt('superMiners', 0);
        megaMiners = loadBigInt('megaMiners', 0);
        ultraMiners = loadBigInt('ultraMiners', 0);
        quantumMiners = loadBigInt('quantumMiners', 0);
        cosmicDrones = loadBigInt('cosmicDrones', 0);
        dysonSpheres = loadBigInt('dysonSpheres', 0);
        realityEngines = loadBigInt('realityEngines', 0);
        
        clickUpgrades = loadBigInt('clickUpgrades', 0);
        efficiencyUpgrades = loadBigInt('efficiencyUpgrades', 0);
        criticalClicks = loadBigInt('criticalClicks', 0);
        incomeMultipliers = loadBigInt('incomeMultipliers', 0);
        minerGuilds = loadBigInt('minerGuilds', 0);
        goldenClicks = loadBigInt('goldenClicks', 0);
        
        clickUpgradeCost = loadBigInt('clickUpgradeCost', 10);
        minerCost = loadBigInt('minerCost', 100);
        bigMinerCost = loadBigInt('bigMinerCost', 350);
        superMinerCost = loadBigInt('superMinerCost', 1000);
        megaMinerCost = loadBigInt('megaMinerCost', 50000);
        ultraMinerCost = loadBigInt('ultraMinerCost', 500000);
        quantumMinerCost = loadBigInt('quantumMinerCost', 5000000);
        cosmicDroneCost = loadBigInt('cosmicDroneCost', 50000000);
        dysonSphereCost = loadBigInt('dysonSphereCost', 5000000000);
        realityEngineCost = loadBigInt('realityEngineCost', 1000000000000);
        
        efficiencyUpgradeCost = loadBigInt('efficiencyUpgradeCost', 5000);
        criticalClickCost = loadBigInt('criticalClickCost', 10000);
        incomeMultiplierCost = loadBigInt('incomeMultiplierCost', 100000);
        minerGuildCost = loadBigInt('minerGuildCost', 50000);
        goldenClicksCost = loadBigInt('goldenClicksCost', 1000000);
        
        updateDisplays();
        alert('Game loaded!');
    } else {
        alert('No save data found!');
    }
});

// Initial display update
updateDisplays();

// Debugging function: Auto-click every 1ms
let autoClickInterval;
function startAutoClick() {
    if (!autoClickInterval) {
        autoClickInterval = setInterval(() => {
            clickButton.click();
        }, 1);
        console.log('Auto-click started');
    }
}

function stopAutoClick() {
    if (autoClickInterval) {
        clearInterval(autoClickInterval);
        autoClickInterval = null;
        console.log('Auto-click stopped');
    }
}

// Expose to window for console access
window.startAutoClick = startAutoClick;
window.stopAutoClick = stopAutoClick;