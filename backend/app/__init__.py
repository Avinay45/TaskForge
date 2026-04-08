from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from app.models import db
from app.routes import auth_bp, tasks_bp

def create_app():
    app = Flask(__name__)
    
    # Configure Database
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///taskforge.db'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    
    # Configure JWT
    app.config['JWT_SECRET_KEY'] = 'super-secret-taskforge-key-change-in-prod'
    
    # Initialize Extensions
    db.init_app(app)
    
    # Restrict CORS to frontend
    CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})
    
    JWTManager(app)
    
    # Register Blueprints
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(tasks_bp, url_prefix='/api/tasks')
    
    # Auto-create tables
    with app.app_context():
        db.create_all()
        
    return app
