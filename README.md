# CareBook

CareBook is a healthcare appointment booking application built with the MERN stack. Patients can browse services and book appointments online, and administrators manage services, time slots and appointments from a separate admin panel.

## Features

**Patient website**

- Register, log in and log out
- Browse services and view their details
- Book an appointment by choosing a service, date and time slot
- View and cancel appointments, up to the appointment start time

**Admin panel**

- Dashboard with appointment and patient totals
- Add, edit, delete, activate and deactivate services, with image upload
- Add, edit and delete time slots
- View and filter appointments, and mark them as completed or no-show

**Backend**

- REST API with JWT authentication and separate patient and admin access
- Passwords hashed with bcrypt
- Rate limiting on login and registration (10 requests per 15 minutes per IP address)
- Central error handling and input validation

The Contact page is a demo. It does not send messages, and its contact details are fictional.

## Technologies

| Part | Technologies |
| --- | --- |
| Backend | Node.js, Express 5, MongoDB, Mongoose, JWT, bcrypt, Multer, Cloudinary |
| Patient frontend | React 19, Vite, Tailwind CSS 4, shadcn/ui components, React Router, Axios |
| Admin frontend | React 19, Vite, Tailwind CSS 4, React Router, Axios |

## Live Demo

- Patient Website:https://care-book-murex.vercel.app
- Admin Panel: https://care-book-det2.vercel.app
- Backend API: https://carebook-2jyq.onrender.com
- GitHub Repository:https://github.com/beherakiran/CareBook.git

## Screenshots

### Patient Website

![Home Page](screenshots/home.png)

![Services Page](screenshots/services.png)

![Appointment Booking](screenshots/booking.png)
![user Appointment](screenshots/myappointments.png)

### Admin Panel

![Admin Dashboard](screenshots/admin-dashboard.png)

![Service Management](screenshots/adminservices.png)

![Appointment Management](screenshots/admin-appointments.png)

## Project structure

```
CareBook/
├── backend/
│   ├── server.js            Entry point
│   ├── src/
│   │   ├── config/          Database and Cloudinary connection
│   │   ├── controllers/     admin/ and website/ controllers
│   │   ├── middleware/      Authentication, uploads, rate limit, errors
│   │   ├── models/          User, Service, Slot, Appointment
│   │   ├── routes/          admin/ and website/ routes
│   │   └── utils/           Slot time and service image helpers
│   └── uploads/             Temporary uploads and older service images (created automatically)
├── frontend/                Patient website
└── admin/                   Admin panel
```

## Requirements

- Node.js 20.19 or later in the 20.x line, or 22.12 or later
- A MongoDB database, either local or on MongoDB Atlas
- A Cloudinary account for service images

## Setup

### 1. Install dependencies

From the project root:

```
cd backend
npm install

cd ../frontend
npm install

cd ../admin
npm install
```

### 2. Configure environment variables

Each app has a `.env.example` file. Copy it to a new file named `.env` in the same folder, then fill in your own values.

**`backend/.env`**

| Variable | Description |
| --- | --- |
| `PORT` | Port for the API, for example `5000` |
| `MONGO_URL` | MongoDB connection string |
| `secret_key` | Secret used to sign JWTs. Use a long random value |
| `FRONTEND_URL` | Allowed frontend origins, separated by commas |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret. Keep it on the backend only |

To generate a secret:

```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**`frontend/.env`**

| Variable | Description |
| --- | --- |
| `VITE_api_URL` | Backend URL, for example `http://localhost:5000` |

**`admin/.env`**

| Variable | Description |
| --- | --- |
| `VITE_api_URL` | Admin API URL, for example `http://localhost:5000/api/admin-panel` |

Variable names are case-sensitive. Never commit `.env` files.

### 3. Run the application

Use three terminals, each starting from the project root.

```
cd backend
npm run dev
```

```
cd frontend
npm run dev
```

```
cd admin
npm run dev -- --port 5174
```

| App | URL |
| --- | --- |
| Backend API | http://localhost:5000 |
| Patient website | http://localhost:5173 |
| Admin panel | http://localhost:5174 |

If an app starts on a different port, add its URL to `FRONTEND_URL` and restart the backend.

### 4. Create the first admin account

Registration always creates a patient account, so the first admin is promoted in the database.

1. Register an account on the patient website.
2. In MongoDB Compass, Atlas or `mongosh`, open the CareBook database and change that user's `role_type` in the `users` collection from `user` to `admin`. In `mongosh`:

   ```
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role_type: "admin" } }
   )
   ```

3. Log in to the admin panel with the same email and password.

An admin account can no longer log in to the patient website, so use separate accounts for each.

### 5. Add starting data

In the admin panel, add at least one service and some future time slots. Patients cannot book until both exist. Sample service images are in `admin/src/assets/images`.

## API base URLs

| Area | Base path |
| --- | --- |
| Patient accounts | `/api/website/user` |
| Patient services | `/api/website/user/service` |
| Patient slots | `/api/website/user/slot` |
| Patient appointments | `/api/website/user/appointment` |
| Admin account | `/api/admin-panel/admin` |
| Admin dashboard | `/api/admin-panel/dashboard` |
| Admin services | `/api/admin-panel/service` |
| Admin slots | `/api/admin-panel/slot` |
| Admin appointments | `/api/admin-panel/appointment` |
| Older local images | `/uploads` |

Protected routes need an `Authorization: Bearer <token>` header.

## Slot times

Slot times are treated as India Standard Time (UTC+05:30), whatever the server's own time zone. Past slots cannot be created or booked, and an appointment can be cancelled until its start time.

## Updating an existing database

The unique index on slots now ignores deleted slots, so a deleted slot can be created again. New databases get this index automatically. A database created with an earlier version needs its slot index replaced once, from the `backend` folder:

```
node --input-type=module -e "import 'dotenv/config'; import mongoose from 'mongoose'; import slotModel from './src/models/slot.model.js'; await mongoose.connect(process.env.MONGO_URL); console.log('Replaced:', await slotModel.syncIndexes()); await mongoose.disconnect()"
```

This changes the indexes on the `slots` collection only. It does not change any slot records.

## Uploaded images

- Service images are stored in Cloudinary, in the `carebook/services` folder. The database stores the secure URL and the `public_id`.
- `backend/uploads` holds each file only while it is sent to Cloudinary. It also serves older service images saved there before Cloudinary was added.
- JPG, PNG and WEBP files up to 5 MB are accepted.
- The folder's contents are ignored by Git, so a fresh copy of the project does not have the older local images. Services without an image show a placeholder.

## Deployment notes

- Build each frontend with `npm run build` and host its `dist` folder. Set `VITE_api_URL` before building, because Vite includes it in the build.
- Configure the frontend hosts to serve `index.html` for unknown paths, so that React Router links work after a refresh.
- Start the backend with `npm start`, and set its environment variables on the host.
- Set `FRONTEND_URL` to the deployed patient and admin URLs.
- Many hosts delete local files when the app restarts or redeploys. Cloudinary images are not affected, but older `/uploads` images are. Upload those again from the admin panel to move them to Cloudinary.

## Scripts

| Command | Where | Purpose |
| --- | --- | --- |
| `npm run dev` | All three apps | Start in development mode |
| `npm start` | `backend` | Start without automatic restart |
| `npm run build` | `frontend`, `admin` | Create a production build |
| `npm run lint` | `frontend`, `admin` | Run ESLint |
