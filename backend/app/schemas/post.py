
from datetime import datetime

from pydantic import BaseModel, ConfigDict


class PostCreate(BaseModel):
    title: str
    content: str
    is_anonymous: bool = False
    category_id: int | None = None


class PostResponse(BaseModel):
    id: int
    title: str
    content: str
    author_id: int
    author:str
    is_anonymous: bool
    category_id: int | None = None
    created_at: datetime
    likes_count: int = 0

    model_config = ConfigDict(from_attributes=True)

