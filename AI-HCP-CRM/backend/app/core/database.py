"""
Database Configuration
SQLAlchemy engine and session management with graceful error handling
"""
from sqlalchemy import create_engine, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

# Create synchronous engine for SQLAlchemy
engine = create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,       # Verify connections before using
    pool_size=5,
    max_overflow=10,
    echo=False,               # Set True only for SQL debugging
    connect_args={
        "connect_timeout": 5, # Fail fast if DB is unreachable
    }
)

# Session factory
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base class for all ORM models
Base = declarative_base()


def get_db():
    """
    Dependency that provides a database session.
    Automatically closes session after request.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def create_tables():
    """Create all database tables defined in models."""
    from app.models import interaction, hcp  # noqa: F401 - triggers model registration
    Base.metadata.create_all(bind=engine)


def check_db_connection() -> bool:
    """Check if database is reachable. Returns True/False."""
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        return True
    except Exception:
        return False
