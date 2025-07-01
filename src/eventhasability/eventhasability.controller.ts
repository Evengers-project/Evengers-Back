import { Controller, Get, Post, Body, Patch, Param, Delete } from "@nestjs/common"
import { EventhasabilityService } from "./eventhasability.service"

@Controller("eventhasability")
export class EventhasabilityController {
  constructor(private readonly eventhasabilityService: EventhasabilityService) {}
}
