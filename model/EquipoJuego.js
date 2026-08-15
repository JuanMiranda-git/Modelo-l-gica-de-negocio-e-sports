const Atleta = require('./Atleta.js');

class EquipoJuego {

    #id;
    #nombre;
    #juego;
    #horasAcumuladas;
    #nivel;
    #atletas;
    #logros;
    #puntosExperiencia;

    constructor(id, nombre, juego, horasAcumuladas = 0, nivel = 0) {
        this.#id = id;
        this.#nombre = nombre;
        this.#juego = juego;
        this.#horasAcumuladas = horasAcumuladas;
        this.#nivel = nivel;
        this.#atletas = [];
        this.#logros = [];
        this.#puntosExperiencia = 0;
    }

    getId() {
        return this.#id;
    }

    getNombre() {
        return this.#nombre;
    }

    getJuego() {
        return this.#juego;
    }

    getHorasAcumuladas() {
        return this.#horasAcumuladas;
    }

    getNivel() {
        return this.#nivel;
    }

    getPuntosExperiencia() {
        return this.#puntosExperiencia;
    }

    setId(id) {
        this.#id = id;
    }

    setNombre(nombre) {
        this.#nombre = nombre;
    }

    setJuego(juego) {
        this.#juego = juego;
    }

    setHorasAcumuladas(horasAcumuladas) {
        this.#horasAcumuladas = horasAcumuladas;
    }

    setNivel(nivel) {
        this.#nivel = nivel;
    }

    asignarPuntosExperiencia(puntos) {
        if (puntos > 0) {
            this.#puntosExperiencia += puntos;
        }
    }

    agregarAtleta(atleta) {
        if (atleta instanceof Atleta && !this.#atletas.some((a) => a.getNumeroDoc() === atleta.getNumeroDoc())) {
            this.#atletas.push(atleta);
            atleta.setEquipo(this);
        }
    }

    eliminarAtleta(numeroDoc) {
        const antes = this.#atletas.length;
        this.#atletas = this.#atletas.filter((a) => a.getNumeroDoc() !== numeroDoc);
        return this.#atletas.length < antes;
    }

    listarAtletas() {
        return this.#atletas;
    }

    asignarLogro(logro) {
        if (!this.#logros.some((l) => l.getId() === logro.getId())) {
            this.#logros.push(logro);
        }
    }

    eliminarLogro(idLogro) {
        const antes = this.#logros.length;
        this.#logros = this.#logros.filter((l) => l.getId() !== idLogro);
        return this.#logros.length < antes;
    }

    listarLogros() {
        return this.#logros;
    }

    sumarHoras(horas) {
        if (horas > 0) {
            this.#horasAcumuladas += horas;
        }
    }

    getPuntosTrofeos() {
        return this.#logros.reduce((total, logro) => total + logro.getPuntosAdquisicion(), 0);
    }

    calcularNivel() {
        const trofeosJugadores = this.#atletas.reduce((total, atleta) => total + atleta.getPuntosTrofeos(), 0);
        this.#nivel = trofeosJugadores + this.getPuntosTrofeos();
        return this.#nivel;
    }

    toObject() {
        return {
            id: this.#id,
            nombre: this.#nombre,
            juego: this.#juego ? this.#juego.getNombre() : null,
            horasAcumuladas: this.#horasAcumuladas,
            nivel: this.#nivel,
            atletas: this.#atletas.map((a) => a.getNickname()),
            logros: this.#logros.map((l) => l.toObject()),
            puntosExperiencia: this.#puntosExperiencia
        };
    }
}

module.exports = EquipoJuego;
