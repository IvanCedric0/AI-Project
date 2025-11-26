import base64
from flask import Flask, request, jsonify
from PIL import Image
import numpy as np
import io
from model import predict

app = Flask(__name__)

@app.route("/predict", methods=["POST"])
def predict_letter():
    try:
        # If the image is sent as form-data
        if "image" in request.files:
            img_bytes = request.files["image"].read()
            img = Image.open(io.BytesIO(img_bytes))
        else:
            # If the image is base64 JSON from frontend
            data = request.get_json()
            img_data = data["image"].split(",")[1]
            img_bytes = base64.b64decode(img_data)
            img = Image.open(io.BytesIO(img_bytes))

        # Convert to grayscale and resize to 28x28
        img = img.convert("L").resize((28, 28))
        img = np.array(img) / 255.0  # normalize

        # Predict
        letter = predict(img)

        return jsonify({"prediction": letter})

    except Exception as e:
        print("Error:", e)
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
