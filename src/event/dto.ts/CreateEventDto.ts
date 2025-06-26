import { IsNotEmpty } from "class-validator"

export class CreateEventDto {
  @IsNotEmpty()
  name: string
  startDate: Date
  endDate: Date
  description: string
  peopleExpected: number
  eventPicture: string
  published: boolean
  addressId: number
  typeId: number
}
