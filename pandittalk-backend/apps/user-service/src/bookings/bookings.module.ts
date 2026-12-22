import { forwardRef, Module } from '@nestjs/common';
import { ChatModule } from '../chat/chat.module';
import { NotificationsModule } from '../notifications/notifications.module';
import { ExpertsModule } from '../experts/experts.module';
import { BookingsController } from './bookings.controller';
import { BookingCatalogController } from './booking-catalog.controller';
import { BookingsService } from './bookings.service';
import { PanditAvailabilityService } from './pandit-availability.service';
import { PanditQueueService } from './pandit-queue.service';

@Module({
  imports: [
    ExpertsModule,
    forwardRef(() => ChatModule),
    forwardRef(() => NotificationsModule),
  ],
  controllers: [BookingsController, BookingCatalogController],
  providers: [BookingsService, PanditAvailabilityService, PanditQueueService],
  exports: [BookingsService, PanditAvailabilityService, PanditQueueService],
})
export class BookingsModule {}
