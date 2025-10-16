from flask import Blueprint, jsonify, request
from ..connection import get_connection

updateProduct = Blueprint("updateProduct", __name__)

@updateProduct.route("/productos/<int:codigo>", methods=["PUT"])
def actualizar_producto(codigo):
    db = get_connection()
    cursor = db.cursor()
    data = request.get_json()

    nombre = data["nombre"]
    descripcion = data["descripcion"]
    precio = data["precio"]
    stock = data["stock"]

    query = """
        UPDATE producto
        SET nombre = %s, descripcion = %s, precio = %s, stock = %s
        WHERE codigo = %s
    """
    params = (nombre, descripcion, precio, stock, codigo)
    cursor.execute(query, params)

    if cursor.rowcount == 0:
        db.rollback()
        cursor.close()
        db.close()
        return jsonify({"Message": "Ese producto no existe"})

    db.commit()
    cursor.close()
    db.close()
    return jsonify({"Message": f"Producto actualizado correctamente ({codigo})"})
