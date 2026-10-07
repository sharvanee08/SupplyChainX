from fastapi import FastAPI
from app.routers import sensors, analytics, recalls, recall_impact

app = FastAPI(title="SupplyChainX API")

app.include_router(sensors.router)
app.include_router(analytics.router)
app.include_router(recalls.router)
app.include_router(recall_impact.router)

@app.get("/")
def root():
    return {"message": "SupplyChainX API is running"}