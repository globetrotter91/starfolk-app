from __future__ import annotations
from typing import List, Optional, Literal
from pydantic import BaseModel, Field
import uuid

class Relationship(BaseModel):
    name: str
    description: str

# Response models for different endpoints
class CharacterFeatured(BaseModel):
    id: str
    name: str
    image: Optional[Literal["light", "dark"]] = None

class CharacterSummary(BaseModel):
    id: str
    name: str
    birth_year: Optional[str] = None
    summary: Optional[str] = None
    image: Optional[Literal["light", "dark"]] = None

class Character(BaseModel):
    id: str = Field(default_factory=lambda: uuid.uuid4().hex)
    name: str
    gender: Optional[str] = None
    homeworld: Optional[str] = None
    birth_year: Optional[str] = None
    films: List[str] = []
    summary: Optional[str] = None  # short teaser
    biography: Optional[str] = None  # long body
    core_traits: List[str] = []
    key_moments: List[str] = []
    relationships: List[Relationship] = []
    additional_desc: List[str] = []  # additional description paragraphs
    featured: bool = False
    image: Optional[Literal["light", "dark"]] = None  # only 'light' or 'dark'

class CharacterCreate(BaseModel):
    name: str
    gender: Optional[str] = None
    homeworld: Optional[str] = None
    birth_year: Optional[str] = None
    films: List[str] = []
    summary: Optional[str] = None
    biography: Optional[str] = None
    core_traits: List[str] = []
    key_moments: List[str] = []
    relationships: List[Relationship] = []
    additional_desc: List[str] = []
    featured: bool = False
    image: Optional[Literal["light", "dark"]] = None

class CharacterUpdate(BaseModel):
    name: Optional[str] = None
    gender: Optional[str] = None
    homeworld: Optional[str] = None
    birth_year: Optional[str] = None
    films: Optional[List[str]] = None
    summary: Optional[str] = None
    biography: Optional[str] = None
    core_traits: Optional[List[str]] = None
    key_moments: Optional[List[str]] = None
    relationships: Optional[List[Relationship]] = None
    additional_desc: Optional[List[str]] = None
    featured: Optional[bool] = None
    image: Optional[Literal["light", "dark"]] = None

class PaginatedCharacters(BaseModel):
    total: int
    page: int
    per_page: int
    results: List[CharacterSummary]
