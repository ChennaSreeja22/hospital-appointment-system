const API_URL = "/V1/TasksTable";

const form = document.getElementById("appointmentForm");
const message = document.getElementById("message");
const appointmentList = document.getElementById("appointmentList");

// Register patient
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
        const patientName = document.getElementById("patientName").value.trim();
        const mobileNumber = document.getElementById("mobileNumber").value.trim();

        const existingResponse = await fetch(`${API_URL}/ShowAll`);

        if (!existingResponse.ok) {
            throw new Error("Could not fetch appointments");
        }

        const existingAppointments = await existingResponse.json();

        const nextAppointmentNumber = existingAppointments.length + 1;

        const appointmentData = {
            patientName,
            mobileNumber,
            appointmentNumber: nextAppointmentNumber,
            status: "Waiting"
        };

        const response = await fetch(`${API_URL}/Insert`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(appointmentData)
        });

        const result = await response.text();

        if (!response.ok) {
            throw new Error(result);
        }

        message.textContent = "Appointment registered successfully!";
        message.style.color = "green";

        form.reset();
        await loadAppointments();

    } catch (error) {
        message.textContent = "Registration failed: " + error.message;
        message.style.color = "red";
    }
});

// Load all appointments
async function loadAppointments() {
    try {
        const response = await fetch(`${API_URL}/ShowAll`);

        if (!response.ok) {
            throw new Error("Unable to fetch appointments");
        }

        const appointments = await response.json();

        appointmentList.innerHTML = "";

        appointments.forEach((appointment) => {
            const row = document.createElement("tr");

            [
                appointment.appointmentNumber,
                appointment.patientName,
                appointment.mobileNumber,
                appointment.status
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            if (appointment.status === "Waiting") {
                const callButton = document.createElement("button");
                callButton.textContent = "Call";

                callButton.onclick = () =>
                    updateStatus(appointment.pk, "Called");

                actionCell.appendChild(callButton);
            }

            if (appointment.status === "Called") {
                const completeButton = document.createElement("button");
                completeButton.textContent = "Complete";

                completeButton.onclick = () =>
                    updateStatus(appointment.pk, "Completed");

                actionCell.appendChild(completeButton);
            }

            row.appendChild(actionCell);
            appointmentList.appendChild(row);
        });

    } catch (error) {
        console.error(error);
        message.textContent = error.message;
    }
}

// Update appointment status
async function updateStatus(pk, status) {
    try {
        const response = await fetch(`/api/appointments/${pk}/status`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status })
        });

        if (!response.ok) {
            throw new Error(await response.text());
        }

        message.textContent = `Appointment status updated to ${status}`;
        await loadAppointments();

    } catch (error) {
        message.textContent = "Update failed: " + error.message;
    }
}

// Initial load
loadAppointments();



