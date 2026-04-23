import { inngest } from "@/config/inngest";
import connectDB from "@/config/db";
import Product from "@/models/Product";
import User from "@/models/User";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        await connectDB();

        const { userId } = getAuth(request);
        const { address, items } = await request.json();

        if (!userId) {
            return NextResponse.json({
                success: false,
                message: "Unauthorized"
            });
        }

        if (!address || !items || items.length === 0) {
            return NextResponse.json({
                success: false,
                message: "Invalid data"
            });
        }

        // ✅ FIX 1: correct amount calculation
        let amount = 0;
        for (const item of items) {
            const product = await Product.findById(item.product);
            if (!product) continue;
            amount += product.offerPrice * item.quantity;
        }

        // send event
        await inngest.send({
            name: "order/created",
            data: {
                userId,
                address,
                items,
                amount: amount + Math.floor(amount * 0.02),
                date: Date.now()
            }
        });

        // ✅ FIX 2: find user using clerkId (IMPORTANT)
        const user = await User.findOne({ clerkId: userId });

        // ✅ FIX 3: null check
        if (!user) {
            return NextResponse.json({
                success: false,
                message: "User not found"
            });
        }

        // clear cart
        user.cartItems = {};
        await user.save();

        return NextResponse.json({
            success: true,
            message: "Order Placed"
        });

    } catch (error) {
        console.log(error);
        return NextResponse.json({
            success: false,
            message: error.message
        });
    }
}