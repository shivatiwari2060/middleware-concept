const express = require("express");
const { asyncHandler, ApiError } = require("../middleware/errorHandler");
const router = express.Router();
const items = [
  { id: 1, name: "Item 1", description: "Description for Item 1" },
  { id: 2, name: "Item 2", description: "Description for Item 2" },
  { id: 3, name: "Item 3", description: "Description for Item 3" },
];
router.get(
  "/items",
  asyncHandler(async (req, res) => {
    res.json({
      success: true,
      data: items,
      message: "Items fetched successfully",
    });
  })
);
router.post(
  "/items",
  asyncHandler(async (req, res) => {
    if (!req.body.name || !req.body.description) {
      throw new ApiError("Name and description are required", 400);
    }
    const newItems = {
      id: items.length + 1,
      name: req.body.name,
      description: req.body.description,
    };
    items.push(newItems);
    res.status(201).json({
      success: true,
      data: newItems,
      message: "Item created successfully",
    });
  })
);
router.delete(
  "/items/:id",
  asyncHandler(async (req, res) => {
    const itemId = parseInt(req.params.id);
    const itemIndex = items.findIndex((item) => item.id === itemId);

    if (itemIndex === -1) {
      throw new ApiError("Item not found", 404);
    }
    items.splice(itemIndex, 1);
    res.json({
      success: true,
      message: "Item deleted successfully",
    });
  })
);

module.exports = router;
