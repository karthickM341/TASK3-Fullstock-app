from app.models.doctor import Doctor

def get_all(db):
    return db.query(Doctor).all()

def create(db, data):
    doc = Doctor(**data.dict())
    db.add(doc)
    db.commit()
    return doc