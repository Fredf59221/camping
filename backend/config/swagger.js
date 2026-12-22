import swaggerJsdoc from 'swagger-jsdoc';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API Natura Lodge',
            version: '1.0.0',
            description: 'API du site de camping Natura Lodge',
        },
        servers: [{ url: 'http://127.0.0.1:3000' }],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
    },
    apis: ['./routes/*.js'],
};

export default swaggerJsdoc(options);