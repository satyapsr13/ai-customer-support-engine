import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { AiEngineModule } from './ai-engine/ai-engine.module';

@Module({
  imports: [AuthModule, AiEngineModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
