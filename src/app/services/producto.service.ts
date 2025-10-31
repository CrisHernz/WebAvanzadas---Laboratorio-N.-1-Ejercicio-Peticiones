import { Injectable } from '@angular/core';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private productos: Producto[] = [];

  constructor() {}

  getProductos(): Producto[] {
    return this.productos;
  }

  getProducto(codigo: string): Producto | undefined {
    return this.productos.find((p) => p.codigo === codigo);
  }

  addProducto(producto: Producto): void {
    this.productos.push(producto);
  }

  updateProducto(codigo: string, producto: Producto): void {
    const index = this.productos.findIndex((p) => p.codigo === codigo);
    if (index !== -1) {
      this.productos[index] = producto;
    }
  }

  deleteProducto(codigo: string): void {
    this.productos = this.productos.filter((p) => p.codigo !== codigo);
  }
}
