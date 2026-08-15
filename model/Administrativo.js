const Usuario = require('./Usuario.js');
const TipoUsuario = require('./TipoUsuario.js');

class Administrativo extends Usuario {

    #cargo;
    #area;

    constructor(id, tipoDoc, numeroDoc, primerNombre, segundoNombre, primerApellido, segundoApellido,
        edad, fechaNacimiento, sexo, comuna, barrio, direccion, nickname, clave, acudiente, direccionCorreo, cargo, area) {
        super(id, tipoDoc, numeroDoc, primerNombre, segundoNombre, primerApellido, segundoApellido,
            edad, fechaNacimiento, sexo, comuna, barrio, direccion, nickname, clave, acudiente, direccionCorreo,
            new TipoUsuario(3, 'Administrativo'));
        this.#cargo = cargo;
        this.#area = area;
    }

    getCargo() {
        return this.#cargo;
    }

    getArea() {
        return this.#area;
    }

    setCargo(cargo) {
        this.#cargo = cargo;
    }

    setArea(area) {
        this.#area = area;
    }

    toObject() {
        const base = super.toObject();
        return {
            ...base,
            rol: 'Administrativo',
            cargo: this.#cargo,
            area: this.#area
        };
    }
}

module.exports = Administrativo;
