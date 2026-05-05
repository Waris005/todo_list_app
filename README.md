# ✦ Taskflow — To-Do List Web Application

A clean and modern full-stack To-Do List web application built using **Flask, SQLAlchemy, MySQL, and JavaScript**.  
It allows users to manage tasks efficiently with real-time updates and a responsive UI.

---

## 🚀 Features

- ✅ Add new tasks with deadlines  
- 🔄 Mark tasks as completed / active  
- ❌ Delete tasks  
- 🧹 Clear completed tasks  
- 📊 Task status tracking (active / done)  
- ⚡ Real-time UI updates (no page reload)  
- 🎨 Modern, minimal, responsive design  

---

## 🛠️ Tech Stack

| Layer       | Technology |
|------------|-----------|
| Frontend   | HTML, CSS, JavaScript |
| Backend    | Flask (Python) |
| Database   | MySQL |
| ORM        | SQLAlchemy |

---

## 🧩 Project Structure
todo_list_app/
│
├── app.py # Main Flask application
├── config.py # Database configuration (.env support)
├── models.py # Database models (Task table)
├── requirements.txt # Python dependencies
├── .env # Environment variables (NOT pushed)
├── .gitignore # Ignore sensitive & unnecessary files
│
├── templates/
│ └── index.html # Frontend HTML
│
├── static/
│ ├── css/style.css # Styling
│ └── js/script.js # Frontend logic


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Waris005/todo_list_app.git
cd todo_list_app
2️⃣ Create virtual environment
python -m venv venv
venv\Scripts\activate   # Windows
3️⃣ Install dependencies
pip install -r requirements.txt
4️⃣ Setup .env file
Create a .env file in the root folder:

DB_USER=root
DB_PASSWORD=your_password
DB_HOST=localhost
DB_NAME=student_db
5️⃣ Run the application
python app.py
Open in browser:

http://127.0.0.1:5000/
🔄 How It Works
User interacts with frontend (HTML/JS)

JavaScript sends requests using fetch()

Flask backend processes the request

Data is stored/retrieved from MySQL

Response is sent back and UI updates dynamically

🗄️ Database Schema
Table: tasks

Field	Type	Description
id	Integer	Primary key
title	String	Task name
completed	Boolean	Task status
deadline	DateTime	Due date
created_at	DateTime	Timestamp
🔐 Security
Sensitive data stored in .env file

.env excluded using .gitignore

Prevents database credentials exposure

⚠️ Limitations
No user authentication

No notifications/reminders

Localhost-only deployment

🚀 Future Enhancements
🔐 User login system

🔔 Task reminders

☁️ Cloud deployment

📱 Mobile version

📊 Analytics dashboard

🎯 Viva Summary (Short)
This is a full-stack To-Do List application where the frontend communicates with a Flask backend using fetch API, and task data is stored in a MySQL database using SQLAlchemy.

👨‍💻 Author
Developed by Waris

⭐ Support
If you like this project, give it a ⭐ on GitHub!


---

# ✅ What this README gives you
- ✔ Professional GitHub look  
- ✔ Clear explanation for reviewers  
