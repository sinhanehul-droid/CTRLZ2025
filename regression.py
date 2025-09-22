import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

# Step 1: Generate sample data that looks like the image
# We create 100 data points with a clear linear trend plus some random "noise".
np.random.seed(42) # Use a seed for reproducible results
X = 10 * np.random.rand(100, 1)
y = 2 + 1.5 * X.flatten() + 2.5 * np.random.randn(100)

# Step 2: Create and train the Linear Regression model
# The model will learn the best-fit line for our sample data.
model = LinearRegression()
model.fit(X, y)

# Step 3: Get the model's predictions
# These predictions will form the straight red line on our plot.
y_pred = model.predict(X)

# Step 4: Plot the results
plt.figure(figsize=(8, 6))

# Plot the original data points as a scatter plot
plt.scatter(X, y, label='Data')

# Plot the linear regression line
plt.plot(X, y_pred, color='red', linewidth=3, label='Linear Regression')

# Add labels and a title for clarity
plt.xlabel("X Value")
plt.ylabel("Y Value")
plt.title("Linear Regression Model")
plt.legend()

# Display the plot
plt.show()