import { Request } from "express"

export interface RequestWithPayloadAndRefresh extends RequestWithPayload {
  refreshToken: string
}
export interface RequestWithPayload extends Request {
  user: Payload
}

export interface Payload {
  sub: number
  roleId: number
}

export interface JwtPayload {
  sub: number
  email: string
  roleId: number
  iat?: number
  exp?: number
}
