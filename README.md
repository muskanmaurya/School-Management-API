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
- **Algorithm:** Haversine Formula (Geographical Distance Calculation)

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
```

### 2. List Schools
- **Endpoint:** `GET /listSchools`
- **Description:** Retrieves all schools from the database, sorted by proximity to the user's location.
- **Required Query Parameters:**
- `latitude` (float): User's current latitude coordinate.
- `longitude` (float): User's current longitude coordinate.
- **Example URL:** `https://school-management-api-eqi0.onrender.com/listSchools?latitude=22.5726&longitude=88.3639`

## Installation & Setup

Follow these steps to run the project locally:

### 1. Clone the Repository
```bash
git clone https://github.com/muskanmaurya/School-Management-API.git
cd School-Management-API
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and add your credentials:

```env
DB_HOST=yamabiko.proxy.rlwy.net
DB_USER=root
DB_PASSWORD=your_railway_password
DB_NAME=railway
DB_PORT=37211
PORT=8000
```

### 4. Run the Server
For development (with nodemon):

```bash
npm run dev
```

For production:

```bash
npm start
```

## 📁 Project Structure
- `server.js`: Main entry point and server configuration.
- `src/`: Contains API routes, database logic, and controllers.
- `.env`: Ignored environment configuration for security.