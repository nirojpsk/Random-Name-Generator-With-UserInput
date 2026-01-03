const generateBtn = document.getElementById("generate-btn");
const resetBtn = document.getElementById("reset-btn");
const displayNames = document.getElementById("display-names");

generateBtn.addEventListener("click", function () {

    const existingError = displayNames.querySelector("p[style*='color: red']");
    if (existingError) {
        existingError.remove();
    }
    
    // 1. Get all filled values from each column
    const adjs = Array.from(document.querySelectorAll(".adj-input"))
        .map(i => i.value.trim()).filter(v => v !== "");
    const shops = Array.from(document.querySelectorAll(".shop-input"))
        .map(i => i.value.trim()).filter(v => v !== "");
    const domains = Array.from(document.querySelectorAll(".domain-input"))
        .map(i => i.value.trim()).filter(v => v !== "");
    // 2. ERROR CHECK: If any column is totally empty
    if (adjs.length === 0 || shops.length === 0 || domains.length === 0) {
        displayNames.innerHTML = "<p style='color: red;'>Please fill at least one box in each column!</p>";
        return;
    }

    // 3. MATH: Calculate total possible unique combinations
    const totalPossible = adjs.length * shops.length * domains.length;

    // 4. LIMIT CHECK: If we already displayed all possible names
    const currentDisplayed = displayNames.querySelectorAll(".name-entry").length;
    if (currentDisplayed >= totalPossible) {
        // We use += so we don't delete the names already there
        if (!document.getElementById("limit-msg")) {
            const limitMsg = document.createElement("p");
            limitMsg.id = "limit-msg";
            limitMsg.innerText = "Output limit reached! No more unique combinations possible.";
            limitMsg.style.color = "orange";
            displayNames.appendChild(limitMsg);
        }
        return;
    }

    // 5. GENERATE: Try to generate names (Up to 8 at a time, but not exceeding totalPossible)
    // We don't clear innerHTML here because we want to keep adding to the list
    let generatedCount = 0;
    let attempts = 0; // Prevent infinite loops

    while (generatedCount < 8 && (currentDisplayed + generatedCount) < totalPossible && attempts < 100) {
        attempts++;
        let r1 = Math.floor(Math.random() * adjs.length);
        let r2 = Math.floor(Math.random() * shops.length);
        let r3 = Math.floor(Math.random() * domains.length);

        let fullName = `${adjs[r1]} ${shops[r2]} ${domains[r3]}`;

        // Check if this specific name is already on the screen
        let alreadyExists = Array.from(displayNames.querySelectorAll(".name-entry"))
            .some(p => p.innerText.includes(fullName));

        if (!alreadyExists) {
            let p = document.createElement("p");
            p.className = "name-entry";
            p.innerText = fullName;
            displayNames.appendChild(p);
            generatedCount++;
        }
    }
});

resetBtn.addEventListener("click", function () {
    const allInputs = document.querySelectorAll("input");
    allInputs.forEach(input => input.value = "");
    displayNames.innerHTML = "";
});