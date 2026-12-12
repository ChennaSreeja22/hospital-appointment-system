import express from 'express';
import http from 'http';
import { router as routerFromV1 } from "./V1/routes.js";
import fs from "fs";

const app = express();
const server = http.createServer(app);

var port = normalizePort(process.env.PORT || 3000);

app.use(express.static('Public'));
app.use("/V1", routerFromV1);

app.use(express.json());

app.patch("/api/appointments/:pk/status", (req, res) => {
    const filePath = "./Data/TasksTable.json";
    const { status } = req.body;
    const pk = Number(req.params.pk);

    if (!["Waiting", "Called", "Completed"].includes(status)) {
        return res.status(400).json({ error: "Invalid status" });
    }

    try {
        const appointments = JSON.parse(
            fs.readFileSync(filePath, "utf8")
        );

        const appointment = appointments.find(item => item.pk === pk);

        if (!appointment) {
            return res.status(404).json({ error: "Appointment not found" });
        }

        if (status === "Called") {
            appointments.forEach(item => {
                if (item.status === "Called") {
                    item.status = "Completed";
                }
            });
        }

        appointment.status = status;

        fs.writeFileSync(
            filePath,
            JSON.stringify(appointments, null, 2)
        );

        res.json({ message: "Status updated", appointment });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

function normalizePort(val) {
    var port = parseInt(val, 10);

    if (isNaN(port)) {
        return val;
    }

    if (port >= 0) {
        return port;
    }

    return false;
};

server.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
    console.log(`Open here http://localhost:${port}`);
});