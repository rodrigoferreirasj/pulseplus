
import { sendResultsByEmail } from '@/app/actions';
import type { NextApiRequest, NextApiResponse } from 'next';
import type { UserInfo, CombinedResults } from '@/lib/types';

// This is a simple API route handler for testing email functionality.
// To use, navigate to /api/test-email in your browser.
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'GET') {
    console.log('Test email endpoint hit. Attempting to send email...');

    // Create fictitious data for testing
    const testUserInfo: UserInfo = {
      firstName: 'Teste',
      lastName: 'API',
      company: 'Empresa Teste',
      role: 'Testador',
      email: 'rodrigo@pontosfortes.com.br',
      whatsapp: '(99) 99999-9999',
    };

    const testResults: CombinedResults = {
      socialStyle: {
        dominantStyle: 'Expressive',
        assertivenessScore: 4.2,
        responsivenessScore: 3.8,
        styleScores: { Driver: 2, Analytical: 1, Expressive: 5, Amiable: 2 },
        situationalStyle: 'Expressive',
      },
      cq: {
        scores: {
          'Escuta e Interpretação': { score: 4.5, rating: 'Excelente' },
          'Clareza na Comunicação': { score: 3.9, rating: 'Bom' },
          'Comunicação Não-Verbal e Entonação': { score: 4.1, rating: 'Bom' },
          'Empatia e Sensibilidade': { score: 4.8, rating: 'Excelente' },
          'Feedback e Assertividade': { score: 3.5, rating: 'Bom' },
          'Situações Comportamentais (CQ)': { score: 4.0, rating: 'Bom' },
        },
        totalScore: 120,
      },
    };

    try {
      const result = await sendResultsByEmail(testUserInfo, testResults);
      if (result.success) {
        console.log('Test email function executed successfully.');
        res.status(200).json({ message: 'Email test initiated successfully. Check your inbox.' });
      } else {
        console.error('Test email function failed:', result.error);
        res.status(500).json({ message: 'Failed to send test email.', error: result.error });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      console.error('Caught an exception in test-email API route:', errorMessage);
      res.status(500).json({ message: 'An internal server error occurred.', error: errorMessage });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
