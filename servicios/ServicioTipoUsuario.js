const TipoUsuario = require('../model/TipoUsuario.js');

class ServicioTipoUsuario {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    crear(id, nombre) {
        const tipo = new TipoUsuario(id, nombre);
        this.#entidades.push(tipo);
        return tipo;
    }

    actualizar(id, nombre) {
        const tipo = this.obtener(id);
        if (tipo) {
            tipo.setNombre(nombre);
        }
        return tipo;
    }

    eliminar(id) {
        const antes = this.#entidades.length;
        this.#entidades = this.#entidades.filter((t) => t.getId() !== id);
        return this.#entidades.length < antes;
    }

    obtener(id) {
        return this.#entidades.find((t) => t.getId() === id) || null;
    }

    listar() {
        return this.#entidades;
    }
}

module.exports = ServicioTipoUsuario;
