from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.dependencies.auth_dependency import get_current_user

from app.models.user import User
from app.models.post import Post
from app.models.comment import Comment
from app.models.like import Like

from app.schemas.profile import ProfileResponse
from app.schemas.dashboard import DashboardResponse

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ----------------------------
# Logged-in User Profile
# ----------------------------
@router.get(
    "/me",
    response_model=ProfileResponse
)
def get_my_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    posts_count = db.query(Post).filter(
        Post.author_id == current_user.id
    ).count()

    comments_count = db.query(Comment).filter(
        Comment.user_id == current_user.id
    ).count()

    return {
        "id": current_user.id,
        "username": current_user.username,
        "email": current_user.email,
        "posts_count": posts_count,
        "comments_count": comments_count
    }


# ----------------------------
# Dashboard (MUST COME BEFORE /{user_id})
# ----------------------------
@router.get(
    "/dashboard",
    response_model=DashboardResponse
)
def get_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    posts_count = (
        db.query(Post)
        .filter(Post.author_id == current_user.id)
        .count()
    )

    comments_count = (
        db.query(Comment)
        .filter(Comment.user_id == current_user.id)
        .count()
    )

    post_ids = (
        db.query(Post.id)
        .filter(Post.author_id == current_user.id)
        .all()
    )

    post_ids = [p.id for p in post_ids]

    likes_received = (
        db.query(Like)
        .filter(Like.post_id.in_(post_ids))
        .count()
        if post_ids else 0
    )

    recent_posts = (
        db.query(Post)
        .filter(Post.author_id == current_user.id)
        .order_by(Post.created_at.desc())
        .limit(5)
        .all()
    )

    return {
        "username": current_user.username,
        "posts_count": posts_count,
        "comments_count": comments_count,
        "likes_received": likes_received,
        "recent_posts": recent_posts
    }


# ----------------------------
# Any User Profile
# ----------------------------
@router.get(
    "/{user_id}",
    response_model=ProfileResponse
)
def get_profile(
    user_id: int,
    db: Session = Depends(get_db)
):

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    posts_count = db.query(Post).filter(
        Post.author_id == user.id
    ).count()

    comments_count = db.query(Comment).filter(
        Comment.user_id == user.id
    ).count()

    return {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "posts_count": posts_count,
        "comments_count": comments_count
    }