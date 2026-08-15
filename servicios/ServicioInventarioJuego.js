const InventarioJuego = require('../model/InventarioJuego.js');

class ServicioInventarioJuego {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    crear(plataforma, juego, total) {
        const inventario = new InventarioJuego(plataforma, juego, total);
        this.#entidades.push(inventario);
        plataforma.agregarInventario(inventario);
        juego.agregarInventario(inventario);
        return inventario;
    }

    actualizar(idPlataforma, idJuego, total) {
        const inventario = this.obtener(idPlataforma, idJuego);
        if (inventario) {
            inventario.setTotal(total);
        }
        return inventario;
    }

    eliminar(idPlataforma, idJuego) {
        const antes = this.#entidades.length;
        this.#entidades = this.#entidades.filter((inv) =>
            inv.getPlataforma().getId() !== idPlataforma || inv.getJuego().getId() !== idJuego
        );
        return this.#entidades.length < antes;
    }

    obtener(idPlataforma, idJuego) {
        return this.#entidades.find((inv) =>
            inv.getPlataforma().getId() === idPlataforma && inv.getJuego().getId() === idJuego
        ) || null;
    }

    listar() {
        return this.#entidades;
    }
}

module.exports = ServicioInventarioJuego;
