# GitHub Profile Analyzer API

A backend application built using Express.js, TypeScript, Prisma ORM, and MySQL that analyzes public GitHub profiles and stores useful developer insights.

---
# Live Link 
  url = https://github-users-analaysis.onrender.com/
# Features

* Fetch GitHub public profile data using username
* Analyze repositories and developer statistics
* Store analysis results in MySQL
* REST APIs for fetching stored profiles
* Update existing profiles automatically
* Calculate useful insights like:

  * Followers count
  * Following count
  * Public repositories count
  * Total stars across repositories
  * Most popular repository
  * Top programming languages

---

# Tech Stack

* Node.js
* Express.js
* TypeScript
* Prisma ORM
* MySQL
* Docker
* GitHub REST API

---

# Setup Instructions

## 1. Clone Repository

```bash
git clone <repository-url>
cd backend
```

## 2. Install Dependencies

```bash
npm install
```

## 3. Start MySQL Using Docker

```bash
docker compose up -d
```

## 4. Configure Environment Variables

Create a `.env` file:

```env
DATABASE_URL="mysql://root:chandu@localhost:3306/github_analyzer"
PORT=3003
```

## 5. Generate Prisma Client

```bash
npx prisma generate
```

## 6. Run Database Migration

```bash
npx prisma migrate dev --name init
```

## 7. Start Development Server

```bash
npm run dev
```

---

# Server URL

```txt
http://localhost:3003
```

---

# API Endpoints

## 1. Analyze GitHub Profile

Fetches GitHub profile data, analyzes repositories, and stores insights in MySQL.

### Endpoint

```http
POST /api/github/analyze/:username
```

### Example

```http
POST http://localhost:3003/api/github/analyze/octocat
```

---

## 2. Get All Stored Profiles

Returns all analyzed GitHub profiles.

### Endpoint

```http
GET /api/github/profiles
```

### Example

```http
GET http://localhost:3003/api/github/profiles
```

---

## 3. Get Single Profile

Returns stored data for a single GitHub profile.

### Endpoint

```http
GET /api/github/profiles/:username
```

### Example

```http
GET http://localhost:3003/api/github/profiles/octocat
```

---

# Database Schema

The application stores:

* GitHub username
* GitHub ID
* Name
* Bio
* Avatar URL
* Followers
* Following
* Public repository count
* Total stars
* Top languages
* Most popular repository
* GitHub profile URL

---

# Example Insights Generated

```json
{
  "username": "octocat",
  "followers": 1200,
  "publicRepos": 30,
  "totalStars": 450,
  "topLanguages": [
    "TypeScript",
    "JavaScript"
  ],
  "mostPopularRepo": "awesome-project"
}
```

---

# Future Improvements

Possible enhancements:

* Pagination support
* Search and filtering
* Authentication
* Rate limiting
* Redis caching
* Swagger API documentation
* GitHub contribution analytics

---

# Author

Built as part of a backend internship assignment using modern backend development practices.
