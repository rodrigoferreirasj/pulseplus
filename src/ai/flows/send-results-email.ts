
'use server';

/**
 * @fileOverview A Genkit flow for sending assessment results via email.
 *
 * - sendResultsEmail - A function that handles sending the email.
 * - SendEmailInput - The input type for the sendResultsEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import type { CombinedResults, UserInfo } from '@/lib/types';
import * as nodemailer from 'nodemailer';

// Define Zod schemas for complex types to ensure type safety in the flow.
const UserInfoSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  company: z.string(),
  role: z.string(),
  email: z.string(),
  whatsapp: z.string(),
});

const SocialStyleResultDataSchema = z.object({
  dominantStyle: z.string(),
  assertivenessScore: z.number(),
  responsivenessScore: z.number(),
  styleScores: z.object({
    Driver: z.number(),
    Analytical: z.number(),
    Expressive: z.number(),
    Amiable: z.number(),
  }),
  situationalStyle: z.string(),
});

const CQScoreSchema = z.object({
  score: z.number(),
  rating: z.string(),
});

const CQScoresSchema = z.object({
  'Escuta e Interpretação': CQScoreSchema,
  'Clareza na Comunicação': CQScoreSchema,
  'Comunicação Não-Verbal e Entonação': CQScoreSchema,
  'Empatia e Sensibilidade': CQScoreSchema,
  'Feedback e Assertividade': CQScoreSchema,
  'Situações Comportamentais (CQ)': CQScoreSchema,
});

const CQResultDataSchema = z.object({
  scores: CQScoresSchema,
  totalScore: z.number(),
});

const CombinedResultsSchema = z.object({
  socialStyle: SocialStyleResultDataSchema,
  cq: CQResultDataSchema,
});

// Define the input schema for our email flow
const SendEmailInputSchema = z.object({
  userInfo: UserInfoSchema,
  results: CombinedResultsSchema,
});
export type SendEmailInput = z.infer<typeof SendEmailInputSchema>;

// The main exported function that calls the Genkit flow
export async function sendResultsEmail(input: SendEmailInput): Promise<void> {
  await sendResultsEmailFlow(input);
}


function generateHtmlBody(userInfo: UserInfo, results: CombinedResults): string {
    const { socialStyle, cq } = results;

    const cqScoresHtml = Object.entries(cq.scores)
        .map(([dimension, data]) => `
            <tr>
                <td style="padding: 8px; border: 1px solid #ddd;">${dimension}</td>
                <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${data.score.toFixed(1)}</td>
                <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${data.rating}</td>
            </tr>
        `)
        .join('');

    return `
        <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
            <h1 style="color: #322E46;">Resultados da Avaliação de Comunicação</h1>
            
            <h2 style="color: #50BED0;">Informações do Participante</h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <tr><td style="padding: 4px; font-weight: bold;">Nome:</td><td style="padding: 4px;">${userInfo.firstName} ${userInfo.lastName}</td></tr>
                <tr><td style="padding: 4px; font-weight: bold;">Empresa:</td><td style="padding: 4px;">${userInfo.company}</td></tr>
                <tr><td style="padding: 4px; font-weight: bold;">Cargo:</td><td style="padding: 4px;">${userInfo.role}</td></tr>
                <tr><td style="padding: 4px; font-weight: bold;">E-mail:</td><td style="padding: 4px;">${userInfo.email}</td></tr>
                <tr><td style="padding: 4px; font-weight: bold;">WhatsApp:</td><td style="padding: 4px;">${userInfo.whatsapp}</td></tr>
            </table>

            <h2 style="color: #50BED0;">Análise de Social Style</h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <tr><td style="padding: 4px; font-weight: bold;">Estilo Dominante:</td><td style="padding: 4px;">${socialStyle.dominantStyle}</td></tr>
                <tr><td style="padding: 4px; font-weight: bold;">Pontuação de Assertividade:</td><td style="padding: 4px;">${socialStyle.assertivenessScore.toFixed(1)}</td></tr>
                <tr><td style="padding: 4px; font-weight: bold;">Pontuação de Responsividade:</td><td style="padding: 4px;">${socialStyle.responsivenessScore.toFixed(1)}</td></tr>
            </table>

            <h2 style="color: #50BED0;">Análise de Quociente de Comunicação (CQ)</h2>
            <table style="width: 100%; border-collapse: collapse;">
                <thead style="background-color: #f2f2f2;">
                    <tr>
                        <th style="padding: 8px; border: 1px solid #ddd; text-align: left;">Dimensão</th>
                        <th style="padding: 8px; border: 1px solid #ddd; text-align: center;">Pontuação (1-5)</th>
                        <th style="padding: 8px; border: 1px solid #ddd; text-align: center;">Classificação</th>
                    </tr>
                </thead>
                <tbody>
                    ${cqScoresHtml}
                </tbody>
            </table>
        </body>
        </html>
    `;
}

// Define the Genkit flow for sending the email
const sendResultsEmailFlow = ai.defineFlow(
  {
    name: 'sendResultsEmailFlow',
    inputSchema: SendEmailInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    const { userInfo, results } = input;

    // Ensure environment variables are set
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM, EMAIL_TO } = process.env;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !EMAIL_FROM || !EMAIL_TO) {
        console.error("Variáveis de ambiente de e-mail não configuradas. O e-mail não será enviado.");
        // We don't throw an error to avoid breaking the user-facing flow.
        // The results are still calculated and shown.
        return;
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: parseInt(SMTP_PORT, 10),
      secure: parseInt(SMTP_PORT, 10) === 465, // true for 465, false for other ports
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `CommAssess <${EMAIL_FROM}>`,
      to: EMAIL_TO,
      subject: `Novo Resultado de Avaliação: ${userInfo.firstName} ${userInfo.lastName}`,
      html: generateHtmlBody(userInfo, results),
    };

    try {
      await transporter.sendMail(mailOptions);
      console.log('E-mail de resultados enviado com sucesso para:', EMAIL_TO);
    } catch (error) {
      console.error('Falha ao enviar e-mail de resultados:', error);
      // We don't re-throw the error to avoid crashing the main application flow.
    }
  }
);
