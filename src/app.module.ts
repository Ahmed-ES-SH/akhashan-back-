import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';
import { databaseConfig } from './config/database.config';
import { throttlerConfig } from './config/throttler.config';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { HomePageContentModule } from './home-page-content/home-page-content.module';
import { StatItemsModule } from './stat-items/stat-items.module';
import { LicensingItemsModule } from './licensing-items/licensing-items.module';
import { ProcessStepsModule } from './process-steps/process-steps.module';
import { ServicesModule } from './services/services.module';
import { ContactMessagesModule } from './contact-messages/contact-messages.module';
import { CountriesModule } from './countries/countries.module';
import { PublicModule } from './public/public.module';
import { MailModule } from './mail/mail.module';
import { HostingConfigModule } from './hosting-config/hosting-config.module';
import { HostingNotificationTask } from './hosting-notification/hosting-notification.task';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot(databaseConfig),
    ThrottlerModule.forRoot(throttlerConfig),
    ScheduleModule.forRoot(),
    AuthModule,
    UserModule,
    HomePageContentModule,
    StatItemsModule,
    LicensingItemsModule,
    ProcessStepsModule,
    ServicesModule,
    ContactMessagesModule,
    CountriesModule,
    PublicModule,
    MailModule,
    HostingConfigModule,
  ],
  controllers: [AppController],
  providers: [AppService, HostingNotificationTask],
})
export class AppModule {}
