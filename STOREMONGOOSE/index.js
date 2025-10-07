import { conectar, desconectar } from './config/db.js';
import ProductoDAO from './dao/ProductoDAO.js';
//import VentaDAO from './dao/VentaDAO.js';

async function main() {
     try {
        await conectar().then(() => console.log('Conexion establecida con exito')).catch(err => console.error(err));

        let respCreate = await ProductoDAO.crearProducto({ nombre: 'Galletas', precio: 17.90, cantidad: 1000 });
        console.log('Producto insertado', respCreate);
        await ProductoDAO.crearProducto({ nombre: 'Sabritas', precio: 20.90, cantidad: 1000 });
        await ProductoDAO.crearProducto({ nombre: 'Coca cola', precio: 25.90, cantidad: 1000 });
        await ProductoDAO.crearProducto({ nombre: 'Paleta', precio: 1, cantidad: 1000 });

        let producto = await ProductoDAO.obtenerProductoPorId(respCreate._id);
        console.log('Producto encontrado: ', producto);

        let productos = await ProductoDAO.obtenerProductos();
        console.log('Listado de productos: ', productos);

const venta = await VentaDAO.crearVenta({ total: 0, iva: 0, productosventa: [] })
console.log('Venta Creada: ', venta);


const ventaConProductos = await VentaDAO.agregaProductosVenta(venta._id, [
    {idProducto: respCreate._id, nombre: respCreate.nombre, precioVenta: respCreate.precio, cantidad: 2}
])

console.log('Venta con productos:', ventaConProductos);





        await desconectar().then(() => console.log('Desconexion realizada con exito')).catch(err => console.error(err));
    } catch (error) {
        console.error(error);
    }
}