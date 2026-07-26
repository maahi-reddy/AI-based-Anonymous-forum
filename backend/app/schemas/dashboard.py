from pydantic import BaseModel


class RecentPost(BaseModel):
    id: int
    title: str

    class Config:
        from_attributes = True


class DashboardResponse(BaseModel):
    username: str
    posts_count: int
    comments_count: int
    likes_received: int
    recent_posts: list[RecentPost]

    class Config:
        from_attributes = True