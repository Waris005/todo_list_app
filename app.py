from flask import Flask, request, jsonify, render_template
from models import db, Task
from config import Config
from datetime import datetime

app = Flask(__name__)
app.config.from_object(Config)

db.init_app(app)

with app.app_context():
    db.create_all()

# ✅ HOME PAGE (FIXED 404)
@app.route('/')
def home():
    return render_template('index.html')

# ───────────── API ROUTES ─────────────

@app.route('/tasks')
def get_tasks():
    tasks = Task.query.all()
    return jsonify([
        {
            "id": t.id,
            "title": t.title,
            "completed": t.completed,
            "deadline": t.deadline.strftime('%Y-%m-%d') if t.deadline else None
        } for t in tasks
    ])

@app.route('/add', methods=['POST'])
def add_task():
    data = request.get_json()

    title = data.get('title')
    deadline = data.get('deadline')

    deadline_obj = datetime.strptime(deadline, '%Y-%m-%d') if deadline else None

    task = Task(title=title, deadline=deadline_obj)

    db.session.add(task)
    db.session.commit()

    return jsonify({
        "id": task.id,
        "title": task.title,
        "completed": task.completed,
        "deadline": deadline
    })

@app.route('/update/<int:id>')
def update_task(id):
    task = Task.query.get(id)
    task.completed = not task.completed
    db.session.commit()
    return jsonify({"completed": task.completed})

@app.route('/delete/<int:id>')
def delete_task(id):
    task = Task.query.get(id)
    db.session.delete(task)
    db.session.commit()
    return '', 204

if __name__ == "__main__":
    app.run(debug=True)