from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.dependencies.auth_dependency import get_current_user
from app.models.comment import Comment
from app.models.user import User
from app.schemas.comment import CommentCreate, CommentResponse
from fastapi import HTTPException, status
from app.models.post import Post
from app.models.notification import Notification


router = APIRouter(
    prefix="/comments",
    tags=["Comments"]
)
@router.post(
    "/posts/{post_id}",
    response_model=CommentResponse
)
@router.post(
    "/posts/{post_id}",
    response_model=CommentResponse
)
def create_comment(
    post_id: int,
    comment: CommentCreate,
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

    new_comment = Comment(
        content=comment.content,
        post_id=post_id,
        user_id=current_user.id
    )

    db.add(new_comment)
    db.commit()
    db.refresh(new_comment)

    # Don't notify if commenting on your own post
    if post.author_id != current_user.id:
        notification = Notification(
            user_id=post.author_id,
            message=f"{current_user.username} commented on your post '{post.title}'"
        )

        db.add(notification)
        db.commit()

    return new_comment
@router.get(
    "/posts/{post_id}",
    response_model=list[CommentResponse]
)
def get_comments(
    post_id: int,
    db: Session = Depends(get_db)
):

    comments = db.query(Comment).filter(
        Comment.post_id == post_id
    ).all()

    return comments
@router.delete("/{comment_id}")
def delete_comment(
    comment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    comment = db.query(Comment).filter(
        Comment.id == comment_id
    ).first()


    if not comment:
        raise HTTPException(
            status_code=404,
            detail="Comment not found"
        )


    # Check ownership
    if comment.user_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You cannot delete this comment"
        )


    db.delete(comment)
    db.commit()


    return {
        "message": "Comment deleted successfully"
    }
@router.get(
    "/posts/{post_id}",
    response_model=list[CommentResponse]
)
def get_comments(
    post_id: int,
    db: Session = Depends(get_db)
):

    comments = db.query(Comment).filter(
        Comment.post_id == post_id
    ).all()

    return comments
@router.delete("/{comment_id}")
def delete_comment(
    comment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    comment = db.query(Comment).filter(
        Comment.id == comment_id
    ).first()


    if not comment:
        raise HTTPException(
            status_code=404,
            detail="Comment not found"
        )


    # Check ownership
    if comment.user_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You cannot delete this comment"
        )


    db.delete(comment)
    db.commit()


    return {
        "message": "Comment deleted successfully"
    }