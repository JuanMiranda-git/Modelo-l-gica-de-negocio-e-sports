const SesionEntrenamiento = require('../model/SesionEntrenamiento.js');

class ServicioSesionEntrenamiento {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    agendar(id, fechaInicio, fechaFin, juego, arbitro, atleta = null, equipo = null) {
        const sesion = new SesionEntrenamiento(id, fechaInicio, fechaFin, juego, arbitro, atleta, equipo);
        this.#entidades.push(sesion);
        return sesion;
    }

    cancelar(id) {
        const sesion = this.obtener(id);
        if (sesion) {
            sesion.cancelar();
        }
        return sesion;
    }

    cerrar(id) {
        const sesion = this.obtener(id);
        return sesion ? sesion.cerrar() : false;
    }

    asignarPuntosExperiencia(id) {
        const sesion = this.obtener(id);
        return sesion ? sesion.calcularPuntosExperiencia() : null;
    }

    obtener(id) {
        return this.#entidades.find((s) => s.getId() === id) || null;
    }

    listar() {
        return this.#entidades;
    }
}

module.exports = ServicioSesionEntrenamiento;
