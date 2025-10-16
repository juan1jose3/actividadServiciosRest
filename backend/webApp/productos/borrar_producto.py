from flask import Blueprint, jsonify
from ..connection import get_connection

deleteProduct = Blueprint("deleteProduct",__name__)

@deleteProduct.route("/productos/<int:codigo>",methods=["DELETE"])
def borrar_producto(codigo):

    db = get_connection()
    cursor = db.cursor()

    query = "DELETE FROM producto WHERE codigo = %s"

    params = (codigo,)

    cursor.execute(query, params)

    if cursor.rowcount == 0:
        db.rollback()
        cursor.close()
        db.close
        return jsonify({"Message" : "Ese producto no existe "})
    
    db.commit()
    cursor.close()
    db.close()

    return jsonify({"Message" : f"Producto con codigo {codigo} eliminado"})