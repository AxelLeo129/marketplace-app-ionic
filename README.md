## SIT Marketplace App

### Colaboradores
<table>
  <tr>
    <td align="center"><a style="color: black" href=""><img src="https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/6061da2200b79f0070ac9506/fbbbe30d-d168-46ec-844b-82adc38065f2/128" width="100" height="100" alt="Bryan Cruz"><br>Josue OTB</a></td>
    <td align="center"><a style="color: black" href="https://github.com/AxelLeo129"><img src="https://avatar-management--avatars.us-west-2.prod.public.atl-paas.net/712020:94df7b42-2a6b-40ac-ba0f-be8da19aaa92/7e46fdd0-8d69-487a-92f8-37bbe273e4ff/128" width="100" height="100" alt="Axel Leonardo"><br>Axel Leonardo</a></td>
  </tr>
</table>

Realizado con las siguientes tecnologías:

- Node JS v26.15.1
- NPM v11
- Javascript
- TypeScript 6.0
- Angular 22.3
- Ionic 9.1
- Capacitor 9.2

## Instalación

Sigue estos pasos para configurar el proyecto localmente:

1. Clonar repositorio

    Abre una terminal y ejecuta el siguiente comando para clonar el repositorio:
    bash
    git clone https://github.com/codesmartds/big-boss
    

2. Instalar Node JS y agregar entorno local

    Asegúrate tener la versión de Node JS v26 (ver `.nvmrc`) instalada. Si aún no lo tienes, puedes descargarlo desde la [página oficial de Node JS](https://nodejs.org/en/download).
    
    Haz lo mismo con Angular 22. Si aún no lo tienes, puedes descargarlo desde la [página oficial de Angular](https://angular.dev/overview).

    Igualmente debes de instalar Ionic. Si aún no cuentas con él, puedes descargarlo desde la [página oficial de Ionic](https://ionicframework.com/docs/intro/cli)

    Una vez instaladas las herramientas, abre una terminar el proyecto y realiza lo siguiente:
    
    - Instala las dependencias: 
    bash
    npm install
    
    
4. Ejecutar el proyecto

    Para ejecutar el proyecto, dentro de la misma terminal ejecuta el siguiente comando (abre http://localhost:8100):
    bash
    npm start
    

5. Usar la API Flask local (opcional)

    Por defecto la app usa la API de dev (`dev.yoibop.app`). Para apuntar a Flask en tu máquina:
    bash
    npm run start:local
    
    Usa `src/environments/environment.local.ts` (`http://127.0.0.1:8000`).
    Ahí también va la API key de Google Maps (`googleMapsApiKey`) del proyecto de SIT.

## Licencia

MIT

Free Software, software to learn!