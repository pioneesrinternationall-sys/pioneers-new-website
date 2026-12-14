from core.database import Base
from datetime import datetime
from sqlalchemy import Boolean, Column, DateTime, Integer, String


class Case_studies(Base):
    __tablename__ = "case_studies"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True, autoincrement=True, nullable=False)
    title_en = Column(String, nullable=False)
    title_ar = Column(String, nullable=True)
    client_name = Column(String, nullable=True)
    sector = Column(String, nullable=False)
    challenge_en = Column(String, nullable=True)
    challenge_ar = Column(String, nullable=True)
    solution_en = Column(String, nullable=True)
    solution_ar = Column(String, nullable=True)
    results_en = Column(String, nullable=True)
    results_ar = Column(String, nullable=True)
    image_url = Column(String, nullable=True)
    is_published = Column(Boolean, nullable=True)
    created_at = Column(DateTime(timezone=True), default=datetime.now)
    updated_at = Column(DateTime(timezone=True), default=datetime.now, onupdate=datetime.now)