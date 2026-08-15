const EquipoJuego = require('../model/EquipoJuego.js');

class ServicioEquipoJuego {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    crear(id, nombre, juego, horasAcumuladas = 0, nivel = 0) {
        const equipo = new EquipoJuego(id, nombre, juego, horasAcumuladas, nivel);
        this.#entidades.push(equipo);
        return equipo;
    }

    actualizar(id, nombre, juego) {
        const equipo = this.obtener(id);
        if (equipo) {
            equipo.setNombre(nombre);
            equipo.setJuego(juego);
        }
        return equipo;
    }

    eliminar(id) {
        const antes = this.#entidades.length;
        this.#entidades = this.#entidades.filter((e) => e.getId() !== id);
        return this.#entidades.length < antes;
    }

    obtener(id) {
        return this.#entidades.find((e) => e.getId() === id) || null;
    }

    listar() {
        return this.#entidades;
    }

    agregarAtleta(idEquipo, atleta) {
        const equipo = this.obtener(idEquipo);
        if (equipo) {
            equipo.agregarAtleta(atleta);
        }
        return equipo;
    }

    eliminarAtleta(idEquipo, numeroDoc) {
        const equipo = this.obtener(idEquipo);
        return equipo ? equipo.eliminarAtleta(numeroDoc) : false;
    }

    asignarLogro(idEquipo, logro) {
        const equipo = this.obtener(idEquipo);
        if (equipo) {
            equipo.asignarLogro(logro);
        }
        return equipo;
    }

    quitarLogro(idEquipo, idLogro) {
        const equipo = this.obtener(idEquipo);
        return equipo ? equipo.eliminarLogro(idLogro) : false;
    }

    sumarHoras(idEquipo, horas) {
        const equipo = this.obtener(idEquipo);
        if (equipo) {
            equipo.sumarHoras(horas);
        }
        return equipo;
    }

    recalcularNivel(idEquipo) {
        const equipo = this.obtener(idEquipo);
        return equipo ? equipo.calcularNivel() : null;
    }
}

module.exports = ServicioEquipoJuego;
