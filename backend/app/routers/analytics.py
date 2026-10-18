from fastapi import APIRouter, Depends
from app.db.mongodb import sensor_logs
from app.auth import require_roles

router = APIRouter(prefix="/analytics", tags=["Analytics"])


@router.get("/temperature", dependencies=[Depends(require_roles("Admin", "Manufacturer"))])
def temperature_analytics():
    result = list(
        sensor_logs.aggregate([
            {
                "$group": {
                    "_id": "$container_id",
                    "avg_temperature": {"$avg": "$temperature"},
                    "max_temperature": {"$max": "$temperature"},
                    "min_temperature": {"$min": "$temperature"}
                }
            },
            {"$sort": {"_id": 1}}
        ])
    )

    return result


@router.get("/humidity", dependencies=[Depends(require_roles("Admin", "Manufacturer"))])
def humidity_analytics():
    result = list(
        sensor_logs.aggregate([
            {
                "$group": {
                    "_id": "$container_id",
                    "avg_humidity": {"$avg": "$humidity"},
                    "max_humidity": {"$max": "$humidity"},
                    "min_humidity": {"$min": "$humidity"}
                }
            },
            {"$sort": {"_id": 1}}
        ])
    )

    return result


@router.get("/violations", dependencies=[Depends(require_roles("Admin", "Manufacturer"))])
def violation_analytics():
    result = list(
        sensor_logs.aggregate([
            {"$match": {"temperature": {"$gt": 8}}},
            {
                "$group": {
                    "_id": "$container_id",
                    "violation_count": {"$sum": 1}
                }
            },
            {"$sort": {"violation_count": -1}}
        ])
    )

    return result