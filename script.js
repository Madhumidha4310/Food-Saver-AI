/**
 * FoodSaver AI - Intelligent Demand Prediction and Waste Reduction System
 * Engineered with pure Vanilla ECMAScript Core Structural Architectures.
 * Dedicated HTML5 Canvas Vector Calculation Layout Modules.
 */

// Global Application Core Instance Configuration Parameters
const FS_CONFIG = {
    storageKey: "FOODSAVER_AI_TELEMETRY_DATA_v1",
    basePortionGrams: {
        "south-indian": { rice: 220, curry: 180, sweet: 60, beverage: 200, snack: 80 },
        "north-indian": { rice: 140, curry: 240, sweet: 70, beverage: 150, snack: 90 },
        "biryani-combo": { rice: 320, curry: 120, sweet: 60, beverage: 250, snack: 0 },
        "idli-combo":     { rice: 180, curry: 150, sweet: 40, beverage: 150, snack: 50 },
        "dosa-combo":    { rice: 160, curry: 160, sweet: 40, beverage: 150, snack: 60 },
        "pongal-combo":  { rice: 200, curry: 140, sweet: 50, beverage: 150, snack: 40 },
        "chapati-combo": { rice: 80,  curry: 260, sweet: 50, beverage: 150, snack: 50 },
        "festival-combo":{ rice: 240, curry: 200, sweet: 100,beverage: 180, snack: 100 },
        "student-combo": { rice: 250, curry: 180, sweet: 40, beverage: 200, snack: 60 },
        "snack-combo":   { rice: 0,   curry: 60,  sweet: 60, beverage: 220, snack: 160 }
    }
};

// Application State Hydration Model
let FS_STATE = {
    predictionsCount: 0,
    accumulatedWasteReduction: 0,
    greenScoreAccumulator: 0,
    foodSavedKg: 0,
    co2SavedKg: 0,
    donationsInvoked: 0,
    historicalRunsLog: []
};

// Canvas Graphics System References Global Trackers
let ActiveCanvasContexts = {};

/**
 * INITIALIZATION ENTRY POINT LIFECYCLE
 */
document.addEventListener("DOMContentLoaded", () => {
    loadStateFromStorage();
    initializeUIRouters();
    setupDynamicFormInjectors();
    registerCoreEventBindings();
    synchronizeDashboardCounters();
    executeFormDynamicRebuild(); // Initial input array construction
    renderAllVectorCharts();    // First draw of historical graphics canvases
    initializeAIChat();         // Setup floating AI chat assistant widget
});

/**
 * STATE STORAGE SUBSYSTEMS
 */
function loadStateFromStorage() {
    try {
        const stored = localStorage.getItem(FS_CONFIG.storageKey);
        if (stored) {
            FS_STATE = JSON.parse(stored);
        } else {
            // Seed baseline demonstration parameters for initial empty view states
            FS_STATE = {
                predictionsCount: 4,
                accumulatedWasteReduction: 34,
                greenScoreAccumulator: 82,
                foodSavedKg: 420,
                co2SavedKg: 1050,
                donationsInvoked: 12,
                historicalRunsLog: [
                    { id: "RUN-104", business: "hotel", attendance: 142, waste: 14, score: 88, timestamp: "2 Hours Ago" },
                    { id: "RUN-103", business: "catering", attendance: 445, waste: 53, score: 79, timestamp: "Yesterday" },
                    { id: "RUN-102", business: "corporate", attendance: 215, waste: 11, score: 91, timestamp: "3 Days Ago" },
                    { id: "RUN-101", business: "festival", attendance: 1850, waste: 310, score: 64, timestamp: "1 Week Ago" }
                ]
            };
            persistStateToStorage();
        }
    } catch (e) {
        console.error("Local state restoration faulted. Running transient parameters.", e);
    }
}

function persistStateToStorage() {
    try {
        localStorage.setItem(FS_CONFIG.storageKey, JSON.stringify(FS_STATE));
    } catch (e) {
        console.error("Local serialization write blocked.", e);
    }
}

/**
 * UI CONTROLLER & VIEW ROUTING LOGERS
 */
function initializeUIRouters() {
    const navButtons = document.querySelectorAll(".menu-item");
    const sections = document.querySelectorAll(".view-section");
    const titleHeader = document.getElementById("view-title");
    const subtitleHeader = document.getElementById("view-subtitle");

    const viewMetaMetadata = {
        "dashboard-view": { title: "Premium SaaS Dashboard Overview", sub: "Real-time sustainability telemetry indices and algorithmic performance logs." },
        "prediction-view": { title: "Smart Multi-Scenario AI Demand Engine", sub: "Specify operational parameters to calculate weights and mitigate buffer variances." },
        "sustainability-view": { title: "Environmental Optimization Footprint", sub: "Verifiable telemetry mapping operational adjustments directly into UN SDG indicators." },
        "analytics-view": { title: "Advanced Algorithmic Performance Graphs", sub: "Pixel-perfect mathematical coordinate visualization layers rendered natively on HTML5 Canvas." },
        "feedback-view": { title: "Natural Language Sentiment Processing", sub: "Parse unstructured textual user logs into granular kitchen kitchen directives." }
    };

    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-target");
            if (!targetId || !document.getElementById(targetId)) return;

            // Switch activation classes
            navButtons.forEach(b => b.classList.remove("active"));
            sections.forEach(s => s.classList.remove("active-view"));

            btn.classList.add("active");
            document.getElementById(targetId).classList.add("active-view");

            // Update title typography configurations
            if (viewMetaMetadata[targetId]) {
                titleHeader.textContent = viewMetaMetadata[targetId].title;
                subtitleHeader.textContent = viewMetaMetadata[targetId].sub;
            }

            // Scroll root back to clean origin
            document.getElementById("main-content-scroll").scrollTop = 0;

            // Force repaint processing on graphics charts when entering analytics pane
            if (targetId === "analytics-view" || targetId === "dashboard-view") {
                setTimeout(renderAllVectorCharts, 50);
            }
        });
    });

    // Support internal inline jump action links
    document.querySelectorAll(".trigger-nav").forEach(el => {
        el.addEventListener("click", () => {
            const dest = el.getAttribute("data-target");
            const correspondenceBtn = document.querySelector(`.menu-item[data-target="${dest}"]`);
            if (correspondenceBtn) correspondenceBtn.click();
        });
    });
}

/**
 * CORE ENVIRONMENT THEME SWITCHER TOGGLES
 */
function registerCoreEventBindings() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    const themeTxt = document.getElementById("theme-text");
    
    themeBtn.addEventListener("click", () => {
        if (document.body.classList.contains("dark-theme")) {
            document.body.classList.remove("dark-theme");
            document.body.classList.add("light-theme");
            themeTxt.textContent = "Dark Mode";
        } else {
            document.body.classList.remove("light-theme");
            document.body.classList.add("dark-theme");
            themeTxt.textContent = "Light Mode";
        }
        // Force update visual elements dependent on system color schemes
        renderAllVectorCharts();
    });

    // Sidebar Collapsible Toggle
    const sidebarToggleBtn = document.getElementById("sidebar-toggle-btn");
    const sidebar = document.querySelector(".sidebar");
    if (sidebarToggleBtn && sidebar) {
        sidebarToggleBtn.addEventListener("click", () => {
            sidebar.classList.toggle("collapsed");
        });
    }


    // Form Processing Hook Bindings
    document.getElementById("execute-ai-prediction-btn").addEventListener("click", processPredictionCalculationsWorkflow);
    document.getElementById("execute-sentiment-analysis-btn").addEventListener("click", processTextFeedbackSentimentMatrix);
    document.getElementById("clear-analytics-historical-data-btn").addEventListener("click", resetSessionStateParameters);

    // Contextual Pre-Set Document Payload Hooks
    document.querySelectorAll(".pill-sample-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const mode = btn.getAttribute("data-preset");
            const targetTextArea = document.getElementById("feedback-text-area-input");
            
            const samples = {
                pos: "The North Indian Combo meal option layout setup served today at the corporate meeting was phenomenal! Superb taste, quality sweet selection, and perfectly calculated beverage counts. Minimal cleanup needed.",
                neg: "The biryani combo event distribution run was a huge mess. We had severe over-preparation across the main rice trays because our RSVP data was completely incorrect. More than sixty kilograms of fresh premium meat went straight into the disposal bins because of total volumetric waste mismanagement.",
                neu: "The college event food planning run was adequate. Standard attendance volumes matched baseline values. Snacks numbers were fine but curry parameters could be slightly down-adjusted next time to keep the structural framework optimal."
            };

            if (samples[mode]) {
                targetTextArea.value = samples[mode];
                targetTextArea.focus();
            }
        });
    });
}

function resetSessionStateParameters() {
    if(confirm("Confirm structural flush of execution history caches inside active memory parameters?")) {
        FS_STATE = { predictionsCount: 0, accumulatedWasteReduction: 0, greenScoreAccumulator: 0, foodSavedKg: 0, co2SavedKg: 0, donationsInvoked: 0, historicalRunsLog: [] };
        persistStateToStorage();
        synchronizeDashboardCounters();
        renderAllVectorCharts();
        alert("Active local cache instances flushed safely.");
    }
}

/**
 * FORM DOM INJECTION ENGINE SUBSYSTEMS
 */
function setupDynamicFormInjectors() {
    document.getElementById("business-type-select").addEventListener("change", executeFormDynamicRebuild);
}

function executeFormDynamicRebuild() {
    const selectedSector = document.getElementById("business-type-select").value;
    const injectionZone = document.getElementById("dynamic-fields-injection-zone");
    
    // Clear zone completely
    injectionZone.innerHTML = "";

    const inputsMap = {
        hotel: [
            { id: "in-h-exp", label: "Expected Target Base Customers", type: "number", val: 200, min: 1 },
            { id: "in-h-prev", label: "Previous Calendar Day Customers Count", type: "number", val: 185, min: 0 },
            { id: "in-h-lastwk", label: "Last Week Identical Day Benchmark Count", type: "number", val: 210, min: 0 },
            { id: "in-h-weather", label: "Local Metereological Profile", type: "select", opts: [["clear", "Clear / Favorable Sunny Conditions"], ["rain", "Precipitation Storm / Rainy Downturn Alerts"], ["heat", "Extreme Heatwave Temperature Index"]] },
            { id: "in-h-season", label: "Macro Seasonal Multiplier Phase", type: "select", opts: [["normal", "Standard Operational Season Baseline"], ["peak", "Peak Holiday / Festive Cluster Phase"], ["slow", "Off-Season Slowdown Window"]] }
        ],
        catering: [
            { id: "in-c-invited", label: "Total Invited Gross Guest Count", type: "number", val: 500, min: 1 },
            { id: "in-c-rsvp", label: "Confirmed Registrations (RSVP Matrix Count)", type: "number", val: 410, min: 0 },
            { id: "in-c-event", label: "Celebration Typology Tier", type: "select", opts: [["wedding", "Formal Luxury Wedding Gala Reception"], ["birthday", "Casual Birthday Celebration / Anniversary"], ["social", "Standard Outdoor Gathering Community Mixer"]] },
            { id: "in-c-meal", label: "Service Meal Course Phase Window", type: "select", opts: [["dinner", "Heavy Dinner Buffet Array Layout"], ["lunch", "Standard Mid-Day Lunch Line Setup"], ["hightea", "Afternoon High-Tea Appetizers & Beverages"]] },
            { id: "in-c-season", label: "Climatological Season Profile", type: "select", opts: [["mild", "Mild / Favorable Atmospheric Conditions"], ["humid", "Monsoon / Elevated Humidity Complex"], ["winter", "Peak Winter Aggregation Phase"]] }
        ],
        festival: [
            { id: "in-f-type", label: "Public Festival Category", type: "select", opts: [["major", "Major Public Holiday Carnival Hub"], ["spiritual", "Community Spiritual Mass Feeding Project"], ["fair", "Local Neighborhood Food Fair / Street Exhibition"]] },
            { id: "in-f-prev", label: "Previous Calendar Year Attendant Footprint", type: "number", val: 1500, min: 0 },
            { id: "in-f-rolling", label: "Two-Year Rolling Historical Average", type: "number", val: 1380, min: 0 },
            { id: "in-f-growth", label: "Target Macro Market Growth Ratio (%)", type: "number", val: 8, min: -50, max: 200 },
            { id: "in-f-weather", label: "Predicted Micro Climate System Tracker", type: "select", opts: [["clear", "Clear Skies Verified Projection"], ["rain", "Intermittent Downpour / Rainfall Disruptions"], ["wind", "High Winds / Thermal Drops Advisories"]] },
            { id: "in-f-loc", label: "Spatial Infrastructure Configuration Setup", type: "select", opts: [["open", "Open-Air Public Ground Grid Setup"], ["stadium", "Enclosed Indoor Sports Stadium Arena"], ["distributed", "Distributed Tents Layout Across Urban Blocks"]] }
        ],
        corporate: [
            { id: "in-b-reg", label: "Registered Corporate Delegates Payload", type: "number", val: 300, min: 1 },
            { id: "in-b-retention", label: "Historical Corporate Attentiveness Score (%)", type: "number", val: 88, min: 1, max: 100 },
            { id: "in-b-duration", label: "Operational Event Duration Scope (Days)", type: "number", val: 3, min: 1 },
            { id: "in-b-pref", label: "Menu Customization Alignment Structural Filter", type: "select", opts: [["buffet", "Standard Executive Business Buffet Layout"], ["organic", "Premium Health-Focused Macrobiotic Organic Track"], ["finger", "Cocktail Finger Foods Network Setup"]] }
        ],
        college: [
            { id: "in-u-strength", label: "Enrolled Campus Cohort Target Base Strength", type: "number", val: 1200, min: 1 },
            { id: "in-u-prev", label: "Prior Comparable Academic Symposium Turnout", type: "number", val: 750, min: 0 },
            { id: "in-u-type", label: "Symposium Structural Typology Class", type: "select", opts: [["tech", "Technical Intercollegiate Hackathons / Festivals"], ["arts", "Cultural Graduation Gala Night Assembly"], ["seminar", "Internal Short Department Workshop Track"]] },
            { id: "in-u-dept", label: "Department Structural Engagement Ratio (%)", type: "number", val: 65, min: 1, max: 100 }
        ]
    };

    const targets = inputsMap[selectedSector];
    if (!targets) return;

    // Dynamically build DOM elements loop structure
    targets.forEach(inp => {
        const wrap = document.createElement("div");
        wrap.classList.add("form-group", "fade-in-entry");

        const label = document.createElement("label");
        label.setAttribute("for", inp.id);
        label.textContent = inp.label;
        wrap.appendChild(label);

        if (inp.type === "number") {
            const input = document.createElement("input");
            input.type = "number";
            input.id = inp.id;
            input.className = "form-control";
            input.value = inp.val;
            if (inp.min !== undefined) input.min = inp.min;
            if (inp.max !== undefined) input.max = inp.max;
            input.required = true;
            wrap.appendChild(input);
        } else if (inp.type === "select") {
            const select = document.createElement("select");
            select.id = inp.id;
            select.className = "form-control";
            inp.opts.forEach(o => {
                const optElement = document.createElement("option");
                optElement.value = o[0];
                optElement.textContent = o[1];
                select.appendChild(optElement);
            });
            wrap.appendChild(select);
        }

        injectionZone.appendChild(wrap);
    });
}

/**
 * DETERMINISTIC PREDICTION AI SIMULATION LOGIC FRAMEWORK ENGINE
 */
function processPredictionCalculationsWorkflow() {
    // Structural Field Validation Step
    const activeForm = document.getElementById("prediction-variables-form");
    if (!activeForm.reportValidity()) {
        alert("Please ensure all dynamic numerical configuration bounds are populated correctly before running prediction modeling layers.");
        return;
    }

    const businessType = document.getElementById("business-type-select").value;
    const foodEventType = document.getElementById("food-event-type").value;
    const foodComboRecipe = document.getElementById("food-combo-recipe").value;

    // Initialization parameters trackers variables
    let finalCalculatedAttendance = 0;
    let computedConfidenceScore = 90;
    let activeTrendOutputClassification = "Stable";

    /**
     * DYNAMIC WEIGHTED SCENARIO CALCULATION ARCHITECTURE LOGIC SEQUENCES
     */
    if (businessType === "hotel") {
        const expected = parseFloat(document.getElementById("in-h-exp").value) || 0;
        const previous = parseFloat(document.getElementById("in-h-prev").value) || 0;
        const lastWeekSameDay = parseFloat(document.getElementById("in-h-lastwk").value) || 0;
        const weather = document.getElementById("in-h-weather").value;
        const season = document.getElementById("in-h-season").value;

        // Weighted balance matrix distribution layout logic
        finalCalculatedAttendance = (expected * 0.50) + (previous * 0.25) + (lastWeekSameDay * 0.25);

        // Environmental variance parameters adjustment track
        if (weather === "rain") { finalCalculatedAttendance *= 0.82; computedConfidenceScore -= 8; }
        if (weather === "heat") { finalCalculatedAttendance *= 0.88; computedConfidenceScore -= 4; }
        
        if (season === "peak") { finalCalculatedAttendance *= 1.25; activeTrendOutputClassification = "High Growth"; }
        if (season === "slow") { finalCalculatedAttendance *= 0.75; activeTrendOutputClassification = "Declining"; }
        if (season === "normal" && weather === "clear") { activeTrendOutputClassification = "Stable"; }

    } else if (businessType === "catering") {
        const invited = parseFloat(document.getElementById("in-c-invited").value) || 0;
        const rsvp = parseFloat(document.getElementById("in-c-rsvp").value) || 0;
        const eventType = document.getElementById("in-c-event").value;
        const mealType = document.getElementById("in-c-meal").value;
        const season = document.getElementById("in-c-season").value;

        // Structured RSVP scaling matrix heuristics
        finalCalculatedAttendance = (rsvp * 0.90) + (invited * 0.10);

        if (eventType === "wedding") { finalCalculatedAttendance *= 1.05; computedConfidenceScore += 4; }
        if (mealType === "hightea") { finalCalculatedAttendance *= 0.92; }
        if (season === "humid") { finalCalculatedAttendance *= 0.95; computedConfidenceScore -= 6; }
        
        activeTrendOutputClassification = finalCalculatedAttendance > (invited * 0.85) ? "Moderate Growth" : "Stable";

    } else if (businessType === "festival") {
        const prevYear = parseFloat(document.getElementById("in-f-prev").value) || 0;
        const rollingAvg = parseFloat(document.getElementById("in-f-rolling").value) || 0;
        const growthPct = parseFloat(document.getElementById("in-f-growth").value) || 0;
        const weather = document.getElementById("in-f-weather").value;
        const location = document.getElementById("in-f-loc").value;

        // Historical interpolation tracking
        let calculatedBaseLine = (prevYear * 0.60) + (rollingAvg * 0.40);
        finalCalculatedAttendance = calculatedBaseLine * (1 + (growthPct / 100));

        computedConfidenceScore -= 12; // Public mass events baseline structural variance deduction factor

        if (weather === "rain") { finalCalculatedAttendance *= 0.65; computedConfidenceScore -= 10; }
        if (location === "stadium") { computedConfidenceScore += 6; } // Closed control loop

        activeTrendOutputClassification = growthPct > 15 ? "High Growth" : (growthPct < 0 ? "Declining" : "Moderate Growth");

    } else if (businessType === "corporate") {
        const registered = parseFloat(document.getElementById("in-b-reg").value) || 0;
        const retention = parseFloat(document.getElementById("in-b-retention").value) || 100;
        const duration = parseFloat(document.getElementById("in-b-duration").value) || 1;
        const pref = document.getElementById("in-b-pref").value;

        finalCalculatedAttendance = registered * (retention / 100);
        
        // Multi-day attenuation normalization track variables
        if (duration > 1) { finalCalculatedAttendance *= (1 - (0.04 * (duration - 1))); }
        if (pref === "organic") { computedConfidenceScore += 5; }

        activeTrendOutputClassification = "Stable";

    } else if (businessType === "college") {
        const strength = parseFloat(document.getElementById("in-u-strength").value) || 0;
        const prevTurnout = parseFloat(document.getElementById("in-u-prev").value) || 0;
        const type = document.getElementById("in-u-type").value;
        const participationRatio = parseFloat(document.getElementById("in-u-dept").value) || 100;

        let potentialPool = (strength * (participationRatio / 100));
        finalCalculatedAttendance = (potentialPool * 0.40) + (prevTurnout * 0.60);

        if (type === "tech") { finalCalculatedAttendance *= 1.15; activeTrendOutputClassification = "High Growth"; }
        if (type === "seminar") { finalCalculatedAttendance *= 0.85; activeTrendOutputClassification = "Declining"; }
        if (type === "arts") { activeTrendOutputClassification = "Moderate Growth"; }
    }

    // Safety clamps on attendance logic parsing boundaries
    finalCalculatedAttendance = Math.max(1, Math.round(finalCalculatedAttendance));
    computedConfidenceScore = Math.min(98, Math.max(45, computedConfidenceScore));

    /**
     * FOOD TYPE STRUCTURAL LAYOUT OPTIMIZER SUB-ROUTINES
     */
    let foodTypeModifierMatrix = { rice: 1.0, curry: 1.0, sweet: 1.0, beverage: 1.0, snack: 1.0 };
    if (foodEventType === "veg") {
        foodTypeModifierMatrix.rice = 1.15;
        foodTypeModifierMatrix.curry = 1.25;
        foodTypeModifierMatrix.snack = 1.05;
    } else if (foodEventType === "nonveg") {
        foodTypeModifierMatrix.rice = 1.35;
        foodTypeModifierMatrix.curry = 1.40;
        foodTypeModifierMatrix.sweet = 0.80;
        foodTypeModifierMatrix.snack = 0.75;
    }

    /**
     * FOOD QUANTITY AUTOMATED CALCULATOR BUNDLING LAYER
     */
    const activeRecipeProfile = FS_CONFIG.basePortionGrams[foodComboRecipe] || FS_CONFIG.basePortionGrams["south-indian"];
    
    // Process component allocations
    let allocationsOutputLedger = [
        { name: "Main Rice Base Formulation", key: "rice", unit: "KG", val: 0, buffer: 0 },
        { name: "Curry / Wet Side Gravies Block", key: "curry", unit: "KG", val: 0, buffer: 0 },
        { name: "Sweet Confectionery Component", key: "sweet", unit: "KG", val: 0, buffer: 0 },
        { name: "Hydration Beverage Systems", key: "beverage", unit: "Liters", val: 0, buffer: 0 },
        { name: "Savoury Snack Preparation Packs", key: "snack", unit: "Units", val: 0, buffer: 0 }
    ];

    let grandTotalOperationalMassKg = 0;

    allocationsOutputLedger.forEach(item => {
        let baseGramsPerPerson = activeRecipeProfile[item.key] || 0;
        let modifiedGramsPerPerson = baseGramsPerPerson * foodTypeModifierMatrix[item.key];
        
        // Net requirement before system safety buffer overhead scales
        let rawCalculatedVolume = (modifiedGramsPerPerson * finalCalculatedAttendance);
        
        if (item.unit === "KG" || item.unit === "Liters") {
            item.val = Math.round((rawCalculatedVolume / 1000) * 10) / 10;
            item.buffer = Math.round((item.val * 0.12) * 10) / 10; // 12% Industrial System Overhead buffer margin limit
            grandTotalOperationalMassKg += item.val;
        } else {
            // Units mapping direct counts
            item.val = Math.round(finalCalculatedAttendance * (baseGramsPerPerson / 100));
            item.buffer = Math.round(item.val * 0.12);
            grandTotalOperationalMassKg += (item.val * 0.15); // Average weight assumptions for metric conversion tracks
        }
    });

    /**
     * INDUSTRIAL ACCURATE WASTE FORECAST GRADIENT ENGINE CALCULATIONS
     */
    let riskFactorCoefficient = 0.14; // Default baseline loss factor percentage tracking metric
    if (businessType === "festival") riskFactorCoefficient = 0.22;
    if (businessType === "college") riskFactorCoefficient = 0.17;
    if (businessType === "corporate") riskFactorCoefficient = 0.07;
    if (foodEventType === "nonveg") riskFactorCoefficient += 0.04;

    let predictedWasteMassKg = Math.round(grandTotalOperationalMassKg * riskFactorCoefficient);
    let wasteRatioPercentage = Math.round(riskFactorCoefficient * 100);

    let evaluatedWasteRiskLevel = "Low";
    let riskPillCssClass = "risk-low";
    if (wasteRatioPercentage > 10) { evaluatedWasteRiskLevel = "Medium"; riskPillCssClass = "risk-medium"; }
    if (wasteRatioPercentage > 16) { evaluatedWasteRiskLevel = "High"; riskPillCssClass = "risk-high"; }
    if (wasteRatioPercentage > 21) { evaluatedWasteRiskLevel = "Critical"; riskPillCssClass = "risk-critical"; }

    /**
     * CIVIL DISPERSION MATCHING AND RE-ROUTING BALANCER MATRIX
     */
    let donationDestinationsGeneratedArray = [];
    if (predictedWasteMassKg > 5) {
        let mealsRecoverableCount = Math.round(predictedWasteMassKg / 0.45); // Assuming 450 grams uniform standard distribution platter size allocation
        
        if (predictedWasteMassKg > 150) {
            donationDestinationsGeneratedArray = [
                { name: "Metro Harvest Central Food Bank Hub", priority: "CRITICAL ACTION", desc: `Direct dispatch routing configured. Discharging ~${mealsRecoverableCount} potential platters safely.` },
                { name: "Municipal Shelter Cluster Network Alpha", priority: "HIGH DISPATCH", desc: "Secondary redistribution channel allocated for rapid consumption processing windows." }
            ];
        } else if (predictedWasteMassKg > 40) {
            donationDestinationsGeneratedArray = [
                { name: "St. Jude Welfare Community Kitchen Sector 4", priority: "HIGH DISPATCH", desc: `Direct mapping allocation logged. Scheduled routing parameters: ~${mealsRecoverableCount} structural meal configurations.` },
                { name: "Hope Mission Homeless Refuge Station", priority: "NORMAL ROUTINE", desc: "Overflow auxiliary sorting depot matched successfully." }
            ];
        } else {
            donationDestinationsGeneratedArray = [
                { name: "Local Area Civil Care Shelter & Composting Reclamation Unit", priority: "NORMAL ROUTINE", desc: `Localized courier drop-off array: ~${mealsRecoverableCount} meals parameter offsets.` }
            ];
        }
    }

    /**
     * DYNAMIC TELEMETRY STATE PIPELINE STATE HYDRATION COMMITS
     */
    FS_STATE.predictionsCount += 1;
    FS_STATE.foodSavedKg += Math.round(predictedWasteMassKg * 0.65); // Realized systemic optimization savings calculations
    FS_STATE.co2SavedKg += Math.round((predictedWasteMassKg * 0.65) * 2.5); // 1kg waste averted yields ~2.5kg carbon reduction footprint values
    FS_STATE.donationsInvoked += donationDestinationsGeneratedArray.length > 0 ? 1 : 0;
    
    let generatedGreenScoreRunFactor = Math.min(100, Math.max(20, Math.round(100 - (wasteRatioPercentage * 2.5))));
    FS_STATE.greenScoreAccumulator = Math.round(((FS_STATE.greenScoreAccumulator * (FS_STATE.predictionsCount - 1)) + generatedGreenScoreRunFactor) / FS_STATE.predictionsCount);
    
    let computedMacroWasteReductionProgressIndex = Math.min(95, Math.max(10, Math.round(35 + (FS_STATE.predictionsCount * 1.5))));
    FS_STATE.accumulatedWasteReduction = computedMacroWasteReductionProgressIndex;

    // Shift new run parameters safely into structural history cache logs array matrix
    const generatedRunIdString = `RUN-${Math.floor(100 + Math.random() * 900)}`;
    FS_STATE.historicalRunsLog.unshift({
        id: generatedRunIdString,
        business: businessType,
        attendance: finalCalculatedAttendance,
        waste: predictedWasteMassKg,
        score: generatedGreenScoreRunFactor,
        timestamp: "Just Now"
    });

    if (FS_STATE.historicalRunsLog.length > 7) FS_STATE.historicalRunsLog.pop();

    persistStateToStorage();

    /**
     * UI DISPLAY INJECTION PIPELINE AND RENDERING COMMITS
     */
    // Header Metrics Blocks Updates
    document.getElementById("out-predicted-people").textContent = finalCalculatedAttendance.toLocaleString();
    
    const trendBadge = document.getElementById("out-demand-trend");
    trendBadge.textContent = activeTrendOutputClassification;
    trendBadge.className = "trend-badge " + "trend-" + activeTrendOutputClassification.toLowerCase().replace(/\s+/g, '-');

    document.getElementById("out-confidence-pct").textContent = `${computedConfidenceScore}%`;
    document.getElementById("out-confidence-bar").style.width = `${computedConfidenceScore}%`;

    const riskPill = document.getElementById("out-waste-risk-pill");
    riskPill.textContent = evaluatedWasteRiskLevel;
    riskPill.className = "risk-pill " + riskPillCssClass;
    document.getElementById("out-waste-risk-label").textContent = evaluatedWasteRiskLevel;

    // Allocations Matrix Table Render Compilation Loop Block
    const tableBody = document.getElementById("out-allocation-table-body");
    tableBody.innerHTML = "";
    allocationsOutputLedger.forEach(item => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td><strong>${item.name}</strong></td>
            <td class="font-bold text-primary">${item.val.toLocaleString()} ${item.unit}</td>
            <td class="text-muted">+${item.buffer} ${item.unit}</td>
        `;
        tableBody.appendChild(row);
    });

    // Waste Meter Gauge Indicator Controls updates
    document.getElementById("out-waste-mass").textContent = `${predictedWasteMassKg} KG`;
    document.getElementById("out-waste-percentage-label").textContent = `${wasteRatioPercentage}% Bulk Loss Ratio`;
    document.getElementById("out-waste-gauge-fill").style.left = `${Math.min(100, Math.max(0, wasteRatioPercentage * 3.5))}%`;
    document.getElementById("out-waste-summary-narrative").textContent = `System calculations confirm a predictive food operational overhead volume risk value categorized as ${evaluatedWasteRiskLevel}. Automated resource allocation rules have applied stabilizing multipliers inside target formulation configurations.`;

    // Donation Grid Generation updates
    const donationContainer = document.getElementById("out-donation-cards-container");
    donationContainer.innerHTML = "";
    if (donationDestinationsGeneratedArray.length === 0) {
        donationContainer.innerHTML = `<div class="empty-state text-center text-muted grid-span-all">Volumetric loss parameters register within safety tolerances. Direct routing overrides not engaged.</div>`;
    } else {
        donationDestinationsGeneratedArray.forEach(org => {
            const card = document.createElement("div");
            card.className = "donation-card-item fade-in-entry";
            
            let pClass = "prio-normal";
            if (org.priority === "CRITICAL ACTION") pClass = "prio-critical";
            if (org.priority === "HIGH DISPATCH") pClass = "prio-high";

            card.innerHTML = `
                <div class="donation-card-header">
                    <span class="org-name text-main">${org.name}</span>
                    <span class="priority-tag ${pClass}">${org.priority}</span>
                </div>
                <p class="text-muted text-xs margin-top-xs">${org.desc}</p>
            `;
            donationContainer.appendChild(card);
        });
    }

    // Refresh layout indices state updates counters
    synchronizeDashboardCounters();
    
    // Auto visual warning flash indicator
    riskPill.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * DASHBOARD TELEMETRY AND GLOBAL COUNTER SYNCHRONIZATION PIPELINES
 */
function synchronizeDashboardCounters() {
    // Standard text field mappings bindings layout update parameters
    safeSetTextContent("count-predictions", FS_STATE.predictionsCount);
    safeSetTextContent("count-waste-reduction", `${FS_STATE.accumulatedWasteReduction}%`);
    safeSetTextContent("count-green-score", FS_STATE.greenScoreAccumulator);
    safeSetTextContent("count-food-saved", FS_STATE.foodSavedKg);
    safeSetTextContent("count-co2-saved", `${FS_STATE.co2SavedKg} KG`);
    safeSetTextContent("count-donations", FS_STATE.donationsInvoked);

    // Update Global Recent Run Logs Element Area Layouts
    const logBox = document.getElementById("recent-runs-log");
    if (logBox) {
        if (FS_STATE.historicalRunsLog.length === 0) {
            logBox.innerHTML = `<div class="empty-state text-center text-muted">No configuration executions logged in local instance yet.</div>`;
        } else {
            logBox.innerHTML = "";
            FS_STATE.historicalRunsLog.forEach(log => {
                const item = document.createElement("div");
                item.className = "log-row-entry fade-in-entry";
                item.innerHTML = `
                    <div>
                        <span class="font-bold text-primary margin-right-xs">${log.id}</span>
                        <span class="uppercase text-muted text-xs">[${log.business}]</span>
                    </div>
                    <div class="text-muted">Attendance: <span class="text-main font-bold">${log.attendance}</span></div>
                    <div>Loss: <span class="text-danger font-bold">${log.waste} KG</span></div>
                    <div class="badge-pill bg-secondary-soft text-secondary text-xs">Score: ${log.score}</div>
                `;
                logBox.appendChild(item);
            });
        }
    }

    // Update Sustainability View Dynamic Dial Elements UI Components Contexts
    const circle = document.getElementById("sust-radial-circle");
    const textScore = document.getElementById("sust-green-score-txt");
    const badgeRating = document.getElementById("sust-rating-badge");
    const sdgPct = document.getElementById("sust-sdg-pct");
    const sdgBar = document.getElementById("sust-sdg-bar");
    const savedMass = document.getElementById("sust-saved-mass");
    const co2Offset = document.getElementById("sust-co2-saved");

    if (circle && textScore) {
        const score = FS_STATE.greenScoreAccumulator;
        textScore.textContent = score;
        
        // Calculate stroke perimeter offset boundaries (Radius 40 -> 2 * PI * 40 = 251.2)
        const perimeter = 251.2;
        const offsetValue = perimeter - ((score / 100) * perimeter);
        circle.style.strokeDashoffset = offsetValue;

        // Apply visual rank badge classifications layout matrix parameters
        let rank = "Bronze";
        circle.style.stroke = "var(--danger)";
        if (score > 50) { rank = "Silver"; circle.style.stroke = "var(--accent)"; }
        if (score > 75) { rank = "Gold"; circle.style.stroke = "var(--primary)"; }
        if (score > 88) { rank = "Platinum"; circle.style.stroke = "var(--secondary)"; }
        badgeRating.textContent = rank;

        // Sync auxiliary progress bars matrices
        if(sdgPct) sdgPct.textContent = `${Math.round(score * 0.95)}% Alignment Matrix`;
        if(sdgBar) sdgBar.style.width = `${Math.round(score * 0.95)}%`;
        if(savedMass) savedMass.textContent = `${FS_STATE.foodSavedKg.toLocaleString()} KG Saved`;
        if(co2Offset) co2Offset.textContent = `${FS_STATE.co2SavedKg.toLocaleString()} KG CO₂e`;
    }
}

function safeSetTextContent(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
}

/**
 * NATURAL LANGUAGE KEYWORD SENTIMENT PROCESSING ENGINE MODULE
 */
function processTextFeedbackSentimentMatrix() {
    const textInput = document.getElementById("feedback-text-area-input").value.trim();
    if (!textInput) {
        alert("Provide textual documentation context payload strings to execute syntax analysis processing runs.");
        return;
    }

    // Heuristics Dictionaries Matrix Framework Arrays
    const positiveKeywordsArray = ["delicious", "phenomenal", "excellent", "perfect", "good", "great", "tasty", "love", "amazing", "optimal", "saved", "efficient", "clean", "wonderful", "satisfied"];
    const negativeKeywordsArray = ["waste", "wasted", "excess", "dumped", "bin", "bins", "bad", "poor", "incorrect", "overflow", "terrible", "thrown", "over-prepared", "overprepared", "leftover", "leftovers", "disposal"];
    const neutralKeywordsArray = ["standard", "average", "adequate", "ok", "normal", "moderate", "usual", "expected"];

    const workingStringLower = textInput.toLowerCase();
    
    let scorePositiveHits = 0;
    let scoreNegativeHits = 0;
    let scoreNeutralHits = 0;

    positiveKeywordsArray.forEach(w => { if(workingStringLower.includes(w)) scorePositiveHits += 1; });
    negativeKeywordsArray.forEach(w => { if(workingStringLower.includes(w)) scoreNegativeHits += 1; });
    neutralKeywordsArray.forEach(w => { if(workingStringLower.includes(w)) scoreNeutralHits += 1; });

    // Processing aggregate vector equations
    let analyticalSentimentScalar = 0.00;
    let classificationResultString = "Neutral Baseline";
    let themeClassPillColor = "bg-accent";
    let targetRotationAngleDegrees = 0; // 0 represents clean centered vertical layout context values

    let totalWeightIndexSum = scorePositiveHits + scoreNegativeHits + scoreNeutralHits;

    if (totalWeightIndexSum > 0) {
        analyticalSentimentScalar = (scorePositiveHits - scoreNegativeHits) / (scorePositiveHits + scoreNegativeHits + 0.5);
        analyticalSentimentScalar = Math.round(analyticalSentimentScalar * 100) / 100;
        
        if (analyticalSentimentScalar > 0.15) {
            classificationResultString = "Optimal System Performance";
            themeClassPillColor = "bg-secondary";
            targetRotationAngleDegrees = Math.min(90, Math.max(15, analyticalSentimentScalar * 80));
        } else if (analyticalSentimentScalar < -0.15) {
            classificationResultString = "Material Surplus Overload Warning";
            themeClassPillColor = "bg-danger";
            targetRotationAngleDegrees = Math.max(-90, Math.min(-15, analyticalSentimentScalar * 80));
        } else {
            classificationResultString = "Nominal Target Variance Maintenance";
            themeClassPillColor = "bg-primary";
            targetRotationAngleDegrees = 0;
        }
    }

    // UI Configuration Animations Update
    document.getElementById("sent-needle-element").style.transform = `rotate(${targetRotationAngleDegrees}deg)`;
    document.getElementById("sent-score-label").textContent = (analyticalSentimentScalar >= 0 ? "+" : "") + analyticalSentimentScalar.toFixed(2);
    
    const classificationPill = document.getElementById("sent-classification-pill");
    classificationPill.textContent = classificationResultString;
    classificationPill.className = `badge-pill text-dark font-bold text-xs ${themeClassPillColor} margin-top-xs inline-block`;

    // Dynamic Context Action Instruction Cards Generation Pipeline Rules
    const directiveContainer = document.getElementById("sent-directives-injection-container");
    directiveContainer.innerHTML = "";

    let mitigationCardsArrayData = [];
    if (classificationResultString.includes("Optimal")) {
        mitigationCardsArrayData = [
            { title: "Maintain Volume Profiles", text: "Portion baseline mappings match active kitchen preparation throughput loops correctly. Lock down active menu combo scaling limits.", type: "dir-positive" },
            { title: "Log Execution Template", text: "Export current core structural variables matrices as benchmark deployment parameters for future seasonal aggregations.", type: "dir-positive" }
        ];
    } else if (classificationResultString.includes("Surplus")) {
        mitigationCardsArrayData = [
            { title: "Enforce Immediate 15% Scaling Drop", text: "Unstructured user comments flag immediate visual over-preparation metrics inside main base components. Downscale next allocation sequence values.", type: "dir-negative" },
            { title: "Deploy Civil Logistics Courier Routing", text: "Engage real-time local shelter collection channels immediately to prevent bulk payload sink dumps into localized environment grids.", type: "dir-negative" }
        ];
    } else {
        mitigationCardsArrayData = [
            { title: "Fine-Tune Individual Side curry Margins", text: "Standard nominal performance patterns are detected. Fine-tune buffer variance variables by small -5% margins to evaluate changes.", type: "dir-neutral" }
        ];
    }

    mitigationCardsArrayData.forEach(card => {
        const item = document.createElement("div");
        item.className = `directive-item-alert ${card.type} fade-in-entry`;
        item.innerHTML = `
            <div class="directive-heading text-main">${card.title}</div>
            <p class="text-muted text-xs">${card.text}</p>
        `;
        directiveContainer.appendChild(item);
    });
}

/**
 * ARCHITECTURAL HIGH-PERFORMANCE HIGH-DPI PURE HTML5 CANVAS GRAPHICS ENGINE MODULE
 * Custom Vector coordinate tracking algorithms plotting device pixel lines offline.
 */
function renderAllVectorCharts() {
    // Canvas contexts index listing map pipelines arrays
    renderSingleVectorLineChart("chart-canvas-customer", [160, 185, 210, 195, 230, 245, 220], "Expected Base Curve", "#4f46e5");
    renderSingleVectorBarChart("chart-canvas-attendance", [450, 620, 310, 850, 1200], ["Hotel", "Cater", "Fest", "Corp", "Coll"], "Attendance Scales", "#10b981");
    renderSingleVectorLineChart("chart-canvas-waste", [45, 62, 28, 93, 110, 140, 85], "Calculated Loss Mass (KG)", "#ef4444");
    renderSingleVectorBarChart("chart-canvas-savings", [140, 290, 530, 110, 420], ["Jan", "Feb", "Mar", "Apr", "May"], "Capital Savings ($)", "#f59e0b");
    renderSingleVectorLineChart("chart-canvas-sustainability", [62, 68, 74, 71, 79, 85, 92], "Green Score Timeline Matrix", "#10b981");
}

function renderSingleVectorLineChart(canvasId, datasetArray, datasetLabelString, primaryColorHexValue) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    
    // Internal coordinate size re-mapping to neutralize display resolution blurring loops
    const rectWidth = canvas.parentElement.clientWidth;
    const rectHeight = canvas.parentElement.clientHeight;
    
    canvas.width = rectWidth * dpr;
    canvas.height = rectHeight * dpr;
    ctx.scale(dpr, dpr);

    // Clear graphics memory buffers area layout contexts
    ctx.clearRect(0, 0, rectWidth, rectHeight);

    const paddingX = 45;
    const paddingY = 35;
    const graphWidth = rectWidth - paddingX - 20;
    const graphHeight = rectHeight - paddingY - 20;

    // Evaluate mathematical axis limit factors boundary maps
    const maximumValueBound = Math.max(...datasetArray, 10) * 1.15;
    const dataPointsLength = datasetArray.length;

    // Detect structural theme status variables to calibrate grid lines coloration rules
    const isDarkThemeActive = document.body.classList.contains("dark-theme");
    const gridColorHexValue = isDarkThemeActive ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.06)";
    const textLabelColorHexValue = isDarkThemeActive ? "#64748b" : "#475569";

    // Draw Background Grid Reference Vectors Lines Array Loop
    ctx.strokeStyle = gridColorHexValue;
    ctx.lineWidth = 1;
    ctx.font = "10px sans-serif";
    ctx.fillStyle = textLabelColorHexValue;

    const verticalTicksCount = 4;
    for (let i = 0; i <= verticalTicksCount; i++) {
        const yCoordinateValue = paddingY + graphHeight - (i * (graphHeight / verticalTicksCount));
        const correspondingLabelNumericValue = Math.round((i * (maximumValueBound / verticalTicksCount)));
        
        ctx.beginPath();
        ctx.moveTo(paddingX, yCoordinateValue);
        ctx.lineTo(paddingX + graphWidth, yCoordinateValue);
        ctx.stroke();

        ctx.fillText(correspondingLabelNumericValue, 10, yCoordinateValue + 4);
    }

    // Build line data vector paths calculations loop
    ctx.beginPath();
    ctx.strokeStyle = primaryColorHexValue;
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    let plannedCoordinatePointsArray = [];

    for (let i = 0; i < dataPointsLength; i++) {
        const xCoordinateValue = paddingX + (i * (graphWidth / (dataPointsLength - 1)));
        const yCoordinateValue = paddingY + graphHeight - ((datasetArray[i] / maximumValueBound) * graphHeight);
        
        plannedCoordinatePointsArray.push({ x: xCoordinateValue, y: yCoordinateValue });

        if (i === 0) {
            ctx.moveTo(xCoordinateValue, yCoordinateValue);
        } else {
            ctx.lineTo(xCoordinateValue, yCoordinateValue);
        }
    }
    ctx.stroke();

    // Render underlying transparent area gradient masks filling channels
    ctx.lineTo(plannedCoordinatePointsArray[plannedCoordinatePointsArray.length - 1].x, paddingY + graphHeight);
    ctx.lineTo(plannedCoordinatePointsArray[0].x, paddingY + graphHeight);
    ctx.closePath();
    ctx.fillStyle = primaryColorHexValue + "15"; // Append alpha transparency channel bits masks
    ctx.fill();

    // Draw interactive dot pointer tags markers overlays bounds
    ctx.fillStyle = primaryColorHexValue;
    plannedCoordinatePointsArray.forEach((pt, index) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, 2 * Math.PI);
        ctx.fill();

        // Draw individual data point labels on top for high professional completeness
        ctx.fillStyle = textLabelColorHexValue;
        ctx.font = "9px sans-serif";
        ctx.fillText(datasetArray[index].toString(), pt.x - 6, pt.y - 8);
        ctx.fillStyle = primaryColorHexValue; // restore context fill color configuration
    });

    // Draw Horizontal Bottom Category Ticks Text Labels array loops
    ctx.fillStyle = textLabelColorHexValue;
    ctx.font = "10px sans-serif";
    for (let i = 0; i < dataPointsLength; i++) {
        const xCoord = paddingX + (i * (graphWidth / (dataPointsLength - 1)));
        ctx.fillText(`T-${dataPointsLength - 1 - i}`, xCoord - 10, paddingY + graphHeight + 16);
    }
}

function renderSingleVectorBarChart(canvasId, datasetArray, labelsArray, datasetLabelString, barColorHexValue) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    
    const rectWidth = canvas.parentElement.clientWidth;
    const rectHeight = canvas.parentElement.clientHeight;
    
    canvas.width = rectWidth * dpr;
    canvas.height = rectHeight * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, rectWidth, rectHeight);

    const paddingX = 45;
    const paddingY = 35;
    const graphWidth = rectWidth - paddingX - 20;
    const graphHeight = rectHeight - paddingY - 20;

    const maximumValueBound = Math.max(...datasetArray, 10) * 1.15;
    const dataPointsLength = datasetArray.length;

    const isDarkThemeActive = document.body.classList.contains("dark-theme");
    const gridColorHexValue = isDarkThemeActive ? "rgba(255, 255, 255, 0.05)" : "rgba(15, 23, 42, 0.06)";
    const textLabelColorHexValue = isDarkThemeActive ? "#64748b" : "#475569";

    // Grid vertical ticks rendering blocks loops
    ctx.strokeStyle = gridColorHexValue;
    ctx.lineWidth = 1;
    ctx.font = "10px sans-serif";
    ctx.fillStyle = textLabelColorHexValue;

    const verticalTicksCount = 4;
    for (let i = 0; i <= verticalTicksCount; i++) {
        const yCoordinateValue = paddingY + graphHeight - (i * (graphHeight / verticalTicksCount));
        const correspondingLabelNumericValue = Math.round((i * (maximumValueBound / verticalTicksCount)));
        
        ctx.beginPath();
        ctx.moveTo(paddingX, yCoordinateValue);
        ctx.lineTo(paddingX + graphWidth, yCoordinateValue);
        ctx.stroke();

        ctx.fillText(correspondingLabelNumericValue, 10, yCoordinateValue + 4);
    }

    // Render Geometric Box Bars Layout Matrices
    const standardAllocatedColumnWidthSpace = graphWidth / dataPointsLength;
    const structuralBarWidthPixels = standardAllocatedColumnWidthSpace * 0.60;

    for (let i = 0; i < dataPointsLength; i++) {
        const calculatedBarHeightPixels = (datasetArray[i] / maximumValueBound) * graphHeight;
        const xCoordinateValue = paddingX + (i * standardAllocatedColumnWidthSpace) + ((standardAllocatedColumnWidthSpace - structuralBarWidthPixels) / 2);
        const yCoordinateValue = paddingY + graphHeight - calculatedBarHeightPixels;

        // Render clean structural box vector outlines rectangles
        ctx.fillStyle = barColorHexValue;
        
        // Custom draw technique to generate smooth rounded corners on bar graphics vectors manually
        const radius = 4;
        ctx.beginPath();
        ctx.moveTo(xCoordinateValue, yCoordinateValue + calculatedBarHeightPixels);
        ctx.lineTo(xCoordinateValue, yCoordinateValue + radius);
        ctx.quadraticCurveTo(xCoordinateValue, yCoordinateValue, xCoordinateValue + radius, yCoordinateValue);
        ctx.lineTo(xCoordinateValue + structuralBarWidthPixels - radius, yCoordinateValue);
        ctx.quadraticCurveTo(xCoordinateValue + structuralBarWidthPixels, yCoordinateValue, xCoordinateValue + structuralBarWidthPixels, yCoordinateValue + radius);
        ctx.lineTo(xCoordinateValue + structuralBarWidthPixels, yCoordinateValue + calculatedBarHeightPixels);
        ctx.closePath();
        ctx.fill();

        // Draw Value Label strings over bars components mapping nodes
        ctx.fillStyle = textLabelColorHexValue;
        ctx.font = "9px sans-serif";
        ctx.fillText(datasetArray[i].toString(), xCoordinateValue + (structuralBarWidthPixels / 2) - 10, yCoordinateValue - 6);

        // Draw Category bottom text labels fields entries nodes
        const currentCategoryLabelText = labelsArray[i] || "";
        ctx.fillText(currentCategoryLabelText, xCoordinateValue + (structuralBarWidthPixels / 2) - 14, paddingY + graphHeight + 16);
    }
}

/**
 * COLLAPSIBLE AI CHAT ASSISTANT ENGINE
 */
function initializeAIChat() {
    const fab = document.getElementById("ai-chat-fab");
    const windowEl = document.getElementById("ai-chat-window");
    const closeBtn = document.getElementById("ai-chat-close-btn");
    const chatBody = document.getElementById("ai-chat-body");
    const chatInput = document.getElementById("ai-chat-input");
    const sendBtn = document.getElementById("ai-chat-send-btn");
    const suggestions = document.getElementById("chat-suggestions");

    if (!fab || !windowEl || !closeBtn || !chatBody || !chatInput || !sendBtn) return;

    // Toggle Chat Window Open/Close
    fab.addEventListener("click", (e) => {
        e.stopPropagation();
        windowEl.classList.toggle("open");
        if (windowEl.classList.contains("open")) {
            chatInput.focus();
        }
    });

    closeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        windowEl.classList.remove("open");
    });

    // Close chat if clicked outside the window, keeping fab clickable
    document.addEventListener("click", (e) => {
        if (windowEl.classList.contains("open") && !windowEl.contains(e.target) && !fab.contains(e.target)) {
            windowEl.classList.remove("open");
        }
    });

    // Send Handlers
    const handleUserSend = () => {
        const text = chatInput.value.trim();
        if (!text) return;
        chatInput.value = "";
        processUserQuery(text);
    };

    sendBtn.addEventListener("click", handleUserSend);
    chatInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            handleUserSend();
        }
    });

    // Suggestion Chips Click Handler
    if (suggestions) {
        suggestions.querySelectorAll(".chat-chip").forEach(chip => {
            chip.addEventListener("click", () => {
                const questionType = chip.getAttribute("data-question");
                let queryText = chip.textContent;
                
                // Process direct chip clicks
                processUserQuery(queryText);
            });
        });
    }

    function processUserQuery(text) {
        // 1. Append User Message
        appendChatMessage(text, "user");

        // 2. Add Typing Indicator
        const typingIndicator = appendTypingIndicator();

        // 3. Generate Smart Heuristic Response
        const responseText = generateSmartResponse(text);

        // 4. Delay and Reply
        setTimeout(() => {
            removeTypingIndicator(typingIndicator);
            appendChatMessage(responseText, "ai");
        }, 1000 + Math.random() * 800); // realistic typing delay
    }

    function appendChatMessage(text, sender) {
        const msg = document.createElement("div");
        msg.className = `chat-message ${sender}-message`;
        msg.innerHTML = text; // allow bold and simple formatting tags safely
        chatBody.appendChild(msg);
        scrollToBottom();
    }

    function appendTypingIndicator() {
        const bubble = document.createElement("div");
        bubble.className = "chat-message ai-message typing-indicator-bubble";
        bubble.innerHTML = `
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;
        chatBody.appendChild(bubble);
        scrollToBottom();
        return bubble;
    }

    function removeTypingIndicator(indicator) {
        if (indicator && indicator.parentNode) {
            indicator.parentNode.removeChild(indicator);
        }
    }

    function scrollToBottom() {
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function generateSmartResponse(query) {
        const q = query.toLowerCase();

        if (q.includes("metric") || q.includes("green score") || q.includes("saved") || q.includes("co2") || q.includes("carbon")) {
            return `Here are your current FoodSaver AI platform statistics:
            <br>• <strong>Predictions Run:</strong> ${FS_STATE.predictionsCount} calculations
            <br>• <strong>Averted Food Waste:</strong> ${FS_STATE.foodSavedKg} KG saved
            <br>• <strong>Carbon Equivalent Prevented:</strong> ${FS_STATE.co2SavedKg} KG CO₂e
            <br>• <strong>Redistributions Engaged:</strong> ${FS_STATE.donationsInvoked} instances
            <br>• <strong>Average Green Score:</strong> ${FS_STATE.greenScoreAccumulator} / 100
            <br><br>Keep running Scenario models to increase your Green Score!`;
        }

        if (q.includes("waste") || q.includes("reduce") || q.includes("prevent") || q.includes("mitigate") || q.includes("risk")) {
            return `To systematically reduce food waste:
            <br>1. Select the correct <strong>Target Industry Sector</strong>.
            <br>2. Enter RSVP counts, meteorological data, and seasonal multipliers.
            <br>3. Pick the portion menu bundle combo matching your demographic.
            <br>4. Run the prediction. The system applies a <strong>12% industrial buffer margin</strong> and warns you if predicted waste percentage exceeds 10%.`;
        }

        if (q.includes("donation") || q.includes("logistics") || q.includes("shelter") || q.includes("harvest") || q.includes("route")) {
            return `FoodSaver AI features real-time <strong>Donation Matching Logistics</strong>:
            <br>• When waste exceeds <strong>5 KG</strong>, localized shelter couriers are queued.
            <br>• For waste over <strong>40 KG</strong>, priority dispatch routes to shelter centers (e.g. St. Jude Welfare) are generated.
            <br>• Bulk waste exceeding <strong>150 KG</strong> engages high priority routing to central hubs like Metro Harvest Central.`;
        }

        if (q.includes("recipe") || q.includes("portion") || q.includes("menu") || q.includes("combo") || q.includes("south indian") || q.includes("north indian") || q.includes("biryani")) {
            return `Our Portion Matrix supports 10 distinct Menu Profiles, adjusted by <strong>Vegetarian (Veg) and Non-Vegetarian (Non-Veg) multiplier variables</strong>. For example:
            <br>• <strong>Biryani Combo:</strong> 320g Rice, 120g Curry, 60g Sweet per portion.
            <br>• <strong>South Indian Array:</strong> 220g Rice, 180g Curry, 60g Sweet, 200ml Beverage.
            <br>• <strong>North Indian Array:</strong> 140g Rice, 240g Curry, 70g Sweet, 150ml Beverage.`;
        }

        if (q.includes("help") || q.includes("hello") || q.includes("hi") || q.includes("hey") || q.includes("assistant")) {
            return `Hi there! I am the FoodSaver AI Assistant. How can I help you?
            <br>You can ask me about:
            <br>• <strong>"Show my metrics"</strong> - current sustainability score and stats
            <br>• <strong>"How to reduce waste"</strong> - planning tips and multipliers
            <br>• <strong>"Donation logistics"</strong> - routing guidelines
            <br>• <strong>"Recipe portions"</strong> - combo bundle weights`;
        }

        // Default heuristic response
        return `Interesting query! While I compile telemetry details, remember you can fine-tune Scenario variables in the <strong>Smart Prediction</strong> section, check Canvas coordinate projections in <strong>Advanced Analytics</strong>, or parse textual canteen comments under <strong>Feedback Sentiment</strong>. Let me know how else I can assist!`;
    }
}