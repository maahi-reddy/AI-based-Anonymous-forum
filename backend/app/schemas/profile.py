from pydantic import BaseModel


class ProfileResponse(BaseModel):
    id: int
    username: str
    email: str
    posts_count: int
    comments_count: int