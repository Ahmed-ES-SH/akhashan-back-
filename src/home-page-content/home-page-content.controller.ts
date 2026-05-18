import {
  Controller,
  Get,
  Put,
  Post,
  Body,
  UseGuards,
  UseInterceptors,
  UploadedFiles,
  BadRequestException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import {
  heroImageStorage,
  heroImageFileFilter,
  HERO_IMAGE_MAX_SIZE,
} from '../common/utils/file-upload.util';
import { HomePageContentService } from './home-page-content.service';
import { UpdateHomePageContentDto } from './dto/home-page-content.dto';
import { HeroImageUploadResponseDto } from './dto/home-page-content-upload-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/Roles.decorator';
import { UserRoleEnum } from '../auth/types/UserRoleEnum';

@ApiTags('Admin — Home Page Content')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller('api/admin/home-page-content')
export class HomePageContentController {
  constructor(
    private readonly homePageContentService: HomePageContentService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get home page content with nested child items' })
  @ApiResponse({
    status: 200,
    description:
      'Returns the single row with stats, licensing, and process steps',
  })
  @ApiResponse({
    status: 404,
    description: 'Content not found — run seed first',
  })
  async findOne() {
    return this.homePageContentService.findOne();
  }

  @Put()
  @ApiOperation({ summary: 'Update home page content (single row, id=1)' })
  @ApiResponse({ status: 200, description: 'Content updated successfully' })
  async update(@Body() dto: UpdateHomePageContentDto) {
    return this.homePageContentService.update(dto);
  }

  @Post('seed')
  @ApiOperation({ summary: 'Seed initial home page content (idempotent)' })
  @ApiResponse({ status: 201, description: 'Content seeded successfully' })
  async seed() {
    return this.homePageContentService.seed();
  }

  @Post('upload')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'image_en', maxCount: 1 },
        { name: 'image_ar', maxCount: 1 },
      ],
      {
        storage: heroImageStorage,
        fileFilter: heroImageFileFilter,
        limits: { fileSize: HERO_IMAGE_MAX_SIZE },
      },
    ),
  )
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        image_en: { type: 'string', format: 'binary' },
        image_ar: { type: 'string', format: 'binary' },
      },
    },
  })
  @ApiOperation({ summary: 'Upload hero background images (en/ar)' })
  @ApiResponse({
    status: 201,
    description: 'Images uploaded',
    type: HeroImageUploadResponseDto,
  })
  async uploadHeroImages(
    @UploadedFiles()
    files: {
      image_en?: Express.Multer.File[];
      image_ar?: Express.Multer.File[];
    },
  ): Promise<HeroImageUploadResponseDto> {
    const image_en = files.image_en?.[0];
    const image_ar = files.image_ar?.[0];

    if (!image_en && !image_ar) {
      throw new BadRequestException(
        'At least one image (image_en or image_ar) must be provided',
      );
    }

    return this.homePageContentService.uploadHeroImages({ image_en, image_ar });
  }
}
