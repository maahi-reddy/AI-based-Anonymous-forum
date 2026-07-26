from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.dependencies.auth_dependency import get_current_user
from app.models.like import Like
from app.models.post import Post
from app.models.user import User
from app.schemas.like import LikeResponse
from app.models.notification import Notification


router = APIRouter(
    prefix="/likes",
    tags=["Likes"]
)
@router.post(
    "/posts/{post_id}",
    response_model=LikeResponse
)
def like_post(
    post_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    # Check post exists
    post = db.query(Post).filter(
        Post.id == post_id
    ).first()

    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    # Prevent duplicate likes
    existing_like = db.query(Like).filter(
        Like.post_id == post_id,
        Like.user_id == current_user.id
    ).first()

    if existing_like:
        raise HTTPException(
            status_code=400,
            detail="Already liked this post"
        )

    new_like = Like(
        post_id=post_id,
        user_id=current_user.id
    )

    db.add(new_like)
    db.commit()
    db.refresh(new_like)

    # Don't notify if the user likes their own post
    if post.author_id != current_user.id:
        notification = Notification(
            user_id=post.author_id,
            message=f"{current_user.username} liked your post '{post.title}'"
        )

        db.add(notification)
        db.commit()

    return new_like
@router.delete("/posts/{post_id}")
def remove_like(
    post_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    like = db.query(Like).filter(
        Like.post_id == post_id,
        Like.user_id == current_user.id
    ).first()


    if not like:
        raise HTTPException(
            status_code=404,
            detail="Like not found"
        )


    db.delete(like)
    db.commit()


    return {
        "message": "Like removed successfully"
    }
@router.get("/posts/{post_id}")
def get_likes_count(
    post_id: int,
    db: Session = Depends(get_db)
):

    count = db.query(Like).filter(
        Like.post_id == post_id
    ).count()


    return {
        "post_id": post_id,
        "likes_count": count
    }