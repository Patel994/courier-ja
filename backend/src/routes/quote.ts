import express, { Request, Response } from 'express';

const router = express.Router();

interface QuoteRequestBody {
  name: string;
  email: string;
  pickupAddress: string;
  deliveryAddress: string;
  details: string;
}

router.post('/', (req: Request<{}, {}, QuoteRequestBody>, res: Response) => {
  const { name, email, pickupAddress, deliveryAddress, details } = req.body;

  console.log('--- New Quote Request ---');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Pickup:', pickupAddress);
  console.log('Delivery:', deliveryAddress);
  console.log('Details:', details);
  console.log('-------------------------');

  if (!name || !email || !pickupAddress || !deliveryAddress) {
    return res.status(400).json({ success: false, message: 'Please fill out all required fields.' });
  }

  // Placeholder for real logic (e.g., save to DB, calculate price)
  setTimeout(() => {
    res.status(200).json({ success: true, message: 'Your quote request has been received! We will contact you shortly.' });
  }, 1000); // Simulate network delay
});

export default router;
