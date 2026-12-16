import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Memy!';
  }

  getHealth(): any {
    return {
      service: 'resistance-api',
      author: 'Emily Leon',
      version: '0.0.1',
    }
  }

  createRegistroAlumnos(): any {
    return {
      nombre: 'key1',
      apellido: 'Emily Leon',
      version: '0.0.1'
    };
  }

  getUsuario(id: string): any {
    return {
      id: id,
      nombre: 'key1 con ID',
      apellido: 'Emily Leon',
      version: '0.0.2'
    };
  }

  getOrdenes(estado: string, pagado: string): any {
    return {
      estado: estado,
      pagado: pagado
    };
  }

  createPerfil(data: any): any {
    return {
      mensaje: 'Registro Incluido',
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad
    };
  }

  modificarPerfil(data: any, id: string): any {
    return {
        mensaje: "Registro Modificado",
        id: id,
        nombre: data.nombre,
        apellido: data.apellido,
        edad: data.edad,
    };
  }
  modificarEdadPerfil(data: any, id: string): any {
    return {
        mensaje: "Registro Modificado",
        id: id,
        nombre: 'Samuel',
        apellido: 'Jackson',
        edad: data.edad,
    };
  }
  
  borrarPerfil(id: string): any {
      return {
          mensaje: "Registro Eliminado Satisfactoriamente",
          id: id,
          nombre: 'Samuel',
          apellido: 'Jackson',
          edad: 70,
      };
  }
}