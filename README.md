# 💬 Chat en Tiempo Real con Spring Boot y WebSockets

Este repositorio contiene la implementación de una aplicación de chat bidireccional en tiempo real utilizando WebSockets y el framework Spring Boot. Este proyecto fue desarrollado como parte de una práctica de comunicación cliente-servidor, basándose en la arquitectura de WebSockets para superar las limitaciones de las peticiones HTTP tradicionales.

## 🚀 Tecnologías Utilizadas

* **Backend:** Java 17, Spring Boot (3.2.x)
* **Dependencias Core:** Spring Web, Spring WebSocket, Thymeleaf
* **Frontend:** HTML5, CSS3, JavaScript Vanilla
* **Estilos:** Bootstrap 4.5.2 (vía CDN)
* **Gestor de dependencias:** Maven

## ⚙️ Arquitectura del Proyecto

El proyecto está estructurado de la siguiente manera:
1. **Configuration (`WebSocketConfig.java`):** Habilita los WebSockets en Spring Boot y expone el endpoint `/hello` permitiendo conexiones de cualquier origen (`*`).
2. **Handler (`SocketConnectionHandler.java`):** Gestiona el ciclo de vida de la conexión. Intercepta cuando un usuario se conecta o desconecta, y se encarga de retransmitir (broadcast) los mensajes entrantes a todas las sesiones activas conectadas.
3. **Controller (`HomeController.java`):** Sirve la vista principal del cliente (la interfaz del chat) al ingresar a la ruta raíz `/`.
4. **Cliente (`client.html` & `app.js`):** Interfaz de usuario que establece la conexión directa mediante `new WebSocket()`, captura los mensajes del usuario y manipula el DOM para mostrar el historial de la conversación.

## 🛠️ Cómo ejecutar el proyecto localmente

1. Clona este repositorio en tu máquina local:
   ```bash
   git clone [https://github.com/TU-USUARIO/TU-REPOSITORIO.git](https://github.com/TU-USUARIO/TU-REPOSITORIO.git)
Abre la terminal en la raíz del proyecto y ejecuta el servidor de Spring Boot usando el wrapper de Maven:

Bash
.\mvnw spring-boot:run
Espera a que la consola indique que Tomcat ha iniciado en el puerto 8080.

🧪 Pruebas de Funcionamiento
1. Interfaz Web (Prueba de Chat Grupal)

Abre un navegador web e ingresa a http://localhost:8080/.

Abre la misma dirección en dos o más pestañas/ventanas adicionales.

Ingresa un nombre de usuario diferente en cada pestaña, conéctate y envía mensajes. Verás cómo la comunicación ocurre en paralelo y en tiempo real.

2. Prueba de Conexión directa (Postman)

Abre Postman y crea una nueva petición de tipo WebSocket Request.

Ingresa la URL: ws://localhost:8080/hello

Haz clic en Connect. Una vez establecida la conexión, puedes enviar mensajes en formato JSON directamente al servidor.


---

**Siguiente paso:**
Solo necesitas crear un archivo llamado `README.md` en la carpeta principal de tu proyecto de WebSockets (donde está el archivo `pom.xml`), pegar este texto, guardar los cambios y subirlos a GitHub con estos comandos en tu terminal:

```
git add README.md
git commit -m "Agregando archivo README"
git push
