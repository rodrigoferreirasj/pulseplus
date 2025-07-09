// This file can be used to test AI flows during development.
// To run it, use the `npm run genkit:dev` command.
import { config } from 'dotenv';
config();

import { sendResultsEmail, type SendEmailInput } from '@/ai/flows/send-results-email';

// Function to run the test
async function testSendEmail() {
  console.log('Preparing to send a test email...');

  // 1. Define fictitious data
  const testData: SendEmailInput = {
    userInfo: {
      firstName: 'Maria',
      lastName: 'Exemplo',
      company: 'Empresa Fictícia',
      role: 'Analista de Testes',
      email: 'maria.exemplo@test.com',
      whatsapp: '(99) 99999-9999',
    },
    results: {
      socialStyle: {
        dominantStyle: 'Expressive',
        assertivenessScore: 4.2,
        responsivenessScore: 4.8,
        styleScores: {
          Driver: 2,
          Analytical: 1,
          Expressive: 5,
          Amiable: 2,
        },
        situationalStyle: 'Expressive',
      },
      cq: {
        scores: {
          'Escuta e Interpretação': { score: 4.5, rating: 'Excelente' },
          'Clareza na Comunicação': { score: 3.8, rating: 'Bom' },
          'Comunicação Não-Verbal e Entonação': { score: 4.0, rating: 'Bom' },
          'Empatia e Sensibilidade': { score: 4.8, rating: 'Excelente' },
          'Feedback e Assertividade': { score: 3.5, rating: 'Bom' },
          'Situações Comportamentais (CQ)': { score: 4.2, rating: 'Bom' },
        },
        totalScore: 125,
      },
    },
  };

  try {
    // 2. Call the email flow
    await sendResultsEmail(testData);
    console.log('Test email flow executed. Check the recipient\'s inbox.');
    console.log('Recipient email is configured to:', process.env.EMAIL_TO);
  } catch (error) {
    console.error('An error occurred while trying to send the test email:', error);
  }
}

// 3. Execute the test
testSendEmail().then(() => {
    // We need to keep the process running for a bit to allow for async operations
    // within the flow to complete. Genkit flows can have background tasks.
    console.log('Test script finished. The process will exit shortly.');
    setTimeout(() => process.exit(0), 5000);
}).catch(e => {
    console.error("Test script failed:", e);
    process.exit(1);
});
