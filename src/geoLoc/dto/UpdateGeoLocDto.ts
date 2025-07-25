export class UpdateGeoLocDto {
  location: {
    type: "Point"
    coordinates: [number, number]
  }
}
