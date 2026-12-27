import joblib
import os
import pandas as pd
from typing import Dict, Any


class ModelHandler:

    def __init__(self):

        self.models_dir = os.path.abspath(
            os.path.join(os.path.dirname(__file__), "..", "models")
        )

        self.main_model_path = os.path.join(
            self.models_dir, "phishing_model.pkl"
        )

        self.url_only_model_path = os.path.join(
            self.models_dir, "url_only_model.joblib"
        )

        self.url_only_metrics_path = os.path.join(
            self.models_dir, "url_only_metrics.joblib"
        )

        # Initialize variables
        self.main_pipeline = None
        self.main_model = None
        self.imputer = None
        self.imputer_stats = None
        self.feature_names = []

        self.url_only_model = None
        self.url_only_metrics = {}
        self.url_features = []

        # Load original 30-feature model
        try:
            self.main_pipeline = joblib.load(
                self.main_model_path
            )

            self.main_model = self.main_pipeline.named_steps["model"]

            self.feature_names = list(
                self.main_pipeline.feature_names_in_
            )

            self.imputer = self.main_pipeline.named_steps["imputer"]
            self.imputer_stats = self.imputer.statistics_

            print(
                f"Main model loaded. Features: {len(self.feature_names)}"
            )

            print("Main model classes:", self.main_pipeline.classes_)

        except Exception as e:
            print(f"Error loading main model: {e}")

            self.main_pipeline = None
            self.main_model = None

        # Load URL-only model
        try:
            self.url_only_model = joblib.load(
                self.url_only_model_path
            )

            self.url_only_metrics = joblib.load(
                self.url_only_metrics_path
            )

            self.url_features = self.url_only_metrics["feature_names"]

            print(
                f"URL-only model loaded. Features: {len(self.url_features)}"
            )

            print("URL model classes:", self.url_only_model.classes_)
            print("URL model metrics:", self.url_only_metrics)

        except Exception as e:
            print(f"Error loading URL-only model: {e}")

            self.url_only_model = None

    # ==========================================
    # FULL FEATURE PREDICTION
    # ==========================================

    def predict_full(
        self,
        features_dict: Dict[str, int]
    ) -> Dict[str, Any]:

        if self.main_pipeline is None:
            return {"error": "Main model not loaded"}

        # Check that all required features are available
        missing_features = [
            name for name in self.feature_names
            if name not in features_dict
        ]

        if missing_features:
            return {
                "error": "Missing required features",
                "missing_features": missing_features
            }

        # Arrange features in the correct order
        input_data = [
            features_dict[name]
            for name in self.feature_names
        ]

        df_input = pd.DataFrame(
            [input_data],
            columns=self.feature_names
        )

        # Class 0 = Legitimate
        # Class 1 = Phishing

        probas = self.main_pipeline.predict_proba(df_input)[0]

        classes = list(self.main_pipeline.classes_)

        p_phishing = float(probas[classes.index(1)])

        prediction = (
            "Phishing"
            if p_phishing >= 0.5
            else "Legitimate"
        )

        return {
            "prediction": prediction,
            "probability": p_phishing,
            "status": self._get_status(p_phishing)
        }

    # ==========================================
    # URL-ONLY PREDICTION
    # ==========================================

    def predict_url_only(
        self,
        features_dict: Dict[str, int]
    ) -> Dict[str, Any]:

        if self.url_only_model is None:
            return {"error": "URL-only model not loaded"}

        missing_features = [
            name for name in self.url_features
            if name not in features_dict
        ]

        if missing_features:
            return {
                "error": "Missing URL features",
                "missing_features": missing_features
            }

        input_data = [
            features_dict[name]
            for name in self.url_features
        ]

        df_input = pd.DataFrame(
            [input_data],
            columns=self.url_features
        )

        probas = self.url_only_model.predict_proba(df_input)[0]

        classes = list(self.url_only_model.classes_)

        # Assumed URL-only training mapping:
        # 0 = Legitimate, 1 = Phishing

        if set(classes) != {0, 1}:
            return {
                "error": "Unexpected URL model classes. Verify training labels."
            }

        p_phishing = float(probas[classes.index(0)])

        prediction = (
            "Phishing"
            if p_phishing >= 0.5
            else "Legitimate"
        )

        return {
            "prediction": prediction,
            "probability": p_phishing,
            "status": self._get_status(p_phishing)
        }

    # ==========================================
    # PREDICTION STATUS
    # ==========================================

    def _get_status(self, p_phishing: float) -> str:

        if p_phishing > 0.7:
            return "likely phishing"

        elif p_phishing < 0.3:
            return "likely legitimate"

        else:
            return "inconclusive"

    # ==========================================
    # FEATURE IMPORTANCE
    # ==========================================

    def get_feature_importances(self) -> Dict[str, float]:

        if self.main_model is None:
            return {}

        importances = self.main_model.feature_importances_

        return dict(
            zip(self.feature_names, importances.tolist())
        )

    # ==========================================
    # MODEL INFORMATION
    # ==========================================

    def get_model_info(
        self,
        url_only: bool = False
    ) -> Dict[str, Any]:

        if url_only:

            if not self.url_only_metrics:
                return {}

            return {
                "name": "PhishGuard URL-Only Screener",
                "version": "1.0.0",
                "accuracy": self.url_only_metrics["accuracy"],
                "precision": self.url_only_metrics["precision"],
                "recall": self.url_only_metrics["recall"],
                "f1": self.url_only_metrics["f1"],
                "features": self.url_features,
                "label_mapping": {
                    "0": "Phishing",
                    "1": "Legitimate"
                },
                "is_url_only": True
            }

        return {
            "name": "PhishGuard RF-Full",
            "version": "1.0.0",
            "accuracy": 0.9523,
            "precision": 0.9672,
            "recall": 0.9381,
            "f1": 0.9525,
            "features": self.feature_names,
            "label_mapping": {
                "0": "Legitimate",
                "1": "Phishing"
            },
            "is_url_only": False
        }