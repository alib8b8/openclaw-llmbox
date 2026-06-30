/**
 * llmbox_run_workflow Tool
 *
 * Executes an llm-box workflow by its filename.
 * The workflow must be a .yaml file in the configured workflows directory.
 */
import type { RunWorkflowResult } from './types.js';
/**
 * Execute an llm-box workflow
 */
export declare function runWorkflow(workflowFile: string, input?: string): Promise<RunWorkflowResult>;
