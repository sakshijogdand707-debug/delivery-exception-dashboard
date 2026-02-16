const form = document.querySelector("#exceptionForm");
const tableBody = document.querySelector("#exceptionTable tbody");
const filterIssue = document.querySelector("#filterIssue");
const filterStatus = document.querySelector("#filterStatus");
const openCount = document.querySelector("#openCount");
const resolvedCount = document.querySelector("#resolvedCount");

function updateCounts() {
    let open = 0;
    let resolved = 0;
    const rows = tableBody.querySelectorAll("tr");

    rows.forEach(row => {
        const status = row.querySelector(".status").textContent;
        if (status === "Open") open++;
        if (status === "Resolved") resolved++;
    });

    openCount.textContent = open;
    resolvedCount.textContent = resolved;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const deliveryId = document.querySelector("#deliveryId").value;
    const customerName = document.querySelector("#customerName").value;
    const issueType = document.querySelector("#issueType").value;
    const priority = document.querySelector("input[name='priority']:checked");

    if (!deliveryId || !customerName || !issueType || !priority) {
        alert("Please fill all required fields!");
        return;
    }

    const row = document.createElement("tr");

    if (priority.value === "High") {
        row.classList.add("high-priority");
    }

    row.innerHTML = `
        <td>${deliveryId}</td>
        <td>${customerName}</td>
        <td>${issueType}</td>
        <td>${priority.value}</td>
        <td class="status">Open</td>
        <td>
            <button class="resolve-btn">Resolve</button>
            <button class="delete-btn">Delete</button>
        </td>
    `;

    tableBody.appendChild(row);

    form.reset();
    updateCounts();
});

tableBody.addEventListener("click", function(event) {
    const target = event.target;
    const row = target.closest("tr");

    if (target.classList.contains("resolve-btn")) {
        row.querySelector(".status").textContent = "Resolved";
        row.classList.add("resolved");
        target.disabled = true;
        updateCounts();
    }

    if (target.classList.contains("delete-btn")) {
        if (confirm("Are you sure you want to delete this record?")) {
            row.remove();
            updateCounts();
        }
    }
});

function applyFilters() {
    const issueValue = filterIssue.value;
    const statusValue = filterStatus.value;
    const rows = tableBody.querySelectorAll("tr");

    rows.forEach(row => {
        const issue = row.children[2].textContent;
        const status = row.querySelector(".status").textContent;

        const issueMatch = (issueValue === "All" || issue === issueValue);
        const statusMatch = (statusValue === "All" || status === statusValue);

        if (issueMatch && statusMatch) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
}

filterIssue.addEventListener("change", applyFilters);
filterStatus.addEventListener("change", applyFilters);
