import psycopg2
import os

def get_connection():
    return get_connection(
        host=os.getenv("DB_HOST", "localhost"),
        database=os.getenv("DB_NAME", "iot_vuln_db"),
        user=os.getenv("DB_USER", "postgres"),
        password=os.getenv("DB_PASSWORD", "postgres"),
        port=os.getenv("DB_PORT", "5432")
    )
