import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export default function InjectSwagger(app: INestApplication) {
    const config = new DocumentBuilder()
        .setTitle('API Internship Test')
        .setDescription('The api documentation for the ROSTA COFFEE')
        .setVersion('1.0')
        .addBearerAuth(
            {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
                description: 'Enter JWT token as: Bearer <accessToken>',
                in: 'header',
            },
            'authorization',
        )
        .build();

    const documentFactory = () => SwaggerModule.createDocument(app, config);

    SwaggerModule.setup('api-docs/v1', app, documentFactory, {
        swaggerOptions: {
            persistAuthorization: true, // keep token between page reloads
        },
    });
}