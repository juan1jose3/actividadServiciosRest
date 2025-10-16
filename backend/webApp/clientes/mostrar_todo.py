from flask import Blueprint,jsonify
from ..connection import get_connection

selectAll = Blueprint("selectAll",__name__)

@selectAll.route('/clientes', methods=["GET"])
def listar_clientes():
    db = get_connection()
    cursor = db.cursor(dictionary=True)
    query = "SELECT * FROM cliente"
    cursor.execute(query)
    clientes = cursor.fetchall()
    cursor.close()
    db.close()

    return jsonify({'clientes':clientes})

