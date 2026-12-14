import logging
from typing import Optional, Dict, Any, List

from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from models.case_studies import Case_studies

logger = logging.getLogger(__name__)


# ------------------ Service Layer ------------------
class Case_studiesService:
    """Service layer for Case_studies operations"""

    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(self, data: Dict[str, Any]) -> Optional[Case_studies]:
        """Create a new case_studies"""
        try:
            obj = Case_studies(**data)
            self.db.add(obj)
            await self.db.commit()
            await self.db.refresh(obj)
            logger.info(f"Created case_studies with id: {obj.id}")
            return obj
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error creating case_studies: {str(e)}")
            raise

    async def get_by_id(self, obj_id: int) -> Optional[Case_studies]:
        """Get case_studies by ID"""
        try:
            query = select(Case_studies).where(Case_studies.id == obj_id)
            result = await self.db.execute(query)
            return result.scalar_one_or_none()
        except Exception as e:
            logger.error(f"Error fetching case_studies {obj_id}: {str(e)}")
            raise

    async def get_list(
        self, 
        skip: int = 0, 
        limit: int = 20, 
        query_dict: Optional[Dict[str, Any]] = None,
        sort: Optional[str] = None,
    ) -> Dict[str, Any]:
        """Get paginated list of case_studiess"""
        try:
            query = select(Case_studies)
            count_query = select(func.count(Case_studies.id))
            
            if query_dict:
                for field, value in query_dict.items():
                    if hasattr(Case_studies, field):
                        query = query.where(getattr(Case_studies, field) == value)
                        count_query = count_query.where(getattr(Case_studies, field) == value)
            
            count_result = await self.db.execute(count_query)
            total = count_result.scalar()

            if sort:
                if sort.startswith('-'):
                    field_name = sort[1:]
                    if hasattr(Case_studies, field_name):
                        query = query.order_by(getattr(Case_studies, field_name).desc())
                else:
                    if hasattr(Case_studies, sort):
                        query = query.order_by(getattr(Case_studies, sort))
            else:
                query = query.order_by(Case_studies.id.desc())

            result = await self.db.execute(query.offset(skip).limit(limit))
            items = result.scalars().all()

            return {
                "items": items,
                "total": total,
                "skip": skip,
                "limit": limit,
            }
        except Exception as e:
            logger.error(f"Error fetching case_studies list: {str(e)}")
            raise

    async def update(self, obj_id: int, update_data: Dict[str, Any]) -> Optional[Case_studies]:
        """Update case_studies"""
        try:
            obj = await self.get_by_id(obj_id)
            if not obj:
                logger.warning(f"Case_studies {obj_id} not found for update")
                return None
            for key, value in update_data.items():
                if hasattr(obj, key):
                    setattr(obj, key, value)

            await self.db.commit()
            await self.db.refresh(obj)
            logger.info(f"Updated case_studies {obj_id}")
            return obj
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error updating case_studies {obj_id}: {str(e)}")
            raise

    async def delete(self, obj_id: int) -> bool:
        """Delete case_studies"""
        try:
            obj = await self.get_by_id(obj_id)
            if not obj:
                logger.warning(f"Case_studies {obj_id} not found for deletion")
                return False
            await self.db.delete(obj)
            await self.db.commit()
            logger.info(f"Deleted case_studies {obj_id}")
            return True
        except Exception as e:
            await self.db.rollback()
            logger.error(f"Error deleting case_studies {obj_id}: {str(e)}")
            raise

    async def get_by_field(self, field_name: str, field_value: Any) -> Optional[Case_studies]:
        """Get case_studies by any field"""
        try:
            if not hasattr(Case_studies, field_name):
                raise ValueError(f"Field {field_name} does not exist on Case_studies")
            result = await self.db.execute(
                select(Case_studies).where(getattr(Case_studies, field_name) == field_value)
            )
            return result.scalar_one_or_none()
        except Exception as e:
            logger.error(f"Error fetching case_studies by {field_name}: {str(e)}")
            raise

    async def list_by_field(
        self, field_name: str, field_value: Any, skip: int = 0, limit: int = 20
    ) -> List[Case_studies]:
        """Get list of case_studiess filtered by field"""
        try:
            if not hasattr(Case_studies, field_name):
                raise ValueError(f"Field {field_name} does not exist on Case_studies")
            result = await self.db.execute(
                select(Case_studies)
                .where(getattr(Case_studies, field_name) == field_value)
                .offset(skip)
                .limit(limit)
                .order_by(Case_studies.id.desc())
            )
            return result.scalars().all()
        except Exception as e:
            logger.error(f"Error fetching case_studiess by {field_name}: {str(e)}")
            raise