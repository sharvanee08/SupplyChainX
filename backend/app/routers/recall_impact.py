
from fastapi import APIRouter, Depends, HTTPException
from app.db.mysql import get_mysql_connection
from app.auth import require_roles

router = APIRouter(
    prefix="/recall-impact",
    tags=["Recall Impact"],
)


@router.get(
    "/",
    dependencies=[
        Depends(require_roles("Admin", "Manufacturer", "Retailer"))
    ],
)
def get_recall_impact():
    conn = None
    cursor = None

    try:
        conn = get_mysql_connection()
        cursor = conn.cursor(dictionary=True)

        query = """
            SELECT *
            FROM vw_recall_impact
            ORDER BY Recall_id, Shipment_id, Retailer_id
        """

        cursor.execute(query)
        impact = cursor.fetchall()

        return impact

    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Failed to retrieve recall impact data",
        ) from exc

    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None:
            conn.close()
