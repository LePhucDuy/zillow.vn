import { Module } from "@nestjs/common";
import { PublicAnalyticsController } from "./public-analytics.controller";
import { PublicAnalyticsService } from "./public-analytics.service";

@Module({
    controllers: [PublicAnalyticsController],
    providers: [PublicAnalyticsService],
    exports: [PublicAnalyticsService],
})
export class PublicAnalyticsModule {}