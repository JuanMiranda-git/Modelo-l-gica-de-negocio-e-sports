class Hardware {

    #id;
    #numSerie;
    #nombre;
    #totalExistencias;
    #plataforma;

    constructor(id, numSerie, nombre, totalExistencias, plataforma = null) {
        this.#id = id;
        this.#numSerie = numSerie;
        this.#nombre = nombre;
        this.#totalExistencias = totalExistencias;
        this.#plataforma = plataforma;
    }

    getId() {
        return this.#id;
    }

    getNumSerie() {
        return this.#numSerie;
    }

    getNombre() {
        return this.#nombre;
    }

    getTotalExistencias() {
        return this.#totalExistencias;
    }

    getPlataforma() {
        return this.#plataforma;
    }

    setId(id) {
        this.#id = id;
    }

    setNumSerie(numSerie) {
        this.#numSerie = numSerie;
    }

    setNombre(nombre) {
        this.#nombre = nombre;
    }

    setTotalExistencias(totalExistencias) {
        this.#totalExistencias = totalExistencias;
    }

    setPlataforma(plataforma) {
        this.#plataforma = plataforma;
    }

    toObject() {
        return {
            id: this.#id,
            numSerie: this.#numSerie,
            nombre: this.#nombre,
            totalExistencias: this.#totalExistencias,
            plataforma: this.#plataforma ? this.#plataforma.getNombre() : null
        };
    }
}

module.exports = Hardware;
