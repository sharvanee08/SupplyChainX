from fastapi import APIRouter
from app.db.mysql import get_mysql_connection

router = APIRouter(prefix="/recall-impact", tags=["Recall Impact"])


@router.get("/")
def get_recall_impact():
    conn = get_mysql_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
        SELECT *
        FROM vw_recall_impact
        ORDER BY Recall_id, Shipment_id, Retailer_id
    """

    cursor.execute(query)
    impact = cursor.fetchall()

    cursor.close()
    conn.close()

    return impact