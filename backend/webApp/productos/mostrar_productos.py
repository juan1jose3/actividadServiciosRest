from flask import Blueprint,jsonify
from ..connection import get_connection 

showProducts = Blueprint("showProducts",__name__)

@showProducts.route("/productos",methods=["GET"])
def listar_productos():
    db = get_connection()
    cursor = db.cursor(dictionary=True)
    query = "SELECT * FROM producto"
    cursor.execute(query)
    data = cursor.fetchall()

    cursor.close()
    db.close()

    return jsonify({"Productos":data})
