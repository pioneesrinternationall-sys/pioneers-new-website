import json
import logging
from typing import List, Optional

from datetime import datetime, date

from fastapi import APIRouter, Body, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from core.database import get_db
from services.job_applications import Job_applicationsService
from dependencies.auth import get_current_user
from schemas.auth import UserResponse

# Set up logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/entities/job_applications", tags=["job_applications"])


# ---------- Pydantic Schemas ----------
class Job_applicationsData(BaseModel):
    """Entity data schema (for create/update)"""
    job_listing_id: int
    full_name: str
    email: str
    phone: str = None
    cover_letter: str = None
    resume_url: str = None
    status: str = None


class Job_applicationsUpdateData(BaseModel):
    """Update entity data (partial updates allowed)"""
    job_listing_id: Optional[int] = None
    full_name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    cover_letter: Optional[str] = None
    resume_url: Optional[str] = None
    status: Optional[str] = None


class Job_applicationsResponse(BaseModel):
    """Entity response schema"""
    id: int
    user_id: str
    job_listing_id: int
    full_name: str
    email: str
    phone: Optional[str] = None
    cover_letter: Optional[str] = None
    resume_url: Optional[str] = None
    status: Optional[str] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class Job_applicationsListResponse(BaseModel):
    """List response schema"""
    items: List[Job_applicationsResponse]
    total: int
    skip: int
    limit: int


class Job_applicationsBatchCreateRequest(BaseModel):
    """Batch create request"""
    items: List[Job_applicationsData]


class Job_applicationsBatchUpdateItem(BaseModel):
    """Batch update item"""
    id: int
    updates: Job_applicationsUpdateData


class Job_applicationsBatchUpdateRequest(BaseModel):
    """Batch update request"""
    items: List[Job_applicationsBatchUpdateItem]


class Job_applicationsBatchDeleteRequest(BaseModel):
    """Batch delete request"""
    ids: List[int]


# ---------- Routes ----------
@router.get("", response_model=Job_applicationsListResponse)
async def query_job_applicationss(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Query job_applicationss with filtering, sorting, and pagination (user can only see their own records)"""
    logger.debug(f"Querying job_applicationss: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")
    
    service = Job_applicationsService(db)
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
        logger.debug(f"Found {result['total']} job_applicationss")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying job_applicationss: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/all", response_model=Job_applicationsListResponse)
async def query_job_applicationss_all(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    # Query job_applicationss with filtering, sorting, and pagination without user limitation
    logger.debug(f"Querying job_applicationss: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")

    service = Job_applicationsService(db)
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
        logger.debug(f"Found {result['total']} job_applicationss")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying job_applicationss: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/{id}", response_model=Job_applicationsResponse)
async def get_job_applications(
    id: int,
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Get a single job_applications by ID (user can only see their own records)"""
    logger.debug(f"Fetching job_applications with id: {id}, fields={fields}")
    
    service = Job_applicationsService(db)
    try:
        result = await service.get_by_id(id, user_id=str(current_user.id))
        if not result:
            logger.warning(f"Job_applications with id {id} not found")
            raise HTTPException(status_code=404, detail="Job_applications not found")
        
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching job_applications {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("", response_model=Job_applicationsResponse, status_code=201)
async def create_job_applications(
    data: Job_applicationsData,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create a new job_applications"""
    logger.debug(f"Creating new job_applications with data: {data}")
    
    service = Job_applicationsService(db)
    try:
        result = await service.create(data.model_dump(), user_id=str(current_user.id))
        if not result:
            raise HTTPException(status_code=400, detail="Failed to create job_applications")
        
        logger.info(f"Job_applications created successfully with id: {result.id}")
        return result
    except ValueError as e:
        logger.error(f"Validation error creating job_applications: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error creating job_applications: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("/batch", response_model=List[Job_applicationsResponse], status_code=201)
async def create_job_applicationss_batch(
    request: Job_applicationsBatchCreateRequest,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create multiple job_applicationss in a single request"""
    logger.debug(f"Batch creating {len(request.items)} job_applicationss")
    
    service = Job_applicationsService(db)
    results = []
    
    try:
        for item_data in request.items:
            result = await service.create(item_data.model_dump(), user_id=str(current_user.id))
            if result:
                results.append(result)
        
        logger.info(f"Batch created {len(results)} job_applicationss successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch create: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch create failed: {str(e)}")


@router.put("/batch", response_model=List[Job_applicationsResponse])
async def update_job_applicationss_batch(
    request: Job_applicationsBatchUpdateRequest,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update multiple job_applicationss in a single request (requires ownership)"""
    logger.debug(f"Batch updating {len(request.items)} job_applicationss")
    
    service = Job_applicationsService(db)
    results = []
    
    try:
        for item in request.items:
            # Only include non-None values for partial updates
            update_dict = {k: v for k, v in item.updates.model_dump().items() if v is not None}
            result = await service.update(item.id, update_dict, user_id=str(current_user.id))
            if result:
                results.append(result)
        
        logger.info(f"Batch updated {len(results)} job_applicationss successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch update: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch update failed: {str(e)}")


@router.put("/{id}", response_model=Job_applicationsResponse)
async def update_job_applications(
    id: int,
    data: Job_applicationsUpdateData,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update an existing job_applications (requires ownership)"""
    logger.debug(f"Updating job_applications {id} with data: {data}")

    service = Job_applicationsService(db)
    try:
        # Only include non-None values for partial updates
        update_dict = {k: v for k, v in data.model_dump().items() if v is not None}
        result = await service.update(id, update_dict, user_id=str(current_user.id))
        if not result:
            logger.warning(f"Job_applications with id {id} not found for update")
            raise HTTPException(status_code=404, detail="Job_applications not found")
        
        logger.info(f"Job_applications {id} updated successfully")
        return result
    except HTTPException:
        raise
    except ValueError as e:
        logger.error(f"Validation error updating job_applications {id}: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error updating job_applications {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.delete("/batch")
async def delete_job_applicationss_batch(
    request: Job_applicationsBatchDeleteRequest,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete multiple job_applicationss by their IDs (requires ownership)"""
    logger.debug(f"Batch deleting {len(request.ids)} job_applicationss")
    
    service = Job_applicationsService(db)
    deleted_count = 0
    
    try:
        for item_id in request.ids:
            success = await service.delete(item_id, user_id=str(current_user.id))
            if success:
                deleted_count += 1
        
        logger.info(f"Batch deleted {deleted_count} job_applicationss successfully")
        return {"message": f"Successfully deleted {deleted_count} job_applicationss", "deleted_count": deleted_count}
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch delete: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch delete failed: {str(e)}")


@router.delete("/{id}")
async def delete_job_applications(
    id: int,
    current_user: UserResponse = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete a single job_applications by ID (requires ownership)"""
    logger.debug(f"Deleting job_applications with id: {id}")
    
    service = Job_applicationsService(db)
    try:
        success = await service.delete(id, user_id=str(current_user.id))
        if not success:
            logger.warning(f"Job_applications with id {id} not found for deletion")
            raise HTTPException(status_code=404, detail="Job_applications not found")
        
        logger.info(f"Job_applications {id} deleted successfully")
        return {"message": "Job_applications deleted successfully", "id": id}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting job_applications {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")