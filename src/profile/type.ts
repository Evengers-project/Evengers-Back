import { Profile } from "@prisma/client"

export type ProfileWithOptionalScore = Pick<Profile, "userId" | "firstname" | "lastname"> & {
  averageScore?: number
}
