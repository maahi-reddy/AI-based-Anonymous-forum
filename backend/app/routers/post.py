from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database.database import get_db
from app.dependencies.auth_dependency import get_current_user

from app.models.post import Post
from app.models.user import User
from app.models.like import Like

from app.schemas.post import PostCreate, PostResponse
from sqlalchemy import func, desc


router = APIRouter(
    prefix="/posts",
    tags=["Posts"]
)


def format_post(post, db):
    """
    Convert SQLAlchemy Post object
    into PostResponse format
    """

    likes_count = db.query(Like).filter(
        Like.post_id == post.id
    ).count()


    author_name = (
        "Anonymous"
        if post.is_anonymous
        else post.author.username
    )


    return {
        "id": post.id,
        "title": post.title,
        "content": post.content,
        "author_id": post.author_id,
        "author": author_name,
        "is_anonymous": post.is_anonymous,
        "category_id": post.category_id,
        "created_at": post.created_at,
        "likes_count": likes_count
    }



# CREATE POST
@router.post(
    "/",
    response_model=PostResponse
)
def create_post(
    post: PostCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    new_post = Post(
        title=post.title,
        content=post.content,
        author_id=current_user.id,
        is_anonymous=post.is_anonymous,
        category_id=post.category_id
    )


    db.add(new_post)
    db.commit()
    db.refresh(new_post)


    return format_post(new_post, db)




# GET ALL POSTS
@router.get(
    "/",
    response_model=list[PostResponse]
)
def get_posts(
    db: Session = Depends(get_db)
):

    posts = db.query(Post).all()

    return [
        format_post(post, db)
        for post in posts
    ]
@router.get("/trending", response_model=list[PostResponse])
def get_trending_posts(
    db: Session = Depends(get_db)
):
    posts = (
        db.query(Post, func.count(Like.id).label("likes_count"))
        .outerjoin(Like, Like.post_id == Post.id)
        .group_by(Post.id)
        .order_by(desc("likes_count"), Post.created_at.desc())
        .all()
    )

    result = []

    for post, likes_count in posts:
        author_name = (
            "Anonymous"
            if post.is_anonymous
            else post.author.username
        )

        result.append({
            "id": post.id,
            "title": post.title,
            "content": post.content,
            "author_id": post.author_id,
            "author": author_name,
            "is_anonymous": post.is_anonymous,
            "category_id": post.category_id,
            "created_at": post.created_at,
            "likes_count": likes_count
        })

    return result




# GET SINGLE POST
@router.get(
    "/{post_id}",
    response_model=PostResponse
)
def get_post(
    post_id: int,
    db: Session = Depends(get_db)
):

    post = db.query(Post).filter(
        Post.id == post_id
    ).first()


    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )


    return format_post(post, db)




# UPDATE POST
@router.put(
    "/{post_id}",
    response_model=PostResponse
)
def update_post(
    post_id: int,
    post_data: PostCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    post = db.query(Post).filter(
        Post.id == post_id
    ).first()


    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )


    if post.author_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You cannot edit this post"
        )


    post.title = post_data.title
    post.content = post_data.content
    post.category_id = post_data.category_id
    post.is_anonymous = post_data.is_anonymous


    db.commit()
    db.refresh(post)


    return format_post(post, db)




# DELETE POST
@router.delete("/{post_id}")
def delete_post(
    post_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    post = db.query(Post).filter(
        Post.id == post_id
    ).first()


    if not post:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )


    if post.author_id != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You cannot delete this post"
        )


    db.delete(post)
    db.commit()


    return {
        "message": "Post deleted successfully"
    }




# SEARCH POSTS
@router.get(
    "/search",
    response_model=list[PostResponse]
)
def search_posts(
    query: str,
    db: Session = Depends(get_db)
):

    posts = db.query(Post).filter(
        or_(
            Post.title.ilike(f"%{query}%"),
            Post.content.ilike(f"%{query}%")
        )
    ).all()


    return [
        format_post(post, db)
        for post in posts
    ]




# POSTS BY CATEGORY
@router.get(
    "/category/{category_id}",
    response_model=list[PostResponse]
)
def get_posts_by_category(
    category_id: int,
    db: Session = Depends(get_db)
):

    posts = db.query(Post).filter(
        Post.category_id == category_id
    ).all()


    return [
        format_post(post, db)
        for post in posts
    ]