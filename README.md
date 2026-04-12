# 📝 Blog API

A robust and scalable RESTful Blog API built with Node.js and Express. This API allows users to create, read, update, and delete blog posts, with support for authentication, file uploads, and cloud storage.

---

## 🚀 Features

* User Authentication (Signup & Login)
* Create, Read, Update, Delete (CRUD) Blog Posts
* File Upload (Images)
* Cloud Image Storage (Cloudinary)
* Environment Variable Validation
* Error Handling Middleware
* RESTful API Design

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* Multer (for file uploads)
* Cloudinary (for image storage)
* dotenv (for environment variables)

---

## 📁 Project Structure

```
src/
│
├── config/        # Configuration files (DB, env checks, cloudinary)
├── controllers/   # Business logic
├── models/        # Mongoose schemas
├── routes/        # API routes
├── middleware/    # Custom middleware (auth, error handling)
├── utils/         # Utility functions
│
├── app.js         # Express app setup
└── index.js       # Entry point
```

---

## ⚙️ Installation

1. Clone the repository:

```bash
git clone https://https://github.com/messeng4231/API_Deployment
cd API Deployment
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## ▶️ Running the App

### Development

```bash
npm run dev
```

### Production

```bash
npm start
```

---

## 📌 API Endpoints

### Auth Routes

| Method | Endpoint           | Description         |
| ------ | ------------------ | ------------------- |
| POST   | /api/auth/register | Register a new user |
| POST   | /api/auth/login    | Login user          |

---

### Blog Routes

| Method | Endpoint         | Description       |
| ------ | --------------   | ------------------|
| GET    | /api/articles    | Get all articles  |
| GET    | /api/article/:id | Get single article|
| POST   | /api/article     | Create an article |
| PUT    | /api/article/:id | Update an article |
| DELETE | /api/article/:id | Delete an article |

---

### File Upload

| Method | Endpoint    | Description       |
| ------ | ----------- | ----------------- |
| POST   | /api/upload | Upload blog image |

---

## 🔐 Authentication

* Uses JWT (JSON Web Tokens)
* Include token in headers:

```http
Authorization: Bearer <token>
```

---

## ❗ Error Handling

* Centralized error handling middleware
* Returns consistent JSON responses:

```json
{
  "status": "error",
  "message": "Something went wrong"
}
```

---

## 🧪 Testing

You can test endpoints using:

* Postman
* Thunder Client

---

## 📦 Deployment

* Can be deployed on platforms like:

  * Render
  * Railway
  * Heroku

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch (`feature/your-feature`)
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

## 🧠 Best Practices

* Use environment variables for sensitive data
* Follow RESTful conventions
* Write clean and modular code
* Validate all incoming data

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Developed by Messeng Simon
Feel free to connect and contribute 🚀


## my API doc