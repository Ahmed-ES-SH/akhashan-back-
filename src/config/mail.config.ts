import { EjsAdapter } from '@nestjs-modules/mailer/adapters/ejs.adapter';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

function ReturnMailOptions(config: ConfigService) {
  // In production the compiled output lives in dist/, in dev mode it's in src/.
  const distDir = join(process.cwd(), 'dist', 'mail', 'templates');
  const srcDir = join(process.cwd(), 'src', 'mail', 'templates');
  const templateDir = existsSync(distDir) ? distDir : srcDir;

  return {
    transport: {
      host: config.getOrThrow<string>('MAIL_HOST'),
      port: config.get<number>('MAIL_PORT', 587),
      secure: false,
      auth: {
        user: config.getOrThrow<string>('MAIL_USER'),
        pass: config.getOrThrow<string>('MAIL_PASS'),
      },
    },
    defaults: {
      from: config.get<string>('MAIL_FROM'),
    },
    template: {
      dir: templateDir,
      adapter: new EjsAdapter(),
      options: {
        strict: false,
      },
    },
  };
}

export const MAIL_OPTIONS = {
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (config: ConfigService) => {
    return ReturnMailOptions(config);
  },
};
