from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, Task

tasks_bp = Blueprint('tasks', __name__)

VALID_STATUSES = ['todo', 'in-progress', 'done']
VALID_PRIORITIES = ['low', 'medium', 'high']

@tasks_bp.route('/', methods=['GET'])
@jwt_required()
def get_tasks():
    user_id = get_jwt_identity()
    status = request.args.get('status')
    priority = request.args.get('priority')
    
    query = Task.query.filter_by(user_id=user_id)
    
    if status in VALID_STATUSES:
        query = query.filter_by(status=status)
    if priority in VALID_PRIORITIES:
        query = query.filter_by(priority=priority)
        
    tasks = query.order_by(Task.due_date.asc(), Task.id.desc()).all()
    return jsonify([task.to_dict() for task in tasks]), 200

@tasks_bp.route('/', methods=['POST'])
@jwt_required()
def create_task():
    user_id = get_jwt_identity()
    data = request.get_json()
    if not data:
        return jsonify({'error': 'Invalid JSON data'}), 400
    
    title = data.get('title')
    status = data.get('status', 'todo')
    priority = data.get('priority', 'medium')
    
    if not title:
        return jsonify({'error': 'Title is required'}), 400
        
    if status not in VALID_STATUSES:
        return jsonify({'error': f'Invalid status. Must be one of {VALID_STATUSES}'}), 400
        
    if priority not in VALID_PRIORITIES:
        return jsonify({'error': f'Invalid priority. Must be one of {VALID_PRIORITIES}'}), 400
        
    new_task = Task(
        title=title,
        description=data.get('description', ''),
        due_date=data.get('due_date'),
        status=status,
        priority=priority,
        user_id=user_id
    )
    db.session.add(new_task)
    db.session.commit()
    
    return jsonify(new_task.to_dict()), 201

@tasks_bp.route('/<int:task_id>', methods=['PUT'])
@jwt_required()
def update_task(task_id):
    user_id = get_jwt_identity()
    task = Task.query.filter_by(id=task_id, user_id=user_id).first()
    
    if not task:
        return jsonify({'error': 'Task not found'}), 404
        
    data = request.get_json()
    if not data:
        return jsonify({'error': 'Invalid JSON data'}), 400
    
    if 'title' in data:
        if not data['title']:
            return jsonify({'error': 'Title cannot be empty'}), 400
        task.title = data['title']
    if 'description' in data:
        task.description = data['description']
    if 'due_date' in data:
        task.due_date = data['due_date']
        
    if 'status' in data:
        if data['status'] not in VALID_STATUSES:
            return jsonify({'error': f'Invalid status. Must be one of {VALID_STATUSES}'}), 400
        task.status = data['status']
        
    if 'priority' in data:
        if data['priority'] not in VALID_PRIORITIES:
            return jsonify({'error': f'Invalid priority. Must be one of {VALID_PRIORITIES}'}), 400
        task.priority = data['priority']
        
    db.session.commit()
    return jsonify(task.to_dict()), 200

@tasks_bp.route('/<int:task_id>', methods=['DELETE'])
@jwt_required()
def delete_task(task_id):
    user_id = get_jwt_identity()
    task = Task.query.filter_by(id=task_id, user_id=user_id).first()
    
    if not task:
        return jsonify({'error': 'Task not found'}), 404
        
    db.session.delete(task)
    db.session.commit()
    return jsonify({'message': 'Task deleted successfully'}), 200

@tasks_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_stats():
    user_id = get_jwt_identity()
    tasks = Task.query.filter_by(user_id=user_id).all()
    
    stats = {
        'total': len(tasks),
        'by_status': {s: 0 for s in VALID_STATUSES},
        'by_priority': {p: 0 for p in VALID_PRIORITIES}
    }
    
    for task in tasks:
        stats['by_status'][task.status] += 1
        stats['by_priority'][task.priority] += 1
        
    return jsonify(stats), 200
