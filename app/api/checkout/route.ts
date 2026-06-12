import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { user, order, total, authUserId } = body;

        // Insert the order into Supabase
        const { data, error } = await supabase
            .from('orders')
            .insert([
                {
                    user_id: authUserId, // You'll need to pass this from the frontend
                    customer_name: user.name,
                    delivery_address: user.address,
                    pickup_date: user.date,
                    total_amount: total,
                    items: order, // Saves the cart array as JSONB
                }
            ])
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json(
            { message: "Order processed successfully!", orderId: data.id },
            { status: 200 }
        );

    } catch (error: any) {
        console.error("Checkout error:", error);
        return NextResponse.json(
            { error: error.message || "Failed to process order" },
            { status: 500 }
        );
    }
}