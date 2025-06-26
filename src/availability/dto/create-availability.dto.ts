export type CreateAvailabilityDtoPayload = CreateAvailabilityDto & {
  userId: number
}

export class CreateAvailabilityDto {
  startDate: Date
  endDate: Date
  associationId: number
}
