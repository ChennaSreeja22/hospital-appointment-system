const API_URL = "/V1/TasksTable";
let audioContext;

function enableSound() {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    audioContext.resume();
}

function playNotification() {
    if (!audioContext || audioContext.state !== "running") {
        return;
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = "sine";

    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.5
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.5);
}

let previousCalledAppointment = null;

function playNotification() {
    const audio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
    );

    audio.play().catch(error => {
        console.log("Notification sound blocked:", error);
    });
}



async function updateDisplay() {
    try {
        const response = await fetch(`${API_URL}/ShowAll`);

        if (!response.ok) {
            throw new Error("Could not load appointments");
        }

        const appointments = await response.json();

        const calledAppointment = appointments.find(
            appointment => appointment.status === "Called"
        );

        if (calledAppointment) {

            if (previousCalledAppointment !== calledAppointment.pk) {
                playNotification();
                previousCalledAppointment = calledAppointment.pk;
            }

            document.getElementById("token").textContent =
                calledAppointment.appointmentNumber;

            document.getElementById("patient").textContent =
                calledAppointment.patientName;

            document.getElementById("status").textContent =
                "Please proceed to the doctor";

        } else {
            document.getElementById("token").textContent = "---";

            document.getElementById("patient").textContent =
                "No appointment currently called";

            document.getElementById("status").textContent =
                "Waiting for next appointment";

            previousCalledAppointment = null;
        }

        const latestElement =
            document.getElementById("latestAppointments");

        latestElement.innerHTML = "";

        appointments.slice(-5).reverse().forEach(appointment => {
            const item = document.createElement("p");

            item.textContent =
                `Token ${appointment.appointmentNumber} - ` +
                `${appointment.patientName} - ${appointment.status}`;

            latestElement.appendChild(item);
        });

    } catch (error) {
        console.error("Display error:", error);
    }
}

updateDisplay();
setInterval(updateDisplay, 2000);

