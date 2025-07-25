import { IsString } from "class-validator"

export interface MsGeoLocInterface {
  location: {
    type: string
    coordinates: [number, number]
  }
  _id: number
  objectType: string
  objectId: number
  __v: number
}
