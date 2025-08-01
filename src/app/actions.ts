'use server';

import { getWorkflowSuggestions, type WorkflowSuggestionsInput } from '@/ai/flows/workflow-suggestions';

export async function getWorkflowSuggestionsAction(input: WorkflowSuggestionsInput) {
  try {
    const result = await getWorkflowSuggestions(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to get workflow suggestions.' };
  }
}
