// // routes/mailRoutes.js
// import express from 'express';
// import upload from '../middlewares/uploadMiddleware.js';
// import { handleMailRequest } from '../controllers/mailController.js';

// const router = express.Router();

// router.post('/', upload.single('cv'), handleMailRequest);


// export default router;


import express from 'express';
import multer from 'multer';
import { handleMailRequest, handleMailPreview } from '../controllers/mailController.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/send', upload.single('cv'), handleMailRequest);
router.post('/preview', handleMailPreview);

export default router;
