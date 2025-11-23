const express = require("express");
const router = express.Router();
const Dish = require("../models/Dish");

router.get("/", async (req, res) => {
    try {
        const dishes = await Dish.find();
        res.json(dishes);
    } catch (error) {
        res.status(500).json({ message: "Error fetching dishes" });
    }
});

router.patch("/:dishId/toggle", async (req, res) => {
    const { dishId } = req.params;

    try {
        const dish = await Dish.findOne({ dishId });

        if (!dish) {
            return res.status(404).json({ message: "Dish not found" });
        }

        dish.isPublished = !dish.isPublished;
        await dish.save();

        res.json(dish);
    } catch (error) {
        res.status(500).json({ message: "Error toggling dish status" });
    }
});

router.post("/seed", async (req, res) => {
    const data = [
        {
            dishName: "Jeera Rice",
            dishId: "1",
            imageUrl: "https://nosh-assignment.s3.ap-south-1.amazonaws.com/jeera-rice.jpg",
            isPublished: true,
        },
        {
            dishName: "Paneer Tikka",
            dishId: "2",
            imageUrl: "https://nosh-assignment.s3.ap-south-1.amazonaws.com/paneer-tikka.jpg",
            isPublished: true,
        },
        {
            dishName: "Rabdi",
            dishId: "3",
            imageUrl: "https://nosh-assignment.s3.ap-south-1.amazonaws.com/rabdi.jpg",
            isPublished: true,
        },
        {
            dishName: "Chicken Biryani",
            dishId: "4",
            imageUrl: "https://nosh-assignment.s3.ap-south-1.amazonaws.com/chicken-biryani.jpg",
            isPublished: true,
        },
        {
            dishName: "Alfredo Pasta",
            dishId: "5",
            imageUrl: "https://nosh-assignment.s3.ap-south-1.amazonaws.com/alfredo-pasta.jpg",
            isPublished: true,
        },
    ];

    try {
        await Dish.deleteMany({});
        const created = await Dish.insertMany(data);
        res.json({ message: "Database seeded", dishes: created });
    } catch (error) {
        res.status(500).json({ message: "Error seeding data" });
    }
});

module.exports = router;
