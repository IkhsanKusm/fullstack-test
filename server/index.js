import express from 'express';
import cors from 'cors';
import midtransClient from 'midtrans-client';

const app = express();
app.use(cors()); 
app.use(express.json());

// Konfigurasi Midtrans
let snap = new midtransClient.Snap({
    isProduction: false,
    serverKey: 'SB-Mid-server-webc8zW-4yfTtfzpRTNXJI8Y',
    clientKey: 'SB-Mid-client-keghuFup8r_gHuy1',
});

// Endpoint Create Transaction
app.post('/api/payment/create-transaction', async (req, res) => {
    try {
        const { order_id, gross_amount, customer_details } = req.body;

        let parameter = {
            "transaction_details": {
                "order_id": order_id,
                "gross_amount": gross_amount
            },
            "customer_details": customer_details,
            "callbacks": {
                "finish": "http://localhost:5173/admin"
            }
        };

        const transaction = await snap.createTransaction(parameter);
        console.log("Token berhasil dibuat:", transaction.token);
        res.json({ token: transaction.token });

    } catch (e) {
        console.error("Error Midtrans:", e.message);
        res.status(500).json({ error: e.message });
    }
});

app.listen(3000, () => {
    console.log('✅ Backend Server BERJALAN di http://localhost:3000');
});