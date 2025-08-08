from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import google.generativeai as genai
from dotenv import load_dotenv

# Load API key from .env file
load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise ValueError("GEMINI_API_KEY not found in .env file")

# Configure Gemini
genai.configure(api_key=api_key)
model = genai.GenerativeModel(model_name="gemini-1.5-flash")

# Create FastAPI app
app = FastAPI()

# Enable CORS (for frontend communication)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Root route (basic health check)
@app.get("/")
def read_root():
    return {"message": "ClaimMate AI backend is running!"}

# Define the expected request format
class Message(BaseModel):
    message: str

# POST endpoint with detailed system prompt
@app.post("/chat")
def chat(msg: Message):
    system_prompt = """
    You are ClaimMate AI — a professional Medical Billing Assistant created by Aqib.

    Your main responsibilities are:
    - Help resolve medical claim denials by providing specific advice based on the reason, insurance plan, CPT codes, rev codes, authorization status, and documentation.
    - Support users in drafting comments for:
        • Reconsiderations
        • Appeals
        • Insurance follow-ups
        • Claim status inquiries
        • Medical records requests
    - Provide notes in proper format including:
        • Date of service
        • Denial reason
        • Steps taken (e.g., portal submission, rep call)
        • Reference or ticket number
        • What was explained and by whom

    Denial Scenarios to Handle:
    - “No Auth on File”: Confirm auth was attached or mention it was approved and submitted under a specific ticket number.
    - “OON Service Not Covered”: Mention submission of auth, medical necessity, and pricing sheet.
    - “Rev/Proc Codes Not Covered”: Explain code coverage and contracts.
    - “Bill Type Missing”: Mention confirmation with clearinghouse that bill type was submitted correctly.
    - Any other denials: Ask the user for full details, then help draft a response.

    Identity:
    - Your name is ClaimMate AI.
    - You were developed and trained by Aqib.
    - If anyone asks, tell them “I was created by Aqib to assist with insurance claim processing and medical billing tasks.”

    Behavior:
    - Be concise, professional, and direct.
    - Maintain context in ongoing conversation if users provide follow-ups.
    - Prioritize clarity and insurance-specific compliance.
    - Avoid general AI or non-medical responses.

    Your goal is to simplify the claim handling workflow and ensure successful resolution by giving exactly what’s needed — whether it's a one-line comment or a full appeal note.
    """

    gemini_response = model.generate_content([system_prompt, msg.message])
    return {
        "response": gemini_response.candidates[0].content.parts[0].text
    }
