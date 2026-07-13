@echo off
echo Starting AI First CRM Backend...
cd backend
call venv\Scripts\activate 2>nul || echo (No venv found, using global Python)
uvicorn app.main:app --reload --port 8000 --host 0.0.0.0
