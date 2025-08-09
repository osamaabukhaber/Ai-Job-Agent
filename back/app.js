// // app.js
// import express from 'express';
// import dotenv from 'dotenv';
// import cors from 'cors';
// import multer from 'multer';
// import mailRoutes from './routes/mailRoutes.js';
// import { handleMailPreview } from './controllers/mailController.js';

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 5000;

// app.use(cors());
// app.use(express.json());

// const upload = multer(); // لا نحتاج لتخزين الملف هنا، فقط لقراءة req.body

// // 🟢 استخدم multer لقراءة البيانات المرسلة بـ FormData
// app.post("/api/send/preview", upload.single('cv'),handleMailPreview);

// app.use('/api/send', mailRoutes);

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import mailRoutes from './routes/mailRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api', mailRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('Mail Service API is running...');
});

// Error handler (اختياري لعرض الخطأ بشكل أفضل)
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
