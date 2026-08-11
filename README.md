# 🎵 Spotify Clone Backend

A RESTful backend API for a Spotify-inspired music streaming application built with Node.js, Express.js, MongoDB, JWT authentication, Multer, and ImageKit.

## 🚀 Features

- User registration and login
- JWT authentication using HTTP cookies
- Role-based authorization for users and artists
- Artist-only music uploads
- Music file storage using ImageKit
- Album creation
- Add multiple music tracks to albums
- Fetch all music
- Fetch all albums
- Fetch an album by ID
- MongoDB integration with Mongoose
- File uploads with Multer

## 🛠️ Tech Stack

- **Node.js** — JavaScript runtime
- **Express.js** — Backend framework
- **MongoDB** — Database
- **Mongoose** — MongoDB ODM
- **JWT** — Authentication
- **bcryptjs** — Password hashing
- **cookie-parser** — Authentication cookies
- **Multer** — File uploads
- **ImageKit** — Cloud file storage
- **Postman** — API testing
- **Nodemon** — Development

## 📁 Project Structure

```text
spotify-clone-backend/
├── src/
│   ├── controllers/
│   ├── db/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── app.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/Huzaif17/spotify-clone-backend.git
cd spotify-clone-backend
```

### 2. Install dependencies

```bash
npm install
```

## 🔐 Environment Variables

Create a `.env` file in the project root:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

> **Important:** Never commit your `.env` file to GitHub.

## ▶️ Running the Project

### Development

```bash
npx nodemon server.js
```

Or:

```bash
npm run dev
```

### Production

```bash
node server.js
```

The server runs on:

```text
http://localhost:3000
```

## 🔑 Authentication

The application uses JWT authentication stored in an HTTP cookie.

After successful login, the server sets a `token` cookie. Protected routes read it using:

```js
req.cookies.token
```

The JWT contains the user's ID and role.

## 👤 User Roles

### User

Users can access authenticated music and album retrieval endpoints.

### Artist

Artists can:

- Upload music
- Create albums

## 📡 API Endpoints

Base URL:

```text
http://localhost:3000
```

### Authentication

#### Register

```http
POST /api/auth/register
```

Example:

```json
{
  "username": "artist123",
  "email": "artist@example.com",
  "password": "password123",
  "role": "artist"
}
```

#### Login

```http
POST /api/auth/login
```

Example:

```json
{
  "email": "artist@example.com",
  "password": "password123"
}
```

A successful login creates the authentication cookie.

### 🎵 Music

#### Upload Music

Artist only:

```http
POST /api/music/upload
```

Use `multipart/form-data`:

```text
title: My Song
music: <audio file>
```

The audio file is uploaded to ImageKit.

#### Get All Music

```http
GET /api/music/
```

### 💿 Albums

#### Create Album

Artist only:

```http
POST /api/music/album
```

Example:

```json
{
  "title": "My First Album",
  "musics": [
    "MUSIC_ID_1",
    "MUSIC_ID_2"
  ]
}
```

#### Get All Albums

```http
GET /api/music/albums
```

#### Get Album By ID

If implemented in your routes:

```http
GET /api/music/albums/:albumId
```

## 🗃️ Database Models

### User

```text
User
├── username
├── email
├── password
└── role
```

### Music

```text
Music
├── uri
├── title
└── artist
```

### Album

```text
Album
├── title
├── musics[]
└── artist
```

## 🔄 Application Flow

```text
Client / Postman
       │
       ▼
   Express.js
       │
       ├── Authentication → JWT → Cookie
       │
       └── Music / Album APIs
               │
          ┌────┴────┐
          ▼         ▼
       MongoDB    ImageKit
```

## 🧪 Testing With Postman

Recommended order:

```text
1. Register
      ↓
2. Login
      ↓
3. Upload Music (Artist)
      ↓
4. Create Album (Artist)
      ↓
5. Get All Music
      ↓
6. Get All Albums
      ↓
7. Get Album By ID
```

Make sure Postman keeps the authentication cookie returned by the login request.

## 🔒 Security

The project uses:

- JWT authentication
- Cookie-based authentication
- Password hashing
- Role-based authorization
- Environment variables for secrets
- `.gitignore` to prevent sensitive files from being committed

## 📌 Future Improvements

- Music streaming
- Playlists
- Likes and favorites
- Follow artists
- Music and artist search
- Recently played tracks
- Album cover uploads
- Artist profiles
- Refresh tokens
- Automated tests
- Production deployment
- Spotify-style frontend

## 👨‍💻 Author

**Huzaif Afsar**

GitHub: https://github.com/Huzaif17

## ⭐ Support

If you find this project useful, consider giving the repository a ⭐ on GitHub.

## 📄 License

This project was created for educational and development purposes.
