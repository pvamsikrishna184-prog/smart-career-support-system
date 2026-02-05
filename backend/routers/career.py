from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import models, schemas, database, auth
from services import groq_service

router = APIRouter(
    prefix="/career",
    tags=["Career"]
)

@router.get("/stats")
def get_stats(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    last_score = db.query(models.ReadinessScore).filter(models.ReadinessScore.user_id == current_user.id).order_by(models.ReadinessScore.id.desc()).first()
    resume_count = db.query(models.Resume).filter(models.Resume.user_id == current_user.id).count()
    skill_count = db.query(models.Skill).filter(models.Skill.user_id == current_user.id).count()
    
    return {
        "readiness_score": last_score.overall_score if last_score else 0,
        "resumes": resume_count,
        "skills": skill_count
    }

@router.post("/readiness")
def check_readiness(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    # FETCH REAL DATA FROM DB
    user_skills = db.query(models.Skill).filter(models.Skill.user_id == current_user.id).all()
    user_projects = db.query(models.Project).filter(models.Project.user_id == current_user.id).all()
    user_internships = db.query(models.Internship).filter(models.Internship.user_id == current_user.id).all()
    user_certs = db.query(models.Certification).filter(models.Certification.user_id == current_user.id).all()
    
    # logic to calculate score
    skill_score = min(len(user_skills) / 5, 1.0) * 30
    project_score = min(len(user_projects) / 2, 1.0) * 25
    internship_score = min(len(user_internships) / 1, 1.0) * 20
    cert_score = min(len(user_certs) / 1, 1.0) * 15
    
    # check resume completeness
    resume = db.query(models.Resume).filter(models.Resume.user_id == current_user.id).first()
    resume_score = 10 if resume else 0
    
    overall = skill_score + project_score + internship_score + cert_score + resume_score
    
    # Save to DB
    new_score = models.ReadinessScore(
        user_id=current_user.id,
        overall_score=overall,
        skills_score=skill_score,
        projects_score=project_score,
        internship_score=internship_score,
        certification_score=cert_score,
        resume_completeness=resume_score
    )
    db.add(new_score)
    db.commit()
    
    return {
        "overall": round(overall),
        "breakdown": {
            "skills": skill_score,
            "projects": project_score,
            "internships": internship_score,
            "certifications": cert_score,
            "resume": resume_score
        },
        "recommendations": ["Add more projects" if project_score < 25 else "Profile looking strong!"]
    }

@router.post("/recommend")
def recommend_careers(request: schemas.CareerRecommendationRequest, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    recommendations = groq_service.recommend_careers_ai(request.education, request.skills, request.interests)
    
    for career in recommendations.get("careers", []):
        new_career = models.CareerResult(
            user_id=current_user.id,
            career_name=career.get("role"),
            match_percentage=career.get("match"),
            description=career.get("reason")
        )
        db.add(new_career)
    db.commit()
    
    return recommendations
