-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 01-12-2026 a las 16:24:19
-- Versión del servidor: 10.11.16-MariaDB
-- Versión de PHP: 8.5.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `gestion_compras`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cliente`
--

CREATE TABLE `cliente` (
  `id_cliente` int(11) NOT NULL,
  `id_usuario` int(11) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `cliente`
--

INSERT INTO `cliente` (`id_cliente`, `id_usuario`, `telefono`) VALUES
(3, 3, '3001234567'),
(4, 4, '3005026900'),
(5, 5, '3005906999'),
(6, 7, '3006048999'),
(7, 8, '3007867796');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `compra`
--

CREATE TABLE `compra` (
  `id_compra` int(11) NOT NULL,
  `id_cliente` int(11) NOT NULL,
  `fecha` datetime NOT NULL DEFAULT current_timestamp(),
  `total` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `compra`
--

INSERT INTO `compra` (`id_compra`, `id_cliente`, `fecha`, `total`) VALUES
(1, 5, '2026-11-22 16:36:10', 170000.00),
(2, 5, '2026-11-22 16:37:39', 170000.00),
(3, 5, '2026-11-22 16:38:45', 215000.00),
(4, 5, '2026-11-22 16:44:42', 425000.00),
(5, 5, '2026-11-22 22:20:57', 85000.00),
(6, 5, '2026-11-22 22:34:36', 85000.00),
(7, 5, '2026-11-22 22:39:58', 255000.00),
(8, 7, '2026-11-23 01:22:24', 815000.00),
(9, 7, '2026-11-23 01:22:39', 85000.00),
(10, 7, '2026-11-23 01:22:53', 180000.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_compra`
--

CREATE TABLE `detalle_compra` (
  `id_detalle` int(11) NOT NULL,
  `id_compra` int(11) NOT NULL,
  `id_producto` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `precio_unitario` decimal(10,2) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `detalle_compra`
--

INSERT INTO `detalle_compra` (`id_detalle`, `id_compra`, `id_producto`, `cantidad`, `precio_unitario`, `subtotal`) VALUES
(1, 1, 1, 2, 85000.00, 170000.00),
(2, 2, 1, 2, 85000.00, 170000.00),
(3, 3, 1, 2, 85000.00, 170000.00),
(4, 3, 2, 1, 45000.00, 45000.00),
(5, 4, 1, 2, 85000.00, 170000.00),
(6, 4, 1, 3, 85000.00, 255000.00),
(7, 5, 1, 1, 85000.00, 85000.00),
(8, 6, 1, 1, 85000.00, 85000.00),
(9, 7, 1, 3, 85000.00, 255000.00),
(10, 8, 2, 1, 45000.00, 45000.00),
(11, 8, 4, 1, 120000.00, 120000.00),
(12, 8, 3, 1, 650000.00, 650000.00),
(13, 9, 1, 1, 85000.00, 85000.00),
(14, 10, 5, 1, 180000.00, 180000.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `producto`
--

CREATE TABLE `producto` (
  `id_producto` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `precio` decimal(10,2) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `activo` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `producto`
--

INSERT INTO `producto` (`id_producto`, `nombre`, `precio`, `stock`, `activo`) VALUES
(1, 'Teclado inalámbrico', 85000.00, 3, 1),
(2, 'Mouse inalámbrico', 45000.00, 8, 1),
(3, 'Monitor 24 pulgadas', 650000.00, 9, 1),
(4, 'Audífonos Bluetooth', 120000.00, 14, 1),
(5, 'Cámara web Full HD', 180000.00, 11, 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuario`
--

CREATE TABLE `usuario` (
  `id_usuario` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol` enum('ADMIN','CLIENTE') NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuario`
--

INSERT INTO `usuario` (`id_usuario`, `nombre`, `correo`, `password`, `rol`, `activo`) VALUES
(3, 'Laura Gómez', 'laura.nueva@correo.com', '$2a$10$OaEnxtoaFcnTO1ClJVanX.fTW4HwVmuCTrVispVhKzdaNF3SvPwyW', 'CLIENTE', 1),
(4, 'Brandon David', 'bdavid@gmail.com', '$2a$10$vskzPdHnMZd4Zkyj.L2pBuwTUY0rSVLh3X.q.LPqEtcaJf8jGMbse', 'CLIENTE', 1),
(5, 'Mauren', 'mauren.lora@gmail.com', '$2a$10$Aq/N3X8u8855Vac1cVAzEOR3Vo.fFiYhpDBuSGYuxTEd.7t0aKvAu', 'CLIENTE', 1),
(6, 'Administrador', 'admin@apex.com', '$2a$10$3iComnajv0pyBnbZgz6Mxu7Z..otw.8xtRECVpVmMp1OeAl/iBoCa', 'ADMIN', 1),
(7, 'Brandon', 'brandon.chavez@gmail.com', '$2a$10$joc/mx1uJslc4E48RNXHUO8as1AnlJdibaCDkYKODEwjlH9AtD7V2', 'CLIENTE', 1),
(8, 'Dante Dogy', 'dante.dogy@gmail.com', '$2a$10$SkUOcJzev5a4f7b2VOCKmeloTCjHiklDeAu2XHodrPl63wWgc7Rd2', 'CLIENTE', 1);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD PRIMARY KEY (`id_cliente`),
  ADD UNIQUE KEY `id_usuario` (`id_usuario`);

--
-- Indices de la tabla `compra`
--
ALTER TABLE `compra`
  ADD PRIMARY KEY (`id_compra`),
  ADD KEY `id_cliente` (`id_cliente`);

--
-- Indices de la tabla `detalle_compra`
--
ALTER TABLE `detalle_compra`
  ADD PRIMARY KEY (`id_detalle`),
  ADD KEY `id_compra` (`id_compra`),
  ADD KEY `id_producto` (`id_producto`);

--
-- Indices de la tabla `producto`
--
ALTER TABLE `producto`
  ADD PRIMARY KEY (`id_producto`);

--
-- Indices de la tabla `usuario`
--
ALTER TABLE `usuario`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `correo` (`correo`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `cliente`
--
ALTER TABLE `cliente`
  MODIFY `id_cliente` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `compra`
--
ALTER TABLE `compra`
  MODIFY `id_compra` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT de la tabla `detalle_compra`
--
ALTER TABLE `detalle_compra`
  MODIFY `id_detalle` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT de la tabla `producto`
--
ALTER TABLE `producto`
  MODIFY `id_producto` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `usuario`
--
ALTER TABLE `usuario`
  MODIFY `id_usuario` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD CONSTRAINT `cliente_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuario` (`id_usuario`);

--
-- Filtros para la tabla `compra`
--
ALTER TABLE `compra`
  ADD CONSTRAINT `compra_ibfk_1` FOREIGN KEY (`id_cliente`) REFERENCES `cliente` (`id_cliente`);

--
-- Filtros para la tabla `detalle_compra`
--
ALTER TABLE `detalle_compra`
  ADD CONSTRAINT `detalle_compra_ibfk_1` FOREIGN KEY (`id_compra`) REFERENCES `compra` (`id_compra`),
  ADD CONSTRAINT `detalle_compra_ibfk_2` FOREIGN KEY (`id_producto`) REFERENCES `producto` (`id_producto`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
