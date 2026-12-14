import logging
from typing import Optional, Dict, Any, List

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from models.job_applications import Job_applications

logger = logging.getLogger(__name__)


# ------------------ Service Layer ------------------
class Job_applicationsService:
    """Service layer for Job_applications operations"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, data: Dict[str, Any], user_id: Optional[str] = None) -> Optional[Job_applications]:
        """Create a new job_applications"""
        try:
            if user_id:
                data['user_id'] = user_id
            obj = Job_applications(**data)
            self.db.add(obj)
            await self.db.commit()
            await self.db.refresh(obj)
            logger.info(f"Created job_applications with id: {obj.id}")
            return obj
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error creating job_applications: {str(e)}")
            raise

    async def check_ownership(self, obj_id: int, user_id: str) -> bool:
        """Check if user owns this record"""
        try:
            obj = await self.get_by_id(obj_id, user_id=user_id)
            return obj is not None
        except Exception as e:
            logger.error(f"Error checking ownership for job_applications {obj_id}: {str(e)}")
            return False

    async def get_by_id(self, obj_id: int, user_id: Optional[str] = None) -> Optional[Job_applications]:
        """Get job_applications by ID (user can only see their own records)"""
        try:
            query = select(Job_applications).where(Job_applications.id == obj_id)
            if user_id:
                query = query.where(Job_applications.user_id == user_id)
            result = await self.db.execute(query)
            return result.scalar_one_or_none()
        except Exception as e:
            logger.error(f"Error fetching job_applications {obj_id}: {str(e)}")
            raise

    async def get_list(
        self, 
        skip: int = 0, 
        limit: int = 20, 
        user_id: Optional[str] = None,
        query_dict: Optional[Dict[str, Any]] = None,
        sort: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Get paginated list of job_applicationss (user can only see their own records)"""
        try:
            query = select(Job_applications)
            count_query = select(func.count(Job_applications.id))
            
            if user_id:
                query = query.where(Job_applications.user_id == user_id)
                count_query = count_query.where(Job_applications.user_id == user_id)
            
            if query_dict:
                for field, value in query_dict.items():
                    if hasattr(Job_applications, field):
                        query = query.where(getattr(Job_applications, field) == value)
                        count_query = count_query.where(getattr(Job_applications, field) == value)
            
            count_result = await self.db.execute(count_query)
            total = count_result.scalar()

            if sort:
                if sort.startswith('-'):
                    field_name = sort[1:]
                    if hasattr(Job_applications, field_name):
                        query = query.order_by(getattr(Job_applications, field_name).desc())
                else:
                    if hasattr(Job_applications, sort):
                        query = query.order_by(getattr(Job_applications, sort))
            else:
                query = query.order_by(Job_applications.id.desc())

            result = await self.db.execute(query.offset(skip).limit(limit))
            items = result.scalars().all()

            return {
                "items": items,
                "total": total,
                "skip": skip,
                "limit": limit,
            }
        except Exception as e:
            logger.error(f"Error fetching job_applications list: {str(e)}")
            raise

    async def update(self, obj_id: int, update_data: Dict[str, Any], user_id: Optional[str] = None) -> Optional[Job_applications]:
        """Update job_applications (requires ownership)"""
        try:
            obj = await self.get_by_id(obj_id, user_id=user_id)
            if not obj:
                logger.warning(f"Job_applications {obj_id} not found for update")
                return None
            for key, value in update_data.items():
                if hasattr(obj, key) and key != 'user_id':
                    setattr(obj, key, value)

            await self.db.commit()
            await self.db.refresh(obj)
            logger.info(f"Updated job_applications {obj_id}")
            return obj
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error updating job_applications {obj_id}: {str(e)}")
            raise

    async def delete(self, obj_id: int, user_id: Optional[str] = None) -> bool:
        """Delete job_applications (requires ownership)"""
        try:
            obj = await self.get_by_id(obj_id, user_id=user_id)
            if not obj:
                logger.warning(f"Job_applications {obj_id} not found for deletion")
                return False
            await self.db.delete(obj)
            await self.db.commit()
            logger.info(f"Deleted job_applications {obj_id}")
            return True
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error deleting job_applications {obj_id}: {str(e)}")
            raise

    async def get_by_field(self, field_name: str, field_value: Any) -> Optional[Job_applications]:
        """Get job_applications by any field"""
        try:
            if not hasattr(Job_applications, field_name):
                raise ValueError(f"Field {field_name} does not exist on Job_applications")
            result = await self.db.execute(
                select(Job_applications).where(getattr(Job_applications, field_name) == field_value)
            )
            return result.scalar_one_or_none()
        except Exception as e:
            logger.error(f"Error fetching job_applications by {field_name}: {str(e)}")
            raise

    async def list_by_field(
        self, field_name: str, field_value: Any, skip: int = 0, limit: int = 20
    ) -> List[Job_applications]:
        """Get list of job_applicationss filtered by field"""
        try:
            if not hasattr(Job_applications, field_name):
                raise ValueError(f"Field {field_name} does not exist on Job_applications")
            result = await self.db.execute(
                select(Job_applications)
                .where(getattr(Job_applications, field_name) == field_value)
                .offset(skip)
                .limit(limit)
                .order_by(Job_applications.id.desc())
            )
            return result.scalars().all()
        except Exception as e:
            logger.error(f"Error fetching job_applicationss by {field_name}: {str(e)}")
            raise