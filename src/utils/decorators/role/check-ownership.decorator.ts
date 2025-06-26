import { SetMetadata } from "@nestjs/common"

export const CHECK_OWNERSHIP_META = "check_ownership"

export const CheckOwnership = (methodName: string, service: any) => {
  return SetMetadata(CHECK_OWNERSHIP_META, { methodName, service })
}
