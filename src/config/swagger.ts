import swaggerJSDoc from 'swagger-jsdoc';

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Albums API',
            version: '1.0.0',
            description: 'REST API for managing albums'
        },
        servers: [
            {
                url: "/api/v1",
            },
        ],
        components: {
            securitySchemes: {
                BearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
                ApiKeyAuth: { type: 'apiKey', in: 'header', name: 'x-api-key' },
            },
        },
    },
    apis: ['./src/controllers/*.ts','./src/routes/*.ts','./src/model/*.ts'], // Path to the API docs (folder is model, not models)
};

export const swaggerSpec = swaggerJSDoc(options);
