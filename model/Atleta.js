const Usuario = require('./Usuario.js');
const TipoUsuario = require('./TipoUsuario.js');

class Atleta extends Usuario {

    #equipo;
    #puntosExperiencia;

    constructor(id, tipoDoc, numeroDoc, primerNombre, segundoNombre, primerApellido, segundoApellido,
        edad, fechaNacimiento, sexo, comuna, barrio, direccion, nickname, clave, acudiente, direccionCorreo, equipo = null) {
        super(id, tipoDoc, numeroDoc, primerNombre, segundoNombre, primerApellido, segundoApellido,
            edad, fechaNacimiento, sexo, comuna, barrio, direccion, nickname, clave, acudiente, direccionCorreo,
            new TipoUsuario(1, 'Atleta'));
        this.#equipo = equipo;
        this.#puntosExperiencia = 0;
    }

    getEquipo() {
        return this.#equipo;
    }

    getPuntosExperiencia() {
        return this.#puntosExperiencia;
    }

    setEquipo(equipo) {
        this.#equipo = equipo;
    }

    asignarPuntosExperiencia(puntos) {
        if (puntos > 0) {
            this.#puntosExperiencia += puntos;
        }
    }

    toObject() {
        const base = super.toObject();
        return {
            ...base,
            rol: 'Atleta',
            equipo: this.#equipo ? this.#equipo.getNombre() : null,
            puntosExperiencia: this.#puntosExperiencia
        };
    }
}

module.exports = Atleta;
