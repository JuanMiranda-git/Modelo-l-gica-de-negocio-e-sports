const Hardware = require('./Hardware.js');

class Consola extends Hardware {

    #dirIp;
    #dirMacUtp5;
    #dirMacWifi;
    #totalControles;

    constructor(id, numSerie, nombre, totalExistencias, dirIp, dirMacUtp5, dirMacWifi, totalControles, plataforma = null) {
        super(id, numSerie, nombre, totalExistencias, plataforma);
        this.#dirIp = dirIp;
        this.#dirMacUtp5 = dirMacUtp5;
        this.#dirMacWifi = dirMacWifi;
        this.#totalControles = totalControles;
    }

    getDirIp() {
        return this.#dirIp;
    }

    getDirMacUtp5() {
        return this.#dirMacUtp5;
    }

    getDirMacWifi() {
        return this.#dirMacWifi;
    }

    getTotalControles() {
        return this.#totalControles;
    }

    setDirIp(dirIp) {
        this.#dirIp = dirIp;
    }

    setDirMacUtp5(dirMacUtp5) {
        this.#dirMacUtp5 = dirMacUtp5;
    }

    setDirMacWifi(dirMacWifi) {
        this.#dirMacWifi = dirMacWifi;
    }

    setTotalControles(totalControles) {
        this.#totalControles = totalControles;
    }

    toObject() {
        const base = super.toObject();
        return {
            ...base,
            dirIp: this.#dirIp,
            dirMacUtp5: this.#dirMacUtp5,
            dirMacWifi: this.#dirMacWifi,
            totalControles: this.#totalControles
        };
    }
}

module.exports = Consola;
