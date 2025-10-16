from flask import Blueprint, jsonify, request
from ..connection import get_connection

addClient = Blueprint("addClient", __name__)

@addClient.route("/clientes", methods=["POST"])
def registrar_clientes():
    db = get_connection()
    cursor = db.cursor()
    data = request.get_json()

    nombre = data.get("nombre")
    apellido = data.get("apellido")
    direccion = data.get("direccion")
    telefono = data.get("telefono")
    email = data.get("email")

    try:
        query = """
            INSERT INTO cliente (nombre, apellido, direccion, telefono, email)
            VALUES (%s, %s, %s, %s, %s)
        """
        values = (nombre, apellido, direccion, telefono, email)
        cursor.execute(query, values)
        db.commit()

        cursor.close()
        db.close()
        return jsonify({"Message": "Cliente registrado exitosamente"})
    
    except Exception as e:
        db.rollback()
        cursor.close()
        db.close()
        return jsonify({"Message": f"Ocurrió un error: {str(e)}"})
