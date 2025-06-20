import { Request } from "express"

export interface RequestWithPayloadAndRefresh extends RequestWithPayload {
  refresh_token: string
}
export interface RequestWithPayload extends Request {
  user: Payload
}

export interface Payload {
  sub: number
  roleId: number
}

export interface JwtPayload {
  id: number
  email: string
  roleId: number
  iat?: number
  exp?: number
}
