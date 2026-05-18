import { Global, Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { MailController } from './mail.controller';
import { MailService } from './mail.service';
import { MAIL_OPTIONS } from '../config/mail.config';

/**
 * Global mail module — MailerModule.forRootAsync must only be called
 * once in the entire application. Making this module @Global() ensures
 * a single transporter instance is shared across all feature modules.
 *
 * IMPORTANT: Do NOT import MailModule in feature modules.
 * It is already available globally via app.module.ts.
 */
@Global()
@Module({
  imports: [MailerModule.forRootAsync(MAIL_OPTIONS)],
  controllers: [MailController],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
