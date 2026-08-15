const Atleta = require('./Atleta.js');
const EquipoJuego = require('./EquipoJuego.js');
const Entrenador = require('./Entrenador.js');

class SesionEntrenamiento {

    static PUNTOS_POR_HORA = 10;

    #id;
    #fechaInicio;
    #fechaFin;
    #estado;
    #atleta;
    #equipo;
    #juego;
    #arbitro;
    #puntosExperiencia;

    constructor(id, fechaInicio, fechaFin, juego, arbitro, atleta = null, equipo = null) {
        this.#id = id;
        this.#fechaInicio = fechaInicio;
        this.#fechaFin = fechaFin;
        this.#estado = 'agendada';
        this.#juego = juego;
        this.#arbitro = arbitro;
        this.#atleta = atleta instanceof Atleta ? atleta : null;
        this.#equipo = equipo instanceof EquipoJuego ? equipo : null;
        this.#puntosExperiencia = 0;
    }

    getId() {
        return this.#id;
    }

    getFechaInicio() {
        return this.#fechaInicio;
    }

    getFechaFin() {
        return this.#fechaFin;
    }

    getEstado() {
        return this.#estado;
    }

    getAtleta() {
        return this.#atleta;
    }

    getEquipo() {
        return this.#equipo;
    }

    getJuego() {
        return this.#juego;
    }

    getArbitro() {
        return this.#arbitro;
    }

    getPuntosExperiencia() {
        return this.#puntosExperiencia;
    }

    setId(id) {
        this.#id = id;
    }

    setFechaInicio(fechaInicio) {
        this.#fechaInicio = fechaInicio;
    }

    setFechaFin(fechaFin) {
        this.#fechaFin = fechaFin;
    }

    setAtleta(atleta) {
        this.#atleta = atleta instanceof Atleta ? atleta : null;
    }

    setEquipo(equipo) {
        this.#equipo = equipo instanceof EquipoJuego ? equipo : null;
    }

    setJuego(juego) {
        this.#juego = juego;
    }

    setArbitro(arbitro) {
        this.#arbitro = arbitro instanceof Entrenador ? arbitro : null;
    }

    getDuracionHoras() {
        const horas = (this.#fechaFin - this.#fechaInicio) / 3600000;
        return horas > 0 ? horas : 0;
    }

    calcularPuntosExperiencia() {
        this.#puntosExperiencia = Math.floor(this.getDuracionHoras()) * SesionEntrenamiento.PUNTOS_POR_HORA;
        return this.#puntosExperiencia;
    }

    cancelar() {
        if (this.#estado === 'agendada') {
            this.#estado = 'cancelada';
        }
    }

    cerrar() {
        if (this.#estado !== 'agendada') {
            return false;
        }
        const puntos = this.calcularPuntosExperiencia();
        const horas = this.getDuracionHoras();

        if (this.#atleta !== null) {
            this.#atleta.asignarPuntosExperiencia(puntos);
        }
        if (this.#equipo !== null) {
            this.#equipo.asignarPuntosExperiencia(puntos);
            this.#equipo.sumarHoras(horas);
            this.#equipo.calcularNivel();
        }
        this.#estado = 'cerrada';
        return true;
    }

    toObject() {
        return {
            id: this.#id,
            fechaInicio: this.#fechaInicio,
            fechaFin: this.#fechaFin,
            duracionHoras: this.getDuracionHoras(),
            estado: this.#estado,
            atleta: this.#atleta ? this.#atleta.getNickname() : null,
            equipo: this.#equipo ? this.#equipo.getNombre() : null,
            juego: this.#juego ? this.#juego.getNombre() : null,
            arbitro: this.#arbitro ? this.#arbitro.getNombreCompleto() : null,
            puntosExperiencia: this.#puntosExperiencia
        };
    }
}

module.exports = SesionEntrenamiento;
