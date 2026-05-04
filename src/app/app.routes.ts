import { Routes } from '@angular/router';
import { Autos } from './autos/autos';
import { Home } from './home/home';
import { Notfound } from './pages/notfound/notfound';

export const routes: Routes = [


      {

        path: 'autos',
        component: Autos //nombre del componente creado :V
    },
    {
        path: '',
        component: Home
    },
    {
        path: '404',
        component: Notfound
    },
    {
        path: '**', //cualquier url(endpoint) erróneo que no exista será redirigido a 404
        redirectTo: "404"
    }
];
