import { SetMetadata } from "@nestjs/common"

export const ROLE_LEVEL_KEY = "role_level"

export const RoleLevel = (level: number) => SetMetadata(ROLE_LEVEL_KEY, level)
