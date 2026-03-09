# GitHub Profile Analyzer (Learning Project)

This is a small backend project I built while learning **Node.js and Express**.

The goal of the project was to practice:

* building REST APIs
* using middleware in Express
* fetching data from external APIs
* processing and summarizing data on the backend

The API connects to the **GitHub** API and returns basic information about a user and their repositories.

---

# What This Project Does

The API can:

1. Fetch basic information about a GitHub user
2. Analyze the user's public repositories
3. Determine the most frequently used programming language

Instead of returning the full GitHub response, the server extracts useful information and sends a simplified result.

---

# Technologies Used

* **Node.js**
* **Express.js**
* **Axios**
* GitHub REST API

---

# API Endpoints

## Get User Profile

```
GET /github/:name
```

Example:

```
/github/torvalds
```

Response:

```json
{
  "status": 200,
  "Username": "torvalds",
  "Name": "Linus Torvalds",
  "Followers": 200000,
  "Following": 0
}
```

---

## Analyze User Repositories

```
GET /github/:name/repos
```

Example:

```
/github/torvalds/repos
```

Response:

```json
{
  "status": 200,
  "Total repos": 6,
  "Top Language": "C"
}
```

This endpoint:

* fetches all **public repositories**
* counts how many times each language appears
* returns the most frequently used language

---

# Project Structure

```
project
│
├── controllers
│   └── analyzer.controller.js
│
├── middlewares
│   └── analyzer.middleware.js
│
└── server.js
```

**controllers**
Handles the API logic and GitHub requests.

**middlewares**
Validates usernames before the request reaches the controller.

**server.js**
Defines the routes and starts the Express server.

---

# What I Learned From This Project

* how Express middleware works
* structuring a backend project (controllers + middleware)
* making HTTP requests with Axios
* validating user input
* processing and summarizing API data

---

# Limitations

* only public repositories are analyzed
* GitHub API rate limits apply
* no caching yet

---

# Possible Improvements

Things I might add later:

* most starred repository
* top 3 repositories
* language percentage breakdown
* caching GitHub responses

---

This project was built mainly as a **practice exercise to better understand backend development with Node.js**.
