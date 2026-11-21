// Server (Node/Express) — sinh token và kiểm tra
import crypto from 'node:crypto';

app.use((req, res, next) => {
  if (!req.cookies['XSRF-TOKEN']) {
    res.cookie('XSRF-TOKEN', crypto.randomBytes(32).toString('hex'), {
      httpOnly: false,           // client cần đọc được để gửi lại header
      sameSite: 'lax',
      secure: true,
      path: '/',
    });
  }
  next();
});

app.use('/api', (req, res, next) => {
  const cookie = req.cookies['XSRF-TOKEN'];
  const header = req.get('X-XSRF-TOKEN');
  if (req.method !== 'GET' && (!cookie || cookie !== header)) {
    return res.status(403).json({ error: 'CSRF token mismatch' });
  }
  next();
});
