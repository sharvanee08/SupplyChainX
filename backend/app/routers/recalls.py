from fastapi import APIRouter
from app.db.mysql import get_mysql_connection
from fastapi import APIRouter, Depends
from app.auth import require_roles

router = APIRouter(prefix="/recalls", tags=["Recalls"])


@router.get("/", dependencies=[Depends(require_roles("Admin", "Manufacturer", "Retailer"))])
def get_recalls():
    conn = get_mysql_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
        SELECT
            r.Recall_id,
            r.Batch_id,
            b.Batch_no,
            r.Recall_date,
            r.Reason,
            r.Severity,
            r.Status,
            r.Initiated_by
        FROM RECALL_EVENT r
        JOIN BATCH b ON r.Batch_id = b.Batch_id
        ORDER BY r.Recall_date DESC
    """

    cursor.execute(query)
    recalls = cursor.fetchall()

    cursor.close()
    conn.close()

    return recalls