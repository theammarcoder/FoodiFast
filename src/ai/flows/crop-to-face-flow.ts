'use server';
/**
 * @fileOverview An AI flow for cropping an image to a detected face.
 *
 * - cropToFace - A function that takes an image data URI and returns a cropped version.
 * - CropToFaceInputSchema - The input type for the cropToFace function.
 * - CropToFaceOutputSchema - The return type for the cropToFace function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const CropToFaceInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a person, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type CropToFaceInput = z.infer<typeof CropToFaceInputSchema>;

export const CropToFaceOutputSchema = z.object({
  croppedImageUri: z
    .string()
    .describe('The cropped image as a data URI.'),
});
export type CropToFaceOutput = z.infer<typeof CropToFaceOutputSchema>;

const cropToFaceFlow = ai.defineFlow(
  {
    name: 'cropToFaceFlow',
    inputSchema: CropToFaceInputSchema,
    outputSchema: CropToFaceOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        { media: { url: input.imageDataUri } },
        { text: 'Crop this image to the subject\'s face. The output image must be a square.' },
      ],
      config: {
        responseModalities: ['IMAGE'],
      },
    });

    if (!media?.url) {
      throw new Error('Image generation failed or did not return an image.');
    }

    return { croppedImageUri: media.url };
  }
);

export async function cropToFace(
  input: CropToFaceInput
): Promise<CropToFaceOutput> {
  return await cropToFaceFlow(input);
}
