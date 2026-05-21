from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)

CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///inventory.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

class Product(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(100), nullable=False)

    price = db.Column(db.Integer, nullable=False)

    quantity = db.Column(db.Integer, nullable=False)

    reorder_level = db.Column(db.Integer, nullable=False)

@app.route('/products', methods=['GET'])
def get_products():

    products = Product.query.all()

    result = []

    for product in products:

        result.append({

            "id": product.id,
            "name": product.name,
            "price": product.price,
            "quantity": product.quantity,
            "reorder_level": product.reorder_level

        })

    return jsonify(result)

@app.route('/products/<int:id>', methods=['GET'])
def get_product(id):

    product = Product.query.get(id)

    if not product:

        return jsonify({
            "message": "Product not found"
        }), 404

    return jsonify({

        "id": product.id,
        "name": product.name,
        "price": product.price,
        "quantity": product.quantity,
        "reorder_level": product.reorder_level

    })


@app.route('/products', methods=['POST'])
def add_product():

    data = request.json

    new_product = Product(

        name=data['name'],
        price=data['price'],
        quantity=data['quantity'],
        reorder_level=data['reorder_level']

    )

    db.session.add(new_product)

    db.session.commit()

    return jsonify({
        "message": "Product Added Successfully"
    })


@app.route('/products/<int:id>', methods=['PUT'])
def update_product(id):

    product = Product.query.get(id)

    if not product:

        return jsonify({
            "message": "Product not found"
        }), 404

    data = request.json

    product.name = data['name']

    product.price = data['price']

    product.quantity = data['quantity']

    product.reorder_level = data['reorder_level']

    db.session.commit()

    return jsonify({
        "message": "Product Updated Successfully"
    })


@app.route('/products/<int:id>', methods=['DELETE'])
def delete_product(id):

    product = Product.query.get(id)

    if not product:

        return jsonify({
            "message": "Product not found"
        }), 404

    db.session.delete(product)

    db.session.commit()

    return jsonify({
        "message": "Product Deleted Successfully"
    })


@app.route('/sale/<int:id>', methods=['PUT'])
def sale_product(id):

    data = request.json

    sold_quantity = data['quantity']

    product = Product.query.get(id)

    if not product:

        return jsonify({
            "message": "Product not found"
        }), 404

    if sold_quantity > product.quantity:

        return jsonify({
            "message": "Not enough stock available"
        }), 400

    product.quantity = product.quantity - sold_quantity

    db.session.commit()

    if product.quantity < product.reorder_level:

        return jsonify({
            "message": "Stock Level is Low!"
        })

    return jsonify({
        "message": "Sale Updated Successfully"
    })


with app.app_context():

    db.create_all()

if __name__ == '__main__':

    app.run(debug=True)