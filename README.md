# School Management API

A robust Node.js and Express-based RESTful API designed to manage school data. This project features a geographical sorting system using the **Haversine Formula** to calculate distances between user coordinates and school locations.

## 🚀 Live Links
- **Backend Deployment:** [https://school-management-api-eqi0.onrender.com](https://school-management-api-eqi0.onrender.com)
- **API Documentation (Postman):** [https://documenter.getpostman.com/view/41118598/2sBXqNne6C](https://documenter.getpostman.com/view/41118598/2sBXqNne6C)

## 🛠️ Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL (Hosted on Railway)
- **Deployment:** Render
- **Tools:** Postman, MySQL Workbench, Git

## 📌 API Endpoints

### 1. Add School
- **Endpoint:** `POST /addSchool`
- **Description:** Adds a new school to the database.
- **Payload (JSON):**
  ```json
  {
    "name": "St. Xavier's School",
    "address": "Park Street, Kolkata",
    "latitude": 22.5485,
    "longitude": 88.3516
  }