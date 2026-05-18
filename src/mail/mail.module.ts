import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { MailController } from './mail.controller';
import { MailService } from './mail.service';
import { MAIL_OPTIONS } from '../config/mail.config';

@Module({
  imports: [MailerModule.forRootAsync(MAIL_OPTIONS)],
  controllers: [MailController],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
