import { Injectable } from "@nestjs/common"
import axios from "axios"

@Injectable()
export class GeoLocService {
  private readonly baseUrl = "https://nominatim.openstreetmap.org/search"

  async search(q: string): Promise<any> {
    const params = new URLSearchParams({
      q,
      format: "geojson",
      addressdetails: "1",
      limit: "5",
    })
    const url = `${this.baseUrl}?${params.toString()}`
    const response = await axios.get(url)

    // attendre 1 seconde avant de rendre la réponse
    await new Promise((resolve) => setTimeout(resolve, 1000))
    return response.data
  }
}
