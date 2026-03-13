# StudySync – Academic Resource Discovery Platform

## 📌 Project Overview

StudySync is a **centralized academic resource discovery platform** designed to help students quickly access essential study materials such as **notes, presentations (PPTs), textbooks, past examination papers, and quick explanations** during exam preparation.

In most universities, students rely on multiple platforms like **WhatsApp groups, Google Drive folders, Telegram channels, and various educational websites** to obtain study resources. Because these materials are distributed across different platforms, students often spend a significant amount of time searching for reliable resources instead of focusing on their studies.

StudySync addresses this issue by providing a **single unified platform** where students can easily discover, organize, and share academic materials based on their **department, semester, and subject**. The goal of this platform is to make the process of finding study resources **faster, simpler, and more reliable**.

---

## 🎯 Problem Statement

During exam weeks, students urgently need access to multiple types of academic resources such as:

* Lecture notes
* PowerPoint presentations
* Textbooks
* Previous year question papers
* Quick concept explanations

However, these materials are often **scattered across different digital platforms**, including messaging apps, shared drives, and websites. This lack of organization leads to several problems:

* Students waste valuable time searching for resources
* Important materials are sometimes lost or difficult to locate
* There is no single reliable source for academic content
* Students depend heavily on peer sharing instead of structured access

StudySync aims to **solve this problem by centralizing academic resources in a single platform**, making it easier for students to access and share study materials efficiently.

---

## 💡 Proposed Solution

StudySync introduces a **web-based platform** that organizes academic resources in a structured and searchable format.

Through this platform, students can:

* Quickly **search for study materials**
* **Filter resources** by department, semester, and subject
* **Upload academic resources** for others to access
* **Rate and review materials** based on usefulness
* Discover **reliable and relevant study content** during exam preparation

By consolidating scattered resources into one accessible platform, StudySync improves **learning efficiency and collaboration among students**.

---

## 🏗 System Architecture

The StudySync platform follows a **three-layer architecture** that separates the user interface, application logic, and data storage.

### 1️⃣ Frontend Layer

The frontend layer is responsible for the **user interface and user interaction**. It provides a simple and intuitive platform where students can browse, search, and upload academic resources.

Technologies Used:

* HTML
* CSS
* JavaScript

Main Features:

* Landing page with platform overview
* Login and registration interface
* Student dashboard for navigation
* Resource discovery and search interface
* Resource upload form

The frontend communicates with the backend through **API requests**.

---

### 2️⃣ Backend Layer

The backend layer manages the **core logic of the application** and processes requests from the frontend.

Technologies Used:

* Node.js
* Express.js
* RESTful APIs

Responsibilities of the Backend:

* User authentication and authorization
* Managing academic resource data
* Handling resource uploads and retrieval
* Implementing search and filtering functionality
* Managing ratings and reviews
* Communicating with the MySQL database

The backend ensures that all requests are **secure, validated, and processed efficiently**.

---

### 3️⃣ Database Layer

The database layer stores all the application data required for the platform to function.

Technology Used:

* MySQL

Data Stored Includes:

* User information and credentials
* Academic resources and descriptions
* Uploaded resource links
* Ratings and reviews from users

The database ensures that all information is **organized, structured, and easily retrievable**.

---

## ⚙️ Technology Stack

### Frontend Technologies

* HTML
* CSS
* JavaScript

### Backend Technologies

* Node.js
* Express.js

### Database

* MySQL

### Security Technologies

* JWT (JSON Web Token) Authentication
* bcrypt password hashing

### Development Tools

* GitHub (Version Control)
* VS Code (Development Environment)
* Postman (API Testing)

---

## 🚀 Key Features

StudySync provides several important features that make academic resource discovery easier and more efficient.

### Centralized Resource Platform

All academic materials are stored in one place, eliminating the need to search across multiple platforms.

### Smart Search System

Students can quickly search for resources based on keywords, subject names, or course topics.

### Resource Filtering

Materials can be filtered by:

* Department
* Semester
* Subject

### Resource Upload System

Students can contribute to the platform by uploading useful study materials for others.

### Rating and Review System

Users can rate resources based on usefulness, helping others identify the best materials.

### Student Dashboard

A simple dashboard allows students to easily navigate through resources and features.

---

## 📂 Project Structure

The project is organized into **frontend and backend modules** to maintain clarity and scalability.

```
studysync/

frontend/
index.html
login.html
dashboard.html
upload.html
style.css
script.js

backend/
server.js

config/
database.js

routes/
authRoutes.js
resourceRoutes.js

controllers/
authController.js
resourceController.js

models/
userModel.js
resourceModel.js
reviewModel.js

middleware/
authMiddleware.js
```

This structure allows developers to easily manage different parts of the application.

---

## 🗄 Database Schema

### Users Table

Stores user information.

Fields:

* id (Primary Key)
* name
* email
* password
* role

### Resources Table

Stores information about uploaded academic resources.

Fields:

* id
* title
* description
* department
* semester
* subject
* file_link
* uploaded_by
* rating

### Reviews Table

Stores ratings and feedback for resources.

Fields:

* id
* user_id
* resource_id
* rating
* comment

---

## 🔗 API Endpoints

### Authentication APIs

POST /api/register
Registers a new user.

POST /api/login
Authenticates user login.

---

### Resource APIs

GET /api/resources
Fetch all available resources.

GET /api/resources/:subject
Retrieve resources related to a specific subject.

POST /api/resources/upload
Upload a new academic resource.

POST /api/resources/rate
Rate and review a resource.

---

### Admin APIs

DELETE /api/resources/:id
Remove a resource from the platform.

---

## ▶️ How to Run the Project

### Step 1: Clone the Repository

```
git clone https://github.com/yourusername/studysync.git
```

### Step 2: Install Backend Dependencies

```
npm install
```

### Step 3: Install Required Packages

```
npm install express mysql2 cors dotenv bcrypt jsonwebtoken
```

### Step 4: Setup MySQL Database

Create a MySQL database and tables based on the provided schema.

### Step 5: Configure Environment Variables

Create a `.env` file in the backend directory and add:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=studysync
JWT_SECRET=secretkey
```

### Step 6: Start the Backend Server

```
node server.js
```

### Step 7: Launch the Frontend

Open the frontend HTML files in a browser.

---

## 🎓 Use Case Scenario

Consider a **B.Tech student preparing for a Database Management Systems (DBMS) exam**.

Using StudySync, the student can:

1. Open the platform
2. Select department and subject
3. Search for DBMS study resources
4. Access notes, presentations, and past papers instantly

This saves time and helps students focus more on learning rather than searching.

---

## 🔮 Future Enhancements

Future improvements for the StudySync platform may include:

* AI-powered resource recommendation system
* Mobile application for easier access
* Integration with university learning management systems
* Collaborative study groups
* Smart summarization of notes using AI

---

## 👩‍💻 Developed For

Hackathon Project
Academic Resource Discovery Platform

---

## ⭐ Contribution

Contributions, suggestions, and improvements are welcome to enhance the StudySync platform.
