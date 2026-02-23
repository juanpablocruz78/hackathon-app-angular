# 🚀 Hackathon App - Angular 20

Aplicación desarrollada como parte del proceso de evaluación técnica.

## 📌 Descripción

Formulario de postulación que permite:

- Registro de datos personales
- Validaciones con Angular Reactive Forms
- Selección de fecha mediante Angular Material Datepicker
- Consumo de API pública de GitHub
- Selección de hasta 2 repositorios públicos
- Envío automático de postulación vía cliente de correo

## 🛠 Tecnologías utilizadas

- Angular 20
- Angular Material
- TypeScript
- Reactive Forms
- GitHub REST API
- CSS Grid

## ⚙️ Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/TU_USUARIO/hackathon-app-angular.git

2.- instalñar dependencias

npm install

3.- Ejecutar proyecto

ng serve

4 Abrir en navegador:

http://localhost:4200


 Validaciones implementadas

Campos obligatorios

Celular de 8 dígitos numéricos

Fecha de nacimiento válida

Máximo 2 repositorios seleccionables

Manejo de errores en consumo de GitHub API

 Accesibilidad

Navegación con teclado

Uso de fieldset y legend

aria-live para errores dinámicos

Angular Material con soporte ARIA

 Envío de Postulación

El envío se realiza mediante protocolo mailto: o apertura directa de Gmail Web.

Nota: Si el cliente de correo no está configurado, puede requerir configuración en el navegador.
