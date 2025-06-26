import { SetMetadata } from "@nestjs/common"

export const NO_CHECK_OWNERSHIP_KEY = "no_check_ownership"

export const NoCheckOwnership = () => SetMetadata(NO_CHECK_OWNERSHIP_KEY, true)
