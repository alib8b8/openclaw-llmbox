/**
 * llmbox_describe_workflow Tool
 *
 * Gets detailed information about a specific workflow including
 * its description and all steps.
 */
export interface DescribeWorkflowResult {
    workflow: string;
    exists: boolean;
    name?: string;
    description?: string;
    steps?: WorkflowStepDescription[];
    error?: string;
}
export interface WorkflowStepDescription {
    step: number;
    node: string;
    params: Record<string, string>;
}
/**
 * Get detailed information about a specific workflow
 */
export declare function describeWorkflow(workflowFile: string): Promise<DescribeWorkflowResult>;
