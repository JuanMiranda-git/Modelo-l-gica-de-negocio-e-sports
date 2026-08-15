const RedSocial = require('../model/RedSocial.js');

class ServicioRedSocial {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    crear(id, nombre, url) {
        const red = new RedSocial(id, nombre, url);
        this.#entidades.push(red);
        return red;
    }

    actualizar(id, nombre, url) {
        const red = this.obtener(id);
        if (red) {
            red.setNombre(nombre);
            red.setUrl(url);
        }
        return red;
    }

    eliminar(id) {
        const antes = this.#entidades.length;
        this.#entidades = this.#entidades.filter((r) => r.getId() !== id);
        return this.#entidades.length < antes;
    }

    obtener(id) {
        return this.#entidades.find((r) => r.getId() === id) || null;
    }

    listar() {
        return this.#entidades;
    }
}

module.exports = ServicioRedSocial;
