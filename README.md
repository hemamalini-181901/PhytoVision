# PhytoVision

**PhytoVision** is an AI-powered plant disease detection platform designed to help identify plant diseases through leaf image analysis. Using Machine Learning and Computer Vision, the system predicts possible plant diseases and provides useful treatment recommendations, preventive measures, and pesticide guidance.

## 🚀 Live Demo

- **Netlify:** https://phytovision-ml.netlify.app/
- **GitHub Pages:** https://hemamalini-181901.github.io/PhytoVision/

## 🧠 Machine Learning Model

PhytoVision uses a custom-trained image classification model created using **Google Teachable Machine**.

### Model Training Details

The model was trained using five tomato leaf categories:

| Class | Training Images |
|---|---:|
| Tomato Healthy | 100 |
| Tomato Early Blight | 100 |
| Tomato Late Blight | 100 |
| Tomato Leaf Mold | 100 |
| Tomato Bacterial Spot | 100 |
| **Total** | **500** |

### Training Tools and Technologies

- **Google Teachable Machine:** Used to create, train, and export the image classification model.
- **Training Dataset:** 500 tomato leaf images distributed across five classes.
- **Model Type:** Image Classification.
- **TensorFlow.js:** Used to execute machine learning predictions in the browser.
- **Teachable Machine Image Library:** Used to load the exported model and perform image predictions.

### Model Testing

The model can be tested by providing tomato leaf images and checking its predicted class and confidence score.

Testing workflow:
1. Load the trained model.
2. Upload or preview a tomato leaf image.
3. Run image prediction using the model.
4. Observe the predicted disease category.
5. Check the confidence score and compare the prediction with the actual image category.

**Note:** The training image count is confirmed. A separate held-out test dataset, train/test split, and measured test accuracy have not been documented, so no test accuracy is claimed.

## ✨ Key Features

- 🍃 Upload tomato leaf images.
- 🤖 AI-powered plant disease classification.
- 📊 Prediction confidence score.
- 🌿 Disease-specific treatment recommendations.
- 💊 Suggested remedies and pesticide guidance.
- 🛡️ Preventive measures and plant-care suggestions.
- 🔄 Option to analyze another leaf.
- 🌐 Browser-based machine learning inference.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Google Teachable Machine | Model training |
| TensorFlow.js | Browser-based ML inference |
| Teachable Machine Image Library | Model loading and prediction |
| Netlify | Website deployment |
| GitHub Pages | Website hosting |
| Git & GitHub | Version control and project management |

## ⚙️ How It Works

1. The user uploads a tomato leaf image.
2. JavaScript loads the trained Teachable Machine model.
3. TensorFlow.js processes the image in the browser.
4. The model predicts the most likely disease category.
5. The website displays the predicted disease and confidence score.
6. Relevant plant-care recommendations are presented.

## 📂 Project Structure

```text
PhytoVision/
│
├── index.html
├── style.css
├── script.js
├── assets/
│   └── logo.png
│
└── README.md
```

## 🔮 Future Enhancements

- Support for additional crop varieties.
- Expand the disease classification dataset.
- Improve model generalization using more diverse images.
- Add multilingual support for farmers.
- Integrate real-time plant disease monitoring.
- Provide location-specific agricultural recommendations.

## ⚠️ Disclaimer

PhytoVision provides AI-assisted predictions for educational and informational purposes. AI predictions should not replace professional agricultural diagnosis. Always verify a disease before applying pesticides and follow local agricultural guidelines.

## 👩‍💻 Developer

**Hemamalini N.**

B.E. Computer Science and Engineering (IoT)

GitHub: https://github.com/hemamalini-181901

---

⭐ If you find this project useful, consider giving the repository a star!

**PhytoVision – Growing a Healthier Tomorrow with Artificial Intelligence.** 🌱
