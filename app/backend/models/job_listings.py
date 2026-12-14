from core.database import Base
from datetime import datetime
from sqlalchemy import Boolean, Column, DateTime, Integer, String


class Job_listings(Base):
    __tablename__ = "job_listings"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True, autoincrement=True, nullable=False)
    title_en = Column(String, nullable=False)
    title_ar = Column(String, nullable=True)
    department = Column(String, nullable=False)
    location = Column(String, nullable=True)
    type = Column(String, nullable=True)
    description_en = Column(String, nullable=True)
    description_ar = Column(String, nullable=True)
    requirements_en = Column(String, nullable=True)
    requirements_ar = Column(String, nullable=True)
    is_active = Column(Boolean, nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.now)
    updated_at = Column(DateTime(timezone=True), default=datetime.now, onupdate=datetime.now)