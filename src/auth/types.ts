import { Request } from "express"

// payload minimal (ID utilisateur)
export interface Payload {
  sub: number
}
// type alternatif avec Payload en `type`
export type RequestWithPayloadType = Request & { user: Payload }

// étend la Request Express avec le payload JWT
export interface RequestWithPayload extends Request {
  user: Payload
}

// étend la request avec en plus le refreshToken brut (non hashé)
export interface RequestWithPayloadAndRefresh extends RequestWithPayload {
  refreshToken: string
}
