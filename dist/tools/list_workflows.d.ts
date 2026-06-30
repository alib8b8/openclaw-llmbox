/**
 * llmbox_list_workflows Tool
 *
 * Lists all available llm-box workflow files in the configured directory.
 * This helps discover what workflows are available before running one.
 */
import type { ListWorkflowsResult } from './types.js';
/**
 * List all workflow files in the default directory
 */
export declare function listWorkflows(): Promise<ListWorkflowsResult>;
/**
 * List all workflow files in a specific directory
 */
export declare function listWorkflowsInDirectory(directory: string): Promise<ListWorkflowsResult>;
