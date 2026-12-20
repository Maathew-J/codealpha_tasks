const recordForm = document.getElementById("recordForm");
const message = document.getElementById("message");
const recordsTable = document.getElementById("recordsTable");
const totalRecords = document.getElementById("totalRecords");
const refreshBtn = document.getElementById("refreshBtn");

// Fetch and display records
async function loadRecords() {
    try {
        const response = await fetch("/api/data/all");
        const data = await response.json();

        recordsTable.innerHTML = "";

        totalRecords.textContent = data.totalRecords;

        data.records.forEach(record => {
            const row = document.createElement("tr");

            [record.id, record.name, record.email, record.phone || "-"]
                .forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

            recordsTable.appendChild(row);
        });

    } catch (error) {
        console.error("Error loading records:", error);
    }
}


// Add new record
recordForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const record = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value
    };

    try {
        const response = await fetch("/api/data/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(record)
        });

        const data = await response.json();

        message.textContent = data.message;

        if (response.status === 201) {
            message.style.color = "green";
            recordForm.reset();
            loadRecords();
        } else if (response.status === 409) {
            message.style.color = "red";
        } else {
            message.style.color = "orange";
        }

    } catch (error) {
        message.textContent = "Server connection failed!";
        message.style.color = "red";
    }
});


// Refresh records
refreshBtn.addEventListener("click", loadRecords);


// Load records when page opens
loadRecords();