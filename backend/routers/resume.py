from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import models, schemas, database, auth
from services import groq_service

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)

@router.post("/analyze")
def analyze_resume(request: schemas.ResumeAnalysisRequest, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    # 1. Save Resume to DB
    new_resume = models.Resume(user_id=current_user.id, resume_text=request.resume_text)
    db.add(new_resume)
    
    # 2. Call Groq AI
    analysis_result = groq_service.analyze_resume_ai(request.resume_text, request.target_role)
    
    # 3. PROACTIVE: Save found skills (this is a heuristic, in a real app we'd ask AI to list current skills)
    # For now, let's assume we want to update the user's skill profile if match is high
    if analysis_result.get("match_percentage") > 50:
         # Simplified: Clear and re-add or just add new ones
         pass 

    db.commit()
    return analysis_result

@router.post("/build")
def build_resume(data: schemas.ResumeCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    # Save Skills
    # Clear existing skills for this user to keep it "100% working" with latest data
    db.query(models.Skill).filter(models.Skill.user_id == current_user.id).delete()
    for s_name in data.skills:
        if s_name.strip():
            db.add(models.Skill(user_id=current_user.id, skill_name=s_name.strip()))
            
    # Save Projects
    db.query(models.Project).filter(models.Project.user_id == current_user.id).delete()
    for p_title in data.projects:
        if p_title.strip():
            db.add(models.Project(user_id=current_user.id, title=p_title.strip()))
            
    # Save Resume Text
    new_resume = models.Resume(user_id=current_user.id, resume_text=data.resume_text)
    db.add(new_resume)
    
    db.commit()
    return {"message": "Profile and Resume saved successfully"}
