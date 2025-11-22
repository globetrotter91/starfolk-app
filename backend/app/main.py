from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from .models import Character, CharacterCreate, CharacterUpdate, CharacterFeatured, CharacterSummary, PaginatedCharacters
from . import data

app = FastAPI(title="StarFolk API", version="0.1.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Frontend dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"status": "ok"}

@app.get("/characters", response_model=PaginatedCharacters)
def list_characters(
    search: Optional[str] = Query(None, description="Case insensitive name substring search"),
    featured: Optional[bool] = Query(None),
    page: int = Query(1, ge=1),
    per_page: int = Query(10, ge=1, le=100),
):
    chars: List[Character] = list(data.CHARACTERS.values())
    if search:
        s = search.lower()
        chars = [c for c in chars if s in c.name.lower()]
    if featured is not None:
        chars = [c for c in chars if c.featured == featured]

    total = len(chars)
    start = (page - 1) * per_page
    end = start + per_page
    page_results = chars[start:end]
    
    # Convert to CharacterSummary objects
    summary_results = [
        CharacterSummary(
            id=char.id,
            name=char.name,
            birth_year=char.birth_year,
            summary=char.summary,
            image=char.image
        )
        for char in page_results
    ]
    
    return PaginatedCharacters(total=total, page=page, per_page=per_page, results=summary_results)

@app.get("/characters/featured", response_model=List[CharacterFeatured])
def featured_characters():
    featured_chars = [c for c in data.CHARACTERS.values() if c.featured]
    return [
        CharacterFeatured(
            id=char.id,
            name=char.name,
            image=char.image
        )
        for char in featured_chars
    ]

@app.get("/characters/{char_id}", response_model=Character)
def get_character(char_id: str):
    char = data.CHARACTERS.get(char_id)
    if not char:
        raise HTTPException(status_code=404, detail="Character not found")
    return char

@app.post("/characters", response_model=Character, status_code=201)
def create_character(payload: CharacterCreate):
    # simplistic uniqueness check
    if any(c.name.lower() == payload.name.lower() for c in data.CHARACTERS.values()):
        raise HTTPException(status_code=409, detail="Character with this name already exists")
    char = Character(**payload.model_dump())
    data.CHARACTERS[char.id] = char
    return char

@app.patch("/characters/{char_id}", response_model=Character)
def update_character(char_id: str, payload: CharacterUpdate):
    char = data.CHARACTERS.get(char_id)
    if not char:
        raise HTTPException(status_code=404, detail="Character not found")
    update_data = payload.model_dump(exclude_unset=True)
    updated = char.model_copy(update=update_data)
    data.CHARACTERS[char.id] = updated
    return updated

@app.delete("/characters/{char_id}", status_code=204)
def delete_character(char_id: str):
    if char_id not in data.CHARACTERS:
        raise HTTPException(status_code=404, detail="Character not found")
    del data.CHARACTERS[char_id]
    return None
