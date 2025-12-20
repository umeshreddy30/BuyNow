import razorpay
from app.core.config import settings

client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))

def create_razorpay_order(amount_in_rupees: float):
    data = {
        "amount": int(amount_in_rupees * 100),  # Amount in paise
        "currency": "INR",
        "payment_capture": 1  # Auto capture
    }
    return client.order.create(data=data)

def verify_payment_signature(payment_id, order_id, signature):
    try:
        client.utility.verify_payment_signature({
            'razorpay_order_id': order_id,
            'razorpay_payment_id': payment_id,
            'razorpay_signature': signature
        })
        return True
    except:
        return False