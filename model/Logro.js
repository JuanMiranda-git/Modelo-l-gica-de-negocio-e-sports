class Logro {

    #id;
    #nombre;
    #puntosAdquisicion;
    #juego;
    #tipo;

    constructor(id, nombre, puntosAdquisicion, juego, tipo) {
        this.#id = id;
        this.#nombre = nombre;
        this.#puntosAdquisicion = puntosAdquisicion;
        this.#juego = juego;
        this.#tipo = tipo;
    }

    getId() {
        return this.#id;
    }

    getNombre() {
        return this.#nombre;
    }

    getPuntosAdquisicion() {
        return this.#puntosAdquisicion;
    }

    getJuego() {
        return this.#juego;
    }

    getTipo() {
        return this.#tipo;
    }

    setId(id) {
        this.#id = id;
    }

    setNombre(nombre) {
        this.#nombre = nombre;
    }

    setPuntosAdquisicion(puntosAdquisicion) {
        this.#puntosAdquisicion = puntosAdquisicion;
    }

    setJuego(juego) {
        this.#juego = juego;
    }

    setTipo(tipo) {
        this.#tipo = tipo;
    }

    toObject() {
        return {
            id: this.#id,
            nombre: this.#nombre,
            puntosAdquisicion: this.#puntosAdquisicion,
            juego: this.#juego ? this.#juego.getNombre() : null,
            tipo: this.#tipo
        };
    }
}

module.exports = Logro;
