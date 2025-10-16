
from flask import Flask, jsonify,request
from flask_cors import CORS
from webApp.connection import get_connection


def create_app():
    app = Flask(__name__)
    from .clientes.mostrar_todo import selectAll
    from .clientes.mostrar_uno import selectOne
    from .clientes.agregar_cliente import addClient
    from .clientes.eliminar_cliente import delete
    from .clientes.actualizar_cliente import update

    app.register_blueprint(selectAll)
    app.register_blueprint(selectOne)
    app.register_blueprint(addClient)
    app.register_blueprint(delete)
    app.register_blueprint(update)

    from .productos.mostrar_productos import showProducts
    from .productos.mostrar_un_producto import showOneProduct
    from .productos.actualizar_producto import updateProduct
    from .productos.agregar_producto import addProduct
    from .productos.borrar_producto import deleteProduct

    app.register_blueprint(showProducts)
    app.register_blueprint(showOneProduct)
    app.register_blueprint(updateProduct)
    app.register_blueprint(addProduct)
    app.register_blueprint(deleteProduct)
    
    
    CORS(app, resources={r"/*": {"origins": "*"}})


    return app
