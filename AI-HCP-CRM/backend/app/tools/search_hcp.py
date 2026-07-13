"""
Search HCP Tool
Search for Healthcare Professionals by name, hospital, or specialization
"""
from langchain_core.tools import tool
from app.core.database import SessionLocal
from app.models.hcp import HCP


@tool
def search_hcp(
    query: str,
    search_by: str = "name"
) -> str:
    """
    Search for Healthcare Professionals (HCPs/Doctors) in the CRM database.

    Args:
        query: Search term (doctor name, hospital name, or specialization)
        search_by: Field to search ('name', 'hospital', or 'specialization')

    Returns:
        Formatted list of matching HCPs
    """
    db = SessionLocal()
    try:
        base_query = db.query(HCP)

        # Apply filter based on search type
        if search_by == "hospital":
            results = base_query.filter(
                HCP.hospital.ilike(f"%{query}%")
            ).limit(10).all()
        elif search_by == "specialization":
            results = base_query.filter(
                HCP.specialization.ilike(f"%{query}%")
            ).limit(10).all()
        else:
            # Default: search by name
            results = base_query.filter(
                HCP.doctor_name.ilike(f"%{query}%")
            ).limit(10).all()

        if not results:
            return f"No HCPs found matching '{query}' in {search_by}."

        # Format results
        output = [f"🔍 Found {len(results)} HCP(s) matching '{query}':\n"]
        for hcp in results:
            output.append(
                f"**Dr. {hcp.doctor_name}**\n"
                f"  • ID: {hcp.id}\n"
                f"  • Specialization: {hcp.specialization or 'N/A'}\n"
                f"  • Hospital: {hcp.hospital or 'N/A'}\n"
                f"  • City: {hcp.city or 'N/A'}\n"
                f"  • Email: {hcp.email or 'N/A'}\n"
                f"  • Phone: {hcp.phone or 'N/A'}\n"
            )

        return "\n".join(output)

    except Exception as e:
        return f"Error searching HCPs: {str(e)}"
    finally:
        db.close()
