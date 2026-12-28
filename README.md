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
- Add, edit, delete, activate, deactivate and search services, with image upload
- Add, edit and delete time slots
- View appointments, filter them by status or date, and mark them as completed or no-show

**Backend**

- REST API with JWT authentication and separate patient and admin access
- Passwords hashed with bcrypt
- Rate limiting per IP address: 10 failed logins and 10 registrations per 15 minutes
- Central error handling and input validation

The Contact page is a demo. It does not send messages, and its contact details are fictional.

### Website features and API-only features

The two websites use 24 of the 31 API endpoints. The other 7 work through the API, for example in Postman, but have no page on either website.

| Feature | Patient website | Admin panel | API |
| --- | :---: | :---: | :---: |
| Register a patient account | Yes | - | Yes |
| Log in | Yes | Yes | Yes |
| Browse services and view details | Yes | Yes | Yes |
| View available slots, book, view and cancel own appointments | Yes | - | Yes |
| Dashboard statistics and recent appointments | - | Yes | Yes |
| Manage services, slots and appointments | - | Yes | Yes |
| View own profile (patient and admin) | - | - | **API only** |
| Update own profile (patient and admin) | - | - | **API only** |
| Change own password (patient and admin) | - | - | **API only** |
| View one available slot by ID (public) | - | - | **API only** |

Logging out happens in the browser, which removes the saved token. There is no logout endpoint.

## Technologies

| Part | Technologies |
| --- | --- |
| Backend | Node.js, Express 5, MongoDB, Mongoose, JWT, bcrypt, Multer, Cloudinary |
| Patient frontend | React 19, Vite, Tailwind CSS 4, shadcn/ui components, React Router, Axios |
| Admin frontend | React 19, Vite, Tailwind CSS 4, React Router, Axios |

## Live Demo

| App | URL |
| --- | --- |
| Patient website | https://care-book-murex.vercel.app |
| Admin panel | https://care-book-det2.vercel.app |
| Backend API | https://carebook-2jyq.onrender.com |
| GitHub repository | https://github.com/beherakiran/CareBook.git |

The backend may take up to a minute to answer the first request while the Render server wakes up. Opening the backend URL shows `Welcome to CareBook` when it is ready.

### Demo accounts

Passwords are not stored in this repository. Patient and admin accounts are separate, and each one works only on its own website.

**Patient**

1. Open the [registration page](https://care-book-murex.vercel.app/register) and create an account. Use a test email address and a password of at least 8 characters.
2. You are logged in straight away. To return later, use the [login page](https://care-book-murex.vercel.app/login).
3. Choose a service, book a slot, then view or cancel it under My Appointments.

**Admin**

1. Admin accounts cannot be registered on the website. To review the live admin panel, use the admin email and password supplied privately with the project submission.
2. Log in on the [admin login page](https://care-book-det2.vercel.app/login).
3. For a local copy, create your own admin by following [Create the first admin account](#4-create-the-first-admin-account).

The live site uses shared data, so please change or delete only records you created.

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
├── admin/                   Admin panel
├── postman/                 Postman collection for the API
└── screenshots/             Images used in this README
```

## Requirements

- Node.js 20.19 or later in the 20.x line, or 22.12 or later
- A MongoDB database, either local or on MongoDB Atlas
- A Cloudinary account for service images

## Setup

### 1. Install dependencies

Clone the repository, then install each app from the project root:

```
git clone https://github.com/beherakiran/CareBook.git
cd CareBook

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
| `FRONTEND_URL` | Allowed frontend origins, separated by commas, for example `http://localhost:5173,http://localhost:5174`. Required: the backend does not start without it |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name, from your Cloudinary account |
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

## Database schema

MongoDB has four collections: `users`, `services`, `slots` and `appointments`. Each appointment references one user, one service and one slot.

```mermaid
erDiagram
    USER ||--o{ APPOINTMENT : "user_id"
    SERVICE ||--o{ APPOINTMENT : "service_id"
    SLOT ||--o{ APPOINTMENT : "slot_id"

    USER {
        ObjectId _id PK
        String name "required"
        String email UK "required, lowercase"
        String mobile_number
        String address
        Number age
        String gender "male, female, other"
        String password "required, bcrypt hash"
        String role_type "user, admin"
        Boolean status "default true"
        Date created_at
        Date updated_at
        Date deleted_at "default null"
    }

    SERVICE {
        ObjectId _id PK
        String service_name "required"
        String description "required"
        Number price "required, min 0"
        Number duration "required, minutes, min 1"
        String image "Cloudinary URL"
        String image_public_id "Cloudinary ID"
        Boolean status "default true"
        Date created_at
        Date updated_at
        Date deleted_at "default null"
    }

    SLOT {
        ObjectId _id PK
        Date date "required"
        String start_time "required, HH:mm"
        String end_time "required, HH:mm"
        String status "available, booked, inactive"
        Date created_at
        Date updated_at
        Date deleted_at "default null"
    }

    APPOINTMENT {
        ObjectId _id PK
        ObjectId user_id FK "required"
        ObjectId service_id FK "required"
        ObjectId slot_id FK "required"
        String appointment_status "booked, completed, cancelled, no-show"
        Date created_at
        Date updated_at
    }
```

- **One slot, many appointments:** cancelling an appointment makes its slot available again, so a slot can have several appointment records over time. The booking code allows only one that is not cancelled.
- **Unique values:** `users.email` is unique. In `slots`, `date` and `start_time` together are unique among slots that are not deleted.
- **Defaults:** `role_type` is `user`, slot `status` is `available` and `appointment_status` is `booked`.
- **Validation:** `name` is 2 to 35 letters or spaces, `mobile_number` is 8 to 15 digits, `address` is at most 200 characters and `age` is a whole number from 18 to 100.
- **Soft delete:** deleting a service or slot sets `deleted_at` and keeps the record, so existing appointments can still show it.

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

## API documentation

There are 31 endpoints: 12 for patients and 19 for admins. Paths are relative to the backend URL, either `https://carebook-2jyq.onrender.com` or `http://localhost:5000`.

**Access levels**

| Access | Meaning |
| --- | --- |
| Public | No token needed |
| Logged in | Any valid token. Appointment routes only use the token owner's own appointments |
| Patient | A valid token for a patient account (`role_type` is `user`) |
| Admin | A valid token for an admin account (`role_type` is `admin`) |

Registration and login return the token in `_token`. It expires after 7 days. Bodies are JSON unless stated otherwise, and fields marked `?` are optional.

### Patient endpoints

**Account**

| # | Method | Path | Access | Purpose and input |
| ---: | --- | --- | --- | --- |
| 1 | POST | `/api/website/user/register` | Public | Create a patient account. Body: `name`, `email`, `password`, `mobile_number?`, `address?`, `age?`, `gender?` |
| 2 | POST | `/api/website/user/login` | Public | Log in as a patient. Body: `email`, `password` |
| 3 | GET | `/api/website/user/view-profile` | Patient | View own profile |
| 4 | PUT | `/api/website/user/update-profile` | Patient | Update own profile. Body: `name?`, `email?`, `mobile_number?`, `address?`, `age?`, `gender?` |
| 5 | PUT | `/api/website/user/change-password` | Patient | Change own password. Body: `current_password`, `new_password`, `confirm_password` |

**Services**

| # | Method | Path | Access | Purpose and input |
| ---: | --- | --- | --- | --- |
| 6 | POST | `/api/website/user/service/view` | Public | List active services |
| 7 | POST | `/api/website/user/service/details/:id` | Public | View one active service. The response does not include its image |

**Slots**

| # | Method | Path | Access | Purpose and input |
| ---: | --- | --- | --- | --- |
| 8 | GET | `/api/website/user/slot/view` | Logged in | List available future slots |
| 9 | GET | `/api/website/user/slot/details/:id` | Public | View one available slot |

**Appointments**

| # | Method | Path | Access | Purpose and input |
| ---: | --- | --- | --- | --- |
| 10 | POST | `/api/website/user/appointment/bookAppointment` | Logged in | Book a slot. Body: `service_id`, `slot_id` |
| 11 | POST | `/api/website/user/appointment/myAppointments` | Logged in | List own appointments, newest first |
| 12 | PATCH | `/api/website/user/appointment/cancelAppointment/:appointment_id` | Logged in | Cancel own booked appointment before it starts |

### Admin endpoints

**Account**

| # | Method | Path | Access | Purpose and input |
| ---: | --- | --- | --- | --- |
| 13 | POST | `/api/admin-panel/admin/login` | Public | Log in as an admin. Body: `email`, `password` |
| 14 | GET | `/api/admin-panel/admin/view-profile` | Admin | View own profile |
| 15 | PUT | `/api/admin-panel/admin/update-profile` | Admin | Update own profile. Same body as endpoint 4 |
| 16 | PUT | `/api/admin-panel/admin/change-password` | Admin | Change own password. Same body as endpoint 5 |

**Dashboard**

| # | Method | Path | Access | Purpose and input |
| ---: | --- | --- | --- | --- |
| 17 | GET | `/api/admin-panel/dashboard/stats` | Admin | Totals: `totalAppointments`, `pendingAppointments`, `completedAppointments`, `totalPatients` |
| 18 | GET | `/api/admin-panel/dashboard/recent-appointments` | Admin | The 5 newest appointments |

**Services**

| # | Method | Path | Access | Purpose and input |
| ---: | --- | --- | --- | --- |
| 19 | POST | `/api/admin-panel/service/create` | Admin | Create a service. Body (`multipart/form-data`): `service_name`, `description`, `price`, `duration`, `status?`, `image?` (file) |
| 20 | POST | `/api/admin-panel/service/view` | Admin | List active and inactive services. Body: `page?` (default 1), `limit?` (default 15), `service_name?` (search) |
| 21 | POST | `/api/admin-panel/service/details/:id` | Admin | View one service |
| 22 | PUT | `/api/admin-panel/service/update/:id` | Admin | Update a service. Same fields as endpoint 19, all optional |
| 23 | DELETE | `/api/admin-panel/service/delete/:id` | Admin | Soft-delete a service and delete its Cloudinary image |
| 24 | PUT | `/api/admin-panel/service/changestatus/:id` | Admin | Switch a service between active and inactive |

**Slots**

| # | Method | Path | Access | Purpose and input |
| ---: | --- | --- | --- | --- |
| 25 | POST | `/api/admin-panel/slot/create` | Admin | Create a future slot. Body: `date` (`YYYY-MM-DD`), `start_time`, `end_time` (`HH:mm`) |
| 26 | GET | `/api/admin-panel/slot/view` | Admin | List slots. Query: `page?` (default 1), `limit?` (default 10) |
| 27 | GET | `/api/admin-panel/slot/details/:id` | Admin | View one slot |
| 28 | PUT | `/api/admin-panel/slot/update/:id` | Admin | Update an available slot. Body: `date`, `start_time`, `end_time` |
| 29 | DELETE | `/api/admin-panel/slot/delete/:id` | Admin | Soft-delete an available slot |

**Appointments**

| # | Method | Path | Access | Purpose and input |
| ---: | --- | --- | --- | --- |
| 30 | GET | `/api/admin-panel/appointment/view` | Admin | List appointments. Query: `page?` (default 1), `limit?` (default 10), `appointment_status?`, `date?` (`YYYY-MM-DD`) |
| 31 | PATCH | `/api/admin-panel/appointment/updateStatus/:id` | Admin | Update a booked appointment. Body: `appointment_status` (`completed` or `no-show`) |

### Responses

Responses from these endpoints share this format:

```json
{
  "_status": true,
  "_message": "Appointment booked successfully.",
  "_data": {}
}
```

Paginated lists add `_paginate` (services) or `_pagination` (slots and appointments).

| Status | Meaning |
| --- | --- |
| 200, 201 | Request handled, or record created |
| 400 | Invalid or missing input, or the email is already registered |
| 401 | Missing or invalid token, or an incorrect email or password |
| 403 | The token does not belong to an admin |
| 404 | Record not found, or a list has no results |
| 409 | The service or slot already exists, or the slot is no longer available |
| 429 | Too many failed logins or registrations |
| 500 | Unexpected server error |
| 502 | Cloudinary could not store the image |

Always check `_status` as well as the HTTP status. The admin profile and password routes, both service details routes, and the service update and delete routes report some failures, such as a missing record, with HTTP 200 and `_status: false`.

## Postman collection

The collection is at [`postman/CareBook.postman_collection.json`](postman/CareBook.postman_collection.json). It has one request for each of the 31 endpoints, plus 25 security and validation tests.

1. In Postman, select **Import** and choose the file.
2. Open the collection's **Variables** tab and fill in `patientEmail`, `patientPassword`, `adminEmail` and `adminPassword`. Use test accounts.
3. `baseUrl` points to the live backend. To test a local copy, change it to `http://localhost:5000`.
4. In **Admin APIs > Services > Create service with image**, choose a JPG, PNG or WEBP file for the `image` field.
5. Make sure at least one active service and one future slot exist.
6. Run the patient and admin **Login** requests first. They save `patientToken` and `adminToken` for the other requests. You can also run the whole collection in order.

Request names show their effect:

| Label | Meaning |
| --- | --- |
| None | Changes nothing |
| `[WRITES]` | Changes data. A full run removes its demo service and slot, and cancels its booking |
| `[DESTRUCTIVE]` | Deletes only the demo service or slot from the same run |
| `[PERMANENT]` | Cannot be undone through the API. Skipped unless `allowPermanentChanges` is `true` |

Because of the rate limits, run the whole collection at most 3 times in 15 minutes. Do not share or export the collection with passwords or tokens in it.

## Slot times

Slot times are treated as India Standard Time (UTC+05:30), whatever the server's own time zone. Past slots cannot be created or booked, and an appointment can be cancelled until its start time.

## Updating an existing database

The unique index on slots now ignores deleted slots, so a deleted slot can be created again. New databases get this index automatically. A database created with an earlier version needs its slot index replaced once, from the `backend` folder:

```
node --input-type=module -e "import 'dotenv/config'; import mongoose from 'mongoose'; import slotModel from './src/models/slot.model.js'; await mongoose.connect(process.env.MONGO_URL); console.log('Replaced:', await slotModel.syncIndexes()); await mongoose.disconnect()"
```

This changes the indexes on the `slots` collection only. It does not change any slot records.

## Uploaded images

Service images are stored in Cloudinary, in the `carebook/services` folder. Only admins can upload them, from the service form in the admin panel or through endpoints 19 and 22.

**Setup:** copy the cloud name, API key and API secret from your Cloudinary account into `backend/.env`. If any of them is missing, the backend still starts, but it logs a warning and image uploads fail.

**How an upload works**

1. The request is sent as `multipart/form-data`, with one file in the `image` field. JPG, PNG and WEBP files up to 5 MB are accepted.
2. Multer saves the file in `backend/uploads` for the length of the request.
3. The backend uploads it to Cloudinary, then deletes the local file.
4. The service record stores the secure URL in `image` and the Cloudinary ID in `image_public_id`.

**Changing and deleting images**

- Uploading a new image for a service replaces the old one, which is deleted after the record is updated.
- Updating a service without a new file keeps its current image.
- Deleting a service also deletes its Cloudinary image.
- If saving the service fails after an upload, the new image is deleted from Cloudinary.

**Older images:** `backend/uploads` also serves service images saved there before Cloudinary was added. The folder's contents are ignored by Git, so a fresh copy of the project does not have them. Services without an image show a placeholder on the patient website.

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
