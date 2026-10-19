from fastapi import FastAPI
from app.routers import (
    sensors,
    analytics,
    recalls,
    recall_impact,
    dashboard,
    auth,
)
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(title="SupplyChainX API")

app.add_middleware(
    CORSMiddleware,
   allow_origins=[
    "http://localhost:3000",
    "http://localhost:3001",
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(sensors.router)
app.include_router(analytics.router)
app.include_router(recalls.router)
app.include_router(recall_impact.router)
app.include_router(dashboard.router)
app.include_router(auth.router)

@app.get("/")
def root():
    return {"message": "SupplyChainX API is running"}