generateBtn.addEventListener("click", function () {
    // ... (Your adjs, shops, domains variables) ...

    // 1. Target the Red Error Message specifically and remove it
    const redError = displayNames.querySelector("p[style*='red']");
    if (redError) {
        redError.remove();
    }

    // 2. ERROR CHECK: If any column is totally empty
    if (adjs.length === 0 || shops.length === 0 || domains.length === 0) {
        displayNames.innerHTML = "<p style='color: red;'>Please fill at least one box in each column!</p>";
        return;
    }

    // 3. MATH: Calculate total possible
    const totalPossible = adjs.length * shops.length * domains.length;

    // 4. LIMIT CHECK: Now currentDisplayed will count the names correctly!
    const currentDisplayed = displayNames.querySelectorAll(".name-entry").length;
    
    if (currentDisplayed >= totalPossible) {
        if (!document.getElementById("limit-msg")) {
            const limitMsg = document.createElement("p");
            limitMsg.id = "limit-msg";
            limitMsg.innerText = "Output limit reached! No more unique combinations possible.";
            limitMsg.style.color = "orange";
            displayNames.appendChild(limitMsg);
        }
        return;
    }

    // ... (The rest of your generation loop) ...
});