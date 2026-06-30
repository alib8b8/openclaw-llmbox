/**
 * llmbox_describe_workflow Tool
 *
 * Gets detailed information about a specific workflow including
 * its description and all steps.
 */
import { readFile } from 'fs/promises';
import { parse as parseYaml } from 'yaml';
/**
 * Get detailed information about a specific workflow
 */
export async function describeWorkflow(workflowFile) {
    // Validate filename
    if (!workflowFile.endsWith('.yaml') && !workflowFile.endsWith('.yml')) {
        return {
            workflow: workflowFile,
            exists: false,
            error: 'Workflow file must be a .yaml or .yml file',
        };
    }
    try {
        // Try to read from default workflows directory
        const paths = [
            `./workflows/${workflowFile}`,
            workflowFile,
        ];
        let content = '';
        for (const filePath of paths) {
            try {
                content = await readFile(filePath, 'utf-8');
                break;
            }
            catch {
                // Try next path
            }
        }
        if (!content) {
            return {
                workflow: workflowFile,
                exists: false,
                error: `Workflow file not found: ${workflowFile}`,
            };
        }
        // Parse YAML
        const parsed = parseYaml(content);
        // Extract workflow details
        const steps = (parsed.steps || []).map((step, index) => ({
            step: index + 1,
            node: step.node || 'unknown',
            params: step.params || {},
        }));
        return {
            workflow: workflowFile,
            exists: true,
            name: parsed.name || workflowFile.replace(/\.(yaml|yml)$/, ''),
            description: parsed.description || 'No description available',
            steps,
        };
    }
    catch (error) {
        return {
            workflow: workflowFile,
            exists: false,
            error: `Failed to parse workflow: ${error instanceof Error ? error.message : String(error)}`,
        };
    }
}
