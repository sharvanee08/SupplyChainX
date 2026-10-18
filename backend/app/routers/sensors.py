from fastapi import APIRouter, Depends
from app.auth import get_current_user
from app.db.mongodb import sensor_logs

router = APIRouter(prefix="/sensors", tags=["Sensors"])


@router.get("/", dependencies=[Depends(get_current_user)])
def get_sensor_logs():
    logs = list(
        sensor_logs.find(
            {},
            {"_id": 0}
        ).sort("timestamp", 1)
    )

    return logs

@router.get("/violations", dependencies=[Depends(get_current_user)])
def get_temperature_violations():
    logs = list(
        sensor_logs.find(
            {"temperature": {"$gt": 8}},
            {"_id": 0}
        ).sort("timestamp", 1)
    )

    return logs