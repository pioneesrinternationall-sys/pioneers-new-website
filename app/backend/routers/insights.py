import json
import logging
from typing import List, Optional

from datetime import datetime, date

from fastapi import APIRouter, Body, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from core.database import get_db
from services.insights import InsightsService

# Set up logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/entities/insights", tags=["insights"])


# ---------- Pydantic Schemas ----------
class InsightsData(BaseModel):
    """Entity data schema (for create/update)"""
    title_en: str
    title_ar: str = None
    content_en: str = None
    content_ar: str = None
    category: str
    read_time: int = None
    image_url: str = None
    is_published: bool = None


class InsightsUpdateData(BaseModel):
    """Update entity data (partial updates allowed)"""
    title_en: Optional[str] = None
    title_ar: Optional[str] = None
    content_en: Optional[str] = None
    content_ar: Optional[str] = None
    category: Optional[str] = None
    read_time: Optional[int] = None
    image_url: Optional[str] = None
    is_published: Optional[bool] = None


class InsightsResponse(BaseModel):
    """Entity response schema"""
    id: int
    title_en: str
    title_ar: Optional[str] = None
    content_en: Optional[str] = None
    content_ar: Optional[str] = None
    category: str
    read_time: Optional[int] = None
    image_url: Optional[str] = None
    is_published: Optional[bool] = None
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class InsightsListResponse(BaseModel):
    """List response schema"""
    items: List[InsightsResponse]
    total: int
    skip: int
    limit: int


class InsightsBatchCreateRequest(BaseModel):
    """Batch create request"""
    items: List[InsightsData]


class InsightsBatchUpdateItem(BaseModel):
    """Batch update item"""
    id: int
    updates: InsightsUpdateData


class InsightsBatchUpdateRequest(BaseModel):
    """Batch update request"""
    items: List[InsightsBatchUpdateItem]


class InsightsBatchDeleteRequest(BaseModel):
    """Batch delete request"""
    ids: List[int]


# ---------- Routes ----------
@router.get("", response_model=InsightsListResponse)
async def query_insightss(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    """Query insightss with filtering, sorting, and pagination"""
    logger.debug(f"Querying insightss: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")
    
    service = InsightsService(db)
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
        logger.debug(f"Found {result['total']} insightss")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying insightss: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/all", response_model=InsightsListResponse)
async def query_insightss_all(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    # Query insightss with filtering, sorting, and pagination without user limitation
    logger.debug(f"Querying insightss: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")

    service = InsightsService(db)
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
        logger.debug(f"Found {result['total']} insightss")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying insightss: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/{id}", response_model=InsightsResponse)
async def get_insights(
    id: int,
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    """Get a single insights by ID"""
    logger.debug(f"Fetching insights with id: {id}, fields={fields}")
    
    service = InsightsService(db)
    try:
        result = await service.get_by_id(id)
        if not result:
            logger.warning(f"Insights with id {id} not found")
            raise HTTPException(status_code=404, detail="Insights not found")
        
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching insights {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("", response_model=InsightsResponse, status_code=201)
async def create_insights(
    data: InsightsData,
    db: AsyncSession = Depends(get_db),
):
    """Create a new insights"""
    logger.debug(f"Creating new insights with data: {data}")
    
    service = InsightsService(db)
    try:
        result = await service.create(data.model_dump())
        if not result:
            raise HTTPException(status_code=400, detail="Failed to create insights")
        
        logger.info(f"Insights created successfully with id: {result.id}")
        return result
    except ValueError as e:
        logger.error(f"Validation error creating insights: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error creating insights: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("/batch", response_model=List[InsightsResponse], status_code=201)
async def create_insightss_batch(
    request: InsightsBatchCreateRequest,
    db: AsyncSession = Depends(get_db),
):
    """Create multiple insightss in a single request"""
    logger.debug(f"Batch creating {len(request.items)} insightss")
    
    service = InsightsService(db)
    results = []
    
    try:
        for item_data in request.items:
            result = await service.create(item_data.model_dump())
            if result:
                results.append(result)
        
        logger.info(f"Batch created {len(results)} insightss successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch create: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch create failed: {str(e)}")


@router.put("/batch", response_model=List[InsightsResponse])
async def update_insightss_batch(
    request: InsightsBatchUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    """Update multiple insightss in a single request"""
    logger.debug(f"Batch updating {len(request.items)} insightss")
    
    service = InsightsService(db)
    results = []
    
    try:
        for item in request.items:
            # Only include non-None values for partial updates
            update_dict = {k: v for k, v in item.updates.model_dump().items() if v is not None}
            result = await service.update(item.id, update_dict)
            if result:
                results.append(result)
        
        logger.info(f"Batch updated {len(results)} insightss successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch update: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch update failed: {str(e)}")


@router.put("/{id}", response_model=InsightsResponse)
async def update_insights(
    id: int,
    data: InsightsUpdateData,
    db: AsyncSession = Depends(get_db),
):
    """Update an existing insights"""
    logger.debug(f"Updating insights {id} with data: {data}")

    service = InsightsService(db)
    try:
        # Only include non-None values for partial updates
        update_dict = {k: v for k, v in data.model_dump().items() if v is not None}
        result = await service.update(id, update_dict)
        if not result:
            logger.warning(f"Insights with id {id} not found for update")
            raise HTTPException(status_code=404, detail="Insights not found")
        
        logger.info(f"Insights {id} updated successfully")
        return result
    except HTTPException:
        raise
    except ValueError as e:
        logger.error(f"Validation error updating insights {id}: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error updating insights {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.delete("/batch")
async def delete_insightss_batch(
    request: InsightsBatchDeleteRequest,
    db: AsyncSession = Depends(get_db),
):
    """Delete multiple insightss by their IDs"""
    logger.debug(f"Batch deleting {len(request.ids)} insightss")
    
    service = InsightsService(db)
    deleted_count = 0
    
    try:
        for item_id in request.ids:
            success = await service.delete(item_id)
            if success:
                deleted_count += 1
        
        logger.info(f"Batch deleted {deleted_count} insightss successfully")
        return {"message": f"Successfully deleted {deleted_count} insightss", "deleted_count": deleted_count}
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch delete: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch delete failed: {str(e)}")


@router.delete("/{id}")
async def delete_insights(
    id: int,
    db: AsyncSession = Depends(get_db),
):
    """Delete a single insights by ID"""
    logger.debug(f"Deleting insights with id: {id}")
    
    service = InsightsService(db)
    try:
        success = await service.delete(id)
        if not success:
            logger.warning(f"Insights with id {id} not found for deletion")
            raise HTTPException(status_code=404, detail="Insights not found")
        
        logger.info(f"Insights {id} deleted successfully")
        return {"message": "Insights deleted successfully", "id": id}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting insights {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")