export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { name, email } = req.body || {};
  if (!name || !email) return res.status(400).json({ error: 'Missing fields' });
  console.log('New registration', req.body);
  return res.status(200).json({ ok: true, message: 'Registration received' });
}
