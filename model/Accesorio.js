const Hardware = require('./Hardware.js');

class Accesorio extends Hardware {

    #tipo;

    constructor(id, numSerie, nombre, totalExistencias, tipo, plataforma = null) {
        super(id, numSerie, nombre, totalExistencias, plataforma);
        this.#tipo = tipo;
    }

    getTipo() {
        return this.#tipo;
    }

    setTipo(tipo) {
        this.#tipo = tipo;
    }

    toObject() {
        const base = super.toObject();
        return {
            ...base,
            tipo: this.#tipo
        };
    }
}

module.exports = Accesorio;
