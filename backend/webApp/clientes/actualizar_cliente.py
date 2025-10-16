from flask import Blueprint, jsonify, request
from ..connection import get_connection

update = Blueprint("update", __name__)

@update.route("/clientes/<int:codigo>", methods=["PUT"])
def actualizar_cliente(codigo):
    db = get_connection()
    cursor = db.cursor()
    data = request.get_json()

    nombre = data["nombre"]
    apellido = data["apellido"]
    direccion = data["direccion"]
    telefono = data["telefono"]
    email = data["email"]

    query = """
        UPDATE cliente 
        SET nombre = %s, apellido = %s, direccion = %s, telefono = %s, email = %s
        WHERE codigo = %s
    """
    params = (nombre, apellido, direccion, telefono, email, codigo)
    cursor.execute(query, params)
    
    if cursor.rowcount == 0:
        db.rollback()
        cursor.close()
        db.close()
        return jsonify({"Message": "Ese cliente no existe"})

    db.commit()
    cursor.close()
    db.close()
    return jsonify({"Message": f"Cliente actualizado correctamente ({codigo})"})
