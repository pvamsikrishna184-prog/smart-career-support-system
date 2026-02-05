import os
import json
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(
    api_key=os.environ.get("GROQ_API_KEY"),
)

def analyze_resume_ai(resume_text: str, target_role: str):
    system_prompt = (
        "You are a professional ATS recruiter and career coach. "
        "Return STRICT JSON only. No markdown formatting. "
        "Evaluate the resume against the target role."
    )
    
    user_prompt = f"""
    Resume: {resume_text}
    Target Role: {target_role}
    
    Output JSON structure:
    {{
      "match_percentage": int,
      "missing_skills": [str],
      "weak_keywords": [str],
      "suggestions": [str]
    }}
    """
    
    try:
        chat_completion = client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            model="llama3-70b-8192",
            temperature=0.1,
        )
        response_content = chat_completion.choices[0].message.content
        # CLEANUP: Remove backticks if present to ensure strict JSON parsing
        response_content = response_content.replace('```json', '').replace('```', '').strip()
        result = json.loads(response_content)
        return result
    except Exception as e:
        print(f"Error calling Groq: {e}")
        return {
            "match_percentage": 0,
            "missing_skills": ["Error analyzing resume"],
            "weak_keywords": [],
            "suggestions": ["Please try again later or check your API key."]
        }

def recommend_careers_ai(education: str, skills: list, interests: list):
    system_prompt = (
        "You are a professional career coach. "
        "Return STRICT JSON only. No markdown formatting. "
        "Recommend 3-5 realistic career paths based on user profile."
    )
    
    user_prompt = f"""
    Education: {education}
    Skills: {', '.join(skills)}
    Interests: {', '.join(interests)}
    
    Output JSON structure:
    {{
      "careers": [
       {{
        "role": "string",
        "match": int,
        "reason": "string",
        "required_skills": ["string"],
        "salary_range": "string"
       }}
      ]
    }}
    """

    try:
        chat_completion = client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            model="llama3-70b-8192",
            temperature=0.3,
        )
        response_content = chat_completion.choices[0].message.content
        response_content = response_content.replace('```json', '').replace('```', '').strip()
        result = json.loads(response_content)
        return result
    except Exception as e:
        print(f"Error calling Groq: {e}")
        return {"careers": []}
