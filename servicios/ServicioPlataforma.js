const Plataforma = require('../model/Plataforma.js');
const InventarioJuego = require('../model/InventarioJuego.js');

class ServicioPlataforma {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    crear(id, nombre, marca, totalConsolas = 0) {
        const plataforma = new Plataforma(id, nombre, marca, totalConsolas);
        this.#entidades.push(plataforma);
        return plataforma;
    }

    actualizar(id, nombre, marca) {
        const plataforma = this.obtener(id);
        if (plataforma) {
            plataforma.setNombre(nombre);
            plataforma.setMarca(marca);
        }
        return plataforma;
    }

    eliminar(id) {
        const antes = this.#entidades.length;
        this.#entidades = this.#entidades.filter((p) => p.getId() !== id);
        return this.#entidades.length < antes;
    }

    obtener(id) {
        return this.#entidades.find((p) => p.getId() === id) || null;
    }

    listar() {
        return this.#entidades;
    }

    agregarConsola(idPlataforma, consola) {
        const plataforma = this.obtener(idPlataforma);
        if (plataforma) {
            plataforma.agregarConsola(consola);
            consola.setPlataforma(plataforma);
        }
        return plataforma;
    }

    eliminarConsola(idPlataforma, numSerie) {
        const plataforma = this.obtener(idPlataforma);
        return plataforma ? plataforma.eliminarConsola(numSerie) : false;
    }

    agregarAccesorio(idPlataforma, accesorio) {
        const plataforma = this.obtener(idPlataforma);
        if (plataforma) {
            plataforma.agregarAccesorio(accesorio);
            accesorio.setPlataforma(plataforma);
        }
        return plataforma;
    }

    eliminarAccesorio(idPlataforma, numSerie) {
        const plataforma = this.obtener(idPlataforma);
        return plataforma ? plataforma.eliminarAccesorio(numSerie) : false;
    }

    agregarJuego(idPlataforma, juego, total) {
        const plataforma = this.obtener(idPlataforma);
        if (!plataforma) {
            return null;
        }
        const inventario = new InventarioJuego(plataforma, juego, total);
        plataforma.agregarInventario(inventario);
        juego.agregarInventario(inventario);
        return inventario;
    }

    listarJuegos(idPlataforma) {
        const plataforma = this.obtener(idPlataforma);
        return plataforma ? plataforma.listarJuegos() : [];
    }
}

module.exports = ServicioPlataforma;
