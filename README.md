# EventHive

EventHive is a full-stack event management web application built using the MERN stack. The project allows users to explore events, register using email OTP verification, and track their bookings. An admin panel is provided to manage events and approve booking requests.

## Features

### User
- Register and Login
- Email OTP verification before booking
- Browse available events
- Book events
- View booking history
- Cancel bookings

### Admin
- Secure admin login
- Create, edit and delete events
- View all booking requests
- Approve or reject bookings
- Update payment status
- Send confirmation email after approval

## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Nodemailer

## Folder Structure

```
EventHive/
├── client/
├── server/
└── README.md
```

## Getting Started

Clone the repository

```bash
git clone https://github.com/rajvardhan950/EventHive.git
```

Install dependencies

```bash
cd client
npm install

cd ../server
npm install
```

Create a `.env` file inside the **server** folder and add your own environment variables.

Start the application

Backend

```bash
npm run dev
```

Frontend

```bash
npm run dev
```

## Future Improvements

- Online payment gateway integration
- QR code based event tickets
- Search and filter events
- User profile page
- Dashboard analytics

## Author

Raj Vardhan Singh

GitHub: https://github.com/rajvardhan950
