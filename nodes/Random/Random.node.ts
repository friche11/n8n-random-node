import {
    INodeExecutionData,
    INodeType,
    INodeTypeDescription,
    IExecuteFunctions,
    NodeConnectionType,
} from 'n8n-workflow';

export class Random implements INodeType {
    description: INodeTypeDescription = {
        displayName: 'Random',
        name: 'random',
        icon: 'file:nodes/Random/random.svg',
        group: ['transform'],
        version: 1,
        description: 'Generate a true random number using Random.org',
        defaults: {
            name: 'Random',
        },
        inputs: [NodeConnectionType.Main],
        outputs: [NodeConnectionType.Main],
        properties: [
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                options: [
                    { name: 'True Random Number Generator', value: 'trng' },
                ],
                default: 'trng',
            },
            {
                displayName: 'Min',
                name: 'min',
                type: 'number',
                default: 1,
                description: 'Minimum integer',
            },
            {
                displayName: 'Max',
                name: 'max',
                type: 'number',
                default: 60,
                description: 'Maximum integer',
            },
        ],
    };

    async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {

        const items = this.getInputData();
        const returnData: INodeExecutionData[] = [];

        for (let i = 0; i < items.length; i++) {

            const min = this.getNodeParameter('min', i) as number;
            const max = this.getNodeParameter('max', i) as number;

            if (!Number.isInteger(min) || !Number.isInteger(max)) {
                throw new Error('Both Min and Max must be integers.');
            }

            if (min >= max) {
                throw new Error('Min must be less than Max.');
            }

            const url = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;

            try {
                const response = await this.helpers.httpRequest({
                    method: 'GET',
                    url,
                    json: false,
                });

                let text: string;

                if (typeof response === 'string') {
                    text = response;
                } else if (Buffer.isBuffer(response)) {
                    text = response.toString('utf8');
                } else {
                    text = String(response);
                }

                text = text.trim();

                const value = parseInt(text, 10);

                if (!Number.isFinite(value)) {
                    throw new Error(`Random.org returned invalid data: "${text}"`);
                }

                returnData.push({
                    json: {
                        random: value,
                        min,
                        max,
                        source: 'random.org',
                        timestamp: new Date().toISOString(),
                    },
                });

            } catch (error) {
                throw new Error(`Failed to fetch random number from random.org: ${(error as Error).message}`);
            }

        }

        return [returnData];
    }

}
