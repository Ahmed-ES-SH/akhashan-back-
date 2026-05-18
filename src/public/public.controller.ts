import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { HomePageContentService } from '../home-page-content/home-page-content.service';
import { ServicesService } from '../services/services.service';
import { CountriesService } from '../countries/countries.service';
import { ContactMessagesService } from '../contact-messages/contact-messages.service';
import { HomePageContentResponseDto } from '../home-page-content/dto/home-page-content-response.dto';
import { PublicServiceResponseDto } from '../services/dto/public-service-response.dto';
import { PublicCountryResponseDto } from '../countries/dto/public-country-response.dto';
import {
  CreateContactMessageDto,
  ContactMessageResponseDto,
} from '../contact-messages/dto';
import { LocaleQueryDto } from './dto/locale-query.dto';

/**
 * Public-facing API controller.
 * No authentication required — serves locale-filtered content
 * and accepts contact form submissions.
 */
@ApiTags('Public API')
@Controller('api')
export class PublicController {
  constructor(
    private readonly homePageContentService: HomePageContentService,
    private readonly servicesService: ServicesService,
    private readonly countriesService: CountriesService,
    private readonly contactMessagesService: ContactMessagesService,
  ) {}

  // ── Home Page Content ────────────────────────────────────────

  @Get('home-page-content')
  @ApiOperation({ summary: 'Get home page content filtered by locale' })
  @ApiQuery({
    name: 'locale',
    required: false,
    enum: ['en', 'ar'],
    example: 'en',
  })
  @ApiResponse({
    status: 200,
    description:
      'Returns locale-filtered home page content with nested child items',
    type: HomePageContentResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Content not found — run seed first',
  })
  async getHomePageContent(
    @Query() localeQuery: LocaleQueryDto,
  ): Promise<HomePageContentResponseDto> {
    const locale = localeQuery.locale ?? 'en';
    return this.homePageContentService.findPublic(locale);
  }

  // ── WhatsApp Number ──────────────────────────────────────────

  @Get('whatsapp-number')
  @ApiOperation({ summary: 'Get WhatsApp number for contact buttons' })
  @ApiResponse({
    status: 200,
    description: 'Returns the WhatsApp number from home page content',
    schema: {
      type: 'object',
      properties: {
        whatsapp_number: { type: 'string', nullable: true },
      },
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Content not found — run seed first',
  })
  async getWhatsAppNumber(): Promise<{ whatsapp_number: string | null }> {
    return this.homePageContentService.getWhatsAppNumber();
  }

  // ── Services ─────────────────────────────────────────────────

  @Get('services')
  @ApiOperation({ summary: 'Get active services filtered by locale' })
  @ApiQuery({
    name: 'locale',
    required: false,
    enum: ['en', 'ar'],
    example: 'en',
  })
  @ApiResponse({
    status: 200,
    description: 'Returns only active services with locale-specific fields',
    type: [PublicServiceResponseDto],
  })
  async getServices(
    @Query() localeQuery: LocaleQueryDto,
  ): Promise<PublicServiceResponseDto[]> {
    const locale = localeQuery.locale ?? 'en';
    const services = await this.servicesService.findActive();

    return services.map((s) => ({
      id: s.id,
      icon: s.icon,
      title: locale === 'en' ? s.title_en : s.title_ar,
      desc: locale === 'en' ? s.desc_en : s.desc_ar,
      button_label: locale === 'en' ? s.button_label_en : s.button_label_ar,
      metric_value: s.metric_value,
      metric_suffix: s.metric_suffix,
      metric_label: locale === 'en' ? s.metric_label_en : s.metric_label_ar,
    }));
  }

  // ── Countries ────────────────────────────────────────────────

  @Get('countries')
  @ApiOperation({ summary: 'Get active countries filtered by locale' })
  @ApiQuery({
    name: 'locale',
    required: false,
    enum: ['en', 'ar'],
    example: 'en',
  })
  @ApiResponse({
    status: 200,
    description: 'Returns only active countries with locale-specific fields',
    type: [PublicCountryResponseDto],
  })
  async getCountries(
    @Query() localeQuery: LocaleQueryDto,
  ): Promise<PublicCountryResponseDto[]> {
    const locale = localeQuery.locale ?? 'en';
    const countries = await this.countriesService.findActive(locale);

    return countries.map((c) => ({
      id: c.id,
      flag_emoji: c.flag_emoji,
      name: locale === 'en' ? c.name_en : c.name_ar,
      specialty: c.specialty,
      region: c.region,
      workers_label: c.workers_label,
    }));
  }

  // ── Contact Form ─────────────────────────────────────────────

  @Post('contact')
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @ApiOperation({ summary: 'Submit a contact form message' })
  @ApiResponse({
    status: 201,
    description: 'Contact message submitted successfully',
    type: ContactMessageResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Validation error' })
  async submitContact(
    @Body() dto: CreateContactMessageDto,
  ): Promise<ContactMessageResponseDto> {
    const message = await this.contactMessagesService.create(dto);

    return {
      id: message.id,
      name: message.name,
      email: message.email,
      phone: message.phone,
      service: message.service,
      country: message.country,
      message: message.message,
      status: message.status,
      createdAt: message.createdAt,
    };
  }
}
