const express = require('express');
const Stripe = require('stripe');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// CORS - allow all (simple way)
app.use(cors());
app.use(express.json());

// 🔴 KEY ENVIRONMENT VARIABLE SE LEGA (safe)
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

app.get('/', (req, res) => {
    res.json({ message: 'Backend is running!' });
});

app.post('/api/create-payment-intent', async (req, res) => {
    try {
        const { amount, currency } = req.body;
        
        console.log("Received request:", { amount, currency });
        
        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: currency,
            automatic_payment_methods: { enabled: true }
        });
        
        res.json({ 
            success: true, 
            clientSecret: paymentIntent.client_secret 
        });
    } catch (error) {
        console.error("Stripe error:", error.message);
        res.status(400).json({ 
            success: false, 
            error: error.message 
        });
    }
});

app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});