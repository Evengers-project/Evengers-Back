import { CreateEventDto } from "./CreateEventDto";
import {CreateUserhasEventDto} from "../../userhasevent/dto/CreateUserHasEventDto"

export class CreateEventWithOrganizerDto {
  event: CreateEventDto;
  organizer: CreateUserhasEventDto;
}