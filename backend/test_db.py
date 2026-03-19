import os
import sys
from sqlalchemy import create_engine
import database

try:
    print(f"Testing URL: {database.SQLALCHEMY_DATABASE_URL}")
    engine = create_engine(database.SQLALCHEMY_DATABASE_URL)
    connection = engine.connect()
    print("SUCCESS: Connection established.")
    connection.close()
except Exception as e:
    import traceback
    traceback.print_exc()
