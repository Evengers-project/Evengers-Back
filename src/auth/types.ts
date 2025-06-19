//interface
export interface Payload {
  sub: number
}

export interface RequestWithPayload extends Request {
  user: Payload
}

export interface RequestWithPayloadAndRefresh extends RequestWithPayload {
  refreshToken: string
}

export interface ReturnToken {
  access_token: string
  refresh_token: string
}
