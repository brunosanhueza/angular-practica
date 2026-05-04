export interface vehiculo{
    id_vehiculo: number;
    patente: string;
    imagen:string;
    color:string;
    marca:string;
    cilindrada_motor?:number; //no obligatorio
}