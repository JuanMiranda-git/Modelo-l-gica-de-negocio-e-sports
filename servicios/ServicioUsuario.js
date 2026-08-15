const Usuario = require('../model/Usuario.js');
const Atleta = require('../model/Atleta.js');

class ServicioUsuario {

    #entidades;

    constructor() {
        this.#entidades = [];
    }

    registrar(usuario) {
        this.#entidades.push(usuario);
        return usuario;
    }

    actualizar(usuario) {
        const indice = this.#entidades.findIndex((u) => u.getId() === usuario.getId());
        if (indice >= 0) {
            this.#entidades[indice] = usuario;
            return usuario;
        }
        return null;
    }

    eliminar(id) {
        const antes = this.#entidades.length;
        this.#entidades = this.#entidades.filter((u) => u.getId() !== id);
        return this.#entidades.length < antes;
    }

    obtener(id) {
        return this.#entidades.find((u) => u.getId() === id) || null;
    }

    listar() {
        return this.#entidades;
    }

    listarPorTipo(tipo) {
        return this.#entidades.filter((u) => u instanceof tipo);
    }

    asignarLogro(idUsuario, logro) {
        const usuario = this.obtener(idUsuario);
        if (usuario) {
            usuario.asignarLogro(logro);
        }
        return usuario;
    }

    quitarLogro(idUsuario, idLogro) {
        const usuario = this.obtener(idUsuario);
        return usuario ? usuario.eliminarLogro(idLogro) : false;
    }

    agregarTelefono(idUsuario, telefono) {
        const usuario = this.obtener(idUsuario);
        if (usuario) {
            usuario.agregarTelefono(telefono);
        }
        return usuario;
    }

    agregarPerfilSocial(idUsuario, perfil) {
        const usuario = this.obtener(idUsuario);
        if (usuario) {
            usuario.agregarPerfilSocial(perfil);
        }
        return usuario;
    }

    asociarAtletaAEquipo(idAtleta, equipo) {
        const atleta = this.obtener(idAtleta);
        if (atleta instanceof Atleta && equipo) {
            atleta.setEquipo(equipo);
            equipo.agregarAtleta(atleta);
        }
        return atleta;
    }
}

module.exports = ServicioUsuario;
