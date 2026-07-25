# 👗 StyleSure AI – Your Personal Fashion Confidence Assistant

> **Myntra WeForShe Hackathon 2026 Submission**

StyleSure AI is an AI-powered fashion assistant designed to transform the online shopping experience by helping users visualize outfits before purchasing. Our platform combines Virtual Try-On, AI-powered fashion analysis, confidence scoring, and personalized recommendations to reduce purchase hesitation and improve customer confidence.

---

# 📌 Problem Statement

Online shoppers often hesitate to purchase clothing because they cannot determine:

- Whether an outfit suits their body type.
- Whether the color matches their skin tone.
- Whether the outfit is appropriate for a particular occasion.
- How the outfit will actually look on them.

This uncertainty leads to:

- High cart abandonment
- High product return rates
- Reduced customer confidence
- Poor shopping experience

---

# 💡 Our Solution

StyleSure AI provides an intelligent fashion assistant that allows users to:

- Browse fashion products
- Upload a selfie
- Receive AI-powered fashion analysis
- Get a Style Confidence Score
- View personalized recommendations
- Experience Virtual Try-On
- Shop with confidence

Our solution helps customers make informed purchasing decisions while reducing fashion returns for Myntra.

---

# 🚀 MVP Features

✅ Fashion Product Browsing

✅ Product Details Page

✅ Upload Selfie

✅ AI Analysis

- Confidence Score
- Body Type Matching
- Occasion Recommendation
- Color Matching
- Personalized Suggestions

✅ Recommended Accessories

✅ Virtual Try-On Workflow (Prototype)

---

# 👗 Virtual Try-On

## MVP Implementation

The current MVP demonstrates the complete Virtual Try-On workflow.

Workflow:

```
Home
   ↓
Select Product
   ↓
Upload Selfie
   ↓
AI Analysis
   ↓
Confidence Score
   ↓
Virtual Try-On Preview
```

The MVP currently uses an **overlay-based visualization** to demonstrate the try-on concept and the complete end-to-end workflow.

This allows users to understand how the final experience will function while keeping the application lightweight and suitable for rapid prototyping.

---

## Complete Project Vision

The final version will integrate a real AI-powered Virtual Try-On engine.

Instead of an overlay, the AI will generate a **new realistic image** where the original user is wearing the selected outfit.

Complete AI Workflow:

```
User Selfie
        +
Selected Outfit
        ↓
OpenCV + MediaPipe
(Image Processing)
        ↓
Fine-Tuned IDM-VTON Model
        ↓
AI Generated Try-On Image
        ↓
Gemini AI Styling Assistant
        ↓
Final Virtual Try-On Result
```

The generated image will preserve:

- User's face
- Body posture
- Garment fitting
- Fabric appearance
- Clothing alignment

providing a realistic virtual shopping experience.

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

---

## Backend

- Node.js
- Express.js
- REST APIs
- Multer

---

## Database

- MongoDB Atlas

---

## Cloud Storage

- Cloudinary

---

## AI & Machine Learning

### Virtual Try-On

- IDM-VTON

### AI Recommendation

- Gemini API

### Computer Vision

- OpenCV
- MediaPipe

### AI Development

- Python
- PyTorch
- Hugging Face Transformers

### AI Model Training

- DeepFashion Dataset
- Fine-Tuning
- CUDA GPU
- TensorBoard

---

# 🏗 Technical Architecture

```
                    FRONTEND
 React.js | Vite | Tailwind CSS | React Router

                        │
                        ▼

                    BACKEND
 Node.js | Express.js | REST APIs | Multer

        ┌─────────────┬─────────────┬─────────────┐
        │             │             │
        ▼             ▼             ▼

    AI MODEL      DATABASE     CLOUD STORAGE

    IDM-VTON      MongoDB      Cloudinary
    OpenCV        Atlas
    MediaPipe
    Gemini API
    PyTorch
    Model Fine-Tuning
```

---

# 📂 Project Structure

```
StyleSure-AI

│

├── frontend
│   ├── src
│   ├── public
│   ├── components
│   ├── pages
│   ├── services
│   └── assets
│
├── backend
│   ├── routes
│   ├── uploads
│   ├── middleware
│   └── server.js
│
├── README.md
└── .gitignore
```

---

# ⚙ Installation

## Clone Repository

```bash
git clone https://github.com/JyothikaChirra/StyleSure-AI.git
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Backend

```bash
cd backend
npm install
npm start
```

---

# 🎥 MVP Workflow

1. User browses fashion products.

2. User selects an outfit.

3. User uploads a selfie.

4. AI analyzes the image.

5. AI generates:

- Confidence Score
- Body Type Match
- Occasion Recommendation
- Personalized Suggestions

6. Virtual Try-On preview is displayed.

---

# 🎯 Expected Impact

Our solution aims to:

- Improve shopping confidence
- Reduce fashion returns
- Increase customer satisfaction
- Improve personalized shopping
- Encourage confident purchasing decisions
- Enhance Myntra's AI-powered shopping experience

---

# 🌟 Future Enhancements

- Real AI-powered Virtual Try-On using IDM-VTON
- Fine-Tune AI model on DeepFashion Dataset
- Automatic Body Segmentation
- Background Removal
- Skin Tone Detection
- Body Shape Analysis
- Personalized AI Stylist
- Occasion-Based Outfit Recommendation
- Size Recommendation
- AR Camera Try-On
- Voice-Based Fashion Assistant
- Wishlist
- User Authentication
- Purchase History
- AI Wardrobe Assistant

---

# 👩‍💻 Team

**Project Name:** StyleSure AI

**Hackathon:** Myntra WeForShe Hackathon 2026

**Institution:** SR University

---

# 📌 Current MVP Status

✔ Working Frontend

✔ Product Browsing

✔ Upload Selfie

✔ AI Analysis Workflow

✔ Confidence Score

✔ Personalized Recommendations

✔ Virtual Try-On Prototype

---

# 📖 Note

This repository contains the **Minimum Viable Product (MVP)** developed for the Myntra WeForShe Hackathon.

The current MVP demonstrates the complete workflow of StyleSure AI.

The Virtual Try-On is currently represented through a prototype visualization to validate the user journey.

In the complete implementation, we will integrate a **fine-tuned IDM-VTON AI model** capable of generating realistic images where users appear to wear the selected outfit while preserving their identity, pose, and garment details.

---

# ❤️ Acknowledgement

We sincerely thank the **Myntra WeForShe Hackathon** team for providing an opportunity to innovate in AI-powered fashion technology.

Our vision is to make online fashion shopping smarter, more personalized, and more confident through advanced Artificial Intelligence and Virtual Try-On technology.
