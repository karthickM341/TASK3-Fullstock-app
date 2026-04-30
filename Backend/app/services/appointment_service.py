from app.models.appointment import Appointment

def create(db, data):
    a = Appointment(**data.dict())
    db.add(a)
    db.commit()
    db.refresh(a)
    return a
