from pydantic import BaseModel, EmailStr
from typing import List, Optional

class UserCreate(BaseModel):
    name: str
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserOut(BaseModel):
    id: int
    name: str
    email: str
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class ResumeCreate(BaseModel):
    resume_text: str
    # New fields to pass structured data if needed
    skills: List[str] = []
    projects: List[str] = []
    experience: str = ""

class ResumeAnalysisRequest(BaseModel):
    resume_text: str
    target_role: str

class CareerReadinessRequest(BaseModel):
    # This might be deprecated if we fetch from DB, but keeping for compatibility
    skills: List[str] = []
    projects: List[str] = []
    internships: List[str] = []
    certifications: List[str] = []
    resume_completeness: int = 0

class CareerRecommendationRequest(BaseModel):
    education: str
    skills: List[str]
    interests: List[str]
