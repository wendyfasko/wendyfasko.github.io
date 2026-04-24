import os
from fastapi import FastAPI
from pydantic import BaseModel
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()
app = FastAPI(title='OrbitalKora AI Service')
client = OpenAI(api_key=os.getenv('OPENAI_API_KEY')) if os.getenv('OPENAI_API_KEY') else None

class SimplifyRequest(BaseModel):
    text: str
    reading_level: str = 'gentle'


@app.get('/health')
def health():
    return {'ok': True, 'service': 'orbitalkora-python-ai'}


@app.post('/simplify')
def simplify(payload: SimplifyRequest):
    if not client:
        return {
            'output': f"[DEMO] Simplified ({payload.reading_level}): {payload.text[:180]}",
            'note': 'Set OPENAI_API_KEY to enable live model output.'
        }

    response = client.responses.create(
        model='gpt-4.1-mini',
        input=f"Rewrite for neuro-inclusive clarity ({payload.reading_level}): {payload.text}"
    )
    return {'output': response.output_text}


if __name__ == '__main__':
    import uvicorn
    uvicorn.run(app, host='0.0.0.0', port=8000)
