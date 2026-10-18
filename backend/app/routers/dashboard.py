from fastapi import APIRouter
from app.db.mysql import get_mysql_connection
from app.db.mongodb import sensor_logs
from fastapi import APIRouter, Depends
from app.auth import require_roles

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


@router.get("/", dependencies=[Depends(require_roles("Admin", "Manufacturer", "Retailer"))])
def get_dashboard():
    conn = get_mysql_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT COUNT(*) AS total_batches FROM BATCH")
    total_batches = cursor.fetchone()["total_batches"]

    cursor.execute("SELECT COUNT(*) AS total_shipments FROM SHIPMENT")
    total_shipments = cursor.fetchone()["total_shipments"]

    cursor.execute("SELECT COUNT(*) AS total_recalls FROM RECALL_EVENT")
    total_recalls = cursor.fetchone()["total_recalls"]

    cursor.execute("SELECT COUNT(*) AS total_retailers FROM RETAILER")
    total_retailers = cursor.fetchone()["total_retailers"]

    cursor.close()
    conn.close()

    sensor_violations = sensor_logs.count_documents(
        {"temperature": {"$gt": 8}}
    )

    return {
        "total_batches": total_batches,
        "total_shipments": total_shipments,
        "total_recalls": total_recalls,
        "total_retailers": total_retailers,
        "sensor_temperature_violations": sensor_violations
    }