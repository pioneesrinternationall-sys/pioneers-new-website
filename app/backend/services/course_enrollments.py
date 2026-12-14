import logging
from typing import Optional, Dict, Any, List

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from models.course_enrollments import Course_enrollments

logger = logging.getLogger(__name__)


# ------------------ Service Layer ------------------
class Course_enrollmentsService:
    """Service layer for Course_enrollments operations"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, data: Dict[str, Any], user_id: Optional[str] = None) -> Optional[Course_enrollments]:
        """Create a new course_enrollments"""
        try:
            if user_id:
                data['user_id'] = user_id
            obj = Course_enrollments(**data)
            self.db.add(obj)
            await self.db.commit()
            await self.db.refresh(obj)
            logger.info(f"Created course_enrollments with id: {obj.id}")
            return obj
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error creating course_enrollments: {str(e)}")
            raise

    async def check_ownership(self, obj_id: int, user_id: str) -> bool:
        """Check if user owns this record"""
        try:
            obj = await self.get_by_id(obj_id, user_id=user_id)
            return obj is not None
        except Exception as e:
            logger.error(f"Error checking ownership for course_enrollments {obj_id}: {str(e)}")
            return False

    async def get_by_id(self, obj_id: int, user_id: Optional[str] = None) -> Optional[Course_enrollments]:
        """Get course_enrollments by ID (user can only see their own records)"""
        try:
            query = select(Course_enrollments).where(Course_enrollments.id == obj_id)
            if user_id:
                query = query.where(Course_enrollments.user_id == user_id)
            result = await self.db.execute(query)
            return result.scalar_one_or_none()
        except Exception as e:
            logger.error(f"Error fetching course_enrollments {obj_id}: {str(e)}")
            raise

    async def get_list(
        self, 
        skip: int = 0, 
        limit: int = 20, 
        user_id: Optional[str] = None,
        query_dict: Optional[Dict[str, Any]] = None,
        sort: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Get paginated list of course_enrollmentss (user can only see their own records)"""
        try:
            query = select(Course_enrollments)
            count_query = select(func.count(Course_enrollments.id))
            
            if user_id:
                query = query.where(Course_enrollments.user_id == user_id)
                count_query = count_query.where(Course_enrollments.user_id == user_id)
            
            if query_dict:
                for field, value in query_dict.items():
                    if hasattr(Course_enrollments, field):
                        query = query.where(getattr(Course_enrollments, field) == value)
                        count_query = count_query.where(getattr(Course_enrollments, field) == value)
            
            count_result = await self.db.execute(count_query)
            total = count_result.scalar()

            if sort:
                if sort.startswith('-'):
                    field_name = sort[1:]
                    if hasattr(Course_enrollments, field_name):
                        query = query.order_by(getattr(Course_enrollments, field_name).desc())
                else:
                    if hasattr(Course_enrollments, sort):
                        query = query.order_by(getattr(Course_enrollments, sort))
            else:
                query = query.order_by(Course_enrollments.id.desc())

            result = await self.db.execute(query.offset(skip).limit(limit))
            items = result.scalars().all()

            return {
                "items": items,
                "total": total,
                "skip": skip,
                "limit": limit,
            }
        except Exception as e:
            logger.error(f"Error fetching course_enrollments list: {str(e)}")
            raise

    async def update(self, obj_id: int, update_data: Dict[str, Any], user_id: Optional[str] = None) -> Optional[Course_enrollments]:
        """Update course_enrollments (requires ownership)"""
        try:
            obj = await self.get_by_id(obj_id, user_id=user_id)
            if not obj:
                logger.warning(f"Course_enrollments {obj_id} not found for update")
                return None
            for key, value in update_data.items():
                if hasattr(obj, key) and key != 'user_id':
                    setattr(obj, key, value)

            await self.db.commit()
            await self.db.refresh(obj)
            logger.info(f"Updated course_enrollments {obj_id}")
            return obj
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error updating course_enrollments {obj_id}: {str(e)}")
            raise

    async def delete(self, obj_id: int, user_id: Optional[str] = None) -> bool:
        """Delete course_enrollments (requires ownership)"""
        try:
            obj = await self.get_by_id(obj_id, user_id=user_id)
            if not obj:
                logger.warning(f"Course_enrollments {obj_id} not found for deletion")
                return False
            await self.db.delete(obj)
            await self.db.commit()
            logger.info(f"Deleted course_enrollments {obj_id}")
            return True
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error deleting course_enrollments {obj_id}: {str(e)}")
            raise

    async def get_by_field(self, field_name: str, field_value: Any) -> Optional[Course_enrollments]:
        """Get course_enrollments by any field"""
        try:
            if not hasattr(Course_enrollments, field_name):
                raise ValueError(f"Field {field_name} does not exist on Course_enrollments")
            result = await self.db.execute(
                select(Course_enrollments).where(getattr(Course_enrollments, field_name) == field_value)
            )
            return result.scalar_one_or_none()
        except Exception as e:
            logger.error(f"Error fetching course_enrollments by {field_name}: {str(e)}")
            raise

    async def list_by_field(
        self, field_name: str, field_value: Any, skip: int = 0, limit: int = 20
    ) -> List[Course_enrollments]:
        """Get list of course_enrollmentss filtered by field"""
        try:
            if not hasattr(Course_enrollments, field_name):
                raise ValueError(f"Field {field_name} does not exist on Course_enrollments")
            result = await self.db.execute(
                select(Course_enrollments)
                .where(getattr(Course_enrollments, field_name) == field_value)
                .offset(skip)
                .limit(limit)
                .order_by(Course_enrollments.id.desc())
            )
            return result.scalars().all()
        except Exception as e:
            logger.error(f"Error fetching course_enrollmentss by {field_name}: {str(e)}")
            raise