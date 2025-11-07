import { OpenAPIV3 } from 'openapi-types';

export const openApiSpec: OpenAPIV3.Document = {
  openapi: '3.0.0',
  info: {
    title: 'Smart Inbox API',
    version: '1.0.0',
    description: 'API for managing inbox requests',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Development server',
    },
  ],
  paths: {
    '/api/requests': {
      get: {
        summary: 'Get paginated list of requests',
        description: 'Retrieves a paginated list of renewal requests',
        tags: ['Requests'],
        parameters: [
          {
            name: 'page',
            in: 'query',
            description: 'Page number (default: 1)',
            required: false,
            schema: {
              type: 'integer',
              minimum: 1,
              default: 1,
            },
          },
          {
            name: 'pageSize',
            in: 'query',
            description: 'Number of items per page (default: 20, max: 100)',
            required: false,
            schema: {
              type: 'integer',
              minimum: 1,
              maximum: 100,
              default: 20,
            },
          },
        ],
        responses: {
          '200': {
            description: 'Successful response',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    items: {
                      type: 'array',
                      items: {
                        $ref: '#/components/schemas/RenewalRequest',
                      },
                    },
                    page: {
                      type: 'integer',
                    },
                    pageSize: {
                      type: 'integer',
                    },
                    total: {
                      type: 'integer',
                    },
                  },
                  required: ['items', 'page', 'pageSize', 'total'],
                } as OpenAPIV3.SchemaObject,
              },
            },
          },
          '400': {
            description: 'Validation error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                } as OpenAPIV3.SchemaObject,
              },
            },
          },
        },
      },
    },
    '/api/requests/reply': {
      post: {
        summary: 'Reply to a request',
        description: 'Send a reply to a renewal request',
        tags: ['Requests'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  requestId: {
                    type: 'string',
                    format: 'uuid',
                  },
                  message: {
                    type: 'string',
                  },
                },
                required: ['requestId', 'message'],
              },
            },
          },
        },
        responses: {
          '200': {
            description: 'Reply sent successfully',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: {
                      type: 'boolean',
                    },
                    message: {
                      type: 'string',
                    },
                  },
                },
              },
            },
          },
          '400': {
            description: 'Validation error',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Error',
                } as OpenAPIV3.SchemaObject,
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      RenewalRequest: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            format: 'uuid',
          },
          type: {
            type: 'string',
            enum: ['labReport', 'renewal', 'freeText'],
          },
          senderName: {
            type: 'string',
          },
          timestampIso: {
            type: 'string',
            format: 'date-time',
          },
          syncDuration: {
            type: 'string',
          },
          message: {
            type: 'string',
          },
          isRead: {
            type: 'boolean',
          },
        },
        required: ['id', 'type', 'senderName', 'timestampIso', 'syncDuration', 'message', 'isRead'],
      } as OpenAPIV3.SchemaObject,
      Error: {
        type: 'object',
        properties: {
          error: {
            type: 'object',
            properties: {
              code: {
                type: 'string',
              },
              message: {
                type: 'string',
              },
              details: {
                type: 'object',
              },
            },
            required: ['code', 'message'],
          },
        },
      } as OpenAPIV3.SchemaObject,
    },
  },
};

