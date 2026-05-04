import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { Personajes } from '../models/personajes';

@Injectable({
  providedIn: 'root',
})
export class PersonajesService {

  private http = inject(HttpClient);

  private url = "https://dragonball-api.com/api/characters";

  async obtenerPersonajes(){
    return await lastValueFrom(this.http.get<Personajes>(this.url));
  }

}
