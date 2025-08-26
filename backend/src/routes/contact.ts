import { Router, Request, Response } from 'express';

const router = Router();

// POST /api/contact
router.post('/', (req: Request, res: Response) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields (name, email, message) are required.' });
  }

  // In a real implementation, you might:
  // - Send an email
  // - Store the message in a database
  // For now, we simply log and return a success response.
  console.log('Contact message received:', {
    name,
    email,
    message,
    receivedAt: new Date().toISOString(),
  });

  return res.status(200).json({
    message: 'Thanks, we received your message and will be in touch shortly.',
  });
});

export default router;
