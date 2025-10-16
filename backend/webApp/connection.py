import mysql.connector
config = {
  'user': 'root',
  'password': '',
  'host': '127.0.0.1',
  'database': 'dbpersonal',
}

def get_connection():
    return mysql.connector.connect(**config)
