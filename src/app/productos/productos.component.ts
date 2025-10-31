import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Producto } from '../models/producto.model';
import { ProductoService } from '../services/producto.service';
import { ProductoValidators } from '../validators/producto.validators';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    MatIconModule,
    MatSnackBarModule,
    MatTooltipModule,
  ],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css',
})
export class ProductosComponent implements OnInit {
  productoForm: FormGroup;
  productos: Producto[] = [];
  displayedColumns: string[] = [
    'codigo',
    'nombre',
    'costo',
    'precio',
    'valor',
    'acciones',
  ];
  modoEdicion = false;
  codigoEdicion = '';

  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {
    this.productoForm = this.fb.group({
      codigo: ['', [Validators.required, ProductoValidators.codigoValido()]],
      nombre: ['', [Validators.required, ProductoValidators.nombreMinimo()]],
      costo: ['', [Validators.required, ProductoValidators.costoMayorACero()]],
      precio: ['', [Validators.required, ProductoValidators.precioEnRango()]],
      valor: ['', [Validators.required, Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productos = this.productoService.getProductos();
  }

  onSubmit(): void {
    if (this.productoForm.valid) {
      const producto: Producto = this.productoForm.value;

      if (this.modoEdicion) {
        this.productoService.updateProducto(this.codigoEdicion, producto);
        this.mostrarMensaje('Producto actualizado exitosamente');
        this.modoEdicion = false;
        this.codigoEdicion = '';
      } else {
        // Verificar si el código ya existe
        if (this.productoService.getProducto(producto.codigo)) {
          this.mostrarMensaje('El código de producto ya existe');
          return;
        }
        this.productoService.addProducto(producto);
        this.mostrarMensaje('Producto agregado exitosamente');
      }

      this.productoForm.reset();
      this.cargarProductos();
    } else {
      this.mostrarErrores();
    }
  }

  editarProducto(producto: Producto): void {
    this.modoEdicion = true;
    this.codigoEdicion = producto.codigo;
    this.productoForm.patchValue(producto);
    // Deshabilitar el campo código en modo edición
    this.productoForm.get('codigo')?.disable();
  }

  eliminarProducto(codigo: string): void {
    this.productoService.deleteProducto(codigo);
    this.mostrarMensaje('Producto eliminado exitosamente');
    this.cargarProductos();
  }

  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.codigoEdicion = '';
    this.productoForm.reset();
    this.productoForm.get('codigo')?.enable();
  }

  mostrarMensaje(mensaje: string): void {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
    });
  }

  mostrarErrores(): void {
    Object.keys(this.productoForm.controls).forEach((key) => {
      const control = this.productoForm.get(key);
      if (control?.errors) {
        const errorKey = Object.keys(control.errors)[0];
        const error = control.errors[errorKey];
        if (error && error.mensaje) {
          this.mostrarMensaje(error.mensaje);
        }
      }
    });
  }

  getErrorMessage(field: string): string {
    const control = this.productoForm.get(field);
    if (control?.errors) {
      const errorKey = Object.keys(control.errors)[0];
      const error = control.errors[errorKey];
      if (error && error.mensaje) {
        return error.mensaje;
      }
      if (errorKey === 'required') {
        return `El campo ${field} es requerido`;
      }
    }
    return '';
  }

  volver(): void {
    this.router.navigate(['/dashboard']);
  }
}
