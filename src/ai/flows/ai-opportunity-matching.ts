'use server';
/**
 * @fileOverview An AI agent for matching brands with influencers or vice versa on the TrendCollab platform.
 *
 * - aiOpportunityMatching - A function that handles the collaboration matching process.
 * - MatchingInput - The input type for the aiOpportunityMatching function.
 * - MatchingOutput - The return type for the aiOpportunityMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Defines the schema for a brand's profile.
const BrandProfileSchema = z.object({
  id: z.string().describe('Unique identifier for the brand.'),
  type: z.literal('brand').describe('Indicates this is a brand profile.'),
  name: z.string().describe('Name of the brand.'),
  description: z.string().describe('Brief description of the brand and its mission.'),
  campaignInterests: z.array(z.string()).describe('List of types of campaigns or products the brand is interested in.'),
  targetAudience: z.string().describe('Description of the brand\'s target audience.'),
  budget: z.string().describe('General budget range for collaborations.'),
});

// Defines the schema for an influencer's profile.
const InfluencerProfileSchema = z.object({
  id: z.string().describe('Unique identifier for the influencer.'),
  type: z.literal('influencer').describe('Indicates this is an influencer profile.'),
  name: z.string().describe('Influencer\'s name or handle.'),
  description: z.string().describe('Brief description of the influencer\'s content and style.'),
  niche: z.array(z.string()).describe('List of content niches the influencer specializes in (e.g., fashion, tech, gaming).'),
  audienceDemographics: z.string().describe('Description of the influencer\'s audience demographics (age, location, interests).'),
  socialMediaPlatforms: z.array(z.string()).describe('List of social media platforms the influencer is active on.'),
  pastCollaborations: z.array(z.string()).describe('Examples of past successful collaborations.'),
});

// Defines the input schema for the AI opportunity matching flow.
const MatchingInputSchema = z.object({
  requesterProfile: z.union([BrandProfileSchema, InfluencerProfileSchema])
    .describe('The profile of the user (brand or influencer) requesting collaboration matches.'),
  potentialPartners: z.array(z.union([BrandProfileSchema, InfluencerProfileSchema]))
    .describe('A list of potential partners (brands or influencers) to consider for matching.'),
});
export type MatchingInput = z.infer<typeof MatchingInputSchema>;

// Defines the schema for a suggested partner in the output.
const SuggestedPartnerSchema = z.object({
  partnerId: z.string().describe('The unique identifier of the suggested partner.'),
  partnerName: z.string().describe('The name of the suggested partner.'),
  reasonForMatch: z.string().describe('A detailed explanation of why this partner is a good match, highlighting common interests, audience overlap, or campaign suitability.'),
});

// Defines the output schema for the AI opportunity matching flow.
const MatchingOutputSchema = z.object({
  suggestions: z.array(SuggestedPartnerSchema)
    .describe('A list of suggested collaboration partners with reasons for each match.'),
});
export type MatchingOutput = z.infer<typeof MatchingOutputSchema>;

const aiOpportunityMatchingPrompt = ai.definePrompt({
  name: 'aiOpportunityMatchingPrompt',
  input: {schema: MatchingInputSchema},
  output: {schema: MatchingOutputSchema},
  prompt: `You are an AI-powered collaboration matching assistant for TrendCollab, a premier platform connecting brands and influencers.
Your goal is to analyze a requester's profile and a list of potential partners to suggest the most relevant collaboration opportunities.

Identify up to 5 best matches based on shared interests, complementary audience demographics, campaign requirements, and overall synergy.
For each suggestion, provide a clear and concise reason for the match.

---
Requester Information:
Type: {{{requesterProfile.type}}}
Name: {{{requesterProfile.name}}}
Description: {{{requesterProfile.description}}}
{{#if (eq requesterProfile.type "brand")}}
Campaign Interests: {{#each requesterProfile.campaignInterests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Target Audience: {{{requesterProfile.targetAudience}}}
Budget: {{{requesterProfile.budget}}}
{{else}}
Niche: {{#each requesterProfile.niche}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Audience Demographics: {{{requesterProfile.audienceDemographics}}}
Social Media Platforms: {{#each requesterProfile.socialMediaPlatforms}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Past Collaborations: {{#each requesterProfile.pastCollaborations}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}
---

Potential Partners:
{{#each potentialPartners}}
  --- Partner ---
  ID: {{{this.id}}}
  Type: {{{this.type}}}
  Name: {{{this.name}}}
  Description: {{{this.description}}}
  {{#if (eq this.type "brand")}}
  Campaign Interests: {{#each this.campaignInterests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Target Audience: {{{this.targetAudience}}}
  Budget: {{{this.budget}}}
  {{else}}
  Niche: {{#each this.niche}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Audience Demographics: {{{this.audienceDemographics}}}
  Social Media Platforms: {{#each this.socialMediaPlatforms}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Past Collaborations: {{#each this.pastCollaborations}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  {{/if}}
{{/each}}
---

Your response should be a JSON object conforming to the MatchingOutputSchema. Only return the JSON.
`
});

const aiOpportunityMatchingFlow = ai.defineFlow(
  {
    name: 'aiOpportunityMatchingFlow',
    inputSchema: MatchingInputSchema,
    outputSchema: MatchingOutputSchema,
  },
  async (input) => {
    const {output} = await aiOpportunityMatchingPrompt(input);
    return output!;
  }
);

export async function aiOpportunityMatching(input: MatchingInput): Promise<MatchingOutput> {
  return aiOpportunityMatchingFlow(input);
}
