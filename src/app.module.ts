import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './modules/auth/auth.module';
import { CardModule } from './modules/card/card.module';
import { ExperimentModule } from './modules/experiment/experiment.module';
import { SchoolModule } from './modules/school/school.module';
import { UserModule } from './modules/user/user.module';
import { WebhookModule } from './modules/webhook/webhook.module';

const DbModule = MongooseModule.forRootAsync({
  useFactory: () => {
    const mongoUriBase = process.env.MONGO_URI_BASE;
    const mongoUriSuffix = process.env.MONGO_URI_SUFFIX;
    const databaseName = process.env.COLLECTION_NAME;

    if (!mongoUriBase || !mongoUriSuffix || !databaseName) {
      throw new Error(
        'Missing required MongoDB env vars: MONGO_URI_BASE, COLLECTION_NAME, MONGO_URI_SUFFIX',
      );
    }

    return {
      uri: `${mongoUriBase}${databaseName}${mongoUriSuffix}`,
      ignoreUndefined: true,
    };
  },
});

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DbModule,
    UserModule,
    AuthModule,
    CardModule,
    ExperimentModule,
    SchoolModule,
    WebhookModule,
  ],
})
export class AppModule {}
