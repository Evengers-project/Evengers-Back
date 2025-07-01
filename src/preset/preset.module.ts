import { Module } from "@nestjs/common"
import { PresetService } from "./preset.service"
import { PresetController } from "./preset.controller"
import { TypeModule } from "src/type/type.module"
import { AbilityModule } from "src/ability/ability.module"
import { EventhasabilityModule } from "src/eventhasability/eventhasability.module"

@Module({
  imports: [TypeModule, AbilityModule, EventhasabilityModule],
  providers: [PresetService],
  controllers: [PresetController],
  exports: [PresetService],
})
export class PresetModule {}
