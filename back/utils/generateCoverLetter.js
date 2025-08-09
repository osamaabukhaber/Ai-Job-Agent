// backend/utils/generateCoverLetter.js
import { OpenAI } from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateCoverLetter(jobDescription) {
  const prompt = `
You are writing a professional and personalized cover letter email for Osama Saad.

Here are the rules to follow:
- Always sign the letter with "Osama Saad"
- Do NOT include placeholders like [Your Name], [Your Address], or [Date]
- If the job description or recipient email mentions a name (e.g. Yousra, Ahmed, etc.), address them by that name.
- If no specific name is found, use "Dear Hiring Manager" or "Dear Hiring Team"
- Write naturally, with a warm tone, no unnecessary formality.
- Make sure the body is concise and directly relevant to the job requirements.
- Mention Osama's background: Computer Science degree, experience with C#, .NET, SQL Server, Angular, REST APIs, and clean code practices.
- Mention eagerness to learn and contribute, and that the CV is attached.
- End professionally but personally (e.g., "I would love to discuss how I can support your team.")

Job Description:
${jobDescription}
`;

  try {
    const chatCompletion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
    });

    return chatCompletion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating cover letter:', error);
    throw error;
  }
}
