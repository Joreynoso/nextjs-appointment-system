# SRS - Sistema de Turnos Web (Consultorio Médico)

## 1. Introducción

### 1.1 Propósito

Definir los requisitos de una aplicación web para la gestión de turnos
de un consultorio con un único doctor.

### 1.2 Alcance

El sistema permitirá: - Al doctor: gestionar disponibilidad mediante
autenticación - A clientes: visualizar turnos disponibles sin
autenticación

### 1.3 Objetivo

Centralizar y simplificar la gestión de disponibilidad del consultorio.

------------------------------------------------------------------------

## 2. Usuarios

### Doctor

-   Acceso con usuario y contraseña
-   Gestión completa de disponibilidad

### Cliente

-   Sin autenticación
-   Solo visualización

------------------------------------------------------------------------

## 3. Requisitos Funcionales

### Alta prioridad (MVP)

-   RF-01: Login del doctor
-   RF-03: Crear disponibilidad
-   RF-09: Validar solapamientos
-   RF-12: Persistencia de datos
-   RF-06: Ver turnos disponibles (público)

### Media prioridad

-   RF-07: Vista por fecha (día/semana)
-   RF-10: Representación clara de horarios
-   RF-02: Logout

### Baja prioridad

-   RF-04: Editar disponibilidad
-   RF-05: Eliminar disponibilidad

### Opcional / Futuro

-   RF-11: Excepciones (feriados, vacaciones)

------------------------------------------------------------------------

## 4. Requisitos No Funcionales

-   Seguridad: protección de credenciales
-   Usabilidad: interfaz simple
-   Responsividad: mobile-friendly
-   Rendimiento: respuesta rápida
-   Integridad: evitar datos inconsistentes

------------------------------------------------------------------------

## 5. Reglas de Negocio

-   RB-01: Solo existe un doctor
-   RB-02: Solo el doctor puede modificar datos
-   RB-03: Clientes sin login
-   RB-04: No hay turnos fuera de disponibilidad
-   RB-05: No hay solapamientos

------------------------------------------------------------------------

## 6. Modelo de Datos (Base)

### Doctor

{ username: string, password: string }

### Disponibilidad

{ id: string, fecha: date, hora_inicio: string, hora_fin: string }

------------------------------------------------------------------------

## 7. Endpoints sugeridos

### Auth

-   POST /login
-   POST /logout

### Disponibilidad (admin)

-   POST /availability
-   PUT /availability/:id
-   DELETE /availability/:id

### Público

-   GET /availability

------------------------------------------------------------------------

## 8. Flujo básico

1.  Doctor inicia sesión
2.  Carga disponibilidad
3.  Sistema valida conflictos
4.  Sistema guarda datos
5.  Cliente consulta turnos

------------------------------------------------------------------------

## 9. Fuera de alcance

-   Reserva de turnos
-   Pagos
-   Usuarios múltiples
-   Notificaciones

------------------------------------------------------------------------

## 10. Siguiente paso

Convertir estos requisitos en: - UI (pantallas) - Estructura de proyecto
(Next.js) - API

------------------------------------------------------------------------

## Notas

Sistema pensado como base simple y escalable.
