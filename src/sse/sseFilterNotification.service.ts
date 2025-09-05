import { Injectable } from "@nestjs/common";

@Injectable()
export class SSEFilterNotificationService {
  
  checkAuth() {
    // vérifier role avec level
  }
  checkUserEvent() {
    // si type = VOLUNTEERREQUEST
    // filtrer les bénévoles déjà booké sur cet event ou un autre sur la date
    // --> envoi notif aux autres moins ces users

    // si type = ASSIGMENT, UPDATE, DELETE
    // filtrer les bénévoles bookés sur cet event 
    // --> envoi notif à ces user
  }
}