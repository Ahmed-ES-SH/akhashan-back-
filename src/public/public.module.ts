import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HomePageContent } from '../home-page-content/schema/home-page-content.schema';
import { Service } from '../services/schema/service.schema';
import { Country } from '../countries/schema/country.schema';
import { ContactMessage } from '../contact-messages/schema/contact-message.schema';
import { HomePageContentService } from '../home-page-content/home-page-content.service';
import { ServicesService } from '../services/services.service';
import { CountriesService } from '../countries/countries.service';
import { ContactMessagesService } from '../contact-messages/contact-messages.service';
import { PublicController } from './public.controller';

/**
 * Public API module.
 * Imports only the entities and services needed for unauthenticated endpoints.
 * No guards — all routes are publicly accessible.
 *
 * MailModule is NOT imported here — it is @Global() and available everywhere.
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      HomePageContent,
      Service,
      Country,
      ContactMessage,
    ]),
  ],
  controllers: [PublicController],
  providers: [
    HomePageContentService,
    ServicesService,
    CountriesService,
    ContactMessagesService,
  ],
})
export class PublicModule {}
