import connectDB from '@/config/db'
import ensureDemoProducts from '@/lib/ensureDemoProducts'
import Product from '@/models/Product'
import { NextResponse } from 'next/server'

export async function GET(request) {
    try {

        await connectDB()
        await ensureDemoProducts()

        const products = await Product.find({})
        return NextResponse.json({ success:true, products })

    } catch (error) {
        return NextResponse.json({ success: false, message: error.message })
    }
}