import { forwardRef, Module } from "@nestjs/common"
import { PresetService } from "./preset.service"
import { PresetController } from "./preset.controller"
import { TypeModule } from "src/type/type.module"
import { AbilityModule } from "src/ability/ability.module"
import { EventHasAbilityModule } from "src/eventHasAbility/eventHasAbility.module"

@Module({
  imports: [TypeModule, forwardRef(() => AbilityModule), EventHasAbilityModule],
  providers: [PresetService],
  controllers: [PresetController],
  exports: [PresetService],
})
export class PresetModule {}
