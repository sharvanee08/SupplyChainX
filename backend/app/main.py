from fastapi import FastAPI
from app.routers import sensors

app = FastAPI(title="SupplyChainX API")

app.include_router(sensors.router)


@app.get("/")
def root():
    return {"message": "SupplyChainX API is running"}