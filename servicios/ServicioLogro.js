const Logro = require('../model/Logro.js');

class ServicioLogro {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    crear(id, nombre, puntosAdquisicion, juego, tipo) {
        const logro = new Logro(id, nombre, puntosAdquisicion, juego, tipo);
        this.#entidades.push(logro);
        return logro;
    }

    actualizar(id, nombre, puntosAdquisicion, juego, tipo) {
        const logro = this.obtener(id);
        if (logro) {
            logro.setNombre(nombre);
            logro.setPuntosAdquisicion(puntosAdquisicion);
            logro.setJuego(juego);
            logro.setTipo(tipo);
        }
        return logro;
    }

    eliminar(id) {
        const antes = this.#entidades.length;
        this.#entidades = this.#entidades.filter((l) => l.getId() !== id);
        return this.#entidades.length < antes;
    }

    obtener(id) {
        return this.#entidades.find((l) => l.getId() === id) || null;
    }

    listar() {
        return this.#entidades;
    }
}

module.exports = ServicioLogro;
