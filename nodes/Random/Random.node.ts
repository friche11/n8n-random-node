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

            const url = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;

            const response = await this.helpers.httpRequest({
                method: 'GET',
                url,
                json: false,
            });

            const text =
                typeof response === 'string'
                    ? response
                    : Buffer.isBuffer(response)
                        ? response.toString('utf8')
                        : String(response);

            const trimmed = text.trim();
            const value = Number.parseInt(trimmed, 10);

            returnData.push({
                json: {
                    random: value,
                    min,
                    max,
                    source: 'random.org',
                    timestamp: new Date().toISOString(),
                },
            });

        }

        return [returnData];
    }

}
