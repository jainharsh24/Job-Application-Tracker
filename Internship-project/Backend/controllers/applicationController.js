import Application from "../models/Application.js";
import mongoose from "mongoose";

const allowedFields = [
    "company", "role", "location",
    "applicationDate", "status", "jobLink", "notes"
];

const getApplicationData = (body) => {
    return Object.fromEntries(
        Object.entries(body).filter(([key]) =>
            allowedFields.includes(key)
        )
    );
};

// Create application
export const createApplication = async (req, res) => {
    try {
        const application = await Application.create({
            ...getApplicationData(req.body),
            userId: req.user._id
        });

        res.status(201).json(application);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all applications + search + filter
export const getApplications = async (req, res) => {
    try {
        const { search, status } = req.query;

        const filter = { userId: req.user._id };

        if (status) {
            filter.status = status;
        }

        if (typeof search === "string" && search.trim()) {
            const safeSearch = search.replace(
                /[.*+?^${}()|[\]\\]/g, "\\$&"
            );

            filter.$or = [
                { company: { $regex: safeSearch, $options: "i" } },
                { role: { $regex: safeSearch, $options: "i" } },
                { location: { $regex: safeSearch, $options: "i" } }
            ];
        }

        const applications = await Application.find(filter)
            .sort({ applicationDate: -1 });

        res.status(200).json(applications);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch applications"
        });
    }
};

// Get single application
export const getApplicationById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOne({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json(application);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch application"
        });
    }
};

// Update application
export const updateApplication = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user._id
            },
            { $set: getApplicationData(req.body) },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json(application);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete application
export const deleteApplication = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete application"
        });
    }
};

// Dashboard statistics
export const getDashboardStats = async (req, res) => {
    try {
        const results = await Application.aggregate([
            {
                $match: { userId: req.user._id }
            },
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        const stats = {
            total: 0,
            Applied: 0,
            Interview: 0,
            Rejected: 0,
            Selected: 0
        };

        results.forEach(item => {
            stats[item._id] = item.count;
            stats.total += item.count;
        });

        res.status(200).json(stats);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch dashboard statistics"
        });
    }
};