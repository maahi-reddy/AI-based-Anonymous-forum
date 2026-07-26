from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.models.category import Category
from app.schemas.category import (
    CategoryCreate,
    CategoryResponse
)


router = APIRouter(
    prefix="/categories",
    tags=["Categories"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()



@router.post(
    "/",
    response_model=CategoryResponse
)
def create_category(
    category: CategoryCreate,
    db: Session = Depends(get_db)
):

    existing = db.query(Category).filter(
        Category.name == category.name
    ).first()


    if existing:
        raise HTTPException(
            status_code=400,
            detail="Category already exists"
        )


    new_category = Category(
        name=category.name
    )


    db.add(new_category)
    db.commit()
    db.refresh(new_category)


    return new_category



@router.get(
    "/",
    response_model=list[CategoryResponse]
)
def get_categories(
    db: Session = Depends(get_db)
):

    return db.query(Category).all()