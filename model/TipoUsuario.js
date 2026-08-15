class TipoUsuario {

    #id;
    #nombre;

    constructor(id, nombre) {
        this.#id = id;
        this.#nombre = nombre;
    }

    getId() {
        return this.#id;
    }

    getNombre() {
        return this.#nombre;
    }

    setId(id) {
        this.#id = id;
    }

    setNombre(nombre) {
        this.#nombre = nombre;
    }

    toObject() {
        return {
            id: this.#id,
            nombre: this.#nombre
        };
    }
}

module.exports = TipoUsuario;
