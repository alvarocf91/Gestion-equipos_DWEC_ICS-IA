CREATE DATABASE IF NOT EXISTS proyecto;
USE proyecto;
CREATE TABLE equipos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    ciudad VARCHAR(100) NOT NULL,
    estadio VARCHAR(100) NOT NULL,
    presupuesto DECIMAL(12,2) NOT NULL,
    escudo VARCHAR(255)
);
CREATE TABLE entrenadores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_equipo INT NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    experiencia INT NOT NULL,
    estilo_juego VARCHAR(100),
    FOREIGN KEY (id_equipo)
    REFERENCES equipos(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE jugadores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_equipo INT NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    posicion ENUM(
        'Portero',
        'Defensa',
        'Centrocampista',
        'Delantero'
    ) NOT NULL,
    dorsal INT NOT NULL,
    edad INT NOT NULL,
    nacionalidad VARCHAR(100) NOT NULL,
    valor_mercado DECIMAL(12,2),
    foto VARCHAR(255),
    FOREIGN KEY (id_equipo)
    REFERENCES equipos(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

CREATE TABLE partidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_equipo_local INT NOT NULL,
    id_equipo_visitante INT NOT NULL,
    fecha DATE NOT NULL,
    competicion VARCHAR(100) NOT NULL,
    goles_local INT DEFAULT 0,
    goles_visitante INT DEFAULT 0,
    FOREIGN KEY (id_equipo_local)
    REFERENCES equipos(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE,
    FOREIGN KEY (id_equipo_visitante)
    REFERENCES equipos(id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);

INSERT INTO equipos(nombre, ciudad, estadio, presupuesto, escudo)VALUES
('SDCR La Corredoria', 'Oviedo', 'Estadio Manuel Diaz Vega', 25000000, '/img/equipos/corredoria.png'),
('SJ La Carisa', 'Oviedo', 'Estadio Manuel Diaz Vega', 18000000, '/img/equipos/carisa.png'),
('Rayo Carbayin', 'Siero', 'El Terreru', 22000000, '/img/equipos/rayo.png'),
('CD Vallobin', 'Oviedo', 'Estadio Vallobin', 15000000, '/img/equipos/vallobin.png');

INSERT INTO entrenadores(id_equipo, nombre, experiencia, estilo_juego)VALUES
(1, 'Carlos Medina', 12, 'Posesión'),
(2, 'Raúl Ortega', 8, 'Contraataque'),
(3, 'Miguel Torres', 15, 'Presión alta'),
(4, 'Javier Ríos', 6, 'Juego directo');

INSERT INTO jugadores(id_equipo, nombre, posicion, dorsal, edad, nacionalidad, valor_mercado, foto)VALUES
(1, 'Álvaro Cadenas', 'Delantero', 15, 21, 'España', 3500000, '/img/jugadores/alvaro.png'),
(1, 'Mario López', 'Centrocampista', 8, 25, 'España', 2800000, '/img/jugadores/mario.png'),
(1, 'Lucas Romero', 'Defensa', 4, 27, 'Argentina', 1900000, '/img/jugadores/lucas.png'),
(2, 'Iker Martín', 'Portero', 1, 29, 'España', 1600000, '/img/jugadores/iker.png'),
(2, 'Ander Ruiz', 'Defensa', 5, 24, 'España', 2100000, '/img/jugadores/ander.png'),
(3, 'Diego Silva', 'Delantero', 11, 23, 'Brasil', 4200000, '/img/jugadores/diego.png'),
(3, 'Pablo Santos', 'Centrocampista', 10, 26, 'Portugal', 3100000, '/img/jugadores/pablo.png'),
(4, 'Sergio Navarro', 'Defensa', 3, 28, 'España', 1200000, '/img/jugadores/sergio.png');

INSERT INTO partidos(id_equipo_local, id_equipo_visitante, fecha, competicion, goles_local, goles_visitante)VALUES
(1, 2, '2026-03-10', 'Liga Nacional', 2, 1),
(3, 4, '2026-03-11', 'Liga Nacional', 0, 0),
(1, 3, '2026-03-17', 'Copa Asturias', 1, 3),
(4, 2, '2026-03-18', 'Liga Nacional', 2, 2);