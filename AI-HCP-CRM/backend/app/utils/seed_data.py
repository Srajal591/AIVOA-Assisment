"""
Database Seed Data
Pre-populates database with demo HCPs and interactions for testing
"""
from datetime import date, timedelta
from app.core.database import SessionLocal
from app.models.hcp import HCP
from app.models.interaction import Interaction


DEMO_HCPS = [
    {
        "doctor_name": "Dr. Rajesh Sharma",
        "specialization": "Cardiologist",
        "hospital": "Apollo Hospital",
        "city": "Mumbai",
        "email": "rajesh.sharma@apollo.com",
        "phone": "+91-9876543210",
    },
    {
        "doctor_name": "Dr. Priya Nair",
        "specialization": "Endocrinologist",
        "hospital": "Fortis Hospital",
        "city": "Bangalore",
        "email": "priya.nair@fortis.com",
        "phone": "+91-9876543211",
    },
    {
        "doctor_name": "Dr. Arjun Mehta",
        "specialization": "Pulmonologist",
        "hospital": "Max Healthcare",
        "city": "Delhi",
        "email": "arjun.mehta@max.com",
        "phone": "+91-9876543212",
    },
    {
        "doctor_name": "Dr. Sunita Reddy",
        "specialization": "Neurologist",
        "hospital": "AIIMS",
        "city": "Delhi",
        "email": "sunita.reddy@aiims.com",
        "phone": "+91-9876543213",
    },
    {
        "doctor_name": "Dr. Vikram Kapoor",
        "specialization": "Oncologist",
        "hospital": "Tata Memorial",
        "city": "Mumbai",
        "email": "vikram.kapoor@tatamem.com",
        "phone": "+91-9876543214",
    },
]

DEMO_INTERACTIONS = [
    {
        "hcp_index": 0,
        "meeting_type": "In-Person",
        "meeting_date": date.today() - timedelta(days=5),
        "notes": "Discussed CardioPlus benefits. Doctor requested clinical trial data. Very receptive to new formulation.",
        "summary": "Dr. Sharma showed strong interest in CardioPlus. Requested detailed clinical trial data and patient outcome studies.",
        "products_discussed": "CardioPlus, HeartShield",
        "follow_up_date": date.today() + timedelta(days=5),
        "sentiment": "positive",
    },
    {
        "hcp_index": 1,
        "meeting_type": "Virtual",
        "meeting_date": date.today() - timedelta(days=3),
        "notes": "Presented DiaboCare to Dr. Priya. She had concerns about side effects. Shared safety data.",
        "summary": "Virtual meeting focused on DiaboCare safety profile. Doctor requested more patient case studies.",
        "products_discussed": "DiaboCare, InsulinPro",
        "follow_up_date": date.today() + timedelta(days=7),
        "sentiment": "neutral",
    },
    {
        "hcp_index": 2,
        "meeting_type": "In-Person",
        "meeting_date": date.today() - timedelta(days=1),
        "notes": "Discussed AsthmaClear. Dr. Arjun very enthusiastic. Agreed to prescribe for trial patients.",
        "summary": "Highly successful meeting. Dr. Mehta committed to prescribing AsthmaClear to 10 trial patients.",
        "products_discussed": "AsthmaClear, RespiMax",
        "follow_up_date": date.today() + timedelta(days=14),
        "sentiment": "positive",
    },
    {
        "hcp_index": 3,
        "meeting_type": "Phone Call",
        "meeting_date": date.today() - timedelta(days=7),
        "notes": "Brief phone discussion about NeuroPro. Dr. Sunita requested to schedule in-person meeting.",
        "summary": "Initial contact made. Follow-up in-person meeting scheduled to discuss NeuroPro in detail.",
        "products_discussed": "NeuroPro",
        "follow_up_date": date.today() + timedelta(days=2),
        "sentiment": "neutral",
    },
    {
        "hcp_index": 4,
        "meeting_type": "Conference",
        "meeting_date": date.today() - timedelta(days=10),
        "notes": "Met at Oncology Conference. Discussed OncoCure. Strong negative feedback on pricing.",
        "summary": "Met at medical conference. Doctor interested in OncoCure but concerns about cost for patients.",
        "products_discussed": "OncoCure, ImmunePlus",
        "follow_up_date": date.today() + timedelta(days=20),
        "sentiment": "negative",
    },
]


def seed_demo_data():
    """Seed the database with demo data if empty."""
    db = SessionLocal()
    try:
        # Check if data already exists
        existing_hcps = db.query(HCP).count()
        if existing_hcps > 0:
            return  # Already seeded

        # Create HCPs
        hcp_objects = []
        for hcp_data in DEMO_HCPS:
            hcp = HCP(**hcp_data)
            db.add(hcp)
            hcp_objects.append(hcp)

        db.flush()  # Get IDs

        # Create Interactions
        for interaction_data in DEMO_INTERACTIONS:
            idx = interaction_data.pop("hcp_index")
            interaction = Interaction(
                hcp_id=hcp_objects[idx].id,
                **interaction_data
            )
            db.add(interaction)

        db.commit()
        print(f"✅ Seeded {len(DEMO_HCPS)} HCPs and {len(DEMO_INTERACTIONS)} interactions")

    except Exception as e:
        db.rollback()
        raise e
    finally:
        db.close()
