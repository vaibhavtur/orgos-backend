
const express = require("express");
const path = require("path");
const setupSwagger = require("./swagger");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ======================================================
// DATABASE
// ======================================================

require("./config/db");

const { ensureSpinTables } = require("./config/spinInit");

ensureSpinTables();

// ======================================================
// CORS - GITHUB PAGES + LOCAL DEVELOPMENT
// ======================================================

const allowedOrigins = [
    "https://vaibhavtur.github.io/orgos-vendors/",
    "https://vaibhavtur.github.io/orgos-admin/",
    "https://vaibhavtur.github.io/orgos-user/",

];

app.use(
    cors({
        origin: (origin, callback) => {
            // Allow requests without an Origin header
            // such as Postman or server-to-server requests.
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(
                new Error("Not allowed by CORS")
            );
        }
    })
);

// ======================================================
// MIDDLEWARE
// ======================================================

app.use(express.json());

app.use(
    express.urlencoded({
        extended: true
    })
);

// ======================================================
// STATIC FILES - SERVE UPLOADS
// ======================================================

app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// ======================================================
// ROUTES
// ======================================================

const authRoutes = require("./routes/authRoutes");
const vendorRoutes = require("./routes/vendorRoutes");
const adminRoutes = require("./routes/adminRoutes");
const productRoutes = require("./routes/productRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const earningRoutes = require("./routes/earningRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const returnRoutes = require("./routes/returnRoutes");
const couponRoutes = require("./routes/couponRoutes");
const auxiliaryRoutes = require("./routes/auxiliaryRoutes");
const heatmapRoutes = require("./routes/heatmapRoutes");
const chatbotRoutes = require("./routes/chatbotRoutes");
const blogRoutes = require("./routes/blogRoutes");

// ======================================================
// API ROUTES
// ======================================================

app.use("/api/auth", authRoutes);
app.use("/api/vendor", vendorRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/earnings", earningRoutes);
app.use("/api/returns", returnRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/coupons", couponRoutes);
app.use("/api/auxiliary", auxiliaryRoutes);
app.use("/api/admin/heatmap", heatmapRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/blogs", blogRoutes);

// ======================================================
// SWAGGER
// ======================================================

setupSwagger(app);

// ======================================================
// HEALTH CHECK
// ======================================================

app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ORGOS Backend is healthy",
        database: "Check database connection separately"
    });
});

// ======================================================
// ROOT
// ======================================================

app.get("/", (req, res) => {
    res.send("ORGOS Backend Running Successfully!");
});

// ======================================================
// SERVER
// ======================================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`ORGOS Backend Running on Port ${PORT}`);
});
