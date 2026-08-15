const RedSocial = require('./RedSocial.js');

class PerfilSocial {

    #redSocial;
    #urlPerfil;

    constructor(redSocial, urlPerfil) {
        this.#redSocial = redSocial;
        this.#urlPerfil = urlPerfil;
    }

    getRedSocial() {
        return this.#redSocial;
    }

    getUrlPerfil() {
        return this.#urlPerfil;
    }

    setRedSocial(redSocial) {
        this.#redSocial = redSocial;
    }

    setUrlPerfil(urlPerfil) {
        this.#urlPerfil = urlPerfil;
    }

    toObject() {
        return {
            redSocial: this.#redSocial instanceof RedSocial ? this.#redSocial.toObject() : null,
            urlPerfil: this.#urlPerfil
        };
    }
}

module.exports = PerfilSocial;
