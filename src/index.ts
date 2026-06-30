/**
 * llm-box OpenClaw Plugin
 * 
 * This plugin exposes llm-box workflows as callable tools in OpenClaw conversations.
 * Agents can list available workflows and execute them as part of their conversations.
 */

import type { Plugin } from 'openclaw/plugin-sdk';
import { listWorkflows } from './tools/list_workflows.js';
import { runWorkflow } from './tools/run_workflow.js';
import type { LlmBoxConfig } from './tools/types.js';

const plugin: Plugin = {
  name: 'openclaw-llmbox',
  version: '1.0.0',

  tools: [
    {
      name: 'llmbox_list_workflows',
      description:
        'List all available llm-box workflow files in the configured directory. ' +
        'Use this to discover what workflows are available before running one.',
      parameters: {
        type: 'object',
        properties: {},
        required: [],
      },
      execute: async () => {
        return await listWorkflows();
      },
    },
    {
      name: 'llmbox_run_workflow',
      description:
        'Execute an llm-box workflow by its filename. ' +
        'The workflow must be a .yaml file in the configured workflows directory. ' +
        'First use llmbox_list_workflows to discover available workflows.',
      parameters: {
        type: 'object',
        properties: {
          workflow_file: {
            type: 'string',
            description: 'The workflow filename (e.g., "kimi_summary.yaml")',
          },
          input: {
            type: 'string',
            description:
              'Optional input text to pass to the workflow as {{input}}',
          },
        },
        required: ['workflow_file'],
      },
      execute: async ({ workflow_file, input = '' }) => {
        return await runWorkflow(workflow_file, input);
      },
    },
    {
      name: 'llmbox_describe_workflow',
      description:
        'Get the description and step details of a specific workflow. ' +
        'Use this to understand what a workflow does before executing it.',
      parameters: {
        type: 'object',
        properties: {
          workflow_file: {
            type: 'string',
            description: 'The workflow filename (e.g., "kimi_summary.yaml")',
          },
        },
        required: ['workflow_file'],
      },
      execute: async ({ workflow_file }) => {
        return await describeWorkflow(workflow_file);
      },
    },
  ],

  // Register configuration validation
  configSchema: {
    type: 'object',
    properties: {
      workflowDir: {
        type: 'string',
        default: './workflows',
      },
      llmboxPath: {
        type: 'string',
        default: 'llm-box',
      },
      enableAutoDiscovery: {
        type: 'boolean',
        default: true,
      },
    },
  },
};

export default plugin;

/**
 * Get detailed information about a specific workflow
 */
async function describeWorkflow(
  workflow_file: string
): Promise<{ description: string; steps: Array<{ node: string; params: Record<string, string> }> }> {
  // This would read the YAML file and extract metadata
  // For now, return a placeholder - actual implementation would parse the YAML
  return {
    description: `Description of workflow: ${workflow_file}`,
    steps: [],
  };
}
