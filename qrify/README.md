# Qrify 🔳

A REST API for generating, managing, and tracking QR codes with user authentication.

## Features
- User registration & login with JWT auth
- Generate QR codes that redirect to any URL
- Track scan counts per QR code
- Update target URL or label without changing the QR image
- Delete QR codes

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Edit `.env` with your values:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/qrify
JWT_SECRET=your_secret_here
BASE_URL=http://localhost:5000
```

### 3. Run the server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

---

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and get token |
| GET  | `/api/auth/me` | Get current user (protected) |

### QR Codes
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/qr` | Create a QR code |
| GET  | `/api/qr` | List all your QR codes |
| GET  | `/api/qr/:id` | Get one QR code |
| PUT  | `/api/qr/:id` | Update label/targetUrl/isActive |
| DELETE | `/api/qr/:id` | Delete a QR code |
| GET  | `/api/qr/:id/stats` | Get scan stats |

### Redirect
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/r/:shortId` | Redirects to target URL and logs scan |

---

## Example: Create a QR Code
```http
POST /api/qr
Authorization: Bearer <token>
Content-Type: application/json

{
  "targetUrl": "https://example.com",
  "label": "My Website"
}
```

Response includes a `qrImage` field with a base64 PNG you can render directly in an `<img>` tag.
