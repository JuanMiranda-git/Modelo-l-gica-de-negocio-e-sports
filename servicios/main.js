const ServicioTipoUsuario = require('./ServicioTipoUsuario.js');
const ServicioUsuario = require('./ServicioUsuario.js');
const ServicioRedSocial = require('./ServicioRedSocial.js');
const ServicioLogro = require('./ServicioLogro.js');
const ServicioJuego = require('./ServicioJuego.js');
const ServicioPlataforma = require('./ServicioPlataforma.js');
const ServicioConsola = require('./ServicioConsola.js');
const ServicioAccesorio = require('./ServicioAccesorio.js');
const ServicioInventarioJuego = require('./ServicioInventarioJuego.js');
const ServicioEquipoJuego = require('./ServicioEquipoJuego.js');
const ServicioSesionEntrenamiento = require('./ServicioSesionEntrenamiento.js');

const Atleta = require('../model/Atleta.js');
const Entrenador = require('../model/Entrenador.js');
const Administrativo = require('../model/Administrativo.js');
const Proveedor = require('../model/Proveedor.js');
const Telefono = require('../model/Telefono.js');
const PerfilSocial = require('../model/PerfilSocial.js');

const servicioTipoUsuario = new ServicioTipoUsuario();
const servicioUsuario = new ServicioUsuario();
const servicioRedSocial = new ServicioRedSocial();
const servicioLogro = new ServicioLogro();
const servicioJuego = new ServicioJuego();
const servicioPlataforma = new ServicioPlataforma();
const servicioConsola = new ServicioConsola();
const servicioAccesorio = new ServicioAccesorio();
const servicioInventarioJuego = new ServicioInventarioJuego();
const servicioEquipoJuego = new ServicioEquipoJuego();
const servicioSesion = new ServicioSesionEntrenamiento();

function seccion(titulo) {
    console.log('\n' + '='.repeat(70));
    console.log('  ' + titulo);
    console.log('='.repeat(70));
}

function linea(etiqueta, valor) {
    console.log(`   ${etiqueta}: ${valor}`);
}

seccion('1. TIPOS DE USUARIO');
const tipoAtleta = servicioTipoUsuario.crear(1, 'Atleta');
const tipoEntrenador = servicioTipoUsuario.crear(2, 'Entrenador');
const tipoAdministrativo = servicioTipoUsuario.crear(3, 'Administrativo');
const tipoProveedor = servicioTipoUsuario.crear(4, 'Proveedor');
servicioTipoUsuario.listar().forEach((t) => linea(t.getId(), t.getNombre()));

seccion('2. JUEGOS');
const juegoFifa = servicioJuego.crear(1, 'FIFA 24', 'E', 'EA Sports', 11, 'fisico', 30);
const juegoLeague = servicioJuego.crear(2, 'League of Legends', 'T', 'Riot Games', 5, 'digital', 0);
const juegoValorant = servicioJuego.crear(3, 'Valorant', 'T', 'Riot Games', 5, 'digital', 0);
const juegoStreetFighter = servicioJuego.crear(4, 'Street Fighter 6', 'T', 'Capcom', 2, 'fisico', 15);
servicioJuego.listar().forEach((j) => linea(j.getId(), `${j.getNombre()} (ESRB: ${j.getEsrb()}, ${j.getTipo()})`));

seccion('3. PLATAFORMAS');
const plataformaXbox = servicioPlataforma.crear(1, 'Xbox Series X', 'Microsoft', 8);
const plataformaPs5 = servicioPlataforma.crear(2, 'PlayStation 5', 'Sony', 6);
const plataformaPc = servicioPlataforma.crear(3, 'PC Gamer', 'Generic', 10);
servicioPlataforma.listar().forEach((p) => linea(p.getId(), `${p.getNombre()} (${p.getMarca()})`));

seccion('4. INVENTARIO DE JUEGOS POR PLATAFORMA (agregación Juego-Plataforma)');
const inv1 = servicioInventarioJuego.crear(plataformaXbox, juegoFifa, 12);
const inv2 = servicioInventarioJuego.crear(plataformaPs5, juegoFifa, 18);
const inv3 = servicioInventarioJuego.crear(plataformaPc, juegoLeague, 1);
const inv4 = servicioInventarioJuego.crear(plataformaPc, juegoValorant, 1);
const inv5 = servicioInventarioJuego.crear(plataformaPs5, juegoStreetFighter, 15);
servicioInventarioJuego.listar().forEach((inv) => linea(`${inv.getPlataforma().getNombre()}`, `${inv.getJuego().getNombre()} x${inv.getTotal()}`));

seccion('5. CONSOLAS Y ACCESORIOS (composición de la plataforma, herencia de Hardware)');
const consolaXbox = servicioConsola.crear(1, 'SX-001', 'Xbox Serie X Sala 1', 2, '192.168.1.10', 'AA:BB:CC:DD:EE:01', 'AA:BB:CC:DD:EE:02', 4);
const consolaPs5 = servicioConsola.crear(2, 'PS5-001', 'PlayStation 5 Sala 2', 1, '192.168.1.11', 'AA:BB:CC:DD:EE:03', 'AA:BB:CC:DD:EE:04', 2);
const consolaPc = servicioConsola.crear(3, 'PC-001', 'PC Gaming 001', 10, '192.168.1.12', 'AA:BB:CC:DD:EE:05', 'AA:BB:CC:DD:EE:06', 1);
servicioPlataforma.agregarConsola(1, consolaXbox);
servicioPlataforma.agregarConsola(2, consolaPs5);
servicioPlataforma.agregarConsola(3, consolaPc);

const accTeclado = servicioAccesorio.crear(1, 'KEY-001', 'Teclado mecánico', 10, 'teclado');
const accMouse = servicioAccesorio.crear(2, 'MOU-001', 'Mouse gamer', 10, 'mouse');
const accVolante = servicioAccesorio.crear(3, 'VOL-001', 'Volante G29', 3, 'volante');
servicioPlataforma.agregarAccesorio(1, accVolante);
servicioPlataforma.agregarAccesorio(2, accTeclado);
servicioPlataforma.agregarAccesorio(3, accMouse);

plataformaXbox.listarConsolas().forEach((c) => linea('Consola', `${c.getNombre()} | IP ${c.getDirIp()} | Controles ${c.getTotalControles()}`));
plataformaPs5.listarAccesorios().forEach((a) => linea('Accesorio', `${a.getNombre()} (${a.getTipo()})`));
linea('Total consolas Xbox', plataformaXbox.getTotalConsolas());

seccion('6. REDES SOCIALES');
const redTwitch = servicioRedSocial.crear(1, 'Twitch', 'https://twitch.tv');
const redInstagram = servicioRedSocial.crear(2, 'Instagram', 'https://instagram.com');
const redDiscord = servicioRedSocial.crear(3, 'Discord', 'https://discord.com');
servicioRedSocial.listar().forEach((r) => linea(r.getId(), `${r.getNombre()} - ${r.getUrl()}`));

seccion('7. LOGROS / TROFEOS');
const logroMvp = servicioLogro.crear(1, 'MVP del torneo', 100, juegoValorant, 'jugador');
const logroRacha = servicioLogro.crear(2, 'Racha de 10 victorias', 50, juegoLeague, 'jugador');
const logroCampeon = servicioLogro.crear(3, 'Campeón de la liga', 200, juegoValorant, 'equipo');
const logroReyesDeLaCancha = servicioLogro.crear(4, 'Reyes de la cancha', 150, juegoFifa, 'equipo');
servicioLogro.listar().forEach((l) => linea(l.getId(), `${l.getNombre()} (${l.getPuntosAdquisicion()} pts, ${l.getTipo()})`));

seccion('8. USUARIOS (herencia: Usuario -> Atleta/Entrenador/Administrativo/Proveedor)');
const atleta1 = new Atleta(1, 'CC', '1036000001', 'Juan', 'Sebastian', 'Perez', 'Gomez', 17, null, 'M', 'Comuna 13', 'San Javier', 'Cra 100 #30-15', 'juampy', 'clave123', '1036000100', 'juampy@mail.com');
const atleta2 = new Atleta(2, 'CC', '1036000002', 'Laura', null, 'Cardona', 'Restrepo', 19, null, 'F', 'Comuna 8', 'Villa Hermosa', 'Calle 50 #12-30', 'lauraCard', 'clave456', null, 'laura@mail.com');
const atleta3 = new Atleta(3, 'TI', '1036000003', 'Santiago', null, 'Velez', 'Quintero', 16, null, 'M', 'Comuna 16', 'Belen', 'Av 80 #20-10', 'santiV', 'clave789', '1036000101', 'santi@mail.com');
const entrenador1 = new Entrenador(4, 'CC', '1035000001', 'Carlos', null, 'Ospina', 'Villa', 30, null, 'M', 'Comuna 4', 'Boston', 'Cra 45 #12-10', 'carlitros', 'claveCoach', null, 'carlos@mail.com', juegoValorant);
const administrativo1 = new Administrativo(5, 'CC', '1035000002', 'Maria', 'Fernanda', 'Ruiz', 'Lopez', 35, null, 'F', 'Comuna 7', 'Robledo', 'Calle 70 #90-40', 'mariaruiz', 'claveAdmin', null, 'maria@mail.com', 'Coordinadora', 'Logística');
const proveedor1 = new Proveedor(6, 'NIT', '901234567-1', 'Empresa', null, 'HardTech', 'SAS', 0, null, 'M', null, null, null, 'hardtech', 'claveProv', null, 'ventas@hardtech.com', 'HardTech SAS', 'Hardware y periféricos', '901234567');

servicioUsuario.registrar(atleta1);
servicioUsuario.registrar(atleta2);
servicioUsuario.registrar(atleta3);
servicioUsuario.registrar(entrenador1);
servicioUsuario.registrar(administrativo1);
servicioUsuario.registrar(proveedor1);

servicioUsuario.listar().forEach((u) => linea(u.getId(), `${u.getNombreCompleto()} (@${u.getNickname()}) -> ${u.getTipoUsuario().getNombre()}`));

seccion('9. COMPOSICIÓN USUARIO: teléfonos y redes sociales');
const tel1 = new Telefono(1, 'móvil', '3001234567');
const tel2 = new Telefono(2, 'fijo', '6044445566');
const tel3 = new Telefono(3, 'trabajo', '6045556677');
servicioUsuario.agregarTelefono(1, tel1);
servicioUsuario.agregarTelefono(1, tel2);
servicioUsuario.agregarTelefono(4, tel3);

servicioUsuario.agregarPerfilSocial(1, new PerfilSocial(redTwitch, 'twitch.tv/juampy'));
servicioUsuario.agregarPerfilSocial(1, new PerfilSocial(redInstagram, 'instagram.com/juampy'));
servicioUsuario.agregarPerfilSocial(2, new PerfilSocial(redDiscord, 'discord.gg/lauraCard'));

linea('Teléfonos de Juan', atleta1.listarTelefonos().map((t) => `${t.getTipo()}: ${t.getNumero()}`).join(', '));
linea('Redes de Juan', atleta1.listarPerfilesSociales().map((p) => `${p.getRedSocial().getNombre()}: ${p.getUrlPerfil()}`).join(', '));

seccion('10. EQUIPOS DE JUEGO (agregación de atletas, asociación de trofeos)');
const equipoWarriors = servicioEquipoJuego.crear(1, 'Warriors', juegoValorant, 40, 0);
const equipoGoleadores = servicioEquipoJuego.crear(2, 'Goleadores', juegoFifa, 25, 0);

servicioEquipoJuego.agregarAtleta(1, atleta1);
servicioEquipoJuego.agregarAtleta(1, atleta2);
servicioEquipoJuego.agregarAtleta(1, atleta3);
servicioEquipoJuego.agregarAtleta(2, atleta3);

servicioEquipoJuego.asignarLogro(1, logroMvp);
servicioEquipoJuego.asignarLogro(1, logroCampeon);
servicioEquipoJuego.asignarLogro(2, logroReyesDeLaCancha);

entrenador1.asignarEquipo(equipoWarriors);
entrenador1.asignarEquipo(equipoGoleadores);

linea('Atletas de Warriors', equipoWarriors.listarAtletas().map((a) => a.getNickname()).join(', '));
linea('Equipos de Carlos Ospina', entrenador1.listarEquipos().map((e) => e.getNombre()).join(', '));

seccion('11. RF-02 / RF-03: asociar atleta a equipo y asignar logros a usuario');
servicioUsuario.asociarAtletaAEquipo(1, equipoWarriors);
servicioUsuario.asignarLogro(1, logroMvp);
servicioUsuario.asignarLogro(2, logroRacha);
servicioUsuario.asignarLogro(3, logroMvp);
linea('Logros de Laura', atleta2.listarLogros().map((l) => l.getNombre()).join(', '));

seccion('12. RF-04: nivel del equipo (suma de trofeos de jugadores + trofeos del equipo)');
linea('Nivel de Warriors', servicioEquipoJuego.recalcularNivel(1));
linea('Nivel de Goleadores', servicioEquipoJuego.recalcularNivel(2));

seccion('13. SESIONES DE ENTRENAMIENTO (RF-10 a RF-13)');
const sesion1 = servicioSesion.agendar(1, new Date('2026-08-13T14:00:00'), new Date('2026-08-13T17:00:00'), juegoValorant, entrenador1, null, equipoWarriors);
const sesion2 = servicioSesion.agendar(2, new Date('2026-08-14T10:00:00'), new Date('2026-08-14T12:00:00'), juegoFifa, entrenador1, atleta3, null);
const sesion3 = servicioSesion.agendar(3, new Date('2026-08-15T09:00:00'), new Date('2026-08-15T11:00:00'), juegoValorant, entrenador1, atleta1, null);

linea('Sesión 1', `duración ${sesion1.getDuracionHoras()}h - estado ${sesion1.getEstado()} - equipo ${sesion1.getEquipo().getNombre()}`);

seccion('14. RF-12: cancelar sesión');
servicioSesion.cancelar(2);
linea('Sesión 2 (cancelada)', `estado ${sesion2.getEstado()}`);

seccion('15. RF-11 y RF-13: cerrar sesión y asignar puntos de experiencia por horas entrenadas');
servicioSesion.cerrar(1);
linea('Sesión 1 (cerrada)', `estado ${sesion1.getEstado()} | puntos ${sesion1.getPuntosExperiencia()}`);
linea('Warriors horas acumuladas', equipoWarriors.getHorasAcumuladas());
linea('Warriors puntos experiencia', equipoWarriors.getPuntosExperiencia());

servicioSesion.cerrar(3);
linea('Sesión 3 (cerrada)', `estado ${sesion3.getEstado()} | puntos ${sesion3.getPuntosExperiencia()}`);
linea('Atleta Juan puntos experiencia', atleta1.getPuntosExperiencia());

seccion('16. RESUMEN FINAL DE LA LÓGICA DE NEGOCIO');
console.log('Plataformas:', servicioPlataforma.listar().map((p) => p.getNombre()).join(' | '));
console.log('Juegos:', servicioJuego.listar().map((j) => j.getNombre()).join(' | '));
console.log('Equipos:', servicioEquipoJuego.listar().map((e) => `${e.getNombre()} (nivel ${e.getNivel()})`).join(' | '));
console.log('Usuarios por tipo:',
    `Atletas=${servicioUsuario.listarPorTipo(Atleta).length}`,
    `Entrenadores=${servicioUsuario.listarPorTipo(Entrenador).length}`,
    `Administrativos=${servicioUsuario.listarPorTipo(Administrativo).length}`,
    `Proveedores=${servicioUsuario.listarPorTipo(Proveedor).length}`);
console.log('Sesiones:', servicioSesion.listar().map((s) => `#${s.getId()} (${s.getEstado()})`).join(' | '));
