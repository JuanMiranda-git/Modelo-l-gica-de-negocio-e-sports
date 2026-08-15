const Accesorio = require('../model/Accesorio.js');

class ServicioAccesorio {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    crear(id, numSerie, nombre, totalExistencias, tipo, plataforma = null) {
        const accesorio = new Accesorio(id, numSerie, nombre, totalExistencias, tipo, plataforma);
        this.#entidades.push(accesorio);
        return accesorio;
    }

    actualizar(id, numSerie, nombre, totalExistencias, tipo, plataforma) {
        const accesorio = this.obtener(id);
        if (accesorio) {
            accesorio.setNumSerie(numSerie);
            accesorio.setNombre(nombre);
            accesorio.setTotalExistencias(totalExistencias);
            accesorio.setTipo(tipo);
            accesorio.setPlataforma(plataforma);
        }
        return accesorio;
    }

    eliminar(id) {
        const antes = this.#entidades.length;
        this.#entidades = this.#entidades.filter((a) => a.getId() !== id);
        return this.#entidades.length < antes;
    }

    obtener(id) {
        return this.#entidades.find((a) => a.getId() === id) || null;
    }

    listar() {
        return this.#entidades;
    }
}

module.exports = ServicioAccesorio;
