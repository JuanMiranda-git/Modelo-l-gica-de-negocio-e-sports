class Juego {

    #id;
    #nombre;
    #esrb;
    #estudioDesarrollador;
    #numeroJugadores;
    #tipo;
    #totalExistencias;
    #inventario;

    constructor(id, nombre, esrb, estudioDesarrollador, numeroJugadores, tipo, totalExistencias) {
        this.#id = id;
        this.#nombre = nombre;
        this.#esrb = esrb;
        this.#estudioDesarrollador = estudioDesarrollador;
        this.#numeroJugadores = numeroJugadores;
        this.#tipo = tipo;
        this.#totalExistencias = totalExistencias;
        this.#inventario = [];
    }

    getId() {
        return this.#id;
    }

    getNombre() {
        return this.#nombre;
    }

    getEsrb() {
        return this.#esrb;
    }

    getEstudioDesarrollador() {
        return this.#estudioDesarrollador;
    }

    getNumeroJugadores() {
        return this.#numeroJugadores;
    }

    getTipo() {
        return this.#tipo;
    }

    getTotalExistencias() {
        return this.#totalExistencias;
    }

    setId(id) {
        this.#id = id;
    }

    setNombre(nombre) {
        this.#nombre = nombre;
    }

    setEsrb(esrb) {
        this.#esrb = esrb;
    }

    setEstudioDesarrollador(estudioDesarrollador) {
        this.#estudioDesarrollador = estudioDesarrollador;
    }

    setNumeroJugadores(numeroJugadores) {
        this.#numeroJugadores = numeroJugadores;
    }

    setTipo(tipo) {
        this.#tipo = tipo;
    }

    setTotalExistencias(totalExistencias) {
        this.#totalExistencias = totalExistencias;
    }

    agregarInventario(inventario) {
        this.#inventario.push(inventario);
    }

    eliminarInventario(idPlataforma) {
        this.#inventario = this.#inventario.filter((inv) => inv.getPlataforma().getId() !== idPlataforma);
    }

    listarInventario() {
        return this.#inventario;
    }

    listarPlataformas() {
        return this.#inventario.map((inv) => inv.getPlataforma());
    }

    toObject() {
        return {
            id: this.#id,
            nombre: this.#nombre,
            esrb: this.#esrb,
            estudioDesarrollador: this.#estudioDesarrollador,
            numeroJugadores: this.#numeroJugadores,
            tipo: this.#tipo,
            totalExistencias: this.#totalExistencias,
            plataformas: this.listarPlataformas().map((p) => p.getNombre())
        };
    }
}

module.exports = Juego;
