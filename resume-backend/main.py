# main.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import spacy
from transformers import pipeline

# ==========================================
# 🧠 1. LOAD AI MODELS INTO GLOBAL MEMORY
# ==========================================
print("Loading spaCy and HuggingFace models... (This takes a moment)")
# Load spaCy for grammar/verb extraction
nlp = spacy.load("en_core_web_sm")

# Load HuggingFace for text generation
# We are using 'flan-t5-small' because it is fast on local CPUs. 
# You can upgrade to 'google/flan-t5-base' later for better grammar.
rewriter = pipeline("text2text-generation", model="google/flan-t5-small")
print("✅ Models loaded and ready!")

# ==========================================
# 2. SETUP FASTAPI APP
# ==========================================
app = FastAPI(title="AI Resume NLP Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Match the exact data Next.js is sending us
class ExperienceData(BaseModel):
    id: str
    company: str
    role: str
    startDate: str
    endDate: str
    description: str

class EnhanceResponse(BaseModel):
    optimized_text: str
    action_verbs_found: list[str]

# ==========================================
# 3. THE API ROUTE
# ==========================================
@app.post("/api/enhance", response_model=EnhanceResponse)
async def enhance_resume_text(request: ExperienceData):
    try:
        raw_text = request.description
        if not raw_text:
             raise HTTPException(status_code=400, detail="No text provided")

        # --- spaCy Logic ---
        # Let's find all the verbs the user used so we can tell if they are weak
        doc = nlp(raw_text)
        found_verbs = [token.lemma_ for token in doc if token.pos_ == "VERB"]

        # --- HuggingFace Logic ---
        # We give the AI a strict prompt combining their role and text
        ai_prompt = f"Rewrite this resume bullet point for a {request.role} to be professional and impactful: {raw_text}"
        
        result = rewriter(
            ai_prompt, 
            max_length=60, 
            num_return_sequences=1,
            temperature=0.7 # 0.7 gives a good balance of creativity and structure
        )
        
        optimized = result[0]['generated_text']
        
        return EnhanceResponse(
            optimized_text=optimized,
            action_verbs_found=found_verbs
        )
        
    except Exception as e:
        print(f"Server Error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
    # --- Add this below your existing /api/enhance route ---

class SummaryRequest(BaseModel):
    job_title: str
    experience_text: str # We will mash all their experience into one string for the AI

class SummaryResponse(BaseModel):
    summary: str

@app.post("/api/summary", response_model=SummaryResponse)
async def generate_summary(request: SummaryRequest):
    try:
        # If they haven't added experience yet, give a generic summary
        if not request.experience_text or len(request.experience_text) < 10:
            fallback = f"Motivated and detail-oriented {request.job_title} with a strong foundation in modern web technologies. Passionate about building scalable applications and solving complex technical challenges."
            return SummaryResponse(summary=fallback)
        
        # 1. HuggingFace: Generate the summary based on their role and experience
        prompt = f"translate English to English: Write a professional 2-sentence resume summary for a {request.job_title} based on this experience: {request.experience_text}"
        
        # T5-small might struggle with long context, so we keep max_length reasonable
        output = hf_rewriter(prompt, max_length=100, num_return_sequences=1)
        generated_summary = output[0]['generated_text']
        
        # 2. Final Polish
        generated_summary = generated_summary.capitalize()
        
        return SummaryResponse(summary=generated_summary)
        
    except Exception as e:
        print(f"Server Error during summary generation: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
    
    # --- Add this at the bottom of main.py ---

class ATSRequest(BaseModel):
    job_description: str
    resume_text: str

class ATSResponse(BaseModel):
    score: int
    found_keywords: list[str]
    missing_keywords: list[str]

@app.post("/api/ats-score", response_model=ATSResponse)
async def calculate_ats_score(request: ATSRequest):
    try:
        if not request.job_description or not request.resume_text:
            return ATSResponse(score=0, found_keywords=[], missing_keywords=[])

        # 1. Use spaCy to analyze both texts
        doc_jd = nlp(request.job_description.lower())
        doc_resume = nlp(request.resume_text.lower())

        # 2. Extract meaningful keywords (Nouns and Proper Nouns)
        # We filter out common stop words (like "the", "and", "a")
        jd_keywords = set([chunk.text.strip() for chunk in doc_jd.noun_chunks if chunk.text.strip() not in nlp.Defaults.stop_words])
        resume_keywords = set([chunk.text.strip() for chunk in doc_resume.noun_chunks])

        # 3. Compare them
        found = jd_keywords.intersection(resume_keywords)
        missing = jd_keywords - resume_keywords

        # 4. Calculate a basic percentage score
        score = int((len(found) / len(jd_keywords)) * 100) if jd_keywords else 0

        # Return the score and the top 10 missing/found keywords
        return ATSResponse(
            score=min(score, 100), # Cap at 100%
            found_keywords=list(found)[:10],
            missing_keywords=list(missing)[:10]
        )
        
    except Exception as e:
        print(f"ATS Error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
    
    # --- Add this at the top of your file with your other imports ---
import re

# --- Add this at the bottom of main.py ---

class ParseRequest(BaseModel):
    raw_text: str

@app.post("/api/parse-resume")
async def parse_resume(request: ParseRequest):
    try:
        text = request.raw_text
        if not text:
            raise HTTPException(status_code=400, detail="No text provided")

        # 1. Use Regex to find highly structured data (Email, Phone, Links)
        email_match = re.search(r'[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}', text)
        phone_match = re.search(r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', text)
        linkedin_match = re.search(r'(https?://)?(www\.)?linkedin\.com/in/[a-zA-Z0-9_-]+', text)
        github_match = re.search(r'(https?://)?(www\.)?github\.com/[a-zA-Z0-9_-]+', text)

        # 2. Use spaCy NER (Named Entity Recognition) to find the Name
        doc = nlp(text)
        name = ""
        for ent in doc.ents:
            # Grab the first "PERSON" entity it finds as the name
            if ent.label_ == "PERSON":
                name = ent.text
                break

        # 3. Package it all up into a perfect JSON object for Next.js
        parsed_data = {
            "personalInfo": {
                "fullName": name.title() if name else "",
                "email": email_match.group(0) if email_match else "",
                "phone": phone_match.group(0) if phone_match else "",
                "linkedIn": linkedin_match.group(0) if linkedin_match else "",
                "github": github_match.group(0) if github_match else "",
            }
        }
        
        return parsed_data

    except Exception as e:
        print(f"Parsing Error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))