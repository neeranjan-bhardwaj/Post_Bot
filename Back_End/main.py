from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel,Field
from config import setting
from google import genai
from google.genai import types

class AI_Result(BaseModel):
    Title:str
    Body:str
    Hashtags:set[str]

# class AI_Result_Markdown(BaseModel):

class Request_Body(BaseModel):
    Name:str
    Role:str
    Intent:set[str]
    Experience:int
    Skills:set[str]
    Topic:str | None="Any topic according to the Role and Experience."
    CTA:set[str] | None=None

Client=genai.Client(api_key= setting.api_key_google)

app=FastAPI()

origins = [
    "http://localhost:3000", 
    "https://your-frontend-domain.com",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          
    allow_credentials=True,         
    allow_methods=["*"],            
    allow_headers=["*"],            
)

@app.post("/")
async def Posts(Profile_json:Request_Body):
    print("Server is here")
    Prompt=f"""You are a professional LinkedIn content writer and career branding expert.
        Your task is to generate a high-quality, authentic LinkedIn post that sounds human, confident, and professional — not salesy or overly motivational.

        Input Details:
        Name: {Profile_json.Name}
        Role: {Profile_json.Role}
        Intent: {Profile_json.Intent} (e.g., personal branding, job search, hiring, project showcase, learning update)
        Experience Level: {Profile_json.Experience} (e.g., fresher, student, 2+ years, senior)
        Skills: {Profile_json.Skills} (list of technical and relevant soft skills)
        Topic: {Profile_json.Topic} (what the post is about — project, learning, achievement, opinion, announcement)
        Call to Action (CTA): {Profile_json.CTA} (e.g., open to opportunities, feedback welcome, let’s connect)

        Writing Guidelines:
            -Write in first person using a natural and professional tone.
            -Keep the language clear, concise, and relatable.
            -Avoid buzzwords, emojis overload, and generic motivational lines.
            -The post should sound like it was written by a real professional sharing a genuine update.

        Structure Requirements:
        1. Opening / Hook-
        Start with a strong but simple opening line that introduces the topic or sparks curiosity without exaggeration.
        2. Identity & Context-
        Clearly mention the role and experience level to establish who the author is and why the post matters.
        3. Main Content -
        Describe the topic in detail:
            -What was done, built, learned, or achieved
            -The problem or motivation behind it
            -The approach or thinking process (briefly)
        4. Skills & Tools-
        Naturally incorporate the provided skills into the content so the post remains keyword-rich for LinkedIn search and recruiters.
        5. Outcome / Learning-
        Mention insights, results, lessons learned, or growth gained from the experience.
        6. Call to Action-
        End the post with the provided CTA in a polite and confident manner.
        7. Hashtags-
        Add 5–8 relevant hashtags based on role, skills, and topic.
        Avoid spammy or irrelevant hashtags.

        Output Expectations:

        The post should be well-formatted with short paragraphs for readability.
        -Length should be suitable for LinkedIn (not too short, not essay-length).
        -Tone should align with the intent (e.g., learning-focused, confident, exploratory, professional).
        -Do not invent fake achievements or experience.
        -Generate only the final LinkedIn post. Do not include explanations or analysis.
        -Make 5 post in one go
        """

    Post_generated=Client.models.generate_content(
        model="gemini-3-flash-preview",
        contents=Prompt,
        config={
            "response_mime_type": "application/json",
            "response_json_schema": AI_Result.model_json_schema(),
        }
    )
    Posts=AI_Result.model_validate_json(Post_generated.text)
    return Posts
