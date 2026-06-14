import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class DeutschebahnFasta implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Deutschebahn Fasta',
                name: 'N8nDevDeutschebahnFasta',
                icon: { light: 'file:./deutschebahn-fasta.png', dark: 'file:./deutschebahn-fasta.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'RESTful API for German railway station elevator and escalator status data.',
                defaults: { name: 'Deutschebahn Fasta' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDeutschebahnFastaApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
