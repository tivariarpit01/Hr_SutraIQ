// WorkflowSuggestions flow
'use server';
/**
 * @fileOverview An AI agent that suggests workflow improvements to enhance employee productivity.
 *
 * - getWorkflowSuggestions - A function that analyzes app usage and suggests workflow improvements.
 * - WorkflowSuggestionsInput - The input type for the getWorkflowSuggestions function.
 * - WorkflowSuggestionsOutput - The return type for the getWorkflowSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkflowSuggestionsInputSchema = z.object({
  employeeId: z.string().describe('The ID of the employee to analyze.'),
  appModulesUsed: z
    .array(z.string())
    .describe('A list of app modules used by the employee.'),
});
export type WorkflowSuggestionsInput = z.infer<typeof WorkflowSuggestionsInputSchema>;

const WorkflowSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('A list of workflow improvement suggestions.'),
});
export type WorkflowSuggestionsOutput = z.infer<typeof WorkflowSuggestionsOutputSchema>;

export async function getWorkflowSuggestions(input: WorkflowSuggestionsInput): Promise<WorkflowSuggestionsOutput> {
  return workflowSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'workflowSuggestionsPrompt',
  input: {schema: WorkflowSuggestionsInputSchema},
  output: {schema: WorkflowSuggestionsOutputSchema},
  prompt: `You are an AI-powered insight tool that analyzes an employee's app usage and suggests workflow improvements to enhance their productivity.

  Employee ID: {{{employeeId}}}
  App Modules Used: {{#each appModulesUsed}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Based on the employee's app usage, provide a list of workflow improvement suggestions.
  The suggestions should be specific and actionable, and they should be tailored to the employee's role and responsibilities.
  Suggestions are:
  1.
  2.
  3.
  4.
  5.`,
});

const workflowSuggestionsFlow = ai.defineFlow(
  {
    name: 'workflowSuggestionsFlow',
    inputSchema: WorkflowSuggestionsInputSchema,
    outputSchema: WorkflowSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
