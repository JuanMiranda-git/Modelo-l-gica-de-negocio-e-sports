class Telefono {

    #id;
    #tipo;
    #numero;

    constructor(id, tipo, numero) {
        this.#id = id;
        this.#tipo = tipo;
        this.#numero = numero;
    }

    getId() {
        return this.#id;
    }

    getTipo() {
        return this.#tipo;
    }

    getNumero() {
        return this.#numero;
    }

    setId(id) {
        this.#id = id;
    }

    setTipo(tipo) {
        this.#tipo = tipo;
    }

    setNumero(numero) {
        this.#numero = numero;
    }

    toObject() {
        return {
            id: this.#id,
            tipo: this.#tipo,
            numero: this.#numero
        };
    }
}

module.exports = Telefono;
