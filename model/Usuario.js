const TipoUsuario = require('./TipoUsuario.js');
const Telefono = require('./Telefono.js');
const PerfilSocial = require('./PerfilSocial.js');

class Usuario {

    #id;
    #tipoDoc;
    #numeroDoc;
    #primerNombre;
    #segundoNombre;
    #primerApellido;
    #segundoApellido;
    #edad;
    #fechaNacimiento;
    #sexo;
    #comuna;
    #barrio;
    #direccion;
    #nickname;
    #clave;
    #acudiente;
    #direccionCorreo;
    #tipoUsuario;
    #telefonos;
    #perfilesSociales;
    #logros;

    constructor(id, tipoDoc, numeroDoc, primerNombre, segundoNombre, primerApellido, segundoApellido,
        edad, fechaNacimiento, sexo, comuna, barrio, direccion, nickname, clave, acudiente, direccionCorreo, tipoUsuario) {
        this.#id = id;
        this.#tipoDoc = tipoDoc;
        this.#numeroDoc = numeroDoc;
        this.#primerNombre = primerNombre;
        this.#segundoNombre = segundoNombre;
        this.#primerApellido = primerApellido;
        this.#segundoApellido = segundoApellido;
        this.#edad = edad;
        this.#fechaNacimiento = fechaNacimiento;
        this.#sexo = sexo;
        this.#comuna = comuna;
        this.#barrio = barrio;
        this.#direccion = direccion;
        this.#nickname = nickname;
        this.#clave = clave;
        this.#acudiente = acudiente;
        this.#direccionCorreo = direccionCorreo;
        this.#tipoUsuario = tipoUsuario instanceof TipoUsuario ? tipoUsuario : null;
        this.#telefonos = [];
        this.#perfilesSociales = [];
        this.#logros = [];
    }

    getId() {
        return this.#id;
    }

    getTipoDoc() {
        return this.#tipoDoc;
    }

    getNumeroDoc() {
        return this.#numeroDoc;
    }

    getPrimerNombre() {
        return this.#primerNombre;
    }

    getSegundoNombre() {
        return this.#segundoNombre;
    }

    getPrimerApellido() {
        return this.#primerApellido;
    }

    getSegundoApellido() {
        return this.#segundoApellido;
    }

    getEdad() {
        return this.#edad;
    }

    getFechaNacimiento() {
        return this.#fechaNacimiento;
    }

    getSexo() {
        return this.#sexo;
    }

    getComuna() {
        return this.#comuna;
    }

    getBarrio() {
        return this.#barrio;
    }

    getDireccion() {
        return this.#direccion;
    }

    getNickname() {
        return this.#nickname;
    }

    getClave() {
        return this.#clave;
    }

    getAcudiente() {
        return this.#acudiente;
    }

    getDireccionCorreo() {
        return this.#direccionCorreo;
    }

    getTipoUsuario() {
        return this.#tipoUsuario;
    }

    //18 getters solo en una clase (ㆆ_ㆆ)

    setId(id) {
        this.#id = id;
    }

    setTipoDoc(tipoDoc) {
        this.#tipoDoc = tipoDoc;
    }

    setNumeroDoc(numeroDoc) {
        this.#numeroDoc = numeroDoc;
    }

    setPrimerNombre(primerNombre) {
        this.#primerNombre = primerNombre;
    }

    setSegundoNombre(segundoNombre) {
        this.#segundoNombre = segundoNombre;
    }

    setPrimerApellido(primerApellido) {
        this.#primerApellido = primerApellido;
    }

    setSegundoApellido(segundoApellido) {
        this.#segundoApellido = segundoApellido;
    }

    setEdad(edad) {
        this.#edad = edad;
    }

    setFechaNacimiento(fechaNacimiento) {
        this.#fechaNacimiento = fechaNacimiento;
    }

    setSexo(sexo) {
        this.#sexo = sexo;
    }

    setComuna(comuna) {
        this.#comuna = comuna;
    }

    setBarrio(barrio) {
        this.#barrio = barrio;
    }

    setDireccion(direccion) {
        this.#direccion = direccion;
    }

    setNickname(nickname) {
        this.#nickname = nickname;
    }

    setClave(clave) {
        this.#clave = clave;
    }

    setAcudiente(acudiente) {
        this.#acudiente = acudiente;
    }

    setDireccionCorreo(direccionCorreo) {
        this.#direccionCorreo = direccionCorreo;
    }

    setTipoUsuario(tipoUsuario) {
        if (tipoUsuario instanceof TipoUsuario) {
            this.#tipoUsuario = tipoUsuario;
        }
    }

    agregarTelefono(telefono) {
        if (telefono instanceof Telefono) {
            this.#telefonos.push(telefono);
        }
    }

    eliminarTelefono(idTelefono) {
        const antes = this.#telefonos.length;
        this.#telefonos = this.#telefonos.filter((t) => t.getId() !== idTelefono);
        return this.#telefonos.length < antes;
    }

    listarTelefonos() {
        return this.#telefonos;
    }

    agregarPerfilSocial(perfil) {
        if (perfil instanceof PerfilSocial) {
            this.#perfilesSociales.push(perfil);
        }
    }

    eliminarPerfilSocial(urlPerfil) {
        const antes = this.#perfilesSociales.length;
        this.#perfilesSociales = this.#perfilesSociales.filter((p) => p.getUrlPerfil() !== urlPerfil);
        return this.#perfilesSociales.length < antes;
    }

    listarPerfilesSociales() {
        return this.#perfilesSociales;
    }

    asignarLogro(logro) {
        this.#logros.push(logro);
    }

    eliminarLogro(idLogro) {
        const antes = this.#logros.length;
        this.#logros = this.#logros.filter((l) => l.getId() !== idLogro);
        return this.#logros.length < antes;
    }

    listarLogros() {
        return this.#logros;
    }

    getPuntosTrofeos() {
        return this.#logros.reduce((total, logro) => total + logro.getPuntosAdquisicion(), 0);
    }

    getNombreCompleto() {
        const nombres = [this.#primerNombre, this.#segundoNombre].filter(Boolean).join(' ');
        const apellidos = [this.#primerApellido, this.#segundoApellido].filter(Boolean).join(' ');
        return [nombres, apellidos].filter(Boolean).join(' ');
    }

    esMenorDeEdad() {
        return this.#edad < 18 || this.#acudiente !== null;
    }

    toObject() {
        return {
            id: this.#id,
            tipoDoc: this.#tipoDoc,
            numeroDoc: this.#numeroDoc,
            nombreCompleto: this.getNombreCompleto(),
            edad: this.#edad,
            fechaNacimiento: this.#fechaNacimiento,
            sexo: this.#sexo,
            comuna: this.#comuna,
            barrio: this.#barrio,
            direccion: this.#direccion,
            nickname: this.#nickname,
            acudiente: this.#acudiente,
            direccionCorreo: this.#direccionCorreo,
            tipoUsuario: this.#tipoUsuario ? this.#tipoUsuario.getNombre() : null,
            telefonos: this.#telefonos.map((t) => t.toObject()),
            perfilesSociales: this.#perfilesSociales.map((p) => p.toObject()),
            logros: this.#logros.map((l) => l.toObject()),
            puntosTrofeos: this.getPuntosTrofeos()
        };
    }
}

module.exports = Usuario;
