import json
import logging
from typing import List, Optional

from datetime import datetime, date

from fastapi import APIRouter, Body, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from core.database import get_db
from services.case_studies import Case_studiesService

# Set up logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/entities/case_studies", tags=["case_studies"])


# ---------- Pydantic Schemas ----------
class Case_studiesData(BaseModel):
    """Entity data schema (for create/update)"""
    title_en: str
    title_ar: str = None
    client_name: str = None
    sector: str
    challenge_en: str = None
    challenge_ar: str = None
    solution_en: str = None
    solution_ar: str = None
    results_en: str = None
    results_ar: str = None
    image_url: str = None
    is_published: bool = None


class Case_studiesUpdateData(BaseModel):
    """Update entity data (partial updates allowed)"""
    title_en: Optional[str] = None
    title_ar: Optional[str] = None
    client_name: Optional[str] = None
    sector: Optional[str] = None
    challenge_en: Optional[str] = None
    challenge_ar: Optional[str] = None
    solution_en: Optional[str] = None
    solution_ar: Optional[str] = None
    results_en: Optional[str] = None
    results_ar: Optional[str] = None
    image_url: Optional[str] = None
    is_published: Optional[bool] = None


class Case_studiesResponse(BaseModel):
    """Entity response schema"""
    id: int
    title_en: str
    title_ar: Optional[str] = None
    client_name: Optional[str] = None
    sector: str
    challenge_en: Optional[str] = None
    challenge_ar: Optional[str] = None
    solution_en: Optional[str] = None
    solution_ar: Optional[str] = None
    results_en: Optional[str] = None
    results_ar: Optional[str] = None
    image_url: Optional[str] = None
    is_published: Optional[bool] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class Case_studiesListResponse(BaseModel):
    """List response schema"""
    items: List[Case_studiesResponse]
    total: int
    skip: int
    limit: int


class Case_studiesBatchCreateRequest(BaseModel):
    """Batch create request"""
    items: List[Case_studiesData]


class Case_studiesBatchUpdateItem(BaseModel):
    """Batch update item"""
    id: int
    updates: Case_studiesUpdateData


class Case_studiesBatchUpdateRequest(BaseModel):
    """Batch update request"""
    items: List[Case_studiesBatchUpdateItem]


class Case_studiesBatchDeleteRequest(BaseModel):
    """Batch delete request"""
    ids: List[int]


# ---------- Routes ----------
@router.get("", response_model=Case_studiesListResponse)
async def query_case_studiess(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    """Query case_studiess with filtering, sorting, and pagination"""
    logger.debug(f"Querying case_studiess: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")
    
    service = Case_studiesService(db)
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
        )
        logger.debug(f"Found {result['total']} case_studiess")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying case_studiess: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/all", response_model=Case_studiesListResponse)
async def query_case_studiess_all(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    # Query case_studiess with filtering, sorting, and pagination without user limitation
    logger.debug(f"Querying case_studiess: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")

    service = Case_studiesService(db)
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
        logger.debug(f"Found {result['total']} case_studiess")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying case_studiess: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/{id}", response_model=Case_studiesResponse)
async def get_case_studies(
    id: int,
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    """Get a single case_studies by ID"""
    logger.debug(f"Fetching case_studies with id: {id}, fields={fields}")
    
    service = Case_studiesService(db)
    try:
        result = await service.get_by_id(id)
        if not result:
            logger.warning(f"Case_studies with id {id} not found")
            raise HTTPException(status_code=404, detail="Case_studies not found")
        
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching case_studies {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("", response_model=Case_studiesResponse, status_code=201)
async def create_case_studies(
    data: Case_studiesData,
    db: AsyncSession = Depends(get_db),
):
    """Create a new case_studies"""
    logger.debug(f"Creating new case_studies with data: {data}")
    
    service = Case_studiesService(db)
    try:
        result = await service.create(data.model_dump())
        if not result:
            raise HTTPException(status_code=400, detail="Failed to create case_studies")
        
        logger.info(f"Case_studies created successfully with id: {result.id}")
        return result
    except ValueError as e:
        logger.error(f"Validation error creating case_studies: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error creating case_studies: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("/batch", response_model=List[Case_studiesResponse], status_code=201)
async def create_case_studiess_batch(
    request: Case_studiesBatchCreateRequest,
    db: AsyncSession = Depends(get_db),
):
    """Create multiple case_studiess in a single request"""
    logger.debug(f"Batch creating {len(request.items)} case_studiess")
    
    service = Case_studiesService(db)
    results = []
    
    try:
        for item_data in request.items:
            result = await service.create(item_data.model_dump())
            if result:
                results.append(result)
        
        logger.info(f"Batch created {len(results)} case_studiess successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch create: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch create failed: {str(e)}")


@router.put("/batch", response_model=List[Case_studiesResponse])
async def update_case_studiess_batch(
    request: Case_studiesBatchUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    """Update multiple case_studiess in a single request"""
    logger.debug(f"Batch updating {len(request.items)} case_studiess")
    
    service = Case_studiesService(db)
    results = []
    
    try:
        for item in request.items:
            # Only include non-None values for partial updates
            update_dict = {k: v for k, v in item.updates.model_dump().items() if v is not None}
            result = await service.update(item.id, update_dict)
            if result:
                results.append(result)
        
        logger.info(f"Batch updated {len(results)} case_studiess successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch update: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch update failed: {str(e)}")


@router.put("/{id}", response_model=Case_studiesResponse)
async def update_case_studies(
    id: int,
    data: Case_studiesUpdateData,
    db: AsyncSession = Depends(get_db),
):
    """Update an existing case_studies"""
    logger.debug(f"Updating case_studies {id} with data: {data}")

    service = Case_studiesService(db)
    try:
        # Only include non-None values for partial updates
        update_dict = {k: v for k, v in data.model_dump().items() if v is not None}
        result = await service.update(id, update_dict)
        if not result:
            logger.warning(f"Case_studies with id {id} not found for update")
            raise HTTPException(status_code=404, detail="Case_studies not found")
        
        logger.info(f"Case_studies {id} updated successfully")
        return result
    except HTTPException:
        raise
    except ValueError as e:
        logger.error(f"Validation error updating case_studies {id}: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error updating case_studies {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.delete("/batch")
async def delete_case_studiess_batch(
    request: Case_studiesBatchDeleteRequest,
    db: AsyncSession = Depends(get_db),
):
    """Delete multiple case_studiess by their IDs"""
    logger.debug(f"Batch deleting {len(request.ids)} case_studiess")
    
    service = Case_studiesService(db)
    deleted_count = 0
    
    try:
        for item_id in request.ids:
            success = await service.delete(item_id)
            if success:
                deleted_count += 1
        
        logger.info(f"Batch deleted {deleted_count} case_studiess successfully")
        return {"message": f"Successfully deleted {deleted_count} case_studiess", "deleted_count": deleted_count}
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch delete: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch delete failed: {str(e)}")


@router.delete("/{id}")
async def delete_case_studies(
    id: int,
    db: AsyncSession = Depends(get_db),
):
    """Delete a single case_studies by ID"""
    logger.debug(f"Deleting case_studies with id: {id}")
    
    service = Case_studiesService(db)
    try:
        success = await service.delete(id)
        if not success:
            logger.warning(f"Case_studies with id {id} not found for deletion")
            raise HTTPException(status_code=404, detail="Case_studies not found")
        
        logger.info(f"Case_studies {id} deleted successfully")
        return {"message": "Case_studies deleted successfully", "id": id}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting case_studies {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")