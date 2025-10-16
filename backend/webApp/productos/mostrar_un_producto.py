from flask import Blueprint, jsonify
from ..connection import get_connection

showOneProduct = Blueprint("showOneProduct",__name__)

@showOneProduct.route("/productos/<int:codigo>", methods=["GET"])
def listar_uno(codigo):
    db = get_connection()
    cursor = db.cursor(dictionary=True)

    query = "SELECT * FROM producto WHERE codigo = %s"

    params = (codigo,)

    cursor.execute(query,params)

    producto = cursor.fetchall()
    
    if not producto:
        return jsonify({"Message": "Ese producto no existe"})
    cursor.close()
    db.close()

    return jsonify({"Producto": producto})
