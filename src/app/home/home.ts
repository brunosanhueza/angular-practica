import { Component, inject, OnInit } from '@angular/core';
import { vehiculo } from '../models/vehiculo';
import { PersonajesService } from '../services/personajes-service';
import { Personajes } from '../models/personajes';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{


  private personajeService = inject(PersonajesService);
  personajes:any[]=[];





  ngOnInit() {
    console.log("ola ppiter");
    console.log(this.vehiculos);
    console.table(this.vehiculos);
    console.error("ERRRROOOOORRR");
    console.warn("Alerta");
    console.info("sus");
    this.cargaPersonaje();
  }

  async cargaPersonaje(){
    const req = await this.personajeService.obtenerPersonajes();
    console.log(req.items[0].gender); //consulta especifica hacia un JSON dentro de un endpoint, items -> posicion -> atributo
    this.personajes = req.items;
    console.log("PERSONAJES: ",this.personajes);
  }





   //propiedades
  nombre : string = "Juanito";
  edad : number = 5;
  numero : number = 13;

  imagen : string = "/img/miataaa.jpeg";


  objeto : any = {
    "nombre":"",
    "edad":12
  };

  objeto2 : any[] = [
    {"nombre": "", "edad": 12}
  ]


  vehiculos:vehiculo[]=[
    {
      color:"rojo",
      id_vehiculo:1,
      imagen:"img/subaru_red.jpeg",
      patente:"GPLX54",
      marca:"Subaru"
    },
    {
      color:"",
      id_vehiculo:2,
      imagen:"",
      patente:"",
      marca:"toyota"
    }
  ]


}