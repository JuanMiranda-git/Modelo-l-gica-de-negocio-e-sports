class Plataforma {

    #id;
    #nombre;
    #marca;
    #totalConsolas;
    #consolas;
    #accesorios;
    #inventario;

    constructor(id, nombre, marca, totalConsolas = 0) {
        this.#id = id;
        this.#nombre = nombre;
        this.#marca = marca;
        this.#totalConsolas = totalConsolas;
        this.#consolas = [];
        this.#accesorios = [];
        this.#inventario = [];
    }

    getId() {
        return this.#id;
    }

    getNombre() {
        return this.#nombre;
    }

    getMarca() {
        return this.#marca;
    }

    getTotalConsolas() {
        return this.#totalConsolas;
    }

    setId(id) {
        this.#id = id;
    }

    setNombre(nombre) {
        this.#nombre = nombre;
    }

    setMarca(marca) {
        this.#marca = marca;
    }

    setTotalConsolas(totalConsolas) {
        this.#totalConsolas = totalConsolas;
    }

    agregarConsola(consola) {
        this.#consolas.push(consola);
        this.#totalConsolas = this.#consolas.length;
    }

    eliminarConsola(numSerie) {
        const antes = this.#consolas.length;
        this.#consolas = this.#consolas.filter((c) => c.getNumSerie() !== numSerie);
        this.#totalConsolas = this.#consolas.length;
        return this.#consolas.length < antes;
    }

    listarConsolas() {
        return this.#consolas;
    }

    agregarAccesorio(accesorio) {
        this.#accesorios.push(accesorio);
    }

    eliminarAccesorio(numSerie) {
        const antes = this.#accesorios.length;
        this.#accesorios = this.#accesorios.filter((a) => a.getNumSerie() !== numSerie);
        return this.#accesorios.length < antes;
    }

    listarAccesorios() {
        return this.#accesorios;
    }

    agregarInventario(inventario) {
        this.#inventario.push(inventario);
    }

    eliminarInventario(idJuego) {
        const antes = this.#inventario.length;
        this.#inventario = this.#inventario.filter((inv) => inv.getJuego().getId() !== idJuego);
        return this.#inventario.length < antes;
    }

    listarJuegos() {
        return this.#inventario.map((inv) => inv.getJuego());
    }

    toObject() {
        return {
            id: this.#id,
            nombre: this.#nombre,
            marca: this.#marca,
            totalConsolas: this.#totalConsolas,
            consolas: this.#consolas.map((c) => c.toObject()),
            accesorios: this.#accesorios.map((a) => a.toObject()),
            juegos: this.listarJuegos().map((j) => j.getNombre())
        };
    }
}

module.exports = Plataforma;
