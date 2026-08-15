const Consola = require('../model/Consola.js');

class ServicioConsola {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    crear(id, numSerie, nombre, totalExistencias, dirIp, dirMacUtp5, dirMacWifi, totalControles, plataforma = null) {
        const consola = new Consola(id, numSerie, nombre, totalExistencias, dirIp, dirMacUtp5, dirMacWifi, totalControles, plataforma);
        this.#entidades.push(consola);
        return consola;
    }

    actualizar(id, numSerie, nombre, totalExistencias, dirIp, dirMacUtp5, dirMacWifi, totalControles, plataforma) {
        const consola = this.obtener(id);
        if (consola) {
            consola.setNumSerie(numSerie);
            consola.setNombre(nombre);
            consola.setTotalExistencias(totalExistencias);
            consola.setDirIp(dirIp);
            consola.setDirMacUtp5(dirMacUtp5);
            consola.setDirMacWifi(dirMacWifi);
            consola.setTotalControles(totalControles);
            consola.setPlataforma(plataforma);
        }
        return consola;
    }

    eliminar(id) {
        const antes = this.#entidades.length;
        this.#entidades = this.#entidades.filter((c) => c.getId() !== id);
        return this.#entidades.length < antes;
    }

    obtener(id) {
        return this.#entidades.find((c) => c.getId() === id) || null;
    }

    listar() {
        return this.#entidades;
    }
}

module.exports = ServicioConsola;
