class RedSocial {

    #id;
    #nombre;
    #url;

    constructor(id, nombre, url) {
        this.#id = id;
        this.#nombre = nombre;
        this.#url = url;
    }

    getId() {
        return this.#id;
    }

    getNombre() {
        return this.#nombre;
    }

    getUrl() {
        return this.#url;
    }

    setId(id) {
        this.#id = id;
    }

    setNombre(nombre) {
        this.#nombre = nombre;
    }

    setUrl(url) {
        this.#url = url;
    }

    toObject() {
        return {
            id: this.#id,
            nombre: this.#nombre,
            url: this.#url
        };
    }
}

module.exports = RedSocial;
