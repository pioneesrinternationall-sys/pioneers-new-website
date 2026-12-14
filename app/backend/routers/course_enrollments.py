import json
import logging
from typing import List, Optional

from datetime import datetime, date

from fastapi import APIRouter, Body, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from core.database import get_db
from services.course_enrollments import Course_enrollmentsService
from dependencies.auth import get_current_user
from schemas.auth import UserResponse

# Set up logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/entities/course_enrollments", tags=["course_enrollments"])


# ---------- Pydantic Schemas ----------
class Course_enrollmentsData(BaseModel):
    """Entity data schema (for create/update)"""
    course_id: int
    status: str = None
    progress: int = None


class Course_enrollmentsUpdateData(BaseModel):
    """Update entity data (partial updates allowed)"""
    course_id: Optional[int] = None
    status: Optional[str] = None
    progress: Optional[int] = None


class Course_enrollmentsResponse(BaseModel):
    """Entity response schema"""
    id: int
    user_id: str
    course_id: int
    status: Optional[str] = None
    progress: Optional[int] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class Course_enrollmentsListResponse(BaseModel):
    """List response schema"""
    items: List[Course_enrollmentsResponse]
    total: int
    skip: int
    limit: int


class Course_enrollmentsBatchCreateRequest(BaseModel):
    """Batch create request"""
    items: List[Course_enrollmentsData]


class Course_enrollmentsBatchUpdateItem(BaseModel):
    """Batch update item"""
    id: int
    updates: Course_enrollmentsUpdateData


class Course_enrollmentsBatchUpdateRequest(BaseModel):
    """Batch update request"""
    items: List[Course_enrollmentsBatchUpdateItem]


class Course_enrollmentsBatchDeleteRequest(BaseModel):
    """Batch delete request"""
    ids: List[int]


# ---------- Routes ----------
@router.get("", response_model=Course_enrollmentsListResponse)
async def query_course_enrollmentss(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Query course_enrollmentss with filtering, sorting, and pagination (user can only see their own records)"""
    logger.debug(f"Querying course_enrollmentss: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")
    
    service = Course_enrollmentsService(db)
    try:
        # Parse query JSON if provided
        query_dict = None
        if query:
            try:
                query_dict = json.loads(query)
            except json.JSONDecodeError:
                raise HTTPException(status_code=400, detail="Invalid query JSON format")
        
        result = await service.get_list(
            skip=skip, 
            limit=limit,
            query_dict=query_dict,
            sort=sort,
            user_id=str(current_user.id),
        )
        logger.debug(f"Found {result['total']} course_enrollmentss")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying course_enrollmentss: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/all", response_model=Course_enrollmentsListResponse)
async def query_course_enrollmentss_all(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    # Query course_enrollmentss with filtering, sorting, and pagination without user limitation
    logger.debug(f"Querying course_enrollmentss: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")

    service = Course_enrollmentsService(db)
    try:
        # Parse query JSON if provided
        query_dict = None
        if query:
            try:
                query_dict = json.loads(query)
            except json.JSONDecodeError:
                raise HTTPException(status_code=400, detail="Invalid query JSON format")

        result = await service.get_list(
            skip=skip,
            limit=limit,
            query_dict=query_dict,
            sort=sort
        )
        logger.debug(f"Found {result['total']} course_enrollmentss")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying course_enrollmentss: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/{id}", response_model=Course_enrollmentsResponse)
async def get_course_enrollments(
    id: int,
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Get a single course_enrollments by ID (user can only see their own records)"""
    logger.debug(f"Fetching course_enrollments with id: {id}, fields={fields}")
    
    service = Course_enrollmentsService(db)
    try:
        result = await service.get_by_id(id, user_id=str(current_user.id))
        if not result:
            logger.warning(f"Course_enrollments with id {id} not found")
            raise HTTPException(status_code=404, detail="Course_enrollments not found")
        
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching course_enrollments {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("", response_model=Course_enrollmentsResponse, status_code=201)
async def create_course_enrollments(
    data: Course_enrollmentsData,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create a new course_enrollments"""
    logger.debug(f"Creating new course_enrollments with data: {data}")
    
    service = Course_enrollmentsService(db)
    try:
        result = await service.create(data.model_dump(), user_id=str(current_user.id))
        if not result:
            raise HTTPException(status_code=400, detail="Failed to create course_enrollments")
        
        logger.info(f"Course_enrollments created successfully with id: {result.id}")
        return result
    except ValueError as e:
        logger.error(f"Validation error creating course_enrollments: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error creating course_enrollments: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("/batch", response_model=List[Course_enrollmentsResponse], status_code=201)
async def create_course_enrollmentss_batch(
    request: Course_enrollmentsBatchCreateRequest,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create multiple course_enrollmentss in a single request"""
    logger.debug(f"Batch creating {len(request.items)} course_enrollmentss")
    
    service = Course_enrollmentsService(db)
    results = []
    
    try:
        for item_data in request.items:
            result = await service.create(item_data.model_dump(), user_id=str(current_user.id))
            if result:
                results.append(result)
        
        logger.info(f"Batch created {len(results)} course_enrollmentss successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch create: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch create failed: {str(e)}")


@router.put("/batch", response_model=List[Course_enrollmentsResponse])
async def update_course_enrollmentss_batch(
    request: Course_enrollmentsBatchUpdateRequest,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update multiple course_enrollmentss in a single request (requires ownership)"""
    logger.debug(f"Batch updating {len(request.items)} course_enrollmentss")
    
    service = Course_enrollmentsService(db)
    results = []
    
    try:
        for item in request.items:
            # Only include non-None values for partial updates
            update_dict = {k: v for k, v in item.updates.model_dump().items() if v is not None}
            result = await service.update(item.id, update_dict, user_id=str(current_user.id))
            if result:
                results.append(result)
        
        logger.info(f"Batch updated {len(results)} course_enrollmentss successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch update: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch update failed: {str(e)}")


@router.put("/{id}", response_model=Course_enrollmentsResponse)
async def update_course_enrollments(
    id: int,
    data: Course_enrollmentsUpdateData,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update an existing course_enrollments (requires ownership)"""
    logger.debug(f"Updating course_enrollments {id} with data: {data}")

    service = Course_enrollmentsService(db)
    try:
        # Only include non-None values for partial updates
        update_dict = {k: v for k, v in data.model_dump().items() if v is not None}
        result = await service.update(id, update_dict, user_id=str(current_user.id))
        if not result:
            logger.warning(f"Course_enrollments with id {id} not found for update")
            raise HTTPException(status_code=404, detail="Course_enrollments not found")
        
        logger.info(f"Course_enrollments {id} updated successfully")
        return result
    except HTTPException:
        raise
    except ValueError as e:
        logger.error(f"Validation error updating course_enrollments {id}: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error updating course_enrollments {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.delete("/batch")
async def delete_course_enrollmentss_batch(
    request: Course_enrollmentsBatchDeleteRequest,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete multiple course_enrollmentss by their IDs (requires ownership)"""
    logger.debug(f"Batch deleting {len(request.ids)} course_enrollmentss")
    
    service = Course_enrollmentsService(db)
    deleted_count = 0
    
    try:
        for item_id in request.ids:
            success = await service.delete(item_id, user_id=str(current_user.id))
            if success:
                deleted_count += 1
        
        logger.info(f"Batch deleted {deleted_count} course_enrollmentss successfully")
        return {"message": f"Successfully deleted {deleted_count} course_enrollmentss", "deleted_count": deleted_count}
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch delete: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch delete failed: {str(e)}")


@router.delete("/{id}")
async def delete_course_enrollments(
    id: int,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete a single course_enrollments by ID (requires ownership)"""
    logger.debug(f"Deleting course_enrollments with id: {id}")
    
    service = Course_enrollmentsService(db)
    try:
        success = await service.delete(id, user_id=str(current_user.id))
        if not success:
            logger.warning(f"Course_enrollments with id {id} not found for deletion")
            raise HTTPException(status_code=404, detail="Course_enrollments not found")
        
        logger.info(f"Course_enrollments {id} deleted successfully")
        return {"message": "Course_enrollments deleted successfully", "id": id}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting course_enrollments {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")