// Experiment data - All questions from the MD file
const experiments = [
    {
        id: "experiment-1",
        title: "Study of different types of measuring tools",
        description: "Understanding various measuring instruments used in electrical circuits.",
        questions: [
            {
                question: "What is the main use of an ammeter in an electrical circuit?",
                answer: "To measure electric current flowing in a circuit."
            },
            {
                question: "How is an ammeter connected in a circuit: series or parallel?",
                answer: "In series with the circuit."
            },
            {
                question: "What is the main use of a voltmeter?",
                answer: "To measure potential difference (voltage) between two points."
            },
            {
                question: "A voltmeter is always connected in ______ with the load.",
                answer: "Parallel."
            },
            {
                question: "What does a wattmeter measure?",
                answer: "Electric power in watts."
            },
            {
                question: "Which instrument is used to measure electrical energy consumed over time?",
                answer: "Energy meter."
            },
            {
                question: "Which single instrument can work as ammeter, voltmeter, and ohmmeter?",
                answer: "Multimeter."
            },
            {
                question: "Which instrument measures current without breaking the circuit conductors?",
                answer: "Clamp meter."
            },
            {
                question: "What quantity does a tachometer measure?",
                answer: "Speed (rotational speed in rpm) of a rotating machine."
            },
            {
                question: "What is the function of a variac in the lab?",
                answer: "To provide a variable AC voltage output from a fixed AC input."
            }
        ]
    },
    {
        id: "experiment-2",
        title: "Study of V–I characteristics of tungsten lamp",
        description: "Investigating how current varies with voltage in tungsten filament lamps.",
        questions: [
            {
                question: "What is the aim of the V–I characteristics of tungsten lamp experiment?",
                answer: "To study how the current through a tungsten lamp varies with the applied voltage (its V–I characteristic)."
            },
            {
                question: "Tungsten lamp belongs to which type of lamp?",
                answer: "It is an incandescent lamp."
            },
            {
                question: "Why is tungsten used as the filament material?",
                answer: "Because tungsten has a very high melting point and high resistivity."
            },
            {
                question: "Is the V–I characteristic of a tungsten lamp linear or non‑linear?",
                answer: "Non‑linear."
            },
            {
                question: "As the voltage across a tungsten lamp increases, what happens to the filament temperature?",
                answer: "The filament temperature increases."
            },
            {
                question: "As the filament heats up, its resistance __________.",
                answer: "Increases."
            },
            {
                question: "Which main apparatus are used in this experiment?",
                answer: "Tungsten lamp, variac, ammeter, voltmeter, and switch."
            },
            {
                question: "What is the function of the variac in this experiment?",
                answer: "To vary the AC supply voltage smoothly applied to the tungsten lamp."
            },
            {
                question: "On the V–I graph for a tungsten lamp, what is plotted along the x‑axis and y‑axis?",
                answer: "Voltage (V) on the x‑axis and current (I) on the y‑axis."
            },
            {
                question: "What conclusion do you draw from the non‑linear V–I curve of a tungsten lamp?",
                answer: "The tungsten lamp is a non‑ohmic device, as its resistance changes with temperature and the current is not proportional to voltage."
            }
        ]
    },
    {
        id: "experiment-3",
        title: "Verification of Kirchhoff's Current Law (KCL)",
        description: "Verifying the law that the algebraic sum of currents at a junction is zero.",
        questions: [
            {
                question: "State Kirchhoff's Current Law (KCL).",
                answer: "The algebraic sum of all currents meeting at a junction is zero, i.e., ΣI = 0."
            },
            {
                question: "In simple words, what does KCL mean?",
                answer: "The total current entering a junction equals the total current leaving it."
            },
            {
                question: "What is the mathematical expression of KCL?",
                answer: "ΣI = 0, or I_in = I_out."
            },
            {
                question: "KCL is based on which fundamental principle?",
                answer: "Conservation of electric charge."
            },
            {
                question: "In the KCL experiment, how many ammeters are used and why?",
                answer: "3 ammeters — one to measure the incoming current and one each to measure the two branch currents leaving the junction."
            },
            {
                question: "What apparatus is used in this experiment?",
                answer: "DC supply (12V), 3 ammeters, and 3 resistors."
            },
            {
                question: "If I₁ = 4A enters a junction and I₂ = 1.5A leaves it, what is I₃ leaving the same junction?",
                answer: "I₃ = I₁ − I₂ = 4 − 1.5 = 2.5A."
            },
            {
                question: "KCL is applicable at which point of a circuit?",
                answer: "At a node or junction (any point where two or more conductors meet)."
            },
            {
                question: "How do you verify KCL in the lab practically?",
                answer: "Measure the incoming current and all outgoing branch currents separately using ammeters and confirm that their algebraic sum equals zero."
            },
            {
                question: "Can KCL be applied to both AC and DC circuits?",
                answer: "Yes, KCL applies to both AC and DC circuits."
            }
        ]
    },
    {
        id: "experiment-4",
        title: "Verification of Kirchhoff's Voltage Law (KVL)",
        description: "Verifying the law that the algebraic sum of voltages around a closed loop is zero.",
        questions: [
            {
                question: "State Kirchhoff's Voltage Law (KVL).",
                answer: "The algebraic sum of all voltages around any closed loop in a circuit is zero."
            },
            {
                question: "In simple words, what does KVL mean?",
                answer: "The total rise in voltage in a loop equals the total drop in voltage in the same loop."
            },
            {
                question: "What is the mathematical form of KVL for a loop?",
                answer: "ΣV = 0."
            },
            {
                question: "KVL is based on which basic principle?",
                answer: "Conservation of energy."
            },
            {
                question: "Name any four apparatus used in the KVL verification experiment.",
                answer: "AC power supply, resistors, ammeter, voltmeter (also breadboard, rheostat, connecting wires)."
            },
            {
                question: "In a series circuit with a supply of 12 V and two resistors, the measured drops are 5 V and 7 V. Does this satisfy KVL?",
                answer: "Yes, because 5 V + 7 V = 12 V, so ΣV = 0 around the loop."
            },
            {
                question: "In this experiment, how is the voltmeter connected to measure voltage across a resistor?",
                answer: "In parallel with that resistor."
            },
            {
                question: "Why is the same current assumed through all resistors in the KVL experiment?",
                answer: "Because the resistors are connected in series, so the same current flows through each."
            },
            {
                question: "What is meant by “algebraic sum of voltages” in KVL?",
                answer: "Voltage rises are taken with one sign and voltage drops with the opposite sign while adding around the loop."
            },
            {
                question: "Can KVL be applied to both DC and AC circuits?",
                answer: "Yes, KVL applies to both DC and AC circuits."
            }
        ]
    },
    {
        id: "experiment-5",
        title: "Verification of Superposition Theorem",
        description: "Demonstrating that the response in a linear bilateral network is the algebraic sum of responses from each source acting alone.",
        questions: [
            {
                question: "State the Superposition Theorem.",
                answer: "In a linear bilateral network with multiple independent sources, the response at any point equals the algebraic sum of responses from each source acting alone, with all other sources deactivated."
            },
            {
                question: "What do you do to a voltage source when deactivating it in superposition?",
                answer: "Replace it with a short circuit (wire)."
            },
            {
                question: "What do you do to a current source when deactivating it in superposition?",
                answer: "Replace it with an open circuit (break/remove it)."
            },
            {
                question: "Can Superposition Theorem be applied to non-linear circuits?",
                answer: "No, it only applies to linear bilateral networks."
            },
            {
                question: "Name the apparatus used in the Superposition Theorem experiment.",
                answer: "Superposition trainer kit, connecting wires, and multimeter."
            },
            {
                question: "If source V₁ alone gives current I₁ = 2A and source V₂ alone gives I₂ = 1A in the same direction, what is the total current?",
                answer: "I_total = I₁ + I₂ = 3A."
            },
            {
                question: "What does \"bilateral network\" mean in the context of this theorem?",
                answer: "A network where the properties (resistance/impedance) are the same regardless of the direction of current flow."
            },
            {
                question: "How do you verify the theorem practically in the lab?",
                answer: "Measure the response (current/voltage) with both sources ON, then with each source alone, and confirm that I_total ≈ I₁ + I₂."
            },
            {
                question: "Can Superposition Theorem be applied to calculate power directly?",
                answer: "No, power is not a linear quantity (P = I²R), so superposition cannot be directly used for power calculations."
            },
            {
                question: "What instrument is used to measure current/voltage in the superposition trainer kit experiment?",
                answer: "Multimeter."
            }
        ]
    },
    {
        id: "experiment-6",
        title: "Verification of Thevenin's Theorem",
        description: "Replacing a complex network with a simple equivalent circuit.",
        questions: [
            {
                question: "State Thevenin's Theorem.",
                answer: "Any linear bilateral network with voltage sources and resistances can be replaced by a single voltage source (Vth) in series with a resistance (Rth) connected to the load."
            },
            {
                question: "What is Vth called and how is it measured?",
                answer: "Vth is called Thevenin's voltage or open-circuit voltage. It is measured across the load terminals after removing the load resistor (R_L)."
            },
            {
                question: "What is Rth and how is it found in the lab?",
                answer: "Rth is Thevenin's equivalent resistance. It is found by switching off the supply, short-circuiting the voltage sources, and measuring resistance across the load terminals."
            },
            {
                question: "Write the formula for load current using Thevenin's equivalent.",
                answer: "$I_L = \\dfrac{V_{th}}{R_{th} + R_L}$"
            },
            {
                question: "What apparatus is used in this experiment?",
                answer: "Thevenin's trainer kit (and multimeter for measurements)."
            },
            {
                question: "What is the first step in finding Vth in the lab procedure?",
                answer: "Remove (open) the load resistance R_L and measure the open-circuit voltage across those terminals."
            },
            {
                question: "What do you do to the voltage source while measuring Rth?",
                answer: "Switch off the supply and short-circuit the voltage source."
            },
            {
                question: "Thevenin's theorem is applicable to which type of networks?",
                answer: "Linear bilateral networks only."
            },
            {
                question: "What is the shape of Thevenin's equivalent circuit?",
                answer: "A single voltage source (Vth) in series with a single resistance (Rth), connected to the load."
            },
            {
                question: "What is the relation between Thevenin and Norton equivalents?",
                answer: "$I_N = \\dfrac{V_{th}}{R_{th}}$ and $R_N = R_{th}$, so they are interconvertible."
            }
        ]
    },
    {
        id: "experiment-7",
        title: "Verification of Norton's Theorem",
        description: "Replacing a complex network with a simple equivalent current source circuit.",
        questions: [
            {
                question: "State Norton's Theorem.",
                answer: "Any linear bilateral two‑terminal network can be replaced by an equivalent current source $I_N$ in parallel with an equivalent resistance $R_N$."
            },
            {
                question: "What is $I_N$ in Norton's equivalent?",
                answer: "$I_N$ is the Norton current, equal to the short‑circuit current at the load terminals."
            },
            {
                question: "What is $R_N$ in Norton's equivalent?",
                answer: "$R_N$ is the Norton resistance, equal to the equivalent resistance seen from the load terminals when all independent sources are removed."
            },
            {
                question: "How is a voltage source treated while finding $R_N$?",
                answer: "It is replaced by a short circuit."
            },
            {
                question: "How is a current source treated while finding $R_N$?",
                answer: "It is replaced by an open circuit."
            },
            {
                question: "What is the first practical step in verifying Norton's theorem on the trainer kit?",
                answer: "Connect the circuit as per the given diagram and remove the load resistance $R_L$."
            },
            {
                question: "How do you measure $I_N$ experimentally?",
                answer: "Short the load terminals and measure the short‑circuit current using an ammeter or multimeter."
            },
            {
                question: "After finding $I_N$ and $R_N$, how is load current $I_L$ calculated theoretically?",
                answer: "$I_L = I_N \\times \\dfrac{R_N}{R_N + R_L}$."
            },
            {
                question: "Which apparatus is specifically mentioned for this experiment?",
                answer: "Norton's trainer kit."
            },
            {
                question: "What type of networks can Norton's theorem be applied to?",
                answer: "Linear bilateral two‑terminal networks."
            }
        ]
    },
    {
        id: "experiment-8",
        title: "Verification of Maximum Power Transfer Theorem",
        description: "Determining the condition for maximum power transfer to a load.",
        questions: [
            {
                question: "State the Maximum Power Transfer Theorem.",
                answer: "A resistive load will absorb maximum power from a network when the load resistance $R_L$ is equal to the Thevenin (internal) resistance $R_{th}$ of the network as seen from the output terminals."
            },
            {
                question: "What is the condition for maximum power transfer in DC resistive circuits?",
                answer: "$R_L = R_{th}$."
            },
            {
                question: "Write the expression for power in the load using Thevenin equivalent.",
                answer: "$P_L = \\dfrac{V_{th}^2}{(R_{th} + R_L)^2} \\times R_L$."
            },
            {
                question: "What is the formula for maximum power in terms of $V_{th}$ and $R_{th}$?",
                answer: "$P_{max} = \\dfrac{V_{th}^2}{4R_{th}}$."
            },
            {
                question: "Name the main apparatus used in this experiment.",
                answer: "Maximum Power Transfer Theorem trainer kit and multimeter."
            },
            {
                question: "How do you verify the theorem practically using the trainer kit?",
                answer: "Vary $R_L$, measure load voltage and current for each value, calculate $P_L = V_L I_L$, and show that power is maximum when $R_L$ is approximately equal to $R_{th}$."
            },
            {
                question: "At the maximum power transfer condition, what is the efficiency approximately?",
                answer: "About 50%, because half the power is dissipated in $R_{th}$ and half in $R_L$."
            },
            {
                question: "Is the maximum power transfer condition always the most efficient operating condition?",
                answer: "No, it gives maximum power to the load but only 50% efficiency, so it is not used where high efficiency is required."
            },
            {
                question: "In AC circuits with complex impedance, what is the condition for maximum power transfer?",
                answer: "The load impedance must be the complex conjugate of the source (Thevenin) impedance."
            },
            {
                question: "Why is Thevenin's theorem usually used along with maximum power transfer theorem?",
                answer: "Because $V_{th}$ and $R_{th}$ of the network are needed to calculate the load resistance for maximum power and to use formulas like $P_{max} = \\dfrac{V_{th}^2}{4R_{th}}$."
            }
        ]
    },
    {
        id: "experiment-9",
        title: "Transient response / resonance of series RLC circuit",
        description: "Studying the behavior of series RLC circuits during transient conditions and resonance.",
        questions: [
            {
                question: "What is the aim of this experiment?",
                answer: "To verify the transient response or resonance behavior of a series RLC circuit."
            },
            {
                question: "What are the main components of a series RLC circuit?",
                answer: "Resistor (R), Inductor (L), and Capacitor (C) connected in series with an AC source."
            },
            {
                question: "Write the expression for impedance $Z$ of a series RLC circuit.",
                answer: "$Z = \\sqrt{R^2 + (X_L - X_C)^2}$."
            },
            {
                question: "Write the formula for inductive reactance $X_L$.",
                answer: "$X_L = 2\\pi f L$."
            },
            {
                question: "Write the formula for capacitive reactance $X_C$.",
                answer: "$X_C = \\dfrac{1}{2\\pi f C}$."
            },
            {
                question: "What happens to $X_L$ and $X_C$ at resonance in a series RLC circuit?",
                answer: "At resonance, $X_L = X_C$."
            },
            {
                question: "At resonance, what is the impedance of the series RLC circuit equal to?",
                answer: "The impedance is minimum and equal to the resistance $R$ only."
            },
            {
                question: "Which apparatus are listed for this experiment?",
                answer: "Inductor, capacitor, resistor, AC signal generator, ammeter, voltmeter, connecting wires, and breadboard/trainer kit."
            },
            {
                question: "How does current behave at resonance in a series RLC circuit?",
                answer: "The current becomes maximum because the impedance is minimum."
            },
            {
                question: "What is meant by transient response in an RLC circuit?",
                answer: "It is the temporary behavior of current or voltage when the circuit is switched on or when conditions change, before reaching steady state."
            }
        ]
    },
    {
        id: "experiment-10",
        title: "Transient Response of Parallel RLC Circuit in Resonance",
        description: "Analyzing behavior of parallel RLC circuits during resonance conditions.",
        questions: [
            {
                question: "What is a parallel RLC circuit?",
                answer: "A circuit consisting of a resistor, inductor, and capacitor all connected in parallel with an AC source."
            },
            {
                question: "Write the impedance formula for a parallel RLC circuit.",
                answer: "$Z = \\dfrac{1}{\\sqrt{\\left(\\dfrac{1}{R}\\right)^2 + \\left(\\dfrac{1}{X_L} - \\dfrac{1}{X_C}\\right)^2}}$"
            },
            {
                question: "At resonance in a parallel RLC circuit, what happens to impedance?",
                answer: "Impedance becomes maximum."
            },
            {
                question: "At resonance in a parallel RLC circuit, what happens to the current drawn from the source?",
                answer: "The total current becomes minimum."
            },
            {
                question: "How is parallel resonance different from series resonance in terms of current and impedance?",
                answer: "In series resonance, current is maximum and impedance is minimum. In parallel resonance, current is minimum and impedance is maximum."
            },
            {
                question: "What is the condition for resonance in a parallel RLC circuit?",
                answer: "$X_L = X_C$, i.e., $\\dfrac{1}{X_L} = \\dfrac{1}{X_C}$."
            },
            {
                question: "Name all the apparatus used in this experiment.",
                answer: "Inductor, capacitor, resistor, AC signal generator, ammeter, voltmeter, connecting wires, and breadboard/trainer kit."
            },
            {
                question: "What is the resonant frequency formula for a parallel RLC circuit?",
                answer: "$f_r = \\dfrac{1}{2\\pi\\sqrt{LC}}$"
            },
            {
                question: "Why is parallel RLC resonance also called anti-resonance?",
                answer: "Because unlike series resonance where current is maximum, in parallel resonance the current is minimum and the circuit offers maximum opposition, hence it is called anti-resonance."
            },
            {
                question: "What instrument is used to vary and set the frequency in this experiment?",
                answer: "AC signal generator."
            }
        ]
    },
    {
        id: "experiment-11",
        title: "Determine Regulation and Efficiency of 1-φ Transformer using Direct Loading Test",
        description: "Measuring transformer performance parameters using direct loading method.",
        questions: [
            {
                question: "What is the aim of this experiment?",
                answer: "To determine the voltage regulation and efficiency of a single-phase transformer using the direct loading test."
            },
            {
                question: "What is voltage regulation of a transformer?",
                answer: "It shows the change in secondary voltage from no-load to full-load."
            },
            {
                question: "Write the formula for percentage voltage regulation.",
                answer: "$\\%V.R. = \\dfrac{E_2 - V_2}{E_2} \\times 100$, where $E_2$ = secondary voltage at no-load and $V_2$ = secondary voltage at full-load."
            },
            {
                question: "What does a lower value of voltage regulation indicate?",
                answer: "Better transformer performance, as the output voltage is more stable under load."
            },
            {
                question: "Name all the apparatus used in this experiment.",
                answer: "Two voltmeters, two ammeters, wattmeter, rheostat/load bank, connecting wires, and supply."
            },
            {
                question: "What is the direct loading test?",
                answer: "A test where the transformer is loaded gradually and input/output quantities (voltage, current, power) are measured at each load step."
            },
            {
                question: "Write the formula for efficiency of a transformer.",
                answer: "$\\eta = \\dfrac{P_{output}}{P_{input}} \\times 100\\%"
            },
            {
                question: "Why is a rheostat or load bank used in this experiment?",
                answer: "To vary the load on the secondary side of the transformer gradually during the test."
            },
            {
                question: "What is $E_2$ in the voltage regulation formula?",
                answer: "$E_2$ is the secondary (output) voltage measured at no-load condition."
            },
            {
                question: "What happens to secondary terminal voltage $V_2$ as load increases in a practical transformer?",
                answer: "$V_2$ decreases as load increases due to internal voltage drops in winding resistance and leakage reactance."
            }
        ]
    },
    {
        id: "experiment-12",
        title: "Measurement of Three Phase Power using Two Wattmeters",
        description: "Using two wattmeters to measure power in three-phase systems.",
        questions: [
            {
                question: "What is the aim of this experiment?",
                answer: "To measure three-phase power using two wattmeters and to determine the power factor of the load."
            },
            {
                question: "In the two-wattmeter method, how many wattmeters are used and where are they connected?",
                answer: "Two wattmeters are used, each connected in two of the three lines of the three-phase supply."
            },
            {
                question: "Write the formula for total power in the two-wattmeter method.",
                answer: "$P = W_1 + W_2$"
            },
            {
                question: "Write the individual wattmeter reading formulas for a balanced load.",
                answer: "$W_1 = V_L I_L \\cos(30° - \\phi)$ and $W_2 = V_L I_L \\cos(30° + \\phi)$"
            },
            {
                question: "What is the basic power formula for a three-phase system?",
                answer: "$P = VI\\cos\\phi$, where $\\cos\\phi$ is the power factor."
            },
            {
                question: "Name all apparatus used in this experiment.",
                answer: "2 wattmeters, ammeter, voltmeter, three-phase load, three-phase power supply, connecting wires, and TPIC switch."
            },
            {
                question: "What is the power factor formula using two wattmeter readings?",
                answer: "$\\tan\\phi = \\dfrac{\\sqrt{3}(W_1 - W_2)}{W_1 + W_2}$, so $\\cos\\phi$ can be found from $\\phi$."
            },
            {
                question: "At unity power factor ($\\phi = 0$), what will both wattmeter readings be?",
                answer: "Both readings will be equal: $W_1 = W_2$."
            },
            {
                question: "When power factor is 0.5 (i.e., $\\phi = 60°$), what happens to one wattmeter reading?",
                answer: "One wattmeter reads zero and the other reads the total power."
            },
            {
                question: "Why is the two-wattmeter method preferred over using three wattmeters?",
                answer: "It is more economical and practical — only two wattmeters are sufficient to measure total three-phase power in any balanced or unbalanced three-wire system."
            }
        ]
    }
];

// Flashcard data
let flashcards = [];
let currentCardIndex = 0;
let currentExperimentFilter = "all"; // "all" or specific experiment ID

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    populateExperiments();
    setupFlashcards();
    setupAIChat();
    setupExperimentSelectors();
    
    // Wait for KaTeX to load, then initialize math rendering
    function initMath() {
        if (typeof renderMathInElement !== 'undefined') {
            renderMathInElement(document.body, {
                delimiters: [
                    { left: "$$", right: "$$", display: true },
                    { left: "$", right: "$", display: false }
                ],
                throwOnError: false
            });
        } else if (typeof katex !== 'undefined') {
            // Fallback: manually render all math using KaTeX
            document.querySelectorAll('.answer-text, .flashcard-text, .message').forEach(el => {
                el.innerHTML = el.innerHTML.replace(/\$([^\$]+)\$/g, function(match, tex) {
                    try { return katex.renderToString(tex, { throwOnError: false, displayMode: false }); }
                    catch(e) { return match; }
                }).replace(/\$\$([^\$]+)\$\$/g, function(match, tex) {
                    try { return katex.renderToString(tex, { throwOnError: false, displayMode: true }); }
                    catch(e) { return match; }
                });
            });
        } else {
            // Retry after 100ms if KaTeX not loaded yet
            setTimeout(initMath, 100);
        }
    }
    
    // Start checking for KaTeX
    setTimeout(initMath, 100);
});

// Tab navigation
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            const tabId = button.getAttribute('data-tab');
            document.getElementById(`${tabId}-tab`).classList.add('active');

            // Reset flashcard if switching to flashcards tab
            if (tabId === 'flashcards') {
                resetFlashcard();
            }
            // Load chat context when switching to AI Chat tab
            else if (tabId === 'ai-chat') {
                loadChatContext();
            }
        });
    });
}

// Populate experiments
function populateExperiments() {
    const experimentsGrid = document.getElementById('experimentsGrid');
    experimentsGrid.innerHTML = '';

    experiments.forEach(experiment => {
        const card = document.createElement('div');
        card.className = 'experiment-card';
        card.setAttribute('data-experiment-id', experiment.id);

        card.innerHTML = `
            <h3>${experiment.title}</h3>
            <p>${experiment.description}</p>
            <button class="btn" onclick="showExperimentDetail('${experiment.id}')">View Details</button>
        `;

        experimentsGrid.appendChild(card);
    });
}

// Show experiment detail
function showExperimentDetail(id) {
    const experiment = experiments.find(exp => exp.id === id);
    const detailContainer = document.getElementById('experimentDetail');
    let questionsHtml = '';

    experiment.questions.forEach((q, index) => {
        questionsHtml += `
            <div class="question-item">
                <h4>Q${index + 1}: ${q.question}</h4>
                <p class="answer-text">${q.answer}</p>
            </div>
        `;
    });

    detailContainer.innerHTML = `
        <div class="experiment-detail active" id="experiment-${id}">
            <h2>${experiment.title}</h2>
            <p><strong>Description:</strong> ${experiment.description}</p>
            <div class="questions">
                <h3>Questions & Answers:</h3>
                ${questionsHtml}
            </div>
        </div>
    `;

    // Render LaTeX math in all answer elements
    if (typeof renderMathInElement !== 'undefined') {
        const answerElements = detailContainer.querySelectorAll('.answer-text');
        answerElements.forEach(el => {
            renderMathInElement(el, {
                delimiters: [
                    { left: "$$", right: "$$", display: true },
                    { left: "$", right: "$", display: false }
                ],
                throwOnError: false
            });
        });
    } else if (typeof katex !== 'undefined') {
        // Fallback: manually render math using KaTeX
        const answerElements = detailContainer.querySelectorAll('.answer-text');
        answerElements.forEach(el => {
            el.innerHTML = el.innerHTML.replace(/\$([^\$]+)\$/g, function(match, tex) {
                try { return katex.renderToString(tex, { throwOnError: false, displayMode: false }); }
                catch(e) { return match; }
            }).replace(/\$\$([^\$]+)\$\$/g, function(match, tex) {
                try { return katex.renderToString(tex, { throwOnError: false, displayMode: true }); }
                catch(e) { return match; }
            });
        });
    }

    // Scroll to detail
    detailContainer.scrollIntoView({ behavior: 'smooth' });
}

// Setup experiment selectors
function setupExperimentSelectors() {
    const flashcardSelect = document.getElementById('flashcardExperimentSelect');
    const aiSelect = document.getElementById('aiExperimentSelect');
    
    // Populate experiment selectors with all experiments
    flashcardSelect.innerHTML = '<option value="all">All Experiments</option>';
    aiSelect.innerHTML = '<option value="">Select an Experiment</option>';
    
    experiments.forEach(experiment => {
        const option = document.createElement('option');
        option.value = experiment.id;
        option.textContent = experiment.title;
        flashcardSelect.appendChild(option);
        
        const aiOption = document.createElement('option');
        aiOption.value = experiment.id;
        aiOption.textContent = experiment.title;
        aiSelect.appendChild(aiOption);
    });
    
    // Add event listener to flashcard experiment selector
    flashcardSelect.addEventListener('change', function() {
        currentExperimentFilter = this.value;
        refreshFlashcards();
    });
    
    // Add event listener to AI experiment selector
    aiSelect.addEventListener('change', function() {
        const selectedExperimentId = this.value;
        if (selectedExperimentId) {
            // Load the context for selected experiment
            loadChatContext(selectedExperimentId);
        } else {
            // Reset to default context when no experiment is selected
            loadChatContext();
        }
    });
}

// Setup flashcards
function setupFlashcards() {
    // Initialize flashcards based on all experiments
    refreshFlashcards();
    
    // Setup event listeners
    document.getElementById('flipBtn').addEventListener('click', flipCard);
    document.getElementById('prevBtn').addEventListener('click', prevCard);
    document.getElementById('nextBtn').addEventListener('click', nextCard);
    document.getElementById('flashcard').addEventListener('click', flipCard);
}

// Refresh flashcards based on current filter
function refreshFlashcards() {
    // Clear existing flashcards
    flashcards = [];
    
    if (currentExperimentFilter === "all") {
        // Flatten all questions from all experiments into flashcards
        experiments.forEach(experiment => {
            experiment.questions.forEach(question => {
                flashcards.push({
                    question: question.question,
                    answer: question.answer,
                    experiment: experiment.title
                });
            });
        });
    } else {
        // Filter flashcards for specific experiment
        const experiment = experiments.find(exp => exp.id === currentExperimentFilter);
        if (experiment) {
            experiment.questions.forEach(question => {
                flashcards.push({
                    question: question.question,
                    answer: question.answer,
                    experiment: experiment.title
                });
            });
        }
    }
    
    displayCurrentCard();
}

// Display current card
function displayCurrentCard() {
    if (flashcards.length === 0) {
        const questionElement = document.getElementById('flashcardQuestion');
        const answerElement = document.getElementById('flashcardAnswer');
        questionElement.textContent = "No flashcards available";
        answerElement.textContent = "Please select an experiment or view all experiments.";
        return;
    }
    
    const card = document.getElementById('flashcard');
    const questionElement = document.getElementById('flashcardQuestion');
    const answerElement = document.getElementById('flashcardAnswer');
    
    const currentCard = flashcards[currentCardIndex];
    
    questionElement.textContent = currentCard.question;
    answerElement.innerHTML = currentCard.answer;
    
    // Render LaTeX math in the answer
    if (typeof renderMathInElement !== 'undefined') {
        renderMathInElement(answerElement, {
            delimiters: [
                { left: "$$", right: "$$", display: true },
                { left: "$", right: "$", display: false }
            ],
            throwOnError: false
        });
    } else if (typeof katex !== 'undefined') {
        // Fallback: manually render math using KaTeX
        answerElement.innerHTML = answerElement.innerHTML.replace(/\$([^\$]+)\$/g, function(match, tex) {
            try { return katex.renderToString(tex, { throwOnError: false, displayMode: false }); }
            catch(e) { return match; }
        }).replace(/\$\$([^\$]+)\$\$/g, function(match, tex) {
            try { return katex.renderToString(tex, { throwOnError: false, displayMode: true }); }
            catch(e) { return match; }
        });
    }
    
    // Reset flip state
    card.classList.remove('flipped');
}

// Flip card
function flipCard() {
    document.getElementById('flashcard').classList.toggle('flipped');
}

// Previous card
function prevCard() {
    if (flashcards.length === 0) return;
    
    currentCardIndex--;
    if (currentCardIndex < 0) {
        currentCardIndex = flashcards.length - 1;
    }
    
    displayCurrentCard();
}

// Next card
function nextCard() {
    if (flashcards.length === 0) return;
    
    currentCardIndex++;
    if (currentCardIndex >= flashcards.length) {
        currentCardIndex = 0;
    }
    
    displayCurrentCard();
}

// Reset flashcard
function resetFlashcard() {
    currentCardIndex = 0;
    displayCurrentCard();
}

// Setup AI Chat
function setupAIChat() {
    const sendBtn = document.getElementById('sendBtn');
    const userInput = document.getElementById('userInput');
    const chatHistory = document.getElementById('chatHistory');
    const clearMemoryBtn = document.getElementById('clearMemoryBtn');
    const modelSelect = document.getElementById('modelSelect');

    // Load chat context from localStorage
    loadChatContext();

    // Send message on button click
    sendBtn.addEventListener('click', sendMessage);

    // Send message on Enter key
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    // Clear memory
    clearMemoryBtn.addEventListener('click', clearMemory);
}

// Send message to AI
async function sendMessage() {
    const userInput = document.getElementById('userInput');
    const message = userInput.value.trim();
    
    if (!message) return;

    // Add user message to chat
    addMessageToChat(message, 'user');
    userInput.value = '';
    
    // Show loading indicator
    const loadingElement = showLoadingIndicator();
    
    // Get selected model
    const model = document.getElementById('modelSelect').value;
    
    // Get selected experiment ID (if any)
    const aiExperimentSelect = document.getElementById('aiExperimentSelect');
    const selectedExperimentId = aiExperimentSelect.value;
    
    try {
        // Prepare system prompt for current experiment
        let experimentPrompt = '';
        if (selectedExperimentId) {
            const experiment = experiments.find(exp => exp.id === selectedExperimentId);
            if (experiment) {
                experimentPrompt = `You are an expert electrical engineering professor specializing in basic electrical engineering lab topics. Currently focusing on: ${experiment.title}.
                
You have deep knowledge of all 12 experiments, especially the selected experiment which includes:
1. Study of measuring tools and electrical devices
2. V-I characteristics of tungsten lamp
3. Kirchhoff's laws (KCL and KVL)
4. Superposition theorem
5. Thevenin's and Norton's theorems
6. Maximum power transfer theorem
7. RLC circuit resonance
8. Transformer regulation and efficiency
9. Three-phase power measurement

Your role is to:
- Explain concepts clearly and simply
- Reference specific experiments when answering questions
- Provide step-by-step guidance for lab work
- Use the specific terminology and examples from the provided experiment questions
- Be precise and accurate with technical details
- Help students prepare for viva voce examinations and practical exams
- Adapt your explanation level based on the user's apparent knowledge`;
            } else {
                experimentPrompt = `You are an expert electrical engineering professor specializing in basic electrical engineering lab topics. You have deep knowledge of all 12 experiments in the Baisc Electrical Engineering Lab, including:
1. Study of measuring tools and electrical devices
2. V-I characteristics of tungsten lamp
3. Kirchhoff's laws (KCL and KVL)
4. Superposition theorem
5. Thevenin's and Norton's theorems
6. Maximum power transfer theorem
7. RLC circuit resonance
8. Transformer regulation and efficiency
9. Three-phase power measurement

Your role is to:
- Explain concepts clearly and simply
- Reference specific experiments when answering questions
- Provide step-by-step guidance for lab work
- Use the specific terminology and examples from the provided experiment questions
- Be precise and accurate with technical details
- Help students prepare for viva voce examinations and practical exams
- Adapt your explanation level based on the user's apparent knowledge`;
            }
        } else {
            experimentPrompt = `You are an expert electrical engineering professor specializing in basic electrical engineering lab topics. You have deep knowledge of all 12 experiments in the Baisc Electrical Engineering Lab, including:
1. Study of measuring tools and electrical devices
2. V-I characteristics of tungsten lamp
3. Kirchhoff's laws (KCL and KVL)
4. Superposition theorem
5. Thevenin's and Norton's theorems
6. Maximum power transfer theorem
7. RLC circuit resonance
8. Transformer regulation and efficiency
9. Three-phase power measurement

Your role is to:
- Explain concepts clearly and simply
- Reference specific experiments when answering questions
- Provide step-by-step guidance for lab work
- Use the specific terminology and examples from the provided experiment questions
- Be precise and accurate with technical details
- Help students prepare for viva voce examinations and practical exams
- Adapt your explanation level based on the user's apparent knowledge`;
        }

        // Get context from storage based on selected experiment
        const contextKey = selectedExperimentId ? `experiment-${selectedExperimentId}-context` : `experiment-context`;
        const context = JSON.parse(localStorage.getItem(contextKey) || '{}');
        
        // Initialize messages array if it doesn't exist
        if (!context.messages) {
            context.messages = [];
        }
        
        // Prepare messages for API
        const messages = [
            { role: "system", content: experimentPrompt },
            ...context.messages,
            { role: "user", content: message }
        ];
        
        // Generate random seed (1-999)
        const seed = Math.floor(Math.random() * 999) + 1;
        
        // Send request to API
        const response = await fetch('https://gen.pollinations.ai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer pk_sxMykwAxPbWNBon5'
            },
            body: JSON.stringify({
                model: model,
                messages: messages,
                stream: false,
                seed: seed
            })
        });

        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const data = await response.json();
        const aiResponse = data.choices[0].message.content;

        // Remove loading indicator
        loadingElement.remove();
        
        // Add AI response to chat
        addMessageToChat(aiResponse, 'assistant');
        
        // Update context
        context.messages.push({role: "user", content: message});
        context.messages.push({role: "assistant", content: aiResponse});
        localStorage.setItem(contextKey, JSON.stringify(context));
        
    } catch (error) {
        console.error('Error:', error);
        loadingElement.remove();
        addMessageToChat(`Error: ${error.message}`, 'assistant');
    }
}

// Add message to chat
function addMessageToChat(content, role) {
    const chatHistory = document.getElementById('chatHistory');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}-message`;
    
    // Handle undefined or null content
    if (content === undefined || content === null) {
        content = '';
    }
    
    // Convert markdown to HTML
    let formattedContent = content;
    
    // Horizontal rules (--- or *** or ___ on their own lines)
    formattedContent = formattedContent.replace(/^[\*\-_]{3,}$/gm, '<hr>');
    
    // Headings (### H3, ## H2, # H1)
    formattedContent = formattedContent.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
    formattedContent = formattedContent.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
    formattedContent = formattedContent.replace(/^# (.*?)$/gm, '<h1>$1</h1>');
    
    // Bold (**text** or __text__)
    formattedContent = formattedContent.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    formattedContent = formattedContent.replace(/__(.*?)__/g, '<strong>$1</strong>');
    
    // Italic (*text* or _text_)
    formattedContent = formattedContent.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    formattedContent = formattedContent.replace(/_([^_]+)_/g, '<em>$1</em>');
    
    // Inline code (`code`)
    formattedContent = formattedContent.replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Unordered lists (- item or * item)
    formattedContent = formattedContent.replace(/^[\-\*] (.*?)$/gm, '<li>$1</li>');
    formattedContent = formattedContent.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    
    // Ordered lists (1. item)
    formattedContent = formattedContent.replace(/^\d+\. (.*?)$/gm, '<li>$1</li>');
    
    // Line breaks
    formattedContent = formattedContent.replace(/\n/g, '<br>');
    
    messageDiv.innerHTML = formattedContent;
    chatHistory.appendChild(messageDiv);
    
    // Render LaTeX math in the message
    if (typeof renderMathInElement !== 'undefined') {
        renderMathInElement(messageDiv, {
            delimiters: [
                { left: "$$", right: "$$", display: true },
                { left: "$", right: "$", display: false }
            ],
            throwOnError: false
        });
    } else if (typeof katex !== 'undefined') {
        // Fallback: manually render math using KaTeX
        messageDiv.innerHTML = messageDiv.innerHTML.replace(/\$([^\$]+)\$/g, function(match, tex) {
            try { return katex.renderToString(tex, { throwOnError: false, displayMode: false }); }
            catch(e) { return match; }
        }).replace(/\$\$([^\$]+)\$\$/g, function(match, tex) {
            try { return katex.renderToString(tex, { throwOnError: false, displayMode: true }); }
            catch(e) { return match; }
        });
    }
    
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Show loading indicator
function showLoadingIndicator() {
    const chatHistory = document.getElementById('chatHistory');
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message assistant-message';
    loadingDiv.id = 'loading-indicator';
    loadingDiv.innerHTML = '<span class="loading"></span> Thinking...';
    chatHistory.appendChild(loadingDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
    return loadingDiv;
}

// Load chat context
function loadChatContext(experimentId = null) {
    // Get selected experiment from dropdown
    const aiExperimentSelect = document.getElementById('aiExperimentSelect');
    const selectedExperimentId = experimentId || aiExperimentSelect.value;
    
    // If no experiment selected, use default context
    const contextKey = selectedExperimentId ? `experiment-${selectedExperimentId}-context` : `experiment-context`;
    
    const context = JSON.parse(localStorage.getItem(contextKey) || '{}');
    const chatHistory = document.getElementById('chatHistory');
    
    // Clear existing messages except the welcome message
    const messages = chatHistory.querySelectorAll('.message');
    messages.forEach((msg, index) => {
        if (index !== 0) {
            msg.remove();
        }
    });
    
    // Add messages from context if available
    if (context.messages && context.messages.length > 0) {
        context.messages.forEach(msg => {
            if (msg.role === 'user' || msg.role === 'assistant') {
                addMessageToChat(msg.content, msg.role);
            }
        });
    }
}

// Clear memory
function clearMemory() {
    // Get selected experiment from dropdown
    const aiExperimentSelect = document.getElementById('aiExperimentSelect');
    const selectedExperimentId = aiExperimentSelect.value;
    
    // If no experiment selected, clear default context
    const contextKey = selectedExperimentId ? `experiment-${selectedExperimentId}-context` : `experiment-context`;
    
    localStorage.removeItem(contextKey);
    
    // Reload chat
    const chatHistory = document.getElementById('chatHistory');
    const messages = chatHistory.querySelectorAll('.message');
    messages.forEach((msg, index) => {
        if (index !== 0) {
            msg.remove();
        }
    });
    
    // Add welcome message
    const welcomeMessage = document.createElement('div');
    welcomeMessage.className = 'message assistant-message';
    welcomeMessage.textContent = 'Hello! I\'m your electrical engineering assistant. Ask me questions about any of the lab experiments. I\'ll remember our conversation for this experiment.';
    chatHistory.appendChild(welcomeMessage);
}