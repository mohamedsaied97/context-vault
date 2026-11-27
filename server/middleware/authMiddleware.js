const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
  // بنجيب الكارنيه (Token) من الهيدر بتاع الطلب
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // الصيغة بتكون: Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'ممنوع الدخول، لازم تسجل دخول الأول' });
  }

  // بنتأكد إن الكارنيه سليم ومش مزور
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'كارنيه الدخول غير صالح أو انتهت صلاحيته' });
    }
    req.user = user; // بنحفظ بيانات المستخدم (userId) عشان نستخدمها في الخطوة اللي بعدها
    next(); // بنقول للحارس: تمام، عدّيه!
  });
}

module.exports = authenticateToken;