class InventarioJuego {

    #plataforma;
    #juego;
    #total;

    constructor(plataforma, juego, total) {
        this.#plataforma = plataforma;
        this.#juego = juego;
        this.#total = total;
    }

    getPlataforma() {
        return this.#plataforma;
    }

    getJuego() {
        return this.#juego;
    }

    getTotal() {
        return this.#total;
    }

    setPlataforma(plataforma) {
        this.#plataforma = plataforma;
    }

    setJuego(juego) {
        this.#juego = juego;
    }

    setTotal(total) {
        this.#total = total;
    }

    toObject() {
        return {
            plataforma: this.#plataforma ? this.#plataforma.getNombre() : null,
            juego: this.#juego ? this.#juego.getNombre() : null,
            total: this.#total
        };
    }
}

module.exports = InventarioJuego;
