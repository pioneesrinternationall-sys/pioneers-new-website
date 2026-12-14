import logging
from typing import Optional, Dict, Any, List

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from models.courses import Courses

logger = logging.getLogger(__name__)


# ------------------ Service Layer ------------------
class CoursesService:
    """Service layer for Courses operations"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, data: Dict[str, Any]) -> Optional[Courses]:
        """Create a new courses"""
        try:
            obj = Courses(**data)
            self.db.add(obj)
            await self.db.commit()
            await self.db.refresh(obj)
            logger.info(f"Created courses with id: {obj.id}")
            return obj
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error creating courses: {str(e)}")
            raise

    async def get_by_id(self, obj_id: int) -> Optional[Courses]:
        """Get courses by ID"""
        try:
            query = select(Courses).where(Courses.id == obj_id)
            result = await self.db.execute(query)
            return result.scalar_one_or_none()
        except Exception as e:
            logger.error(f"Error fetching courses {obj_id}: {str(e)}")
            raise

    async def get_list(
        self, 
        skip: int = 0, 
        limit: int = 20, 
        query_dict: Optional[Dict[str, Any]] = None,
        sort: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Get paginated list of coursess"""
        try:
            query = select(Courses)
            count_query = select(func.count(Courses.id))
            
            if query_dict:
                for field, value in query_dict.items():
                    if hasattr(Courses, field):
                        query = query.where(getattr(Courses, field) == value)
                        count_query = count_query.where(getattr(Courses, field) == value)
            
            count_result = await self.db.execute(count_query)
            total = count_result.scalar()

            if sort:
                if sort.startswith('-'):
                    field_name = sort[1:]
                    if hasattr(Courses, field_name):
                        query = query.order_by(getattr(Courses, field_name).desc())
                else:
                    if hasattr(Courses, sort):
                        query = query.order_by(getattr(Courses, sort))
            else:
                query = query.order_by(Courses.id.desc())

            result = await self.db.execute(query.offset(skip).limit(limit))
            items = result.scalars().all()

            return {
                "items": items,
                "total": total,
                "skip": skip,
                "limit": limit,
            }
        except Exception as e:
            logger.error(f"Error fetching courses list: {str(e)}")
            raise

    async def update(self, obj_id: int, update_data: Dict[str, Any]) -> Optional[Courses]:
        """Update courses"""
        try:
            obj = await self.get_by_id(obj_id)
            if not obj:
                logger.warning(f"Courses {obj_id} not found for update")
                return None
            for key, value in update_data.items():
                if hasattr(obj, key):
                    setattr(obj, key, value)

            await self.db.commit()
            await self.db.refresh(obj)
            logger.info(f"Updated courses {obj_id}")
            return obj
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error updating courses {obj_id}: {str(e)}")
            raise

    async def delete(self, obj_id: int) -> bool:
        """Delete courses"""
        try:
            obj = await self.get_by_id(obj_id)
            if not obj:
                logger.warning(f"Courses {obj_id} not found for deletion")
                return False
            await self.db.delete(obj)
            await self.db.commit()
            logger.info(f"Deleted courses {obj_id}")
            return True
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error deleting courses {obj_id}: {str(e)}")
            raise

    async def get_by_field(self, field_name: str, field_value: Any) -> Optional[Courses]:
        """Get courses by any field"""
        try:
            if not hasattr(Courses, field_name):
                raise ValueError(f"Field {field_name} does not exist on Courses")
            result = await self.db.execute(
                select(Courses).where(getattr(Courses, field_name) == field_value)
            )
            return result.scalar_one_or_none()
        except Exception as e:
            logger.error(f"Error fetching courses by {field_name}: {str(e)}")
            raise

    async def list_by_field(
        self, field_name: str, field_value: Any, skip: int = 0, limit: int = 20
    ) -> List[Courses]:
        """Get list of coursess filtered by field"""
        try:
            if not hasattr(Courses, field_name):
                raise ValueError(f"Field {field_name} does not exist on Courses")
            result = await self.db.execute(
                select(Courses)
                .where(getattr(Courses, field_name) == field_value)
                .offset(skip)
                .limit(limit)
                .order_by(Courses.id.desc())
            )
            return result.scalars().all()
        except Exception as e:
            logger.error(f"Error fetching coursess by {field_name}: {str(e)}")
            raise