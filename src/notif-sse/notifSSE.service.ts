import { Injectable } from "@nestjs/common"
import { Subject, Observable } from "rxjs"

@Injectable()
export class NotifSSEService {
  // Array qui stocke tous les clients connectés (chaque client est un Subject RxJS)
  // Un Subject permet d'émettre des valeurs vers plusieurs observateurs
  private clients: Subject<any>[] = []

  // Ajoute un nouveau client à la liste des clients connectés
  addClient(client: Subject<any>) {
    this.clients.push(client)
  }

  // Retire un client de la liste des clients connectés
  // Généralement appelé quand le client se déconnecte
  removeClient(client: Subject<any>) {
    // Filtre le tableau pour exclure le client spécifié
    this.clients = this.clients.filter((c) => c !== client)
  }

  // Diffuse un message à tous les clients connectés
  broadcast(message: string) {
    const event = { data: message }
    // Envoie le message à chaque client connecté    
    this.clients.forEach((c) => c.next(event))
  }

  /**
   * Crée un nouveau stream Observable pour un client
   * Cette méthode est appelée quand un nouveau client veut s'abonner aux notifications
   * @returns Observable qui émet les événements SSE
   */
  getStream(): Observable<any> {
    const subject = new Subject<any>()
    this.addClient(subject)

    // Fonction de nettoyage appelée quand le client se désabonne
    // ou quand la connexion se ferme
    return new Observable((subscriber) => {
      const subscription = subject.subscribe(subscriber)
      return () => {
        this.removeClient(subject)
        subscription.unsubscribe()
      }
    })
  }
}
