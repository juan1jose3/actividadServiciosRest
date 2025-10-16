from flask import Blueprint, jsonify, request
from ..connection import get_connection

addProduct = Blueprint("addProduct", __name__)

@addProduct.route("/productos", methods=["POST"])
def agregar_producto():
    db = get_connection()
    cursor = db.cursor()
    data = request.get_json()

    nombre = data.get("nombre")
    descripcion = data.get("descripcion")
    precio = data.get("precio")
    stock = data.get("stock")

    try:
        query = """
            INSERT INTO producto (nombre, descripcion, precio, stock)
            VALUES (%s, %s, %s, %s)
        """
        values = (nombre, descripcion, precio, stock)
        cursor.execute(query, values)
        db.commit()

        cursor.close()
        db.close()
        return jsonify({"Message": "Producto agregado exitosamente"})
    
    except Exception as e:
        db.rollback()
        cursor.close()
        db.close()
        return jsonify({"Message": f"Ocurrió un error: {str(e)}"})
