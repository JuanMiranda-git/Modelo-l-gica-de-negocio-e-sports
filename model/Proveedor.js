const Usuario = require('./Usuario.js');
const TipoUsuario = require('./TipoUsuario.js');

class Proveedor extends Usuario {

    #empresa;
    #producto;
    #nit;

    constructor(id, tipoDoc, numeroDoc, primerNombre, segundoNombre, primerApellido, segundoApellido,
        edad, fechaNacimiento, sexo, comuna, barrio, direccion, nickname, clave, acudiente, direccionCorreo, empresa, producto, nit) {
        super(id, tipoDoc, numeroDoc, primerNombre, segundoNombre, primerApellido, segundoApellido,
            edad, fechaNacimiento, sexo, comuna, barrio, direccion, nickname, clave, acudiente, direccionCorreo,
            new TipoUsuario(4, 'Proveedor'));
        this.#empresa = empresa;
        this.#producto = producto;
        this.#nit = nit;
    }

    getEmpresa() {
        return this.#empresa;
    }

    getProducto() {
        return this.#producto;
    }

    getNit() {
        return this.#nit;
    }

    setEmpresa(empresa) {
        this.#empresa = empresa;
    }

    setProducto(producto) {
        this.#producto = producto;
    }

    setNit(nit) {
        this.#nit = nit;
    }

    toObject() {
        const base = super.toObject();
        return {
            ...base,
            rol: 'Proveedor',
            empresa: this.#empresa,
            producto: this.#producto,
            nit: this.#nit
        };
    }
}

module.exports = Proveedor;
