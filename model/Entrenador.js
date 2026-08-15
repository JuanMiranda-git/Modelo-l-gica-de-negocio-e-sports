const Usuario = require('./Usuario.js');
const TipoUsuario = require('./TipoUsuario.js');

class Entrenador extends Usuario {

    #juego;
    #equipos;

    constructor(id, tipoDoc, numeroDoc, primerNombre, segundoNombre, primerApellido, segundoApellido,
        edad, fechaNacimiento, sexo, comuna, barrio, direccion, nickname, clave, acudiente, direccionCorreo, juego = null) {
        super(id, tipoDoc, numeroDoc, primerNombre, segundoNombre, primerApellido, segundoApellido,
            edad, fechaNacimiento, sexo, comuna, barrio, direccion, nickname, clave, acudiente, direccionCorreo,
            new TipoUsuario(2, 'Entrenador'));
        this.#juego = juego;
        this.#equipos = [];
    }

    getJuego() {
        return this.#juego;
    }

    setJuego(juego) {
        this.#juego = juego;
    }

    asignarEquipo(equipo) {
        if (!this.#equipos.some((e) => e.getId() === equipo.getId())) {
            this.#equipos.push(equipo);
        }
    }

    quitarEquipo(idEquipo) {
        const antes = this.#equipos.length;
        this.#equipos = this.#equipos.filter((e) => e.getId() !== idEquipo);
        return this.#equipos.length < antes;
    }

    listarEquipos() {
        return this.#equipos;
    }

    toObject() {
        const base = super.toObject();
        return {
            ...base,
            rol: 'Entrenador',
            juego: this.#juego ? this.#juego.getNombre() : null,
            equipos: this.#equipos.map((e) => e.getNombre())
        };
    }
}

module.exports = Entrenador;
