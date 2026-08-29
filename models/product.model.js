import { Timestamp } from "mongodb";
import mongoose from "mongoose";

const ProductSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Give a name to the product']
        },
        quantity: {
            type: Number,
            requred: true,
            default: 0
        },
        price: {
            type: Number,
            requred: true,
            default: 0
        },
        img: {
            type: String,
            requred: false
        }
    },
    {
        timestamps: true
    }
);

const Product = mongoose.model("Product" , ProductSchema);

export default Product;