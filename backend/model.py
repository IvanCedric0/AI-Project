import numpy as np

# ---- Simple Dummy Model (you can replace later with your trained one) ----

def sigmoid(x):
    return 1 / (1 + np.exp(-x))

def predict(X):
    """
    X: numpy array of shape (28,28)
    """
    # flatten input
    X = X.reshape(784, 1)

    # Random example weights (same structure as your class project)
    w1 = np.random.rand(40, 784) - 0.5
    b1 = np.random.rand(40, 1) - 0.5
    w2 = np.random.rand(26, 40) - 0.5
    b2 = np.random.rand(26, 1) - 0.5

    # Forward propagation
    Z1 = np.dot(w1, X) + b1
    A1 = np.tanh(Z1)
    Z2 = np.dot(w2, A1) + b2
    A2 = sigmoid(Z2)

    # Predicted index
    idx = np.argmax(A2)

    # Map 0–25 → A–Z
    letters = [chr(i) for i in range(65, 91)]  # ASCII A–Z
    return letters[idx]
