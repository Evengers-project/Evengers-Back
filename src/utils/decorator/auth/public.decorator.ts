import { SetMetadata } from "@nestjs/common"
//Création décorateur isPublic, si une route l'utilise elle sera epargné par le guard
export const IS_PUBLIC_KEY = "isPublic"
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true)
