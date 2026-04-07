# HOBS – Waste Management Platform Backend

> Node.js + Express + MongoDB + Socket.io backend for the HOBS platform.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
# Fill in your values (MongoDB URI, JWT secret, Cloudinary keys)
```

### 3. Run the Server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server runs on `http://localhost:5000`

---

## 📁 Project Structure

```
hobs-backend/
├── server.js               # Entry point — Express + Socket.io
├── config/
│   ├── db.js               # MongoDB connection
│   └── cloudinary.js       # Cloudinary + Multer setup
├── models/
│   ├── User.model.js
│   ├── WasteReport.model.js
│   ├── PickupRequest.model.js
│   ├── Community.model.js
│   ├── Campaign.model.js
│   ├── Notification.model.js
│   └── EmergencyCall.model.js
├── controllers/
│   ├── auth.controller.js
│   ├── waste.controller.js
│   ├── pickup.controller.js
│   ├── community.controller.js
│   ├── campaign.controller.js
│   ├── notification.controller.js
│   ├── dashboard.controller.js
│   └── emergency.controller.js
├── routes/
│   ├── auth.routes.js
│   ├── waste.routes.js
│   ├── pickup.routes.js
│   ├── community.routes.js
│   ├── campaign.routes.js
│   ├── notification.routes.js
│   ├── dashboard.routes.js
│   └── emergency.routes.js
├── middleware/
│   └── auth.middleware.js  # JWT verification + role guards
├── utils/
│   └── helpers.js          # sendNotification, generateToken
├── uploads/                # Temporary local uploads (Cloudinary takes over)
├── .env.example
└── package.json
```

---

## 🔐 Authentication

All protected routes require:
```
Authorization: Bearer <token>
```

### Roles
| Role     | Access                                      |
|----------|---------------------------------------------|
| `admin`  | Full access — manage all data               |
| `pickup` | View assigned pickups, update checklist     |
| `client` | Create pickup requests, report waste        |

---

## 🌐 API Reference

### Auth — `/api/auth`
| Method | Endpoint             | Auth     | Description           |
|--------|----------------------|----------|-----------------------|
| POST   | `/register`          | Public   | Register new user     |
| POST   | `/login`             | Public   | Login, get JWT token  |
| GET    | `/me`                | Any      | Get current user      |
| PUT    | `/me`                | Any      | Update profile        |
| GET    | `/users`             | Admin    | List all users        |
| PUT    | `/users/:id/toggle`  | Admin    | Activate/deactivate   |

### Waste Reports — `/api/waste`
| Method | Endpoint          | Auth          | Description              |
|--------|-------------------|---------------|--------------------------|
| POST   | `/report`         | Client        | Submit report + images   |
| GET    | `/`               | Any           | List reports (role-aware)|
| GET    | `/:id`            | Any           | Get single report        |
| PUT    | `/:id/confirm`    | Admin         | Confirm a report         |
| PUT    | `/:id/collect`    | Admin/Pickup  | Mark as collected        |
| PUT    | `/:id/reject`     | Admin         | Reject report            |

### Pickup Requests — `/api/pickup`
| Method | Endpoint              | Auth          | Description               |
|--------|-----------------------|---------------|---------------------------|
| GET    | `/price-estimate`     | Any           | `?bags=N` → price quote   |
| POST   | `/request`            | Client        | Create pickup request     |
| GET    | `/`                   | Any           | List pickups (role-aware) |
| GET    | `/:id`                | Any           | Get single pickup         |
| PUT    | `/:id/assign`         | Admin         | Assign pickup agent       |
| PUT    | `/:id/checklist`      | Pickup Agent  | Update arrival checklist  |
| PUT    | `/:id/complete`       | Pickup/Admin  | Mark as completed         |
| PUT    | `/:id/cancel`         | Client/Admin  | Cancel request            |

### Communities — `/api/community`
| Method | Endpoint    | Auth   | Description           |
|--------|-------------|--------|-----------------------|
| POST   | `/`         | Admin  | Create community      |
| GET    | `/`         | Any    | List communities      |
| GET    | `/:id`      | Any    | Community details     |
| POST   | `/join`     | Any    | Join a community      |
| POST   | `/leave`    | Any    | Leave a community     |

### Campaigns — `/api/campaigns`
| Method | Endpoint        | Auth   | Description           |
|--------|-----------------|--------|-----------------------|
| POST   | `/`             | Admin  | Create campaign       |
| GET    | `/`             | Any    | List campaigns        |
| GET    | `/:id`          | Any    | Campaign details      |
| POST   | `/:id/join`     | Any    | Volunteer for campaign|
| PUT    | `/:id`          | Admin  | Update campaign       |

### Notifications — `/api/notifications`
| Method | Endpoint      | Auth | Description            |
|--------|---------------|------|------------------------|
| GET    | `/`           | Any  | Get my notifications   |
| PUT    | `/read`       | Any  | Mark all as read       |
| PUT    | `/:id/read`   | Any  | Mark one as read       |
| DELETE | `/:id`        | Any  | Delete notification    |

### Dashboard — `/api/dashboard`
| Method | Endpoint  | Auth   | Description               |
|--------|-----------|--------|---------------------------|
| GET    | `/admin`  | Admin  | Admin stats & summaries   |
| GET    | `/client` | Client | Client stats & pickups    |
| GET    | `/agent`  | Pickup | Agent tasks for today     |

### Emergency — `/api/emergency`
| Method | Endpoint            | Auth   | Description              |
|--------|---------------------|--------|--------------------------|
| POST   | `/`                 | Any    | Report emergency         |
| GET    | `/`                 | Admin  | List emergencies         |
| PUT    | `/:id/acknowledge`  | Admin  | Acknowledge alert        |
| PUT    | `/:id/resolve`      | Admin  | Resolve emergency        |

---

## ⚡ Real-Time Events (Socket.io)

Connect from frontend:
```js
const socket = io("http://localhost:5000");
socket.emit("join", userId); // Subscribe to personal notifications
```

| Event                    | Direction      | Payload                             |
|--------------------------|----------------|-------------------------------------|
| `notification`           | Server → User  | `{title, message, type, link}`      |
| `new_waste_report`       | Server → All   | `{reportId, location, severity}`    |
| `new_pickup_request`     | Server → All   | `{pickupId, client, bags}`          |
| `pickup_checklist_update`| Server → Client| `{pickupId, checklist}`             |
| `campaign_update`        | Server → All   | `{campaignId, volunteers, progress}`|
| `emergency_alert`        | Server → All   | `{emergencyId, location, severity}` |
| `emergency_update`       | Server → All   | `{emergencyId, status}`             |

---

## 💰 Pricing Logic

```
price = bags × RATE_PER_BAG (default: 500 FCFA)
```
Set `RATE_PER_BAG` in `.env` to change the rate globally.

---

## 🔧 Environment Variables

| Variable                  | Description                         |
|---------------------------|-------------------------------------|
| `PORT`                    | Server port (default: 5000)         |
| `MONGO_URI`               | MongoDB connection string           |
| `JWT_SECRET`              | JWT signing secret                  |
| `JWT_EXPIRES_IN`          | Token expiry (default: 7d)          |
| `CLOUDINARY_CLOUD_NAME`   | Cloudinary cloud name               |
| `CLOUDINARY_API_KEY`      | Cloudinary API key                  |
| `CLOUDINARY_API_SECRET`   | Cloudinary API secret               |
| `RATE_PER_BAG`            | Price per bag in FCFA (default: 500)|
| `CLIENT_URL`              | Frontend URL for CORS               |
