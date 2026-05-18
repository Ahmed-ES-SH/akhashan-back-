import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { HostingConfigService } from '../hosting-config/hosting-config.service';
import { MailService } from '../mail/mail.service';

@Injectable()
export class HostingNotificationTask {
  private readonly logger = new Logger(HostingNotificationTask.name);
  private readonly NOTIFICATION_THRESHOLD_DAYS = 5;

  constructor(
    private readonly hostingConfigService: HostingConfigService,
    private readonly mailService: MailService,
  ) {}

  /**
   * Runs daily at 9:00 AM server time.
   * Checks if hosting is expiring in exactly 5 days and sends
   * an Arabic notification email to the admin if eligible.
   */
  @Cron(CronExpression.EVERY_DAY_AT_9AM)
  async checkExpiringHosting(): Promise<void> {
    this.logger.log('Checking for expiring hosting...');

    const config = await this.hostingConfigService.getActiveConfig();
    if (!config) {
      this.logger.debug('No active hosting config found. Skipping.');
      return;
    }

    const now = new Date();
    const expirationDate = new Date(config.expiration_date);
    const diffMs = expirationDate.getTime() - now.getTime();
    const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    this.logger.debug(
      `Hosting expires on ${expirationDate.toISOString()} (${daysRemaining} days remaining)`,
    );

    // If hosting has already expired, deactivate it
    if (daysRemaining <= 0) {
      this.logger.warn(
        `Hosting has expired (was ${expirationDate.toISOString()}). Deactivating.`,
      );
      config.is_active = false;
      await this.hostingConfigService.markNotified(config);
      return;
    }

    // Check if we should send notification
    const shouldNotify =
      daysRemaining === this.NOTIFICATION_THRESHOLD_DAYS &&
      this.isNotificationEligible(config, expirationDate);

    if (!shouldNotify) {
      this.logger.debug('Notification not eligible. Skipping.');
      return;
    }

    try {
      await this.mailService.sendHostingExpiryNotification(
        daysRemaining,
        expirationDate,
      );
      await this.hostingConfigService.markNotified(config);
      this.logger.log(
        `Hosting expiry notification sent successfully. ${daysRemaining} days remaining.`,
      );
    } catch (error) {
      this.logger.error(
        `Failed to send hosting expiry notification: ${error instanceof Error ? error.message : String(error)}`,
      );
      // Do NOT mark as notified — will retry tomorrow
    }
  }

  /**
   * Determines if a notification should be sent.
   * Only sends if last_notified_at is null or the expiration date
   * has been extended since the last notification.
   */
  private isNotificationEligible(
    config: { last_notified_at?: Date },
    expirationDate: Date,
  ): boolean {
    if (!config.last_notified_at) {
      return true;
    }

    // Calculate the notification threshold date (5 days before expiration)
    const thresholdDate = new Date(expirationDate);
    thresholdDate.setDate(
      thresholdDate.getDate() - this.NOTIFICATION_THRESHOLD_DAYS,
    );

    // If last notification was sent before the threshold, the expiration date
    // was likely extended, so allow re-notification for the new cycle
    return config.last_notified_at < thresholdDate;
  }
}
