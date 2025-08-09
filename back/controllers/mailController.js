import { generateCoverLetter } from '../utils/generateCoverLetter.js';
import { sendMail } from '../utils/sendMail.js';

// دالة مساعدة لإنتاج الـ preview
const generateMailPreview = (jobDescription) => {
  if (!jobDescription) {
    return { success: false, message: "Job description is required." };
  }

  const emailRegex = /[\w.-]+@[\w.-]+\.\w+/g;
  const matches = jobDescription.match(emailRegex);

  if (matches && matches.length > 0) {
    const generatedMessage = `Dear Hiring Manager,\n\nI am excited to apply based on the job description: "${jobDescription}".\n\nBest regards,\n[Your Name]`;
    return { success: true, email: matches[0], message: generatedMessage };
  } else {
    return { success: false, message: "No email found in job description." };
  }
};

// ========== إرسال الإيميل ========== //
export const handleMailRequest = async (req, res) => {
  try {
    const { jobDescription, toEmail } = req.body;
    const cvPath = req.file.path;

    if (!toEmail) {
      return res.status(400).json({ success: false, message: "Recipient email (toEmail) is required." });
    }

    const coverLetter = await generateCoverLetter(jobDescription);

    const titleMatch = jobDescription.match(/(?:(?:position|role|job)\s*[:\-]?\s*)(.*)/i);
    const extractedTitle = titleMatch ? titleMatch[1].trim() : 'the Position';
    const subject = `Application for ${extractedTitle}`;

    await sendMail({ to: toEmail, subject, coverLetter, cvPath });

    // ✅ بدل preview extraction من jobDescription
    return res.status(200).json({
      success: true,
      email: toEmail,
      message: coverLetter,
    });

  } catch (error) {
    console.error('Mail Controller Error:', error);
    res.status(500).json({ error: 'Something went wrong while sending the email.' });
  }
};

// ========== عرض الـ preview فقط ========== //
export const handleMailPreview = (req, res) => {
  const { jobDescription } = req.body;
  const preview = generateMailPreview(jobDescription);
  return res.status(preview.success ? 200 : 400).json(preview);
};
