import express from "express";

const router = express.Router();

router.post("/", (req, res) => {

  res.json({

    confidence: 92,
    bodyType: "Excellent Match",
    occasion: "Party Wear",
    colorMatch: "Pastel colors suit your skin tone.",
    recommendation: "Highly Recommended",

    suggestions: [
      "White Sneakers",
      "Silver Handbag",
      "Minimal Watch"
    ],

    outfits: [
      {
        name: "White Sneakers",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
      },
      {
        name: "Silver Handbag",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400"
      },
      {
        name: "Classic Watch",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
      }
    ]

  });

});

export default router;