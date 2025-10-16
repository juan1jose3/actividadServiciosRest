from flask import Blueprint,jsonify
from ..connection import get_connection
selectOne = Blueprint("selectOne",__name__)

@selectOne.route("/clientes/<int:codigo>" , methods=["GET"])
def leer_cliente(codigo):
    try:
        db = get_connection()
        cursor = db.cursor(dictionary=True)
        query = "SELECT * FROM cliente WHERE codigo = %s"; # this is the placeholder
        data = (codigo,) 
        cursor.execute(query,data) # the argument must be a tuple so don't forget to get that , 
        cliente = cursor.fetchall()
        if not cliente:
            return jsonify({"Message": "El cliente no existe"})
        cursor.close()
        db.close()
        return jsonify({"cliente":cliente})
    except:
        return jsonify({"Message":"Ocurrio un error"})
