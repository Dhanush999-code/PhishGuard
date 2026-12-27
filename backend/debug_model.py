import joblib
import pandas as pd

from scipy.io import arff
from sklearn.metrics import balanced_accuracy_score

# Load URL model
model = joblib.load("../models/url_only_model.joblib")

metrics = joblib.load("../models/url_only_metrics.joblib")

# Load dataset
data, metadata = arff.loadarff(
    "../dataset/Training Dataset.arff"
)

df = pd.DataFrame(data)
df = df.apply(pd.to_numeric)

X = df[metrics["feature_names"]]

# Original dataset: -1 means phishing
actual_phishing = df["Result"] == -1

print("Model classes:", model.classes_)

# Check both feature encoding possibilities
for encoding, X_input in [
    ("Original UCI encoding", X),
    ("Reversed encoding", -X)
]:

    predictions = model.predict(X_input)

    print("\nEncoding:", encoding)

    for label in model.classes_:

        predicted_phishing = predictions == label

        score = balanced_accuracy_score(
            actual_phishing,
            predicted_phishing
        )

        print(
            f"If class {label} means phishing: "
            f"{score * 100:.2f}% agreement"
        )