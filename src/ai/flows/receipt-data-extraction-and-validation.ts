'use server';
/**
 * @fileOverview A Genkit flow for extracting key details from a receipt image
 * and verifying if it belongs to a Robinsons mall store.
 *
 * - extractAndValidateReceipt - A function that handles the receipt data extraction and validation process.
 * - ReceiptInput - The input type for the extractAndValidateReceipt function.
 * - ReceiptOutput - The return type for the extractAndValidateReceipt function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ReceiptInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a receipt, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ReceiptInput = z.infer<typeof ReceiptInputSchema>;

const ReceiptOutputSchema = z.object({
  storeName: z.string().describe('The name of the store where the purchase was made.'),
  date: z.string().describe('The date of the purchase in YYYY-MM-DD format.'),
  totalAmount: z.number().describe('The total amount of the purchase.'),
  isRobinsonsMallReceipt: z
    .boolean()
    .describe('True if the receipt is clearly identifiable as being from a Robinsons mall store, false otherwise.'),
  reasonsForRejection: z
    .array(z.string())
    .optional()
    .describe('A list of reasons if the receipt is not from a Robinsons mall or if extraction failed.'),
});
export type ReceiptOutput = z.infer<typeof ReceiptOutputSchema>;

export async function extractAndValidateReceipt(input: ReceiptInput): Promise<ReceiptOutput> {
  return receiptDataExtractionAndValidationFlow(input);
}

const receiptDataExtractionPrompt = ai.definePrompt({
  name: 'receiptDataExtractionPrompt',
  input: { schema: ReceiptInputSchema },
  output: { schema: ReceiptOutputSchema },
  prompt: `You are an expert receipt data extractor and validator for Robinsons Malls.

Your task is to analyze the provided receipt image, extract the following key details, and then determine if the receipt is from a Robinsons mall store.

Instructions:
1. Accurately extract the 'storeName' (the name of the specific store, not necessarily 'Robinsons').
2. Accurately extract the 'date' of the purchase in YYYY-MM-DD format.
3. Accurately extract the 'totalAmount' as a numerical value.
4. Determine if the receipt is from a store located within a Robinsons mall. This might involve looking for clues like the mall name, specific store names commonly found in Robinsons malls, or general receipt structure/branding. If you are uncertain, default to false.
5. If 'isRobinsonsMallReceipt' is false, provide a list of 'reasonsForRejection' explaining why it was rejected or why details could not be extracted (e.g., 'Not a Robinsons mall receipt', 'Date not found', 'Unclear image'). If the receipt is from a Robinsons mall, leave 'reasonsForRejection' empty.

Receipt Image: {{media url=photoDataUri}}`,
});

const receiptDataExtractionAndValidationFlow = ai.defineFlow(
  {
    name: 'receiptDataExtractionAndValidationFlow',
    inputSchema: ReceiptInputSchema,
    outputSchema: ReceiptOutputSchema,
  },
  async (input) => {
    const { output } = await receiptDataExtractionPrompt(input);
    return output!;
  }
);
