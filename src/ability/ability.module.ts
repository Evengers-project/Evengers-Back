import { forwardRef, Module } from "@nestjs/common"
import { AbilityService } from "./ability.service"
import { AbilityController } from "./ability.controller"
import { PresetModule } from "src/preset/preset.module"

@Module({
  imports: [forwardRef(() => PresetModule)],
  providers: [AbilityService],
  exports: [AbilityService],
  controllers: [AbilityController],
})
export class AbilityModule {}
