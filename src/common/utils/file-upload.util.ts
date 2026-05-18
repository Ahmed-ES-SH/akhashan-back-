import { diskStorage } from 'multer';
import { extname } from 'path';
import { BadRequestException } from '@nestjs/common';

const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export const heroImageStorage = diskStorage({
  destination: './uploads/hero',
  filename: (req, file, cb) => {
    const locale = file.fieldname === 'image_en' ? 'en' : 'ar';
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = extname(file.originalname);
    cb(null, `hero-${locale}-${uniqueSuffix}${ext}`);
  },
});

export function heroImageFileFilter(
  _req: unknown,
  file: Express.Multer.File,
  cb: (error: Error | null, acceptFile: boolean) => void,
): void {
  if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
    cb(
      new BadRequestException('Only JPEG, PNG, and WebP images are allowed'),
      false,
    );
    return;
  }
  cb(null, true);
}

export const HERO_IMAGE_MAX_SIZE = MAX_FILE_SIZE;
