import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ClienteService, Cliente } from '../services/cliente.service';

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.component.html',
})
export class ClientesComponent implements OnInit {
  clientes: Cliente[] = [];
  clienteForm: FormGroup;
  modoEdicion = false;
  cargando = false;
  displayedColumns: string[] = ['id', 'nombre', 'correo', 'acciones'];

  constructor(
    private clienteSrv: ClienteService,
    private router: Router,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.clienteForm = this.fb.group({
      id: [0],
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      correo: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit() {
    this.cargarClientes();
  }

  cargarClientes() {
    this.cargando = true;
    this.clienteSrv.listar().subscribe((data) => {
      this.clientes = data;
      this.cargando = false;
    });
  }

  onSubmit() {
    if (this.clienteForm.invalid) {
      this.mostrarError('Por favor complete todos los campos correctamente');
      return;
    }

    const cliente: Cliente = this.clienteForm.value;

    if (this.modoEdicion) {
      this.clienteSrv.actualizar(cliente).subscribe(() => {
        this.mostrarMensaje('Cliente actualizado exitosamente');
        this.cargarClientes();
        this.cancelarEdicion();
      });
    } else {
      this.clienteSrv.agregar(cliente).subscribe(() => {
        this.mostrarMensaje('Cliente agregado exitosamente');
        this.cargarClientes();
        this.clienteForm.reset({ id: 0, nombre: '', correo: '' });
      });
    }
  }

  editarCliente(cliente: Cliente) {
    this.clienteForm.patchValue(cliente);
    this.modoEdicion = true;
  }

  eliminarCliente(id: number) {
    if (!confirm('¿Está seguro de eliminar este cliente?')) return;

    this.clienteSrv.eliminar(id).subscribe(() => {
      this.mostrarMensaje('Cliente eliminado exitosamente');
      this.cargarClientes();
    });
  }

  cancelarEdicion() {
    this.modoEdicion = false;
    this.clienteForm.reset({ id: 0, nombre: '', correo: '' });
  }

  volver() {
    this.router.navigate(['/dashboard']);
  }

  getErrorMessage(field: string): string {
    const control = this.clienteForm.get(field);
    if (control?.hasError('required')) {
      return `${field.charAt(0).toUpperCase() + field.slice(1)} es requerido`;
    }
    if (control?.hasError('minlength')) {
      return `${
        field.charAt(0).toUpperCase() + field.slice(1)
      } debe tener al menos 2 caracteres`;
    }
    if (control?.hasError('email')) {
      return 'Debe ser un correo válido';
    }
    return '';
  }

  private mostrarMensaje(mensaje: string) {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
    });
  }

  private mostrarError(mensaje: string) {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 5000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['error-snackbar'],
    });
  }
}
