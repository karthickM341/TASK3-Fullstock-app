from app.models.patient import Patient

def get_all(db):
    return db.query(Patient).all()

def create(db, data):
    patient = Patient(**data.dict())
    db.add(patient)
    db.commit()
    db.refresh(patient)
    return patient