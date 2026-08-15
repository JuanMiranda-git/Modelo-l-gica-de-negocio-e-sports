const Juego = require('../model/Juego.js');
const InventarioJuego = require('../model/InventarioJuego.js');

class ServicioJuego {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    crear(id, nombre, esrb, estudioDesarrollador, numeroJugadores, tipo, totalExistencias) {
        const juego = new Juego(id, nombre, esrb, estudioDesarrollador, numeroJugadores, tipo, totalExistencias);
        this.#entidades.push(juego);
        return juego;
    }

    actualizar(id, nombre, esrb, estudioDesarrollador, numeroJugadores, tipo, totalExistencias) {
        const juego = this.obtener(id);
        if (juego) {
            juego.setNombre(nombre);
            juego.setEsrb(esrb);
            juego.setEstudioDesarrollador(estudioDesarrollador);
            juego.setNumeroJugadores(numeroJugadores);
            juego.setTipo(tipo);
            juego.setTotalExistencias(totalExistencias);
        }
        return juego;
    }

    eliminar(id) {
        const antes = this.#entidades.length;
        this.#entidades = this.#entidades.filter((j) => j.getId() !== id);
        return this.#entidades.length < antes;
    }

    obtener(id) {
        return this.#entidades.find((j) => j.getId() === id) || null;
    }

    listar() {
        return this.#entidades;
    }

    agregarPlataforma(idJuego, plataforma, total) {
        const juego = this.obtener(idJuego);
        if (!juego) {
            return null;
        }
        const inventario = new InventarioJuego(plataforma, juego, total);
        juego.agregarInventario(inventario);
        plataforma.agregarInventario(inventario);
        return inventario;
    }
}

module.exports = ServicioJuego;
