'use server';
/**
 * @fileOverview An AI flow to get the air quality for a given location.
 *
 * - getAirQuality - A function that returns air quality data.
 * - GetAirQualityInput - The input type for the getAirQuality function.
 * - GetAirQualityOutput - The return type for the getAirQuality function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetAirQualityInputSchema = z.object({
  latitude: z.number().describe('The latitude of the location.'),
  longitude: z.number().describe('The longitude of the location.'),
});
export type GetAirQualityInput = z.infer<typeof GetAirQualityInputSchema>;

const GetAirQualityOutputSchema = z.object({
    locationName: z.string().describe('The name of the location.'),
    aqi: z.number().describe('The Air Quality Index (AQI) value.'),
    category: z.string().describe('The AQI category (e.g., "Good", "Moderate", "Unhealthy for Sensitive Groups", "Unhealthy", "Very Unhealthy", "Hazardous").'),
    primaryPollutant: z.string().describe('The primary pollutant (e.g., "PM2.5", "O3").'),
});
export type GetAirQualityOutput = z.infer<typeof GetAirQualityOutputSchema>;

export async function getAirQuality(input: GetAirQualityInput): Promise<GetAirQualityOutput> {
  const prompt = ai.definePrompt({
    name: 'getAirQualityPrompt',
    input: { schema: GetAirQualityInputSchema },
    output: { schema: GetAirQualityOutputSchema },
    prompt: `You are an air quality data provider. Based on the user's location (latitude: {{{latitude}}}, longitude: {{{longitude}}}), provide the current air quality information. Identify the location name, the Air Quality Index (AQI), the AQI category (e.g., "Good", "Moderate", "Unhealthy"), and the primary pollutant.`,
  });

  const airQualityFlow = ai.defineFlow(
    {
      name: 'airQualityFlow',
      inputSchema: GetAirQualityInputSchema,
      outputSchema: GetAirQualityOutputSchema,
    },
    async (input) => {
      const { output } = await prompt(input);
      return output!;
    }
  );

  return await airQualityFlow(input);
}
