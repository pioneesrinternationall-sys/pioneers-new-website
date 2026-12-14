from core.database import Base
from datetime import datetime
from sqlalchemy import Boolean, Column, DateTime, Float, Integer, String


class Courses(Base):
    __tablename__ = "courses"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True, autoincrement=True, nullable=False)
    title_en = Column(String, nullable=False)
    title_ar = Column(String, nullable=True)
    description_en = Column(String, nullable=True)
    description_ar = Column(String, nullable=True)
    category = Column(String, nullable=False)
    duration = Column(String, nullable=True)
    level = Column(String, nullable=True)
    price = Column(Float, nullable=True)
    image_url = Column(String, nullable=True)
    instructor = Column(String, nullable=True)
    is_published = Column(Boolean, nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.now)
    updated_at = Column(DateTime(timezone=True), default=datetime.now, onupdate=datetime.now)