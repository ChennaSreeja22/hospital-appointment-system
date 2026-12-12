# Hospital Appointment Registration and Notification System

A web-based appointment management system that allows hospital staff to register patients, manage appointment queues, call patients and display live appointment updates on a public screen.


## Live Demo

**Deployed Application:** https://hospital-appointment-system-df5p.onrender.com/

### Application Pages
- Doctor Registration: https://hospital-appointment-system-df5p.onrender.com/doctor.html
- Public Appointment Display: https://hospital-appointment-system-df5p.onrender.com/display.html


## Application Screenshots

![Doctor Registration Dashboard](https://raw.githubusercontent.com/ChennaSreeja22/hospital-appointment-system/main/screenshots/doctor-registration.png)

![Public Appointment Display](https://raw.githubusercontent.com/ChennaSreeja22/hospital-appointment-system/main/screenshots/public-display.png)




## GitHub Repository

https://github.com/ChennaSreeja22/hospital-appointment-system


## Features

- Patient registration using name and mobile number.
- Automatic sequential appointment number generation.
- JSON-based appointment data storage.
- View all registered appointments.
- Call waiting appointments.
- Update appointment status to Waiting, Called and Completed.
- Public display showing the currently called patient.
- Automatic public display refresh every 2 seconds using polling.
- Audio notification when a new appointment is called.

## Technology Stack

**Backend**
- Node.js
- Express.js
- KeshavSoft GenerateApi / CrudExtension

**Frontend**
- HTML
- CSS
- JavaScript

**Storage**
- JSON file-based storage

## Project Structure

```text
appointment-test/
├── Data/
├── ForFrontEnd/
├── Public/
│   ├── doctor.html
│   ├── doctor.js
│   ├── display.html
│   └── display.js
├── Schemas/
├── V1/
├── .gitignore
├── app.js
├── package.json
├── api.json
├── schema.json
├── ui.json
└── README.md
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate into the project:

```bash
cd appointment-test
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the project root:

```env
DataPath=Data
PORT=3000
VERSION=V1
TimeSpan=20
RepoType="GenWMailAndWs"
ApiPath=""
```

5. Start the application:

```bash
npm start
```

## Application URLs

- Doctor Registration: `http://localhost:3000/doctor.html`
- Public Display: `http://localhost:3000/display.html`

## Appointment Workflow

1. Hospital staff registers a patient.
2. The system generates an appointment number.
3. Appointment information is stored in JSON.
4. Staff clicks Call to call a waiting patient.
5. The appointment status changes to Called.
6. The public display automatically shows the called patient's details.
7. A notification sound alerts patients.
8. Staff clicks Complete when the consultation is finished.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/V1/TasksTable/ShowAll` | Retrieve all appointments |
| POST | `/V1/TasksTable/Insert` | Register a new appointment |
| PATCH | `/api/appointments/:pk/status` | Update appointment status |

## Live Updates

The public display fetches appointment data every two seconds using JavaScript polling.

## KeshavSoft Integration

The project uses the KeshavSoft GenerateApi (CrudExtension) extension to generate the Node.js backend structure, API routes and JSON CRUD functionality.

## Additional Implementation

A custom Express endpoint handles appointment status updates. The frontend uses JavaScript Fetch API to communicate with the backend.

## Notes

- The project uses JSON file storage.
- The `.env` file is not included in the repository. Create it using the configuration above.
- The application is intended as a small appointment queue management prototype.