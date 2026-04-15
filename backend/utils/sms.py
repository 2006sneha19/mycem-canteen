from twilio.rest import Client
import os
from dotenv import load_dotenv

load_dotenv()

print("TWILIO SID:", os.getenv("TWILIO_SID"))
print("TWILIO AUTH:", os.getenv("TWILIO_AUTH"))
print("TWILIO PHONE:", os.getenv("TWILIO_PHONE"))

client = Client(
    os.getenv("TWILIO_SID"),
    os.getenv("TWILIO_AUTH")
)

def send_sms(to: str, message: str):
    try:
        client.messages.create(
            body=message,
            from_=os.getenv("TWILIO_PHONE"),
            to=to
        )
        print("SMS sent")
    except Exception as e:
        print("SMS error:", e)