from flask import Blueprint, jsonify
from ..connection import get_connection

delete = Blueprint("delete", __name__)

@delete.route("/clientes/<int:codigo>", methods=["DELETE"])
def del_cliente(codigo):
    db = get_connection()
    cursor = db.cursor()
    query = "DELETE FROM cliente WHERE codigo = %s"
    data = (codigo,)
    cursor.execute(query,data)

    if cursor.rowcount == 0: # rowcount specifies the number of rows affected by the last query :)
        db.rollback()
        cursor.close()
        db.close()
        return jsonify({"Message":"Cliente no existe"})
    db.commit()
    cursor.close()
    db.close()
    return jsonify({"Message":"Cliente eliminado correctamente"})
