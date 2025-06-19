import { Request } from "express"

export interface Payload {
  sub: number
  role_id: number
}

export interface RequestWithPayload extends Request {
  user: Payload
}

export interface RequestWithPayloadAndRefresh extends RequestWithPayload {
  refreshToken: string
}
