// --- 1. CONFIGURARE ȘI DATE ---
let studentData = { id: "", name: "", grade: "", school: "", country: "", level: "" };
let currentQuestionIndex = 0;
let quizScore = 0;
let readingScore = 0;
let userHistory = { quiz: [], reading: [] };

// --- 2. LIBRĂRIA DE CONȚINUT COMPLETĂ ---
const contentLibrary = {
    B2: {
        quiz: [
            { q: "What is the primary goal of permaculture?", o: ["Maximizing yield", "Mimicking natural ecosystems", "Using synthetic fertilizers", "Monoculture"], a: 1 },
            { q: "Which process involves capturing carbon in the soil?", o: ["Soil erosion", "Carbon sequestration", "Deforestation", "Overgrazing"], a: 1 },
            { q: "Organic farming prohibits the use of...", o: ["Compost", "Crop rotation", "Synthetic pesticides", "Irrigation"], a: 2 },
            { q: "A major cause of soil exhaustion is...", o: ["Polyculture", "Intensive monoculture", "Mulching", "Rainwater harvesting"], a: 1 },
            { q: "Biodiversity refers to...", o: ["One seed type", "Variety of life", "Mechanical cost", "Growth speed"], a: 1 },
            { q: "Crop rotation is used to...", o: ["Deplete nutrients", "Prevent pest cycles", "Use chemicals", "Decrease yield"], a: 1 },
            { q: "What is 'green manure'?", o: ["Green paint", "Crops plowed back to soil", "Chemical waste", "Plastic covers"], a: 1 },
            { q: "Sustainable agriculture must be...", o: ["Complex", "Environmentally sound", "Expensive", "Dependent"], a: 1 },
            { q: "Which country is Baltic in our project?", o: ["Turkey", "Romania", "Latvia", "Macedonia"], a: 2 },
            { q: "What are 'pollinators'?", o: ["Tractors", "Insects like bees", "Sprays", "Pumps"], a: 1 },
            { q: "Precision agriculture uses...", o: ["Manual labor", "Data and GPS", "Myths", "Ignoring soil"], a: 1 },
            { q: "Mulching helps to...", o: ["Remove soil", "Retain moisture", "Burn residue", "Deep plow"], a: 1 },
            { q: "Carbon footprint measures...", o: ["Farm size", "GHG emissions", "Soil depth", "Seed count"], a: 1 },
            { q: "Agroforestry combines farming with...", o: ["Factories", "Trees", "Fishing", "Mining"], a: 1 },
            { q: "Renewable energy for farms includes...", o: ["Coal", "Solar panels", "Natural gas", "Diesel"], a: 1 },
            { q: "Drip irrigation helps to...", o: ["Flood fields", "Conserve water", "Evaporate", "Cool tools"], a: 1 },
            { q: "Compost is...", o: ["Recycled organic matter", "Plastic", "Synthetic", "Waste water"], a: 0 },
            { q: "Food security means...", o: ["Locks", "Access to safe food", "Exporting all", "High prices"], a: 1 },
            { q: "Eutrophication is caused by...", o: ["Trees", "Nutrient runoff", "Lack of rain", "Solar energy"], a: 1 },
            { q: "Farm to Fork strategy aims for...", o: ["Long routes", "Sustainable system", "More chemicals", "Waste"], a: 1 },
            { q: "Perennial plants...", o: ["Live over 2 years", "Die in a week", "Are plastic", "No roots"], a: 0 },
            { q: "Monoculture leads to...", o: ["Biodiversity", "Vulnerability to pests", "Soil health", "Lower costs"], a: 1 },
            { q: "Regenerative agriculture focuses on...", o: ["Destroying soil", "Restoring soil health", "Diesel", "Ignoring nature"], a: 1 },
            { q: "Cover crops prevent...", o: ["Hiding farms", "Soil erosion", "Insects", "Weeds"], a: 1 },
            { q: "Leaching is the...", o: ["Watering", "Loss of nutrients", "Harvesting", "Painting"], a: 1 },
            { q: "Seeds of Change is funded by...", o: ["NASA", "Erasmus+", "World Bank", "Shops"], a: 1 },
            { q: "Zero-hunger is a UN...", o: ["Movie", "SDG Goal", "Secret", "Short-term plan"], a: 1 },
            { q: "Which is a biotic factor?", o: ["Temperature", "Bacteria", "Sunlight", "pH"], a: 1 },
            { q: "Desertification results from...", o: ["Irrigation", "Land degradation", "Forests", "Rain"], a: 1 },
            { q: "Intercultural cooperation helps...", o: ["Isolate", "Exchange ideas", "Competition", "Reduce travel"], a: 1 }
        ],
        reading: {
            text: "Sustainable agriculture is no longer a choice but a global necessity. For decades, conventional farming has relied on heavy machinery and synthetic inputs. The Seeds of Change project (Romania, Latvia, Turkey, North Macedonia) explores permaculture. Healthy soil acts as a carbon sponge, mitigating climate change.",
            tasks: [
                { q: "Conventional farming prioritizes ecosystems.", a: false },
                { q: "The project involves 4 countries.", a: true },
                { q: "Permaculture is an alternative.", a: true },
                { q: "Cover crops deplete nitrogen.", a: false },
                { q: "Healthy soil fights climate change.", a: true },
                { q: "Soil degradation is a myth.", a: false },
                { q: "Regenerative farming is a living system.", a: true },
                { q: "Funded by local gov only.", a: false },
                { q: "Crop rotation manages nutrients.", a: true },
                { q: "Farmers only learn about machines.", a: false },
                { q: "It is a 'global necessity'.", a: true },
                { q: "Sequestration is a benefit.", a: true },
                { q: "Students are 'ambassadors'.", a: true },
                { q: "Synthetics are encouraged in regenerative.", a: false },
                { q: "Aims to maximize output at any cost.", a: false }
            ]
        }
    },
    C1: {
        quiz: [
            { q: "What does 'carbon neutrality' imply?", o: ["Zero emissions", "Balancing emissions with offsets", "No industry", "Nuclear only"], a: 1 },
            { q: "Which model minimizes waste?", o: ["Linear", "Circular", "Command", "Laissez-faire"], a: 1 },
            { q: "The 'Precautionary Principle' means...", o: ["Wait for certainty", "No limits", "Action despite uncertainty", "No accountability"], a: 2 },
            { q: "Monoculture's main risk to food security is...", o: ["Labor costs", "Pest susceptibility", "Harvesting speed", "Market prices"], a: 1 },
            { q: "Subsidized agriculture can...", o: ["Fair play", "Distort market prices", "Stop exports", "Guarantee organic"], a: 1 },
            { q: "Ecosystem services are...", o: ["Parks", "Nature's free benefits", "NGO services", "Cleaning sites"], a: 1 },
            { q: "Regenerative grazing aims to...", o: ["More hay", "Sequester carbon & soil health", "No livestock", "Synthetic feed"], a: 1 },
            { q: "Excessive runoff causes...", o: ["Xeriscaping", "Eutrophication", "Desertification", "Salinization"], a: 1 },
            { q: "Interspecific competition is between...", o: ["Same species", "Different species", "Farms", "Markets"], a: 1 },
            { q: "EU Green Deal neutral date:", o: ["2030", "2040", "2050", "2060"], a: 2 },
            { q: "Agroforestry is...", o: ["Cutting trees", "Integrating trees with crops", "Logging", "Greenhouses"], a: 1 },
            { q: "Keystone species...", o: ["Most abundant", "Large effect on environment", "Bottom of chain", "Decorative"], a: 1 },
            { q: "Food sovereignty emphasizes...", o: ["Trade dominance", "Right to healthy food", "GMO use", "Corporate control"], a: 1 },
            { q: "Stronger GHG than CO2:", o: ["Oxygen", "Methane", "Nitrogen", "Argon"], a: 1 },
            { q: "Biosecurity is...", o: ["Guards", "Organism prevention", "Cameras", "Loans"], a: 1 },
            { q: "Tragedy of the commons is...", o: ["A play", "Resource overexploitation", "Organic prices", "Transit lack"], a: 1 },
            { q: "Permitting is...", o: ["Free pollution", "Legal authorization", "Ignoring farms", "Subsidies"], a: 1 },
            { q: "Toxin accumulation is...", o: ["Biomagnification", "Biodegradation", "Photosynthesis", "Fixation"], a: 0 },
            { q: "Precision viticulture manages...", o: ["Labs", "Vineyard variability", "Hand stomping", "Uniform water"], a: 1 },
            { q: "CAP belongs to...", o: ["UN", "EU", "AU", "WTO"], a: 1 },
            { q: "Greywater is...", o: ["Toxic", "Used sink/shower water", "Rain only", "Toilet water"], a: 1 },
            { q: "Organic soil horizon:", o: ["A", "B", "O", "C"], a: 2 },
            { q: "Genetic erosion is...", o: ["Soil loss", "Diversity loss in crops", "DNA erosion", "Stronger seeds"], a: 1 },
            { q: "Polluter pays means...", o: ["Gov pays", "Polluter bears costs", "Free with permit", "Consumer tax"], a: 1 },
            { q: "Tillage is...", o: ["Harvesting", "Soil agitation", "Irrigation", "Fertilizing"], a: 1 },
            { q: "Invasive species...", o: ["Native", "Harmful expansion", "Endangered", "Nutrient-rich"], a: 1 },
            { q: "No-till farming...", o: ["No seeds", "No soil disturbance", "Hills only", "Manual tools"], a: 1 },
            { q: "Sustainable intensification:", o: ["More land", "Increase yield, no harm", "No farming", "Urban move"], a: 1 },
            { q: "Aquaponics is...", o: ["Sand crops", "Fish + Hydroponics", "Ocean farming", "Deep wells"], a: 1 },
            { q: "Carbon cycle describes...", o: ["Diamonds", "Carbon movement", "Cars", "One plant"], a: 1 }
        ],
        reading: {
            text: "Green Revolution 2.0 leverages ecological intelligence. Within 'Seeds of Change', students from Latvia, Romania, Turkey, and North Macedonia analyze nitrogen cycles. The EU’s Farm to Fork strategy aims to reconcile food security with planetary boundaries amidst geopolitical instability.",
            tasks: [
                { q: "GR 2.0 is same as mid-20th.", a: false },
                { q: "Ecological intelligence is key.", a: true },
                { q: "Regeneration is central.", a: true },
                { q: "Project ignores nitrogen.", a: false },
                { q: "Farm to Fork balances needs.", a: true },
                { q: "Supply chains are immune.", a: false },
                { q: "Markets open to change.", a: false },
                { q: "Partners study microbial health.", a: true },
                { q: "Project only plants trees.", a: false },
                { q: "Boundaries are irrelevant.", a: false },
                { q: "Transition is easy.", a: false },
                { q: "Eco intelligence vs chemical.", a: true },
                { q: "Must reassess relationship.", a: true },
                { q: "Supply chain is obstacle.", a: true },
                { q: "Students analyze cycles.", a: true }
            ]
        }
    },
    C2: {
        quiz: [
            { q: "Which term describes unintended consequences of environmental policy?", o: ["Collateral damage", "Externalities", "Market failure", "Policy paradox"], a: 1 },
            { q: "Objective of 'rewilding'?", o: ["Gardening", "Restoring natural processes/apex predators", "Urban beautification", "Timber expansion"], a: 1 },
            { q: "In agroecology, 'trophic cascades' are...", o: ["Filters", "Indirect interactions controlling ecosystems", "Waterfalls", "Processing"], a: 1 },
            { q: "Environmental Kuznets Curve suggests...", o: ["Wealth always pollutes", "Pollution declines after a certain development point", "No pollution", "No value"], a: 1 },
            { q: "Legal personhood for natural features is...", o: ["Eco-capitalism", "Rights of Nature", "Anthropocentrism", "Stewardship"], a: 1 },
            { q: "Main use of 'biochar'?", o: ["Tractor fuel", "Soil fertility & carbon sequestration", "Pesticide", "Cleaning"], a: 1 },
            { q: "Jevons Paradox posits that efficiency leads to...", o: ["Lower use", "Increased total consumption", "Depletion in a week", "No change"], a: 1 },
            { q: "Mitigate 'genetic bottlenecking' by...", o: ["Cloning", "Cultivating heirloom varieties", "F1 hybrids", "Monocultures"], a: 1 },
            { q: "Embedded water is...", o: ["Inside fruit", "Total volume used to produce a product", "Aquifers", "Washing water"], a: 1 },
            { q: "Albedo effect role:", o: ["Growth speed", "Surface reflectivity", "Taste", "Oxygen count"], a: 1 },
            { q: "Treaty for wetlands:", o: ["Kyoto", "Ramsar", "Paris", "Montreal"], a: 1 },
            { q: "Phytoremediation is...", o: ["Mechanical cleaning", "Using plants to clean soil/water", "Fertilization", "Plant disease"], a: 1 },
            { q: "Deep Ecology advocates for...", o: ["Mining", "Inherent worth of all beings", "Trash collection", "Efficiency"], a: 1 },
            { q: "Nitrate to nitrogen gas by bacteria is...", o: ["Nitrification", "Denitrification", "Ammonification", "Assimilation"], a: 1 },
            { q: "Silvopasture is...", o: ["Silver crops", "Integrating trees, forage, and livestock", "Mushrooms", "Deep sea"], a: 1 },
            { q: "Planetary Boundaries popularized by...", o: ["NASA", "Stockholm Resilience Centre", "IPCC", "Greenpeace"], a: 1 },
            { q: "Allelopathy is...", o: ["Insect", "Chemical inhibition between plants", "Nutrient", "Technique"], a: 1 },
            { q: "Variety of crops in a single system is...", o: ["Alpha", "Agrobiodiversity", "Gamma", "Taxonomy"], a: 1 },
            { q: "Nagoya Protocol deals with...", o: ["Climate", "Access/Benefit-sharing of genetic resources", "Plastic", "Birds"], a: 1 },
            { q: "Vermicomposting uses...", o: ["High heat", "Worm species", "Chemicals", "Deep pits"], a: 1 },
            { q: "Anthropocene epoch is defined by...", o: ["Dinosaurs", "Human impact on ecosystems", "Ice age", "Fire"], a: 1 },
            { q: "Vertical farming urban advantage:", o: ["More land", "Reducing food miles/maximizing space", "Pesticides", "Sunlight only"], a: 1 },
            { q: "Index for lifestyle impact:", o: ["BMI", "Ecological Footprint", "GDP", "CPI"], a: 1 },
            { q: "Soil solarization uses...", o: ["Solar panels", "Plastic covers to kill pests with sun heat", "Yellow paint", "Sun crops"], a: 1 },
            { q: "Common Heritage of Mankind applies to...", o: ["Backyards", "Deep seabed/outer space", "Parks", "Farms"], a: 1 },
            { q: "Biomimicry is...", o: ["Books", "Modeling products on biological entities", "Bird calls", "Cloning"], a: 1 },
            { q: "Element cycle affected by Haber-Bosch:", o: ["Carbon", "Nitrogen", "Phosphorus", "Sulfur"], a: 1 },
            { q: "Permaculture zoning is based on...", o: ["Politics", "Frequency of human use", "Soil type", "Size"], a: 1 },
            { q: "Stockholm Convention aims to eliminate...", o: ["CO2", "POPs (Persistent Organic Pollutants)", "Bags", "Weeds"], a: 1 },
            { q: "Most desirable soil structure:", o: ["Platy", "Granular", "Blocky", "Columnar"], a: 1 }
        ],
        reading: {
            text: "Seeds of Change initiative operates within a blurred socio-ecological framework. Regenerative practices must transcend carbon arithmetic to restore holistic trophic networks. Geopolitical fissures catalyze localized resilience across the Erasmus+ network. Synthesis of indigenous wisdom and biotechnological advancements fights ecological collapse.",
            tasks: [
                { q: "Clear separation between humans/nature.", a: false },
                { q: "Regeneration is more than carbon counting.", a: true },
                { q: "Geopolitical issues can help resilience.", a: true },
                { q: "Project is only tech-focused.", a: false },
                { q: "Trophic networks are irrelevant.", a: false },
                { q: "Indigenous wisdom is valuable.", a: true },
                { q: "Text warns of systemic collapse.", a: true },
                { q: "Ethics are decreasing.", a: false },
                { q: "Dichotomy is becoming less clear.", a: true },
                { q: "Project avoids geopolitical fissures.", a: false },
                { q: "Holistic restoration is secondary.", a: false },
                { q: "Biotech is viewed negatively.", a: false },
                { q: "Synthesis of knowledge is encouraged.", a: true },
                { q: "Resilience needs global chains only.", a: false },
                { q: "Erasmus+ partners are key in stewardship.", a: true }
            ]
        }
    }
};

// --- 3. LOGICĂ NAVIGARE ȘI MENIURI ---
const appContainer = document.getElementById('app-container');

document.addEventListener('submit', function(e) {
    if (e.target.id === 'student-form') {
        e.preventDefault();
        studentData.name = document.getElementById('name').value;
        studentData.grade = document.getElementById('grade').value;
        studentData.school = document.getElementById('school').value;
        studentData.country = document.getElementById('country').value;
        showLevelSelection();
    }
});

function showLevelSelection() {
    appContainer.innerHTML = `
        <section class="fade-in text-center">
            <h2>Step 1: Select Proficiency Level</h2>
            <div class="menu-grid">
                <button class="menu-btn" onclick="setLevel('B2')">Level B2</button>
                <button class="menu-btn" onclick="setLevel('C1')">Level C1</button>
                <button class="menu-btn" onclick="setLevel('C2')">Level C2</button>
            </div>
        </section>
    `;
}

window.setLevel = function(lv) {
    studentData.level = lv;
    showMainMenu();
};

function showMainMenu() {
    appContainer.innerHTML = `
        <section class="fade-in text-center">
            <h2>Welcome, ${studentData.name}</h2>
            <p>Target Level: <strong>${studentData.level}</strong></p>
            <div class="menu-grid">
                <button class="menu-btn" onclick="startQuiz()">📝 Quiz (30 Questions)</button>
                <button class="menu-btn" onclick="startReading()">📖 Reading (15 Tasks)</button>
                <button class="menu-btn" onclick="showLevelSelection()" style="background:#eee; border-color:#999;">🔄 Change Level</button>
            </div>
            <p class="project-tag">Seeds of Change | Erasmus+</p>
        </section>
    `;
}

// --- 4. LOGICĂ QUIZ ---
window.startQuiz = function() {
    currentQuestionIndex = 0;
    quizScore = 0;
    userHistory.quiz = [];
    renderQuiz();
};

function renderQuiz() {
    const questions = contentLibrary[studentData.level].quiz;
    const q = questions[currentQuestionIndex];
    appContainer.innerHTML = `
        <section class="quiz-section fade-in">
            <h3>${studentData.level} Quiz: Question ${currentQuestionIndex + 1}/30</h3>
            <p class="question-text">${q.q}</p>
            <div class="options-grid">
                ${q.o.map((opt, i) => `<button class="option-btn" onclick="handleQuizAns(${i})">${opt}</button>`).join('')}
            </div>
        </section>
    `;
}

window.handleQuizAns = function(idx) {
    const questions = contentLibrary[studentData.level].quiz;
    const q = questions[currentQuestionIndex];
    const isCorrect = (idx === q.a);
    if(isCorrect) quizScore++;
    
    userHistory.quiz.push({
        question: q.q,
        studentAns: q.o[idx],
        correctAns: q.o[q.a],
        status: isCorrect ? "CORRECT" : "WRONG"
    });

    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length) renderQuiz();
    else showFinalActionScreen('quiz');
};

// --- 5. LOGICĂ READING ---
window.startReading = function() {
    readingScore = 0;
    userHistory.reading = [];
    const content = contentLibrary[studentData.level].reading;
    
    appContainer.innerHTML = `
        <section class="reading-section fade-in">
            <h2>Reading Comprehension (${studentData.level})</h2>
            <div class="reading-text">${content.text}</div>
            <div id="reading-tasks-container">
                ${content.tasks.map((task, i) => `
                    <div class="q-box" id="qr-${i}">
                        <p>${i+1}. ${task.q}</p>
                        <button class="option-btn" onclick="handleReadAns(${i}, true)">True</button>
                        <button class="option-btn" onclick="handleReadAns(${i}, false)">False</button>
                    </div>
                `).join('')}
            </div>
            <button class="menu-btn" onclick="showFinalActionScreen('reading')" style="margin-top:20px;">Finish & Archive Result</button>
        </section>
    `;
};

window.handleReadAns = function(i, val) {
    const content = contentLibrary[studentData.level].reading;
    const task = content.tasks[i];
    const isCorrect = (val === task.a);
    const box = document.getElementById(`qr-${i}`);
    
    if(box.classList.contains('answered')) return;
    box.classList.add('answered');

    if(isCorrect) { readingScore++; box.style.borderLeft = "5px solid green"; }
    else { box.style.borderLeft = "5px solid red"; }

    userHistory.reading.push({
        question: task.q,
        studentAns: val ? "True" : "False",
        correctAns: task.a ? "True" : "False",
        status: isCorrect ? "CORRECT" : "WRONG"
    });
};

// --- 6. SALVARE ȘI PDF RAPORT ---
function showFinalActionScreen(type) {
    const score = (type === 'quiz') ? quizScore : readingScore;
    const total = (type === 'quiz') ? 30 : 15;

    appContainer.innerHTML = `
        <section class="fade-in text-center">
            <h2>${type.toUpperCase()} Finished!</h2>
            <p class="score-display">Result: ${score} / ${total}</p>
            <div id="action-area">
                <p>To record your progress and finish, click the button below:</p>
                <button class="menu-btn" style="border-color:gold;" onclick="processFinalSave('${type}')">
                    ✅ Archive Results & Generate PDF
                </button>
            </div>
        </section>
    `;
}

window.processFinalSave = async function(type) {
    const actionArea = document.getElementById('action-area');
    let finalScore = (type === 'quiz') ? quizScore : readingScore;
    let finalHistory = (type === 'quiz') ? userHistory.quiz : userHistory.reading;

    const timestampId = new Date().getTime();
    const safeName = studentData.name.trim().replace(/\s+/g, '_');
    const customDocId = `${safeName}_${studentData.level}_${type}_${timestampId}`;

    try {
        if (window.db && window.setDoc && window.doc) {
            const docRef = window.doc(window.db, "detailed_attempts", customDocId);
            
            await window.setDoc(docRef, {
                student: studentData.name,
                school: studentData.school,
                country: studentData.country,
                level: studentData.level,
                type: type,
                score: finalScore,
                fullAnalysis: finalHistory,
                timestamp: new Date()
            });
            console.log("SEEDS: Saved as " + customDocId);
        }

        downloadPDF(type);

        actionArea.innerHTML = `
            <p style="color:green; font-weight:bold;">Success! Your report has been archived and downloaded.</p>
            <button class="menu-btn" onclick="showMainMenu()">Return to Hub</button>
        `;
    } catch (e) {
        console.error(e);
        downloadPDF(type);
        actionArea.innerHTML = `<p style="color:red;">Cloud save failed, but PDF was generated.</p>
                                <button class="menu-btn" onclick="showMainMenu()">Return to Hub</button>`;
    }
};

window.downloadPDF = function(type) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(16); doc.setTextColor(0, 51, 153);
    doc.text(`SEEDS OF CHANGE - ${type.toUpperCase()} REPORT`, 105, y, {align: "center"});
    
    y += 15; doc.setFontSize(10); doc.setTextColor(0, 0, 0);
    doc.text(`Student: ${studentData.name} | School: ${studentData.school} | Level: ${studentData.level}`, 20, y);
    y += 10; doc.line(20, y, 190, y); y += 10;

    const history = (type === 'quiz') ? userHistory.quiz : userHistory.reading;

    history.forEach((item, i) => {
        if(y > 275) { doc.addPage(); y = 20; }
        doc.setFont(undefined, 'bold');
        doc.text(`${i+1}. ${item.question}`, 20, y); y += 6;
        doc.setFont(undefined, 'normal');
        if(item.status === "CORRECT") {
            doc.setTextColor(0, 150, 0); doc.text(`Correct: ${item.studentAns}`, 25, y);
        } else {
            doc.setTextColor(200, 0, 0); doc.text(`Your choice: ${item.studentAns}`, 25, y);
            y += 5; doc.setTextColor(0, 100, 0); doc.text(`Correct answer: ${item.correctAns}`, 25, y);
        }
        doc.setTextColor(0, 0, 0); y += 8;
    });

    y += 10; doc.setFontSize(14);
    doc.text(`FINAL SCORE: ${(type === 'quiz' ? quizScore : readingScore)} / ${(type === 'quiz' ? 30 : 15)}`, 105, y, {align: "center"});
    doc.save(`Seeds_Report_${studentData.name}_${type}.pdf`);
};