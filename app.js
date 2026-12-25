const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const main = document.querySelector(".main");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
});

const pages = [
    "Dashboard",
    "Learning Resources",
    "Code Converter",
    "Truth Table Generator",
    "Boolean Simplifier",
    "Logic Circuit Designer",
    "Simulation & Testing",
    "AI Converter Agent",
    "Reports",
    "About Project"
];

function showPage(name) {
    document.querySelectorAll(".sidebar a").forEach(link => {
        link.classList.toggle("active", link.textContent.includes(name));
    });

    document.querySelector(".topbar h3").textContent = name;

    document.querySelectorAll(".main > section, .main > footer").forEach(item => {
        item.style.display = name === "Dashboard" ? "" : "none";
    });

    let old = document.getElementById("contentPage");
    if (old) old.remove();

    if (name !== "Dashboard") {
        const section = document.createElement("section");
        section.id = "contentPage";
        section.style.cssText = "background:white;padding:30px;border-radius:12px;margin-top:20px;min-height:300px;";
        main.appendChild(section);

        if (name === "Learning Resources") {
            section.innerHTML = `
                <h2 style="color:#14213d;">Digital Logic Learning Resources</h2>
                <p style="color:#64748b;line-height:1.7;">
                    Learn digital code conversion, Boolean algebra and logic circuit design
                    through theory, solved examples and practical video lessons.
                </p>

                <div style="background:#eaf4ff;padding:18px;border-radius:10px;margin:20px 0;">
                    <h3>How to use these resources</h3>
                    <p>1. Read the theory. 2. Understand the solved example.
                    3. Watch the practical lesson. 4. Try the practice question.
                    5. Use the CodeQuest AI tools to verify your answer.</p>
                </div>

                <details open style="background:#f8fafc;padding:18px;border-radius:10px;margin:14px 0;">
                    <summary style="font-size:18px;font-weight:bold;cursor:pointer;">1. Number Systems and Digital Codes</summary>
                    <h4>Number systems</h4>
                    <p>Digital systems represent information using binary digits 0 and 1.
                    The commonly used number systems are binary (base 2), decimal (base 10),
                    octal (base 8) and hexadecimal (base 16).</p>
                    <h4>Important digital codes</h4>
                    <ul>
                        <li><strong>BCD:</strong> Each decimal digit is represented separately using four binary bits.</li>
                        <li><strong>Gray code:</strong> A code in which two consecutive values differ by only one bit.</li>
                        <li><strong>Excess-3:</strong> A non-weighted decimal code obtained by adding 3 to each decimal digit and converting the result to 4-bit binary.</li>
                    </ul>
                    <h4>Example: Decimal 5 in BCD</h4>
                    <p>Decimal 5 = BCD 0101. Each decimal digit is encoded separately in BCD.</p>
                    <p><strong>Applications:</strong> Digital displays, counters, encoders and digital measurement systems.</p>
                    <a href="https://www.youtube.com/results?search_query=number+systems+BCD+Gray+Excess+3+code+digital+electronics+tutorial" target="_blank" rel="noopener">Watch number systems and digital codes lessons on YouTube</a>
                </details>

                <details style="background:#f8fafc;padding:18px;border-radius:10px;margin:14px 0;">
                    <summary style="font-size:18px;font-weight:bold;cursor:pointer;">2. Binary to Gray and Gray to Binary Conversion</summary>
                    <h4>Binary to Gray code</h4>
                    <p>Keep the most significant bit (MSB) unchanged. Each remaining Gray bit is obtained by XORing two adjacent binary bits.</p>
                    <p><strong>Rules:</strong> G3 = B3; G2 = B3 XOR B2; G1 = B2 XOR B1; G0 = B1 XOR B0.</p>
                    <h4>Solved example: Binary 1011 to Gray</h4>
                    <p>G3 = 1; G2 = 1 XOR 0 = 1; G1 = 0 XOR 1 = 1; G0 = 1 XOR 1 = 0.</p>
                    <p><strong>Answer: 1011 (Binary) = 1110 (Gray).</strong></p>
                    <h4>Gray to Binary</h4>
                    <p>Keep the MSB unchanged. Each next binary bit is the XOR of the previous binary bit and the current Gray bit.</p>
                    <p><strong>Example:</strong> Gray 1110 gives Binary 1011.</p>
                    <p><strong>Applications:</strong> Rotary encoders, position sensors and systems where transition errors must be reduced.</p>
                    <a href="https://www.youtube.com/results?search_query=binary+to+gray+and+gray+to+binary+conversion+solved+examples" target="_blank" rel="noopener">Watch Binary and Gray conversion practical lessons</a>
                    <p><strong>Practice:</strong> Convert binary 0101 to Gray. Answer: 0111.</p>
                </details>

                <details style="background:#f8fafc;padding:18px;border-radius:10px;margin:14px 0;">
                    <summary style="font-size:18px;font-weight:bold;cursor:pointer;">3. BCD to Gray Code Conversion</summary>
                    <p>BCD to Gray conversion is performed by treating each valid BCD digit as its equivalent 4-bit binary number and applying the binary-to-Gray conversion rules.</p>
                    <h4>Example: BCD 0101</h4>
                    <p>BCD 0101 represents decimal 5. Binary 0101 converted to Gray gives 0111.</p>
                    <p><strong>Answer: BCD 0101 = Gray 0111.</strong></p>
                    <p>Valid BCD inputs range from 0000 to 1001. Inputs 1010 to 1111 are invalid BCD combinations and may be treated as don't-care conditions during logic minimization when appropriate.</p>
                    <p><strong>Applications:</strong> Digital measurement, code conversion circuits and encoder systems.</p>
                    <a href="https://www.youtube.com/results?search_query=BCD+to+gray+code+conversion+truth+table+digital+electronics" target="_blank" rel="noopener">Watch BCD to Gray conversion lessons</a>
                </details>

                <details style="background:#f8fafc;padding:18px;border-radius:10px;margin:14px 0;">
                    <summary style="font-size:18px;font-weight:bold;cursor:pointer;">4. BCD to Excess-3 and Excess-3 to BCD</summary>
                    <h4>BCD to Excess-3</h4>
                    <p>Add binary 0011 (decimal 3) to each BCD digit. The result is the Excess-3 code.</p>
                    <h4>Solved example: Decimal 5</h4>
                    <p>BCD 0101 + 0011 = 1000.</p>
                    <p><strong>Answer: BCD 0101 = Excess-3 1000.</strong></p>
                    <h4>Excess-3 to BCD</h4>
                    <p>Subtract binary 0011 from each valid Excess-3 digit.</p>
                    <p><strong>Example:</strong> 1000 - 0011 = 0101.</p>
                    <p>Valid Excess-3 codes for decimal digits 0 to 9 range from 0011 to 1100.</p>
                    <p><strong>Applications:</strong> Decimal arithmetic and digital systems using self-complementing codes.</p>
                    <a href="https://www.youtube.com/results?search_query=BCD+to+excess+3+and+excess+3+to+BCD+conversion+solved+problems" target="_blank" rel="noopener">Watch BCD and Excess-3 practical lessons</a>
                    <p><strong>Practice:</strong> Convert BCD 1001 to Excess-3. Answer: 1100.</p>
                </details>

                <details style="background:#f8fafc;padding:18px;border-radius:10px;margin:14px 0;">
                    <summary style="font-size:18px;font-weight:bold;cursor:pointer;">5. Boolean Algebra and K-Map Simplification</summary>
                    <h4>Boolean algebra</h4>
                    <p>Boolean algebra is used to represent and simplify digital logic expressions. Variables have only two possible values: 0 and 1.</p>
                    <h4>Important laws</h4>
                    <ul>
                        <li>Identity: A + 0 = A; A . 1 = A</li>
                        <li>Null: A + 1 = 1; A . 0 = 0</li>
                        <li>Idempotent: A + A = A; A . A = A</li>
                        <li>Complement: A + A' = 1; A . A' = 0</li>
                        <li>De Morgan's laws: (A . B)' = A' + B'; (A + B)' = A' . B'</li>
                    </ul>
                    <h4>Karnaugh Map (K-map)</h4>
                    <p>A K-map is a graphical technique for simplifying Boolean expressions. Place 1s in the cells corresponding to the minterms and group adjacent 1s in powers of two: 1, 2, 4, 8 and so on. Use don't-care cells when they help create larger groups.</p>
                    <p><strong>Example:</strong> F(A,B) = Sigma m(1,3) simplifies to F = B.</p>
                    <p><strong>Applications:</strong> Reducing the number of gates, circuit cost and logic complexity.</p>
                    <a href="https://www.youtube.com/results?search_query=Boolean+algebra+K+map+2+variable+3+variable+4+variable+solved+examples" target="_blank" rel="noopener">Watch Boolean algebra and K-map lessons</a>
                </details>

                <details style="background:#f8fafc;padding:18px;border-radius:10px;margin:14px 0;">
                    <summary style="font-size:18px;font-weight:bold;cursor:pointer;">6. Quine-McCluskey Boolean Minimization</summary>
                    <p>The Quine-McCluskey method is a systematic tabular technique for minimizing Boolean functions. It is especially useful when there are several input variables.</p>
                    <h4>Main steps</h4>
                    <ol>
                        <li>List the minterms in binary form.</li>
                        <li>Group the minterms according to the number of 1s.</li>
                        <li>Combine terms that differ in exactly one bit.</li>
                        <li>Repeat the combining process to find prime implicants.</li>
                        <li>Use a prime implicant chart to select the required implicants.</li>
                        <li>Write the minimized Boolean expression.</li>
                    </ol>
                    <p>Don't-care terms can be included in combinations when they help simplify the expression, but they do not need to be covered in the final function.</p>
                    <p><strong>Applications:</strong> Automated Boolean minimization and digital circuit optimization.</p>
                    <a href="https://www.youtube.com/results?search_query=Quine+McCluskey+method+tabulation+solved+examples+digital+logic" target="_blank" rel="noopener">Watch Quine-McCluskey worked examples</a>
                </details>

                <details style="background:#f8fafc;padding:18px;border-radius:10px;margin:14px 0;">
                    <summary style="font-size:18px;font-weight:bold;cursor:pointer;">7. Logic Gates and Practical Circuit Design</summary>
                    <p>Logic gates are the basic building blocks of digital circuits.</p>
                    <ul>
                        <li><strong>AND:</strong> Output is 1 only when all inputs are 1.</li>
                        <li><strong>OR:</strong> Output is 1 when at least one input is 1.</li>
                        <li><strong>NOT:</strong> Produces the complement of the input.</li>
                        <li><strong>NAND:</strong> Complement of AND.</li>
                        <li><strong>NOR:</strong> Complement of OR.</li>
                        <li><strong>XOR:</strong> Output is 1 when the inputs are different.</li>
                        <li><strong>XNOR:</strong> Output is 1 when the inputs are equal.</li>
                    </ul>
                    <h4>Practical learning</h4>
                    <p>Take a simplified Boolean expression, identify its AND, OR and NOT operations, then connect the corresponding gates. Test different input combinations and compare the circuit output with the truth table.</p>
                    <a href="https://www.youtube.com/results?search_query=digital+logic+gates+practical+circuit+simulation+AND+OR+NOT+XOR" target="_blank" rel="noopener">Watch practical logic gate and circuit lessons</a>
                </details>

                <div style="background:#eaf4ff;padding:18px;border-radius:10px;margin-top:22px;">
                    <h3>Practice with CodeQuest AI</h3>
                    <p>After studying each chapter, use the Code Converter, Truth Table Generator,
                    Boolean Simplifier and Logic Circuit Designer modules to apply what you learned.</p>
                    <p><strong>Learning tip:</strong> First solve the example yourself, then use the tools to check your result.</p>
                </div>
            `;
                } else if (name === "Boolean Simplifier") {
            section.innerHTML = `
                <h2 style="color:#14213d;">Boolean Expression Simplifier</h2>
                <p style="color:#64748b;line-height:1.7;">
                    Minimize Boolean functions using the Quine–McCluskey method.
                    Enter your minterms and optional don't-care terms.
                </p>

                <div style="background:#f1f5f9;padding:20px;border-radius:10px;margin:20px 0;max-width:650px;">
                    <label><strong>Number of variables</strong></label>
                    <select id="simplifierVariables" style="display:block;width:100%;padding:11px;margin:8px 0 18px;border:1px solid #cbd5e1;border-radius:7px;">
                        <option value="2">2 variables (A, B)</option>
                        <option value="3">3 variables (A, B, C)</option>
                        <option value="4" selected>4 variables (A, B, C, D)</option>
                    </select>

                    <label><strong>Minterms</strong></label>
                    <input id="simplifierMinterms" type="text" placeholder="Example: 1,3,5,7"
                        style="display:block;width:100%;box-sizing:border-box;padding:11px;margin:8px 0 18px;border:1px solid #cbd5e1;border-radius:7px;">

                    <label><strong>Don't-care terms (optional)</strong></label>
                    <input id="simplifierDontCares" type="text" placeholder="Example: 2,4"
                        style="display:block;width:100%;box-sizing:border-box;padding:11px;margin:8px 0 18px;border:1px solid #cbd5e1;border-radius:7px;">

                    <button id="simplifierRun" style="background:#087fba;color:white;padding:12px 22px;border:0;border-radius:7px;cursor:pointer;">
                        Simplify Boolean Expression
                    </button>
                </div>

                <div id="simplifierResult" style="margin-top:20px;padding:18px;background:#f8fafc;border-radius:9px;">
                    Your simplified Boolean expression will appear here.
                </div>
            `;

            document.getElementById("simplifierRun").addEventListener("click", () => {
                const result = document.getElementById("simplifierResult");

                try {
                    const width = Number(document.getElementById("simplifierVariables").value);
                    const maxTerm = (2 ** width) - 1;

                    function readTerms(id, optional) {
                        const raw = document.getElementById(id).value.trim();

                        if (raw === "") {
                            if (optional) return [];
                            throw new Error("Please enter at least one minterm.");
                        }

                        const parts = raw.split(/[,\s]+/);

                        if (parts.some(part => !/^\d+$/.test(part))) {
                            throw new Error("Enter only whole numbers separated by commas.");
                        }

                        const values = parts.map(Number);

                        if (values.some(n => n < 0 || n > maxTerm)) {
                            throw new Error("For " + width + " variables, terms must be between 0 and " + maxTerm + ".");
                        }

                        return [...new Set(values)].sort((a, b) => a - b);
                    }

                    const minterms = readTerms("simplifierMinterms", false);
                    const dontCares = readTerms("simplifierDontCares", true);

                    if (dontCares.some(n => minterms.includes(n))) {
                        throw new Error("A term cannot be both a minterm and a don't-care term.");
                    }

                    const variables = "ABCD".slice(0, width).split("");
                    const implicants = quineMcCluskey(minterms, dontCares, width);
                    const equation = bitsToEquation(implicants, variables);

                    const implicantRows = implicants.length
                        ? implicants.map(bits => "<li><strong>" + bits + "</strong></li>").join("")
                        : "<li>No product terms are required.</li>";

                    result.innerHTML = `
                        <h3 style="color:#14213d;">Simplification Result</h3>
                        <p><strong>Variables:</strong> ${variables.join(", ")}</p>
                        <p><strong>Minterms:</strong> ${minterms.join(", ")}</p>
                        <p><strong>Don't-care terms:</strong> ${dontCares.length ? dontCares.join(", ") : "None"}</p>
                        <hr>
                        <h3>Minimization Steps</h3>
                        <ol>
                            <li>List the specified minterms in binary using ${width} bits.</li>
                            <li>Combine terms that differ in exactly one bit.</li>
                            <li>Repeat combining to identify prime implicants.</li>
                            <li>Select a minimum set of implicants covering all required minterms.</li>
                            <li>Convert the selected implicants into a Boolean SOP expression.</li>
                        </ol>
                        <h3>Selected Implicants</h3>
                        <ul>${implicantRows}</ul>
                        <div style="background:#e0f2fe;padding:18px;border-radius:9px;margin-top:15px;">
                            <h3>Simplified Boolean Expression</h3>
                            <p style="font-size:22px;font-weight:bold;overflow-wrap:anywhere;">F = ${equation}</p>
                            <p><strong>Number of product terms:</strong> ${implicants.length}</p>
                        </div>
                        <p style="color:#64748b;font-size:13px;">
                            Method: Quine–McCluskey. Don't-care terms are used during minimization
                            but are not required to be covered in the final expression.
                        </p>
                    `;
                } catch (error) {
                    result.innerHTML = "<p style='color:#b91c1c;'><strong>Input error:</strong> " + error.message + "</p>";
                }
            });
} else if (name === "Code Converter") {
            section.innerHTML = `
                <h2>Code Converter</h2>
                <p style="color:#64748b;margin:12px 0 20px;">Convert digital codes easily.</p>
                <label>Choose conversion</label>
                <select id="conversionType" style="display:block;width:100%;max-width:450px;padding:12px;margin:10px 0 18px;border:1px solid #cbd5e1;border-radius:7px;">
                    <option value="binary-gray">Binary to Gray</option>
                    <option value="gray-binary">4-bit Gray to Binary</option>
<option value="gray-binary-3">3-bit Gray to Binary</option>
                    <option value="bcd-excess">BCD to Excess-3</option>
                    <option value="excess-bcd">Excess-3 to BCD</option>
                </select>
                <label>Enter input</label>
                <input id="codeInput" type="text" placeholder="Example: 1010" style="display:block;width:100%;max-width:450px;padding:12px;margin:10px 0;border:1px solid #cbd5e1;border-radius:7px;">
                <button id="convertButton" style="background:#087fba;color:white;padding:11px 20px;border:0;border-radius:7px;cursor:pointer;">Convert</button>
                <div id="conversionResult" style="margin-top:22px;padding:15px;background:#f1f5f9;border-radius:8px;max-width:500px;">Your result will appear here.</div>
            `;

            document.getElementById("convertButton").addEventListener("click", convertCode);
        } else if (name === "Truth Table Generator") {
            section.innerHTML = `
                <h2>Code Converter Agent - P5</h2>
                <p style="color:#64748b;margin:12px 0 20px;">Select a conversion to generate its digital logic design.</p>

                <label>Select Conversion</label>
                <select id="conversionDesignType" style="display:block;width:100%;max-width:450px;padding:12px;margin:10px 0 18px;border:1px solid #cbd5e1;border-radius:7px;">
                    <option value="bcd-gray">BCD to Gray</option>
                    <option value="bcd-excess">BCD to Excess-3</option>
                    <option value="binary-gray-3">3-bit Binary to Gray</option>
                    <option value="binary-gray-4">4-bit Binary to Gray</option>
                    <option value="gray-binary">4-bit Gray to Binary</option>
<option value="gray-binary-3">3-bit Gray to Binary</option>
                    <option value="excess-bcd">Excess-3 to BCD</option>
                </select>

                <button id="generateDesignButton" style="background:#087fba;color:white;padding:12px 20px;border:0;border-radius:7px;cursor:pointer;">Generate Conversion Design</button>

<button id="generateEquationsButton" style="background:#14213d;color:white;padding:12px 20px;border:0;border-radius:7px;cursor:pointer;margin-left:8px;">Generate Boolean Equations</button>

                <div id="designResult" style="margin-top:22px;"></div>
            `;

            document.getElementById("generateDesignButton").addEventListener("click", generateConversionDesign);
            document.getElementById("generateEquationsButton").addEventListener("click", generateBooleanEquations);
        } else if (name === "Logic Circuit Designer") {
            section.innerHTML = `
                <h2>Logic Circuit Designer</h2>
                <p style="color:#64748b;margin:12px 0 20px;">Generate a gate-level circuit for your selected code conversion.</p>

                <label>Select Conversion</label>
                <select id="circuitConversionType" style="display:block;width:100%;max-width:450px;padding:12px;margin:10px 0 18px;border:1px solid #cbd5e1;border-radius:7px;">
                    <option value="bcd-gray">BCD to Gray</option>
<option value="bcd-excess">BCD to Excess-3</option>
<option value="binary-gray-3">3-bit Binary to Gray</option>
<option value="binary-gray-4">4-bit Binary to Gray</option>
<option value="gray-binary">4-bit Gray to Binary</option>
<option value="gray-binary-3">3-bit Gray to Binary</option>
<option value="excess-bcd">Excess-3 to BCD</option>
                </select>

                <button id="generateCircuitButton" style="background:#087fba;color:white;padding:12px 20px;border:0;border-radius:7px;cursor:pointer;">Generate Logic Circuit</button>

                <div id="circuitResult" style="margin-top:22px;"></div>
            `;

            document.getElementById("generateCircuitButton").addEventListener("click", generateLogicCircuit);
        } else if (name === "Simulation & Testing") {
            section.innerHTML = `
                <h2>Simulation & Testing</h2>
                <p style="color:#64748b;margin:12px 0 20px;">Test code conversions and verify their outputs.</p>

                <label>Select Conversion</label>
                <select id="testConversionType" style="display:block;width:100%;max-width:450px;padding:12px;margin:10px 0 18px;border:1px solid #cbd5e1;border-radius:7px;">
                    <option value="bcd-gray">BCD to Gray</option>
                    <option value="bcd-excess">BCD to Excess-3</option>
                    <option value="binary-gray">Binary to Gray (4-bit)</option>
                    <option value="gray-binary">Gray to Binary (4-bit)</option>
                    <option value="excess-bcd">Excess-3 to BCD</option>
                </select>

                <label>Enter Input</label>
                <input id="testInput" type="text" placeholder="Example: 0101" style="display:block;width:100%;max-width:450px;padding:12px;margin:10px 0 18px;border:1px solid #cbd5e1;border-radius:7px;">

                <button id="runSimulationButton" style="background:#087fba;color:white;padding:12px 20px;border:0;border-radius:7px;cursor:pointer;">Run Simulation</button>

                <button id="testAllButton" style="background:#15803d;color:white;padding:12px 20px;margin:10px 0;border:0;border-radius:7px;cursor:pointer;">Test All Valid Inputs</button>

                <div id="simulationResult" style="margin-top:22px;"></div>
            `;

            document.getElementById("runSimulationButton").addEventListener("click", runConversionSimulation);
            document.getElementById("testAllButton").addEventListener("click", testAllValidInputs);
        } else if (name === "AI Converter Agent") {
            section.innerHTML = `
                <h2>AI Converter Agent</h2>
                <p style="color:#64748b;margin:12px 0 20px;">
                    Describe your digital code conversion request in plain English.
                </p>

                <label>Conversion Request</label>
                <textarea id="agentRequest" placeholder="Example: Convert BCD to Gray code" style="display:block;width:100%;max-width:600px;height:85px;padding:12px;margin:10px 0;border:1px solid #cbd5e1;border-radius:7px;"></textarea>

                <label>Input Code (4-bit binary)</label>
                <input id="agentInput" type="text" placeholder="Example: 0101" style="display:block;width:100%;max-width:450px;padding:12px;margin:10px 0 18px;border:1px solid #cbd5e1;border-radius:7px;">

                <button id="runAgentButton" style="background:#087fba;color:white;padding:12px 22px;border:0;border-radius:7px;cursor:pointer;">
                    Run AI Converter Agent
                </button>

                <div id="agentResult" style="margin-top:22px;"></div>
            `;

            document.getElementById("runAgentButton").addEventListener("click", runAIConverterAgent);

        } else if (name === "Reports") {
            section.innerHTML = `
                <h2>CodeQuest AI Project Report</h2>
                <p style="color:#64748b;line-height:1.7;margin:12px 0 20px;">
                    Access the complete project report, including the introduction,
                    objectives, methodology, modules, circuit designs and testing results.
                </p>
                <a href="CodeQuest_AI_Report_From_Acknowledgement.docx"
                   download
                   style="display:inline-block;background:#087fba;color:white;padding:12px 22px;border-radius:7px;text-decoration:none;font-weight:bold;">
                    Download Project Report
                </a>
            `;
        } else if (name === "About Project") {
            section.innerHTML = `
                <h2 style="color:#14213d;">About CodeQuest AI</h2>
                <p style="line-height:1.8;color:#475569;margin:12px 0 24px;">
                    CodeQuest AI is an interactive digital logic learning platform designed
                    to help students understand digital code conversion, Boolean algebra,
                    truth tables, logic simplification and circuit design through practical
                    browser-based tools.
                </p>

                <h2 style="color:#14213d;margin-top:28px;">Literature Survey</h2>
                <p style="line-height:1.8;color:#475569;margin:10px 0 20px;">
                    The following published research works provide the theoretical and
                    educational foundation for the development of CodeQuest AI.
                </p>

                <div style="background:#f1f5f9;padding:18px;border-radius:10px;margin:15px 0;">
                    <h3>1. Minimization of Boolean Functions (1956)</h3>
                    <p><strong>Author:</strong> E. J. McCluskey Jr.</p>
                    <p><strong>Publication:</strong> Bell System Technical Journal, 35(6), 1417–1444.</p>
                    <p><strong>Summary:</strong> This research presents a systematic procedure for simplifying Boolean functions into minimum sum-of-products expressions. It develops and extends Quine's minimization method and explains how Boolean terms can be combined to obtain simpler expressions.</p>
                    <p><strong>Relevance:</strong> Provides the theoretical foundation for the Quine–McCluskey Boolean simplification algorithm used in CodeQuest AI.</p>
                    <a href="https://doi.org/10.1002/j.1538-7305.1956.tb03835.x" target="_blank" rel="noopener">View Published Paper (DOI)</a>
                </div>

                <div style="background:#f1f5f9;padding:18px;border-radius:10px;margin:15px 0;">
                    <h3>2. Interactive Teaching of Elementary Digital Logic Design With WinLogiLab (2004)</h3>
                    <p><strong>Authors:</strong> Charles Hacker and Renate Sitte.</p>
                    <p><strong>Publication:</strong> IEEE Transactions on Education, 47(2), 196–203.</p>
                    <p><strong>Summary:</strong> The authors present an interactive computer-based teaching platform for digital logic design. It connects Boolean algebra, truth-table generation, minimization techniques and combinational circuit development in an integrated learning environment.</p>
                    <p><strong>Relevance:</strong> Supports the integration of truth tables, Boolean equations and circuit design into one educational platform.</p>
                    <a href="https://doi.org/10.1109/TE.2004.824843" target="_blank" rel="noopener">View Published Paper (DOI)</a>
                </div>

                <div style="background:#f1f5f9;padding:18px;border-radius:10px;margin:15px 0;">
                    <h3>3. A Web-Based Visualization and Animation Platform for Digital Logic Design (2015)</h3>
                    <p><strong>Authors:</strong> Abdulhadi Shoufan, Zheng Lu and Sorin A. Huss.</p>
                    <p><strong>Publication:</strong> IEEE Transactions on Learning Technologies, 8(2), 225–239.</p>
                    <p><strong>Summary:</strong> This research introduces DLD-VISU, a web-based educational platform that supports digital logic visualization, combinational circuit design and Boolean minimization using Karnaugh maps and the Quine–McCluskey method. The platform also supports student practice and self-assessment.</p>
                    <p><strong>Relevance:</strong> Provides a close reference for the browser-based interface, logic visualization and interactive learning approach of CodeQuest AI.</p>
                    <a href="https://doi.org/10.1109/TLT.2014.2356464" target="_blank" rel="noopener">View Published Paper (DOI)</a>
                </div>

                <div style="background:#f1f5f9;padding:18px;border-radius:10px;margin:15px 0;">
                    <h3>4. An HTML5-Based Interactive Simulation Tool for Teaching and Self-Study of Electronic Circuits (2018)</h3>
                    <p><strong>Author:</strong> Jan Haase.</p>
                    <p><strong>Publication:</strong> 2018 12th European Workshop on Microelectronics Education, IEEE, pages 41–44.</p>
                    <p><strong>Summary:</strong> This paper presents an HTML5-based browser tool for learning and simulating electronic circuits. It supports logic gates, combinational and sequential circuits and allows modeled circuits to be exported in VHDL.</p>
                    <p><strong>Relevance:</strong> Supports the use of browser-accessible simulation tools to connect theoretical digital electronics concepts with practical circuit learning.</p>
                    <a href="https://doi.org/10.1109/EWME.2018.8629486" target="_blank" rel="noopener">View Published Paper (DOI)</a>
                </div>

                <div style="background:#f1f5f9;padding:18px;border-radius:10px;margin:15px 0;">
                    <h3>5. SHDL—A Hardware Description Language and Open-Source Web Tool for Online Digital Systems Design Teaching (2023)</h3>
                    <p><strong>Authors:</strong> Andrej Trost, Janez Jamšek and Andrej Žemva.</p>
                    <p><strong>Publication:</strong> Electronics, 12(2), Article 425.</p>
                    <p><strong>Summary:</strong> This research introduces SHDL, an open-source web-based tool for describing, simulating and translating digital hardware components. It addresses the need for accessible tools in digital systems design education.</p>
                    <p><strong>Relevance:</strong> Supports the development of an accessible web-based environment that combines digital design concepts and practical learning activities.</p>
                    <a href="https://doi.org/10.3390/electronics12020425" target="_blank" rel="noopener">View Published Paper (DOI)</a>
                </div>

                <h2 style="color:#14213d;margin-top:28px;">Research Gap</h2>
                <p style="line-height:1.8;color:#475569;">
                    The reviewed research demonstrates the value of Boolean minimization,
                    interactive digital logic education, visualization and circuit simulation.
                    CodeQuest AI brings related concepts together in one student-oriented
                    platform. It combines plain-English conversion requests, truth-table
                    generation, Boolean simplification, don't-care handling, logic circuit
                    generation and automated output verification in a unified workflow.
                </p>

                <h2 style="color:#14213d;margin-top:28px;">Proposed Solution</h2>
                <p style="line-height:1.8;color:#475569;">
                    CodeQuest AI provides interactive modules for code conversion, truth-table
                    generation, Boolean simplification, logic circuit design and simulation.
                    Its Converter Agent uses programmed conversion rules and a local
                    verification and retry workflow to help check conversion results.
                </p>

                <h2 style="color:#14213d;margin-top:28px;">Conclusion</h2>
                <p style="line-height:1.8;color:#475569;">
                    The literature review establishes the importance of systematic Boolean
                    minimization and interactive digital logic learning. Based on these
                    foundations, CodeQuest AI aims to make digital logic concepts easier
                    to understand through an integrated and accessible learning platform.
                </p>

                <h2 style="color:#14213d;margin-top:28px;">References</h2>
                <ol style="line-height:1.9;color:#475569;padding-left:22px;">
                    <li>McCluskey, E. J. Jr. (1956). Minimization of Boolean Functions. Bell System Technical Journal, 35(6), 1417–1444. DOI: 10.1002/j.1538-7305.1956.tb03835.x</li>
                    <li>Hacker, C., &amp; Sitte, R. (2004). Interactive Teaching of Elementary Digital Logic Design With WinLogiLab. IEEE Transactions on Education, 47(2), 196–203. DOI: 10.1109/TE.2004.824843</li>
                    <li>Shoufan, A., Lu, Z., &amp; Huss, S. A. (2015). A Web-Based Visualization and Animation Platform for Digital Logic Design. IEEE Transactions on Learning Technologies, 8(2), 225–239. DOI: 10.1109/TLT.2014.2356464</li>
                    <li>Haase, J. (2018). An HTML5-Based Interactive Simulation Tool for Teaching and Self-Study of Electronic Circuits. 2018 12th European Workshop on Microelectronics Education, 41–44. DOI: 10.1109/EWME.2018.8629486</li>
                    <li>Trost, A., Jamšek, J., &amp; Žemva, A. (2023). SHDL—A Hardware Description Language and Open-Source Web Tool for Online Digital Systems Design Teaching. Electronics, 12(2), 425. DOI: 10.3390/electronics12020425</li>
                </ol>
            `;

        }
    }

    sidebar.classList.remove("open");
}

function convertCode() {
    const type = document.getElementById("conversionType").value;
    const input = document.getElementById("codeInput").value.trim();
    const result = document.getElementById("conversionResult");

    try {
        let output = "";

        if (type === "binary-gray") {
            if (!/^[01]+$/.test(input)) throw Error("Enter only 0 and 1.");
            const binary = parseInt(input, 2);
            output = (binary ^ (binary >> 1)).toString(2).padStart(input.length, "0");
        }

        if (type === "gray-binary") {
            if (!/^[01]+$/.test(input)) throw Error("Enter only 0 and 1.");
            let binary = input[0];
            for (let i = 1; i < input.length; i++) {
                binary += Number(binary[i - 1]) ^ Number(input[i]);
            }
            output = binary;
        }

        if (type === "bcd-excess") {
            if (!/^[0-9]+$/.test(input)) throw Error("Enter decimal digits from 0 to 9.");
            output = input.split("").map(digit =>
                (Number(digit) + 3).toString(2).padStart(4, "0")
            ).join(" ");
        }

        if (type === "excess-bcd") {
            if (!/^[01]+$/.test(input) || input.length % 4 !== 0) {
                throw Error("Enter 4-bit Excess-3 groups, e.g. 0110 1001.");
            }
            const groups = input.match(/.{4}/g);
            output = groups.map(group => {
                const digit = parseInt(group, 2) - 3;
                if (digit < 0 || digit > 9) throw Error("Invalid Excess-3 code.");
                return digit;
            }).join("");
        }

        result.innerHTML = `<strong>Converted output:</strong><br><span style="font-size:22px;color:#087fba;">${output}</span>`;
    } catch (error) {
        result.textContent = error.message;
    }
}

document.querySelectorAll(".sidebar a").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        const name = link.textContent.replace(/^[^\w]+/, "").trim();
        showPage(name);
    });
});

const cardPages = [
    "Learning Resources",
    "Code Converter",
    "Truth Table Generator",
    "Boolean Simplifier",
    "Logic Circuit Designer",
    "Simulation & Testing"
];

document.querySelectorAll(".card button").forEach((button, index) => {
    button.addEventListener("click", () => showPage(cardPages[index]));
});

document.querySelector(".input-area button").addEventListener("click", () => {
    showPage("AI Converter Agent");
});




function generateTruthTable() {
    const expression = document.getElementById("expressionInput").value.trim().toUpperCase();
    const output = document.getElementById("tableResult");

    try {
        const tokens = expression.match(/AND|OR|NOT|XOR|NAND|NOR|XNOR|[A-D]|[()]/g) || [];

        if (!expression || tokens.join("") !== expression.replace(/\s+/g, "")) {
            throw Error("Enter a valid Boolean expression.");
        }

        const variables = [...new Set(expression.match(/\b[A-D]\b/g) || [])].sort();

        if (variables.length === 0 || variables.length > 4) {
            throw Error("Use between 1 and 4 variables: A, B, C or D.");
        }

        function evaluate(values) {
            let p = 0;

            function primary() {
                const t = tokens[p++];

                if (t === "(") {
                    const v = parseOr();
                    if (tokens[p++] !== ")") throw Error("Missing closing bracket.");
                    return v;
                }

                if (["A", "B", "C", "D"].includes(t)) {
                    return Boolean(values[t]);
                }

                throw Error("Check your expression.");
            }

            function parseNot() {
                if (tokens[p] === "NOT") {
                    p++;
                    return !parseNot();
                }
                return primary();
            }

            function parseAnd() {
                let v = parseNot();
                while (["AND", "NAND"].includes(tokens[p])) {
                    const op = tokens[p++];
                    const r = parseNot();
                    v = op === "AND" ? v && r : !(v && r);
                }
                return v;
            }

            function parseXor() {
                let v = parseAnd();
                while (["XOR", "XNOR"].includes(tokens[p])) {
                    const op = tokens[p++];
                    const r = parseAnd();
                    v = op === "XOR" ? v !== r : v === r;
                }
                return v;
            }

            function parseOr() {
                let v = parseXor();
                while (["OR", "NOR"].includes(tokens[p])) {
                    const op = tokens[p++];
                    const r = parseXor();
                    v = op === "OR" ? v || r : !(v || r);
                }
                return v;
            }

            const result = parseOr();
            if (p !== tokens.length) throw Error("Check your brackets or operators.");
            return result ? 1 : 0;
        }

        let html = '<table style="border-collapse:collapse;width:100%;text-align:center;min-width:450px;"><tr>';

        [...variables, "Logic Calculation", "Output"].forEach(v => {
            html += `<th style="padding:12px;background:#14213d;color:white;border:1px solid #ddd;">${v}</th>`;
        });

        html += "</tr>";

        for (let i = 0; i < 2 ** variables.length; i++) {
            const values = {};

            variables.forEach((v, j) => {
                values[v] = (i >> (variables.length - 1 - j)) & 1;
            });

            const result = evaluate(values);
            let calculation = expression;

            variables.forEach(v => {
                calculation = calculation.replace(new RegExp("\\b" + v + "\\b", "g"), values[v]);
            });

            html += "<tr>";

            variables.forEach(v => {
                html += `<td style="padding:10px;border:1px solid #ddd;">${values[v]}</td>`;
            });

            html += `<td style="padding:10px;border:1px solid #ddd;">${calculation}</td>`;
            html += `<td style="padding:10px;border:1px solid #ddd;font-weight:bold;color:#087fba;">${result}</td></tr>`;
        }

        output.innerHTML = html + "</table>";

    } catch (error) {
        output.textContent = error.message;
    }
}



function generateConversionDesign() {
    const type = document.getElementById("conversionDesignType").value;
    const result = document.getElementById("designResult");

    const conversions = {
        "bcd-gray": { title: "BCD to Gray", width: 4, mode: "bcd-gray" },
        "bcd-excess": { title: "BCD to Excess-3", width: 4, mode: "bcd-excess" },
        "binary-gray-3": { title: "3-bit Binary to Gray", width: 3, mode: "binary-gray" },
        "binary-gray-4": { title: "4-bit Binary to Gray", width: 4, mode: "binary-gray" },
        "gray-binary-3": {
            width: 3,
            mode: "gray-binary",
            title: "3-bit Gray to Binary"
        },
        "gray-binary": {
        "000":"000", "001":"001", "011":"010", "010":"011",
        "110":"100", "111":"101", "101":"110", "100":"111", title: "4-bit Gray to Binary", width: 4, mode: "gray-binary" },
        "excess-bcd": { title: "Excess-3 to BCD", width: 4, mode: "excess-bcd" }
    };

    const config = conversions[type];

    if (!config) {
        result.textContent = "Select a valid conversion.";
        return;
    }

    function toBits(number, width) {
        return number.toString(2).padStart(width, "0");
    }

    let html = `
        <h3 style="color:#14213d;margin-bottom:8px;">${config.title} - Truth Table</h3>
        <p style="color:#64748b;margin-bottom:15px;">
            X represents a don't-care condition.
        </p>
        <div style="overflow-x:auto;">
        <table style="border-collapse:collapse;width:100%;text-align:center;min-width:450px;">
        <thead>
        <tr>
            <th colspan="${config.width}" style="padding:10px;background:#14213d;color:white;">Input</th>
            <th colspan="${config.width}" style="padding:10px;background:#087fba;color:white;">Output</th>
        </tr>
        <tr>
    `;

    for (let i = config.width - 1; i >= 0; i--) {
        html += `<th style="padding:9px;border:1px solid #ddd;">I${i}</th>`;
    }

    for (let i = config.width - 1; i >= 0; i--) {
        html += `<th style="padding:9px;border:1px solid #ddd;">O${i}</th>`;
    }

    html += "</tr></thead><tbody>";

    let validCount = 0;
    let dcCount = 0;

    for (let n = 0; n < 2 ** config.width; n++) {
        let outputBits = "";
        let valid = true;

        if (config.mode === "bcd-gray") {
            if (n > 9) valid = false;
            else outputBits = toBits(n ^ (n >> 1), 4);
        }

        else if (config.mode === "bcd-excess") {
            if (n > 9) valid = false;
            else outputBits = toBits(n + 3, 4);
        }

        else if (config.mode === "binary-gray") {
            outputBits = toBits(n ^ (n >> 1), config.width);
        }

        else if (config.mode === "gray-binary") {
            let binary = n;
            for (let shift = 1; shift < config.width; shift *= 2) {
                binary ^= binary >> shift;
            }
            outputBits = toBits(binary, config.width);
        }

        else if (config.mode === "excess-bcd") {
            const digit = n - 3;
            if (digit < 0 || digit > 9) valid = false;
            else outputBits = toBits(digit, 4);
        }

        const inputBits = toBits(n, config.width);

        if (valid) validCount++;
        else dcCount++;

        html += "<tr>";

        for (const bit of inputBits) {
            html += `<td style="padding:9px;border:1px solid #ddd;">${bit}</td>`;
        }

        for (const bit of (valid ? outputBits : "X".repeat(config.width))) {
            html += `<td style="padding:9px;border:1px solid #ddd;font-weight:bold;color:${valid ? '#087fba' : '#d97706'};">${bit}</td>`;
        }

        html += "</tr>";
    }

    html += `
        </tbody></table></div>
        <div style="margin-top:18px;padding:15px;background:#f1f5f9;border-radius:8px;">
            <strong>Truth Table Summary</strong>
            <p style="margin-top:8px;">Valid input combinations: ${validCount}</p>
            <p>Don't-care combinations: ${dcCount}</p>
            <p>Total combinations: ${validCount + dcCount}</p>
        </div>
    `;

    result.innerHTML = html;
}


function combineTerms(a, b) {
    let differences = 0;
    let result = "";

    for (let i = 0; i < a.length; i++) {
        if (a[i] === b[i]) {
            result += a[i];
        } else {
            if (a[i] === "-" || b[i] === "-") {
                return null;
            }

            differences++;
            result += "-";
        }
    }

    return differences === 1 ? result : null;
}

function quineMcCluskey(minterms, dontCares, width) {
    const allTerms = [...new Set([...minterms, ...dontCares])];

    let groups = allTerms.map(n => ({
        bits: n.toString(2).padStart(width, "0"),
        covered: [n]
    }));

    let primeMap = new Map();

    while (groups.length > 0) {
        const nextMap = new Map();
        const used = new Set();

        for (let i = 0; i < groups.length; i++) {
            for (let j = i + 1; j < groups.length; j++) {
                const combined = combineTerms(
                    groups[i].bits,
                    groups[j].bits
                );

                if (combined !== null) {
                    used.add(i);
                    used.add(j);

                    const covered = [
                        ...new Set([
                            ...groups[i].covered,
                            ...groups[j].covered
                        ])
                    ];

                    if (!nextMap.has(combined)) {
                        nextMap.set(combined, {
                            bits: combined,
                            covered: covered
                        });
                    } else {
                        const existing = nextMap.get(combined);
                        existing.covered = [
                            ...new Set([...existing.covered, ...covered])
                        ];
                    }
                }
            }
        }

        groups.forEach((group, index) => {
            if (!used.has(index)) {
                primeMap.set(group.bits, group);
            }
        });

        groups = [...nextMap.values()];
    }

    const validMinterms = [...new Set(minterms)].sort((a, b) => a - b);

    if (validMinterms.length === 0) return [];

    const primes = [...primeMap.values()].map(item => ({
        bits: item.bits,
        covered: item.covered.filter(n => validMinterms.includes(n))
    })).filter(item => item.covered.length > 0);

    let best = null;

    function countLiterals(bits) {
        return bits.replace(/-/g, "").length;
    }

    function search(selected, uncovered) {
        if (uncovered.size === 0) {
            const candidate = [...selected];
            const literalCount = candidate.reduce(
                (sum, index) => sum + countLiterals(primes[index].bits),
                0
            );

            if (
                best === null ||
                candidate.length < best.length ||
                (candidate.length === best.length &&
                 literalCount < best.literalCount)
            ) {
                best = {
                    indices: candidate,
                    length: candidate.length,
                    literalCount: literalCount
                };
            }
            return;
        }

        if (best !== null && selected.length >= best.length) return;

        let target = null;
        let choices = null;

        for (const minterm of uncovered) {
            const covering = [];

            primes.forEach((prime, index) => {
                if (
                    prime.covered.includes(minterm) &&
                    !selected.includes(index)
                ) {
                    covering.push(index);
                }
            });

            if (choices === null || covering.length < choices.length) {
                target = minterm;
                choices = covering;
            }
        }

        if (!choices || choices.length === 0) return;

        for (const index of choices) {
            const nextUncovered = new Set(uncovered);

            primes[index].covered.forEach(n => nextUncovered.delete(n));

            search([...selected, index], nextUncovered);
        }
    }

    search([], new Set(validMinterms));

    if (best === null) return [];

    return best.indices.map(index => primes[index].bits);
}
function bitsToEquation(bits, variables) {
    return bits.map(term => {
        let literals = [];

        for (let i = 0; i < term.length; i++) {
            if (term[i] === "1") literals.push(variables[i]);
            if (term[i] === "0") literals.push(variables[i] + "'");
        }

        return literals.length ? literals.join("") : "1";
    }).join(" + ") || "0";
}


function generateBooleanEquations() {
    const type = document.getElementById("conversionDesignType").value;

    const configurations = {
        "bcd-gray": { width: 4, mode: "bcd-gray" },
        "bcd-excess": { width: 4, mode: "bcd-excess" },
        "binary-gray-3": { width: 3, mode: "binary-gray" },
        "binary-gray-4": { width: 4, mode: "binary-gray" },
        "gray-binary-3": {
            width: 3,
            mode: "gray-binary",
            title: "3-bit Gray to Binary"
        },
        "gray-binary": {
        "000":"000", "001":"001", "011":"010", "010":"011",
        "110":"100", "111":"101", "101":"110", "100":"111", width: 4, mode: "gray-binary" },
        "excess-bcd": { width: 4, mode: "excess-bcd" }
    };

    const config = configurations[type];
    if (!config) return;

    const width = config.width;
    const variables = Array.from({ length: width }, (_, i) => "ABCD".slice(4-width)[i]);

    const outputs = Array.from({ length: width }, () => ({
        minterms: [],
        dontCares: []
    }));

    for (let n = 0; n < 2 ** width; n++) {
        let outputBits = null;

        if (config.mode === "bcd-gray") {
            if (n <= 9) outputBits = (n ^ (n >> 1)).toString(2).padStart(4, "0");
        } else if (config.mode === "bcd-excess") {
            if (n <= 9) outputBits = (n + 3).toString(2).padStart(4, "0");
        } else if (config.mode === "binary-gray") {
            outputBits = (n ^ (n >> 1)).toString(2).padStart(width, "0");
        } else if (config.mode === "gray-binary") {
            let binary = n;
            for (let shift = 1; shift < width; shift *= 2) binary ^= binary >> shift;
            outputBits = binary.toString(2).padStart(width, "0");
        } else if (config.mode === "excess-bcd") {
            const digit = n - 3;
            if (digit >= 0 && digit <= 9) outputBits = digit.toString(2).padStart(4, "0");
        }

        outputs.forEach((output, bitIndex) => {
            if (outputBits === null) output.dontCares.push(n);
            else if (outputBits[bitIndex] === "1") output.minterms.push(n);
        });
    }

    let html = "<h3>Boolean Equations</h3>";

    let totalWithoutDC = 0;
    let totalWithDC = 0;

    outputs.forEach((output, index) => {
        const withoutDC = quineMcCluskey(output.minterms, [], width);
        const withDC = quineMcCluskey(output.minterms, output.dontCares, width);
        totalWithoutDC += withoutDC.length;
        totalWithDC += withDC.length;

        html += `
            <div style="padding:12px;margin:10px 0;background:#f1f5f9;border-radius:7px;">
                <strong>Output O${width - 1 - index}</strong>
                <p>Without don't-cares: ${bitsToEquation(withoutDC, variables)}</p>
                <p>With don't-cares: ${bitsToEquation(withDC, variables)}</p>
                <p>Gate terms without don't-cares: ${withoutDC.length}</p>
                <p>Gate terms with don't-cares: ${withDC.length}</p>
            </div>
        `;
    });

    const savedTerms = totalWithoutDC - totalWithDC;
    const reduction = totalWithoutDC > 0
        ? ((savedTerms / totalWithoutDC) * 100).toFixed(1)
        : "0.0";

    html += `
        <div style="padding:18px;margin:15px 0;background:#e0f2fe;border-radius:9px;">
            <h3>Gate Term Comparison</h3>
            <p>Total terms without don't-cares: <strong>${totalWithoutDC}</strong></p>
            <p>Total terms with don't-cares: <strong>${totalWithDC}</strong></p>
            <p>Total terms saved: <strong>${savedTerms}</strong></p>
            <p>Percentage reduction: <strong>${reduction}%</strong></p>
            <p>Note: These are SOP product-term counts, not physical gate counts.</p>
        </div>
    `;
    const result = document.getElementById("designResult");
    result.innerHTML = html;
}





function generateLogicCircuit() {
    const type = document.getElementById("circuitConversionType").value;
    const result = document.getElementById("circuitResult");

    const configurations = {
        "bcd-gray": { width: 4, mode: "bcd-gray", title: "BCD to Gray" },
        "bcd-excess": { width: 4, mode: "bcd-excess", title: "BCD to Excess-3" },
        "binary-gray-3": { width: 3, mode: "binary-gray", title: "3-bit Binary to Gray" },
        "binary-gray-4": { width: 4, mode: "binary-gray", title: "4-bit Binary to Gray" },
        "gray-binary-3": {
            width: 3,
            mode: "gray-binary",
            title: "3-bit Gray to Binary"
        },
        "gray-binary": {
        "000":"000", "001":"001", "011":"010", "010":"011",
        "110":"100", "111":"101", "101":"110", "100":"111", width: 4, mode: "gray-binary", title: "Gray to Binary" },
        "excess-bcd": { width: 4, mode: "excess-bcd", title: "Excess-3 to BCD" }
    };

    const config = configurations[type];

    if (!config) {
        result.innerHTML = "<p>Unsupported conversion.</p>";
        return;
    }

    const width = config.width;
    const variables = width === 3 ? "ABC".split("") : "ABCD".split("");

    const outputs = Array.from({ length: width }, () => ({
        minterms: [],
        dontCares: []
    }));

    for (let n = 0; n < 2 ** width; n++) {
        let outputBits = null;

        if (config.mode === "bcd-gray") {
            if (n <= 9) {
                outputBits = (n ^ (n >> 1)).toString(2).padStart(4, "0");
            }
        } else if (config.mode === "bcd-excess") {
            if (n <= 9) {
                outputBits = (n + 3).toString(2).padStart(4, "0");
            }
        } else if (config.mode === "binary-gray") {
            outputBits = (n ^ (n >> 1)).toString(2).padStart(width, "0");
        } else if (config.mode === "gray-binary") {
            let binary = n;
            for (let shift = 1; shift < width; shift *= 2) {
                binary ^= binary >> shift;
            }
            outputBits = binary.toString(2).padStart(width, "0");
        } else if (config.mode === "excess-bcd") {
            const digit = n - 3;
            if (digit >= 0 && digit <= 9) {
                outputBits = digit.toString(2).padStart(4, "0");
            }
        }

        outputs.forEach((output, index) => {
            if (outputBits === null) {
                output.dontCares.push(n);
            } else if (outputBits[index] === "1") {
                output.minterms.push(n);
            }
        });
    }

    let totalAnd = 0;
    let totalOr = 0;
    const inverters = new Set();
    let maxTerms = 1;

    const circuitRows = outputs.map((output, index) => {
        const minimized = quineMcCluskey(
            output.minterms,
            output.dontCares,
            width
        );

        const equation = bitsToEquation(minimized, variables);
        maxTerms = Math.max(maxTerms, minimized.length);

        const terms = minimized.map(term => {
            const literals = [];

            for (let i = 0; i < term.length; i++) {
                if (term[i] === "1") {
                    literals.push(variables[i]);
                } else if (term[i] === "0") {
                    literals.push(variables[i] + "'");
                    inverters.add(variables[i]);
                }
            }

            return literals;
        });

        terms.forEach(literals => {
            if (literals.length > 1) totalAnd++;
        });

        if (terms.length > 1) totalOr++;

        return {
            label: "O" + (width - 1 - index),
            equation,
            terms
        };
    });

    // Calculate gate counts without don't-care conditions
    let noDcAnd = 0;
    let noDcOr = 0;
    const noDcInverters = new Set();

    outputs.forEach(output => {
        const minimizedNoDC = quineMcCluskey(
            output.minterms,
            [],
            width
        );

        minimizedNoDC.forEach(term => {
            let literalCount = 0;

            for (let i = 0; i < term.length; i++) {
                if (term[i] === "0") {
                    noDcInverters.add(variables[i]);
                    literalCount++;
                } else if (term[i] === "1") {
                    literalCount++;
                }
            }

            if (literalCount > 1) noDcAnd++;
        });

        if (minimizedNoDC.length > 1) noDcOr++;
    });

    const gatesWithoutDC =
        noDcInverters.size + noDcAnd + noDcOr;

    const gatesWithDC =
        inverters.size + totalAnd + totalOr;
    const rowHeights = circuitRows.map(row =>
        Math.max(110, row.terms.length * 58 + 45)
    );

    const svgHeight = 65 + rowHeights.reduce((a, b) => a + b, 0);
    const svgWidth = Math.max(900, 650 + maxTerms * 15);

    let svg = `
        <svg viewBox="0 0 ${svgWidth} ${svgHeight}"
             width="100%"
             style="min-width:750px;font-family:Arial,sans-serif;">
            <text x="20" y="30" font-size="17"
                  font-weight="bold" fill="#14213d">
                INPUT VARIABLES: ${variables.join(", ")}
            </text>
    `;

    let currentY = 65;

    circuitRows.forEach((row, index) => {
        const blockY = currentY;
        const rowHeight = rowHeights[index];
        const termOutputs = [];

        svg += `
            <rect x="12" y="${blockY}" width="${svgWidth - 24}"
                  height="${rowHeight - 8}" rx="8"
                  fill="#f8fafc" stroke="#dbe3ed"/>
            <text x="25" y="${blockY + 25}" font-size="17"
                  font-weight="bold" fill="#14213d">${row.label}</text>
        `;

        if (row.terms.length === 0) {
            svg += `
                <text x="150" y="${blockY + 55}"
                      font-size="17" fill="#64748b">Constant 0</text>
            `;
            currentY += rowHeight;
            return;
        }

        const gateX = 265;
        const outputX = 330;
        const orX = 500;

        row.terms.forEach((literals, termIndex) => {
            const termY = blockY + 40 + termIndex * 58;

            const pinSpacing = 12;
            const gateHeight = Math.max(30, literals.length * pinSpacing + 12);

            literals.forEach((literal, pinIndex) => {
                const variable = literal.replace("'", "");
                const complemented = literal.includes("'");
                const pinY = termY +
                    (pinIndex - (literals.length - 1) / 2) * pinSpacing;

                svg += `
                    <text x="105" y="${pinY + 5}"
                          font-size="13" fill="#14213d">${variable}</text>
                `;

                if (complemented) {
                    svg += `
                        <line x1="125" y1="${pinY}" x2="205" y2="${pinY}"
                              stroke="#087fba" stroke-width="2"/>
                        <path d="M 205 ${pinY - 8}
                                 L 221 ${pinY}
                                 L 205 ${pinY + 8} Z"
                              fill="#dbeafe" stroke="#2563eb"
                              stroke-width="1.8"/>
                        <circle cx="225" cy="${pinY}" r="4"
                                fill="white" stroke="#2563eb"
                                stroke-width="1.8"/>
                        <line x1="229" y1="${pinY}" x2="${gateX}"
                              y2="${pinY}" stroke="#087fba"
                              stroke-width="2"/>
                    `;
                } else {
                    svg += `
                        <line x1="125" y1="${pinY}" x2="${gateX}"
                              y2="${pinY}" stroke="#087fba"
                              stroke-width="2"/>
                    `;
                }
            });

            if (literals.length > 1) {
                const top = termY - gateHeight / 2;
                const bottom = termY + gateHeight / 2;

                svg += `
                    <path d="M ${gateX} ${top}
                             L ${gateX + 30} ${top}
                             A 27 ${gateHeight / 2} 0 0 1
                               ${gateX + 30} ${bottom}
                             L ${gateX} ${bottom} Z"
                          fill="#dcfce7" stroke="#16834a"
                          stroke-width="2"/>
                    <text x="${gateX + 25}" y="${termY + 4}"
                          text-anchor="middle" font-size="11"
                          font-weight="bold" fill="#166534">AND</text>
                    <line x1="${outputX - 5}" y1="${termY}"
                          x2="${outputX}" y2="${termY}"
                          stroke="#087fba" stroke-width="2.5"/>
                `;
            } else {
                svg += `
                    <line x1="${gateX}" y1="${termY}"
                          x2="${outputX}" y2="${termY}"
                          stroke="#087fba" stroke-width="2.5"/>
                `;
            }

            termOutputs.push({ x: outputX, y: termY });
        });

        let finalX = outputX;
        let finalY = termOutputs[0].y;

        if (termOutputs.length > 1) {
            const orCenterY = blockY + 40 +
                (termOutputs.length - 1) * 58 / 2;

            const orHeight = Math.max(50, termOutputs.length * 22);
            const top = orCenterY - orHeight / 2;
            const bottom = orCenterY + orHeight / 2;

            termOutputs.forEach((point, termIndex) => {
                const inputY = top + (termIndex + 1) *
                    orHeight / (termOutputs.length + 1);

                svg += `
                    <path d="M ${point.x} ${point.y}
                             H 425 V ${inputY} H ${orX}"
                          fill="none" stroke="#087fba"
                          stroke-width="2"/>
                `;
            });

            svg += `
                <path d="M ${orX} ${top}
                         C ${orX + 20} ${top},
                           ${orX + 43} ${orCenterY - 10},
                           ${orX + 62} ${orCenterY}
                         C ${orX + 43} ${orCenterY + 10},
                           ${orX + 20} ${bottom},
                           ${orX} ${bottom}
                         C ${orX + 12} ${orCenterY + 12},
                           ${orX + 12} ${orCenterY - 12},
                           ${orX} ${top} Z"
                      fill="#fef3c7" stroke="#b7791f"
                      stroke-width="2"/>
                <text x="${orX + 27}" y="${orCenterY + 5}"
                      text-anchor="middle" font-size="12"
                      font-weight="bold" fill="#92400e">OR</text>
            `;

            finalX = orX + 62;
            finalY = orCenterY;
        }

        svg += `
            <line x1="${finalX}" y1="${finalY}"
                  x2="${finalX + 35}" y2="${finalY}"
                  stroke="#087fba" stroke-width="2.5"/>
            <text x="${finalX + 42}" y="${finalY + 5}"
                  font-size="16" font-weight="bold"
                  fill="#087fba">${row.label}</text>
        `;

        currentY += rowHeight;
    });

    svg += "</svg>";

    const totalTerms = circuitRows.reduce(
        (sum, row) => sum + row.terms.length, 0
    );

    const equationsHtml = circuitRows.map(row => `
        <div style="padding:12px;margin:9px 0;background:#f1f5f9;border-radius:7px;">
            <strong>${row.label}</strong>
            <p style="margin:6px 0;">${row.equation}</p>
        </div>
    `).join("");

    const dcDescription = config.mode === "bcd-gray" ||
        config.mode === "bcd-excess"
        ? "1010 to 1111"
        : config.mode === "excess-bcd"
            ? "0000 to 0010 and 1101 to 1111"
            : "None";

    result.innerHTML = `
        <h3>${config.title} - Logic Circuit</h3>
        <p style="color:#64748b;margin:8px 0 15px;">
            Minimized sum-of-products (SOP) gate-level representation.
        </p>

        <div style="width:100%;overflow-x:auto;background:white;
                    border:1px solid #dbe3ed;border-radius:10px;padding:12px;">
            ${svg}
        </div>

        <h3 style="margin-top:22px;">Minimized Boolean Equations</h3>
        ${equationsHtml}

        <h3 style="margin-top:20px;">Circuit Summary</h3>
        <p>Input variables: ${variables.join(", ")}</p>
        <p>Output bits: ${width}</p>
        <p>Shared NOT gates required: ${inverters.size}</p>
        <p>AND gates: ${totalAnd}</p>
        <p>OR gates: ${totalOr}</p>
        <p>Total SOP product terms: ${totalTerms}</p>

        <h3 style="margin-top:20px;">Gate Count Comparison</h3>

        <p><strong>Without Don't-Cares:</strong></p>
        <p>NOT gates: ${noDcInverters.size}</p>
        <p>AND gates: ${noDcAnd}</p>
        <p>OR gates: ${noDcOr}</p>
        <p>Total logical gates: ${gatesWithoutDC}</p>

        <p><strong>With Don't-Cares:</strong></p>
        <p>NOT gates: ${inverters.size}</p>
        <p>AND gates: ${totalAnd}</p>
        <p>OR gates: ${totalOr}</p>
        <p>Total logical gates: ${gatesWithDC}</p>

        <p><strong>Logical gates saved:</strong>
        ${gatesWithoutDC - gatesWithDC}</p>

        <p><strong>Gate count reduction:</strong>
        ${gatesWithoutDC > 0
            ? (((gatesWithoutDC - gatesWithDC) / gatesWithoutDC) * 100).toFixed(1)
            : "0.0"}%</p>
        <p>Don't-care inputs: ${dcDescription}</p>

        <p style="margin-top:12px;color:#64748b;font-size:13px;">
            Gate counts use multi-input AND/OR gates as single logical gates.
            Shared input inverters are counted once. WIRE blocks represent
            direct connections, not additional gates.
        </p>
    `;
}




function runConversionSimulation() {
    const type = document.getElementById("testConversionType").value;
    const input = document.getElementById("testInput").value.replace(/\s/g, "");
    const result = document.getElementById("simulationResult");

    try {
        if (!/^[01]{4}$/.test(input)) {
            throw Error("Enter exactly 4 binary digits, for example 0101.");
        }

        const number = parseInt(input, 2);
        let output = "";
        let restored = "";

        function grayToBinary(gray) {
            let binary = gray[0];
            for (let i = 1; i < gray.length; i++) {
                binary += Number(binary[i - 1]) ^ Number(gray[i]);
            }
            return binary;
        }

        if (type === "bcd-gray") {
            if (number > 9) throw Error("Invalid BCD. Enter a value from 0000 to 1001.");
            output = (number ^ (number >> 1)).toString(2).padStart(4, "0");
            restored = grayToBinary(output);
        }

        else if (type === "bcd-excess") {
            if (number > 9) throw Error("Invalid BCD. Enter a value from 0000 to 1001.");
            output = (number + 3).toString(2).padStart(4, "0");
            restored = (parseInt(output, 2) - 3).toString(2).padStart(4, "0");
        }

        else if (type === "binary-gray") {
            output = (number ^ (number >> 1)).toString(2).padStart(4, "0");
            restored = grayToBinary(output);
        }

        else if (type === "gray-binary") {
            output = grayToBinary(input);
            const binaryNumber = parseInt(output, 2);
            restored = (binaryNumber ^ (binaryNumber >> 1)).toString(2).padStart(4, "0");
        }

        else if (type === "excess-bcd") {
            if (number < 3 || number > 12) {
                throw Error("Invalid Excess-3 code. Enter a value from 0011 to 1100.");
            }
            output = (number - 3).toString(2).padStart(4, "0");
            restored = (parseInt(output, 2) + 3).toString(2).padStart(4, "0");
        }

        const passed = restored === input;

        result.innerHTML = `
            <div style="background:#f1f5f9;padding:18px;border-radius:10px;">
                <h3>Simulation Result</h3>
                <p><strong>Input:</strong> ${input}</p>
                <p><strong>Converted Output:</strong> ${output}</p>
                <p><strong>Round-trip Output:</strong> ${restored}</p>
                <p><strong>Verification:</strong>
                    <span style="color:${passed ? '#15803d' : '#dc2626'};font-weight:bold;">
                        ${passed ? 'PASS' : 'FAIL'}
                    </span>
                </p>
                <p>${passed ? 'The original input was successfully recovered.' : 'The round-trip verification failed.'}</p>
            </div>
        `;
    } catch (error) {
        result.innerHTML = `<p style="color:#dc2626;font-weight:bold;">${error.message}</p>`;
    }
}



function testAllValidInputs() {
    const type = document.getElementById("testConversionType").value;
    const result = document.getElementById("simulationResult");

    function grayToBinary(gray) {
        let binary = gray[0];
        for (let i = 1; i < gray.length; i++) {
            binary += Number(binary[i - 1]) ^ Number(gray[i]);
        }
        return binary;
    }

    function binaryToGray(binary) {
        const number = parseInt(binary, 2);
        return (number ^ (number >> 1)).toString(2).padStart(4, "0");
    }

    let passed = 0;
    let failed = 0;
    let referencePassed = 0;
    let roundTripPassed = 0;
    let rows = "";

    for (let i = 0; i < 16; i++) {
        const input = i.toString(2).padStart(4, "0");
        let output = "";
        let restored = "";
        let valid = true;

        if (type === "bcd-gray") {
            valid = i <= 9;
            if (valid) {
                output = binaryToGray(input);
                restored = grayToBinary(output);
            }
        }
        else if (type === "bcd-excess") {
            valid = i <= 9;
            if (valid) {
                output = (i + 3).toString(2).padStart(4, "0");
                restored = (parseInt(output, 2) - 3).toString(2).padStart(4, "0");
            }
        }
        else if (type === "binary-gray") {
            output = binaryToGray(input);
            restored = grayToBinary(output);
        }
        else if (type === "gray-binary") {
            output = grayToBinary(input);
            restored = binaryToGray(output);
        }
        else if (type === "excess-bcd") {
            valid = i >= 3 && i <= 12;
            if (valid) {
                output = (i - 3).toString(2).padStart(4, "0");
                restored = (parseInt(output, 2) + 3).toString(2).padStart(4, "0");
            }
        }

        if (!valid) continue;

        const expected = referenceConvert(type, input);
        const referenceOK = output === expected;
        const roundTripOK = restored === input;
        const success = referenceOK && roundTripOK;

        if (referenceOK) referencePassed++;
        if (roundTripOK) roundTripPassed++;

        if (success) passed++;
        else failed++;

        rows += `
            <tr>
                <td>${input}</td>
                <td>${expected}</td>
                <td>${output}</td>
                <td>${restored}</td>
                <td style="color:${referenceOK ? '#15803d' : '#dc2626'};font-weight:bold;">
                    ${referenceOK ? 'PASS' : 'FAIL'}
                </td>
                <td style="color:${roundTripOK ? '#15803d' : '#dc2626'};font-weight:bold;">
                    ${roundTripOK ? 'PASS' : 'FAIL'}
                </td>
            </tr>
        `;
    }

    result.innerHTML = `
        <div style="background:#f1f5f9;padding:18px;border-radius:10px;overflow-x:auto;">
            <h3>Automatic Testing Report</h3>
            <p><strong>Total Valid Inputs:</strong> ${passed + failed}</p>
            <p><strong>Reference Comparison Passed:</strong> ${referencePassed}</p>
            <p><strong>Round-trip Tests Passed:</strong> ${roundTripPassed}</p>
            <p style="color:#15803d;"><strong>Overall Passed:</strong> ${passed}</p>
            <p style="color:#dc2626;"><strong>Overall Failed:</strong> ${failed}</p>
            <h3>${failed === 0 ? 'ALL TESTS PASSED' : 'SOME TESTS FAILED'}</h3>

            <table style="width:100%;border-collapse:collapse;background:white;">
                <thead>
                    <tr>
                        <th style="padding:9px;border:1px solid #ddd;">Input</th>
                        <th style="padding:9px;border:1px solid #ddd;">Expected</th>
                        <th style="padding:9px;border:1px solid #ddd;">Actual</th>
                        <th style="padding:9px;border:1px solid #ddd;">Round Trip</th>
                        <th style="padding:9px;border:1px solid #ddd;">Reference</th>
                        <th style="padding:9px;border:1px solid #ddd;">Round-trip</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
    `;
}

// P5: Independent Reference Lookup Tables

const referenceTables = {

    "bcd-gray": {
        "0000":"0000", "0001":"0001", "0010":"0011",
        "0011":"0010", "0100":"0110", "0101":"0111",
        "0110":"0101", "0111":"0100", "1000":"1100",
        "1001":"1101"
    },

    "bcd-excess": {
        "0000":"0011", "0001":"0100", "0010":"0101",
        "0011":"0110", "0100":"0111", "0101":"1000",
        "0110":"1001", "0111":"1010", "1000":"1011",
        "1001":"1100"
    },

    "binary-gray": {
        "000":"000", "001":"001", "010":"011", "011":"010",
        "100":"110", "101":"111", "110":"101", "111":"100",
        "0000":"0000", "0001":"0001", "0010":"0011",
        "0011":"0010", "0100":"0110", "0101":"0111",
        "0110":"0101", "0111":"0100", "1000":"1100",
        "1001":"1101", "1010":"1111", "1011":"1110",
        "1100":"1010", "1101":"1011", "1110":"1001",
        "1111":"1000"
    },

    "gray-binary": {
        "000":"000", "001":"001", "011":"010", "010":"011",
        "110":"100", "111":"101", "101":"110", "100":"111",
        "0000":"0000", "0001":"0001", "0010":"0011",
        "0011":"0010", "0100":"0111", "0101":"0110",
        "0110":"0100", "0111":"0101", "1000":"1111",
        "1001":"1110", "1010":"1100", "1011":"1101",
        "1100":"1000", "1101":"1001", "1110":"1011",
        "1111":"1010"
    },

    "excess-bcd": {
        "0011":"0000", "0100":"0001", "0101":"0010",
        "0110":"0011", "0111":"0100", "1000":"0101",
        "1001":"0110", "1010":"0111", "1011":"1000",
        "1100":"1001"
    }
};

// Independent reference converter
function referenceConvert(type, input) {
    const table = referenceTables[type];

    if (!table) {
        throw new Error("Reference table not available for this conversion.");
    }

    if (!Object.prototype.hasOwnProperty.call(table, input)) {
        throw new Error("Invalid input for the selected reference conversion.");
    }

    return table[input];
}












// ==========================================
// P5: AI CONVERTER AGENT PROCESSING ENGINE
// ==========================================

function runAIConverterAgent() {
    const request = document.getElementById("agentRequest").value.trim().toLowerCase();
    const input = document.getElementById("agentInput").value.trim().replace(/\s/g, "");
    const result = document.getElementById("agentResult");

    try {
        if (!request) throw Error("Please describe the conversion request.");

        let type = "";

        if (request.includes("excess") && request.includes("bcd")) {
            type = request.indexOf("excess") < request.indexOf("bcd")
                ? "excess-bcd" : "bcd-excess";
        } else if (request.includes("bcd") && request.includes("gray")) {
            type = "bcd-gray";
        } else if (request.includes("gray") && request.includes("binary")) {
            type = request.indexOf("gray") < request.indexOf("binary")
                ? "gray-binary" : "binary-gray";
        }

        if (!type) {
            throw Error("Conversion not recognized. Try BCD to Gray, BCD to Excess-3, Binary to Gray, Gray to Binary or Excess-3 to BCD.");
        }

        if (type === "binary-gray" || type === "gray-binary") {
            if (!/^[01]{3,4}$/.test(input)) {
                throw Error("Enter exactly 3 or 4 binary digits for Binary/Gray conversion.");
            }
        } else {
            if (!/^[01]{4}$/.test(input)) {
                throw Error("Enter exactly four binary digits, for example 0101.");
            }
        }

        const number = parseInt(input, 2);

        if (type === "bcd-gray" && number > 9) {
            throw Error("Invalid BCD input. Use 0000 to 1001.");
        }
        if (type === "bcd-excess" && number > 9) {
            throw Error("Invalid BCD input. Use 0000 to 1001.");
        }
        if (type === "excess-bcd" && (number < 3 || number > 12)) {
            throw Error("Invalid Excess-3 input. Use 0011 to 1100.");
        }

        function grayToBinary(gray) {
            let binary = gray[0];
            for (let i = 1; i < gray.length; i++) {
                binary += String(Number(binary[i - 1]) ^ Number(gray[i]));
            }
            return binary;
        }

        function binaryToGray(binary) {
            const n = parseInt(binary, 2);
            return (n ^ (n >> 1)).toString(2).padStart(binary.length, "0");
        }

        function candidateConvert() {
            if (type === "bcd-gray" || type === "binary-gray") {
                return binaryToGray(input);
            }
            if (type === "bcd-excess") {
                return (number + 3).toString(2).padStart(4, "0");
            }
            if (type === "gray-binary") {
                return grayToBinary(input);
            }
            if (type === "excess-bcd") {
                return (number - 3).toString(2).padStart(4, "0");
            }
        }

        function reverseConvert(output) {
            if (type === "bcd-gray" || type === "binary-gray") {
                return grayToBinary(output);
            }
            if (type === "bcd-excess") {
                return (parseInt(output, 2) - 3).toString(2).padStart(4, "0");
            }
            if (type === "gray-binary") {
                return binaryToGray(output);
            }
            if (type === "excess-bcd") {
                return (parseInt(output, 2) + 3).toString(2).padStart(4, "0");
            }
        }

        function repairCandidate(failure) {
            const failedInput = failure.input;

            if (failure.type === "bcd-gray" || failure.type === "binary-gray") {
                let repaired = failedInput[0];
                for (let i = 1; i < failedInput.length; i++) {
                    repaired += String(Number(failedInput[i - 1]) ^ Number(failedInput[i]));
                }
                return repaired;
            }

            if (failure.type === "gray-binary") {
                let repaired = failedInput[0];
                for (let i = 1; i < failedInput.length; i++) {
                    repaired += String(Number(repaired[i - 1]) ^ Number(failedInput[i]));
                }
                return repaired;
            }

            if (failure.type === "bcd-excess") {
                return (parseInt(failedInput, 2) + 3).toString(2).padStart(4, "0");
            }

            if (failure.type === "excess-bcd") {
                return (parseInt(failedInput, 2) - 3).toString(2).padStart(4, "0");
            }

            throw new Error("Repair rule unavailable.");
        }

        let output = "";
        let restored = "";
        let expected = "";
        let attempts = 0;
        let referenceOK = false;
        let roundTripOK = false;
        let repairHistory = [];
        let candidateOutput = candidateConvert();

        while (attempts < 3) {
            attempts++;

            output = candidateOutput;
            expected = referenceConvert(type, input);
            restored = reverseConvert(output);

            referenceOK = output === expected;
            roundTripOK = restored === input;

            repairHistory.push({
                attempt: attempts,
                input: input,
                generatedOutput: output,
                referenceOutput: expected,
                referencePassed: referenceOK,
                roundTripPassed: roundTripOK
            });

            if (referenceOK && roundTripOK) break;

            if (attempts < 3) {
                candidateOutput = repairCandidate({
                    type: type,
                    input: input,
                    incorrectOutput: output
                });
            }
        }

        const passed = referenceOK && roundTripOK;
        const names = {
            "bcd-gray": "BCD to Gray",
            "bcd-excess": "BCD to Excess-3",
            "binary-gray": "Binary to Gray",
            "gray-binary": "Gray to Binary",
            "excess-bcd": "Excess-3 to BCD"
        };

        result.innerHTML = `
            <div style="background:#f1f5f9;padding:20px;border-radius:10px;">
                <h3>AI Converter Agent Report</h3>
                <p><strong>Detected Conversion:</strong> ${names[type]}</p>
                <p><strong>Input:</strong> ${input}</p>
                <p><strong>Generated Output:</strong> ${output}</p>
                <p><strong>Reference Output:</strong> ${expected}</p>
                <p><strong>Round-trip Output:</strong> ${restored}</p>
                <p><strong>Reference Comparison:</strong>
                    <span style="color:${referenceOK ? '#15803d' : '#dc2626'};font-weight:bold;">
                        ${referenceOK ? "PASS" : "FAIL"}
                    </span>
                </p>
                <p><strong>Round-trip Verification:</strong>
                    <span style="color:${roundTripOK ? '#15803d' : '#dc2626'};font-weight:bold;">
                        ${roundTripOK ? "PASS" : "FAIL"}
                    </span>
                </p>
                <p><strong>Validation Attempts:</strong> ${attempts} / 3</p>
                <h4>Attempt History</h4>${repairHistory.map(item => "<p>Attempt " + item.attempt + ": Generated " + item.generatedOutput + " | Reference " + item.referenceOutput + " | " + (item.referencePassed && item.roundTripPassed ? "PASS" : "FAIL") + "</p>").join("")}
                <h3 style="color:${passed ? '#15803d' : '#dc2626'};">
                    ${passed ? "CONVERSION VERIFIED" : "VALIDATION FAILED"}
                </h3>
            </div>
        `;

    } catch (error) {
        result.innerHTML = `
            <p style="color:#dc2626;font-weight:bold;">
                ${error.message}
            </p>
        `;
    }
}








