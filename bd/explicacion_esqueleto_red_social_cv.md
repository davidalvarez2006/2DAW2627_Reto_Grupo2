# Explicación del esquema `red_social_cv`

El archivo `esqueleto_red_social_cv.sql` crea una base de datos MySQL/MariaDB con InnoDB para una red social y un sistema de compra-venta.

## Qué crea el SQL

### Usuarios y catálogos

- `users`: cuentas y datos personales.
- `cv_categories`: categorías de productos.
- `cv_genres`: géneros literarios.
- `cv_publishers`: editoriales.
- `cv_authors`: autores.

### Red social

- `followers`: relaciones de seguimiento.
- `posts`: publicaciones.
- `comments`: comentarios.
- `post_likes`: likes.
- `post_tags`: usuarios etiquetados.
- `chats`: conversaciones.
- `chat_members`: usuarios pertenecientes a cada chat.
- `messages`: mensajes.
- `message_reads`: registro de mensajes leídos.

### Compra-venta

- `cv_products`: productos anunciados.
- `cv_books`: datos de libros.
- `cv_product_books`: relación entre productos y libros.
- `cv_book_authors`: relación entre libros y autores.
- `cv_purchases`: compras.
- `cv_purchase_details`: líneas de las compras.

## Integridad que proporciona el SQL

El SQL aplica integridad estructural mediante:

- claves primarias;
- claves foráneas;
- claves únicas;
- claves compuestas;
- campos `NOT NULL`;
- reglas `ON DELETE`.

Las claves foráneas impiden relacionar registros con usuarios, publicaciones, productos o compras que no existen.

Las claves compuestas y únicas evitan, por ejemplo, duplicar seguimientos, likes, miembros de chat o etiquetas.

### Comportamiento al borrar

`CASCADE` elimina los datos dependientes. Por ejemplo, al borrar una publicación se eliminan sus comentarios, likes y etiquetas.

`SET NULL` conserva datos históricos y elimina la referencia al usuario borrado:

- comentarios ajenos;
- mensajes;
- productos;
- compras;
- creador del chat.

`RESTRICT` impide borrar registros necesarios para el historial o el catálogo:

- categorías usadas por productos;
- editoriales y géneros usados por libros;
- compras con líneas;
- productos incluidos en compras.

Al borrar una cuenta se eliminan sus datos personales y sus relaciones propias, pero se conserva el contenido histórico y se sustituyen las referencias a ese usuario por `NULL` cuando la relación lo permite.

## Qué no aplica el SQL

El SQL no conoce el usuario autenticado ni puede controlar estos flujos:

- no seguirse a uno mismo;
- limitar los miembros de un chat;
- comprobar que el remitente pertenece al chat;
- impedir que un usuario compre su propio producto;
- descontar stock y comprobar el importe de una compra;
- controlar el estado de un producto;
- decidir qué anuncios elimina al cerrar una cuenta;
- eliminar archivos físicos.

Estas reglas corresponden a Laravel.

## Explicación de los flujos

### Compra

Al realizar una compra, Laravel debe coordinar varias operaciones:

1. bloquear los productos;
2. comprobar stock;
3. comprobar que el comprador no sea el vendedor;
4. crear la compra;
5. crear sus líneas;
6. descontar el stock;
7. confirmar o revertir todos los cambios.

Estas operaciones deben ejecutarse en una transacción. Los productos deben bloquearse con `lockForUpdate()` para evitar que dos compras simultáneas consuman el mismo stock.

### Alta en un chat

Al añadir un miembro, Laravel debe:

1. bloquee la fila del chat;
2. cuente los miembros;
3. compruebe el máximo de 15;
4. compruebe que el usuario no esté ya añadido;
5. inserte al nuevo miembro.

El bloqueo de la fila y el recuento deben realizarse dentro de una transacción.

Antes de enviar un mensaje, Laravel debe comprobar que el remitente pertenece a ese chat.

### Borrado de una cuenta

Al cerrar una cuenta, Laravel debe decidir qué datos se eliminan y cuáles se conservan:

1. comprobar autorización;
2. eliminar anuncios sin compras;
3. conservar anuncios que tengan historial;
4. borrar el usuario;
5. aplicar las reglas `CASCADE` y `SET NULL`;
6. eliminar después los archivos asociados.

El borrado de la cuenta y los productos sin historial deben hacerse en una transacción. El SQL conserva las compras y productos históricos mediante las claves y reglas configuradas.

## Adaptación a Laravel

El SQL o las migraciones de Laravel deben elegirse como fuente oficial. No conviene mantener ambas versiones con tablas duplicadas.

El esquema tiene nombres compatibles con Laravel si se adaptan con las convenciones habituales:

- tablas principales en plural;
- clave primaria `id`;
- relaciones con nombres como `user_id`, `post_id` o `category_id`;
- campos `created_at` y `updated_at`.

La tabla `users` debe ser compatible con la autenticación Laravel. Las contraseñas deben almacenarse con `Hash::make()` y nunca en texto plano.

La conexión debe configurarse en `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=red_social_cv
DB_USERNAME=usuario
DB_PASSWORD=contraseña
```

## Riesgos posibles

- El stock puede descontarse o modificarse por operaciones simultáneas.
- Dos altas simultáneas pueden superar el límite de miembros de un chat.
- Laravel puede recibir datos negativos si no valida precio, stock y cantidad.
- Una compra puede dejar stock o líneas incompletas si no se ejecuta como una transacción.
- Un chat puede recibir un mensaje de alguien que no pertenece a él.
- Un usuario puede comprar su propio producto.
- Al borrar una cuenta se pueden eliminar archivos físicos o datos que el usuario esperaba conservar.
- `cv_product_books` está limitado a una relación uno a uno.
