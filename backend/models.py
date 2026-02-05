from sqlalchemy import Column, Integer, String, Text, ForeignKey, JSON, DateTime, Float
from sqlalchemy.orm import relationship
from database import Base
import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)

    resumes = relationship("Resume", back_populates="owner")
    career_results = relationship("CareerResult", back_populates="owner")
    readiness_scores = relationship("ReadinessScore", back_populates="owner")
    skills = relationship("Skill", back_populates="owner")
    projects = relationship("Project", back_populates="owner")
    internships = relationship("Internship", back_populates="owner")
    certifications = relationship("Certification", back_populates="owner")

class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    resume_text = Column(Text)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    owner = relationship("User", back_populates="resumes")

class Skill(Base):
    __tablename__ = "skills"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    skill_name = Column(String)
    owner = relationship("User", back_populates="skills")

class Project(Base):
    __tablename__ = "projects"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String)
    owner = relationship("User", back_populates="projects")

class Internship(Base):
    __tablename__ = "internships"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String)
    owner = relationship("User", back_populates="internships")

class Certification(Base):
    __tablename__ = "certifications"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String)
    owner = relationship("User", back_populates="certifications")

class CareerResult(Base):
    __tablename__ = "career_results"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    career_name = Column(String)
    match_percentage = Column(Integer)
    description = Column(Text)
    
    owner = relationship("User", back_populates="career_results")

class ReadinessScore(Base):
    __tablename__ = "readiness_scores"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    overall_score = Column(Float)
    skills_score = Column(Float)
    projects_score = Column(Float)
    internship_score = Column(Float)
    certification_score = Column(Float)
    resume_completeness = Column(Float)
    
    owner = relationship("User", back_populates="readiness_scores")
