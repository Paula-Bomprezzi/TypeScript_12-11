import { HttpService } from './HttpService';
import { Product } from '../Types/product';

class ProductService {
  private httpService: HttpService<Product>;
  private httpServiceArray: 
    HttpService<Product[]>;

  constructor() {
    const baseUrl = 
      'https://fakestoreapi.com';
    
    this.httpService = 
      new HttpService<Product>(baseUrl);
    
    this.httpServiceArray = 
      new HttpService<Product[]>(baseUrl);
  }

  async getAllProducts(): 
    Promise<Product[]> {
    return this.httpServiceArray
      .get('/products');
  }

  async getProductById(id: number): 
    Promise<Product> {
    return this.httpService
      .getById('/products', id);
  }

  async getProductsByCategory(
    category: string
  ): Promise<Product[]> {
    return this.httpServiceArray
      .get(`/products/category/${category}`);
  }
}

export const productService = 
  new ProductService();