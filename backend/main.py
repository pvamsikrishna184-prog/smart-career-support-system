from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine
import models
from routers import auth, resume, career

# Create Tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart Career Support System")

# CORS
origins = [
    "http://localhost:5173",  # React default port
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(resume.router)
app.include_router(career.router)

@app.get("/")
def read_root():
    return {"message": "Smart Career Support System API is running"}
