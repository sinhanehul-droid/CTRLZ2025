import pandas as pd
import io
import joblib
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, ConfusionMatrixDisplay

def train_and_visualize_model():
    """
    This function now also generates and displays visual results:
    1. A Confusion Matrix to show model performance.
    2. A Feature Importance plot to show what the model learned.
    """

    # --- Step 1: Manually Curated Sample Dataset ---
    csv_data = """Condition,Itching_Severity,Painful,Has_Scale,Scale_Type,Has_Comedones,Lesion_Type,Location_Face,Location_Trunk,Location_Extremities,Location_Folds
Acne Vulgaris,1,1,0,None,1,Pustule,1,1,0,0
Psoriasis,2,1,1,Silvery-white,0,Plaque,0,1,1,0
Rosacea,1,0,0,None,0,Pustule,1,0,0,0
Tinea Versicolor,1,0,1,Fine,0,Patch,0,1,1,0
Scabies,3,0,0,None,0,Burrow,0,1,1,1
Atopic Dermatitis,3,0,1,Fine,0,Patch,1,1,1,1
Lichen Planus,3,0,0,None,0,Papule,0,0,1,0
Molluscum Contagiosum,1,0,0,None,0,Umbilicated Papule,1,1,1,0
Pityriasis Rosea,2,0,1,Fine,0,Patch,1,1,0,0
Seborrheic Dermatitis,2,0,1,Greasy,0,Patch,1,1,0,1
Nummular Dermatitis,3,0,1,Fine,0,Plaque,0,0,1,0
Keloids,1,1,0,None,0,Scar,0,1,0,1
Folliculitis,1,0,0,None,0,Pustule,1,1,1,0
Vitiligo,0,0,0,None,0,Patch,1,1,1,0
Shingles,2,1,0,None,0,Blister,0,1,0,0
Melasma,0,0,0,None,0,Patch,1,0,0,0
"""
    df = pd.read_csv(io.StringIO(csv_data))

    # --- Step 2: Feature Engineering ---
    features = df.drop('Condition', axis=1)
    target = df['Condition']
    features_encoded = pd.get_dummies(features, columns=['Scale_Type', 'Lesion_Type'], drop_first=True)

    # --- Step 3: Split Data ---
    X_train, X_test, y_train, y_test = train_test_split(
        features_encoded, target, test_size=0.3, random_state=42
    )

    # --- Step 4: Train the Model ---
    print("⏳ Training the classification model...")
    model = RandomForestClassifier(n_estimators=100, random_state=42, class_weight='balanced')
    model.fit(X_train, y_train)
    print("✅ Model training complete.")

    # --- Step 5: Evaluate the Model (Text Report) ---
    predictions = model.predict(X_test)
    print("\n📊 Model Performance Report (on test data):")
    print(classification_report(y_test, predictions, zero_division=0))

    # --- Step 6: VISUALIZE RESULTS ---
    print("\n🖼️ Generating visual plots...")

    # Visual 1: Confusion Matrix
    fig, ax = plt.subplots(figsize=(10, 10))
    ConfusionMatrixDisplay.from_predictions(y_test, predictions, ax=ax)
    ax.tick_params(axis='x', rotation=90)
    plt.title("Confusion Matrix: Actual vs. Predicted")
    plt.tight_layout()
    plt.show()

    # Visual 2: Feature Importance
    importances = model.feature_importances_
    feature_names = features_encoded.columns
    feature_importance_df = pd.DataFrame({'feature': feature_names, 'importance': importances})
    feature_importance_df = feature_importance_df.sort_values('importance', ascending=False)

    plt.figure(figsize=(10, 8))
    sns.barplot(x='importance', y='feature', data=feature_importance_df)
    plt.title("Feature Importance")
    plt.xlabel("Importance Score")
    plt.ylabel("Feature (Symptom)")
    plt.tight_layout()
    plt.show()

    print("\n✅ Visualizations complete.")
    
if __name__ == '__main__':
    train_and_visualize_model()