import logging
from typing import Optional, Dict, Any, List

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from models.insights import Insights

logger = logging.getLogger(__name__)


# ------------------ Service Layer ------------------
class InsightsService:
    """Service layer for Insights operations"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, data: Dict[str, Any]) -> Optional[Insights]:
        """Create a new insights"""
        try:
            obj = Insights(**data)
            self.db.add(obj)
            await self.db.commit()
            await self.db.refresh(obj)
            logger.info(f"Created insights with id: {obj.id}")
            return obj
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error creating insights: {str(e)}")
            raise

    async def get_by_id(self, obj_id: int) -> Optional[Insights]:
        """Get insights by ID"""
        try:
            query = select(Insights).where(Insights.id == obj_id)
            result = await self.db.execute(query)
            return result.scalar_one_or_none()
        except Exception as e:
            logger.error(f"Error fetching insights {obj_id}: {str(e)}")
            raise

    async def get_list(
        self, 
        skip: int = 0, 
        limit: int = 20, 
        query_dict: Optional[Dict[str, Any]] = None,
        sort: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Get paginated list of insightss"""
        try:
            query = select(Insights)
            count_query = select(func.count(Insights.id))
            
            if query_dict:
                for field, value in query_dict.items():
                    if hasattr(Insights, field):
                        query = query.where(getattr(Insights, field) == value)
                        count_query = count_query.where(getattr(Insights, field) == value)
            
            count_result = await self.db.execute(count_query)
            total = count_result.scalar()

            if sort:
                if sort.startswith('-'):
                    field_name = sort[1:]
                    if hasattr(Insights, field_name):
                        query = query.order_by(getattr(Insights, field_name).desc())
                else:
                    if hasattr(Insights, sort):
                        query = query.order_by(getattr(Insights, sort))
            else:
                query = query.order_by(Insights.id.desc())

            result = await self.db.execute(query.offset(skip).limit(limit))
            items = result.scalars().all()

            return {
                "items": items,
                "total": total,
                "skip": skip,
                "limit": limit,
            }
        except Exception as e:
            logger.error(f"Error fetching insights list: {str(e)}")
            raise

    async def update(self, obj_id: int, update_data: Dict[str, Any]) -> Optional[Insights]:
        """Update insights"""
        try:
            obj = await self.get_by_id(obj_id)
            if not obj:
                logger.warning(f"Insights {obj_id} not found for update")
                return None
            for key, value in update_data.items():
                if hasattr(obj, key):
                    setattr(obj, key, value)

            await self.db.commit()
            await self.db.refresh(obj)
            logger.info(f"Updated insights {obj_id}")
            return obj
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error updating insights {obj_id}: {str(e)}")
            raise

    async def delete(self, obj_id: int) -> bool:
        """Delete insights"""
        try:
            obj = await self.get_by_id(obj_id)
            if not obj:
                logger.warning(f"Insights {obj_id} not found for deletion")
                return False
            await self.db.delete(obj)
            await self.db.commit()
            logger.info(f"Deleted insights {obj_id}")
            return True
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error deleting insights {obj_id}: {str(e)}")
            raise

    async def get_by_field(self, field_name: str, field_value: Any) -> Optional[Insights]:
        """Get insights by any field"""
        try:
            if not hasattr(Insights, field_name):
                raise ValueError(f"Field {field_name} does not exist on Insights")
            result = await self.db.execute(
                select(Insights).where(getattr(Insights, field_name) == field_value)
            )
            return result.scalar_one_or_none()
        except Exception as e:
            logger.error(f"Error fetching insights by {field_name}: {str(e)}")
            raise

    async def list_by_field(
        self, field_name: str, field_value: Any, skip: int = 0, limit: int = 20
    ) -> List[Insights]:
        """Get list of insightss filtered by field"""
        try:
            if not hasattr(Insights, field_name):
                raise ValueError(f"Field {field_name} does not exist on Insights")
            result = await self.db.execute(
                select(Insights)
                .where(getattr(Insights, field_name) == field_value)
                .offset(skip)
                .limit(limit)
                .order_by(Insights.id.desc())
            )
            return result.scalars().all()
        except Exception as e:
            logger.error(f"Error fetching insightss by {field_name}: {str(e)}")
            raise