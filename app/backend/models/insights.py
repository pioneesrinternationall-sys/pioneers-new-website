from core.database import Base
from datetime import datetime
from sqlalchemy import Boolean, Column, DateTime, Integer, String


class Insights(Base):
    __tablename__ = "insights"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True, autoincrement=True, nullable=False)
    title_en = Column(String, nullable=False)
    title_ar = Column(String, nullable=True)
    content_en = Column(String, nullable=True)
    content_ar = Column(String, nullable=True)
    category = Column(String, nullable=False)
    read_time = Column(Integer, nullable=True)
    image_url = Column(String, nullable=True)
    is_published = Column(Boolean, nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.now)
    updated_at = Column(DateTime(timezone=True), default=datetime.now, onupdate=datetime.now)