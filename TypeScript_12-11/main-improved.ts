import { ImprovedHttpService } from './Types/ApiResponse';
import { Product } from './Types/product';
import { ApiResponse } from './Types/ApiResponse';

const productService = new ImprovedHttpService(
 'https://fakestoreapi.com'
);

async function cargarYMostrarProductos(): Promise<void> {
 console.log('Cargando productos...');
 
 const response: ApiResponse<Product[]> = 
 await productService.get<Product[]>('/products');
 
 // Type guard - TypeScript sabe el tipo en cada rama
 if (response.success) {
 // Aquí response.data es Product[]
 console.log(`✓ ${response.data.length} productos cargados`);
 
 response.data.forEach(product => {
 console.log(`- ${product.title}: $${product.price}`);
 });
 
 // Filtrar productos caros
 const productosCaros = response.data.filter(p => p.price > 100);
 console.log(`\nProductos premium: ${productosCaros.length}`);
 
 } else {
 // Aquí response.error está disponible
 console.error('✗ Error al cargar productos:');
 console.error(` Mensaje: ${response.error.message}`);
 console.error(` Timestamp: ${response.error.timestamp}`);
 
 if (response.error.status) {
 console.error(` Código HTTP: ${response.error.status}`);
 }
 }
}

cargarYMostrarProductos();