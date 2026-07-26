from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import auth,post,comment,like,category,user,notification,ai



app=FastAPI(
    title="CampusConnect AI",
    version="1.0.0",
    description="AI Powered Anonymous Student Forum"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "message":"Welcome to CampusConnect AI"
    }
app.include_router(auth.router)
app.include_router(post.router)
app.include_router(comment.router)
app.include_router(like.router)
app.include_router(category.router)
app.include_router(user.router)
app.include_router(notification.router)
app.include_router(ai.router)