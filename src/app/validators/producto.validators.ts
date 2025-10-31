import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class ProductoValidators {
  // Validador para el precio: debe estar en el rango de 10 a 100
  static precioEnRango(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const precio = parseFloat(control.value);
      if (precio < 10 || precio > 100) {
        return {
          precioFueraDeRango: { mensaje: 'El precio está fuera de rango.' },
        };
      }
      return null;
    };
  }

  // Validador para el código: debe iniciar con una letra seguida de números
  static codigoValido(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const regex = /^[A-Za-z]\d+$/;
      if (!regex.test(control.value)) {
        return {
          codigoInvalido: {
            mensaje:
              'El código debe iniciar con una letra seguida de números (ej: A001).',
          },
        };
      }
      return null;
    };
  }

  // Validador para el nombre: debe tener al menos 5 caracteres
  static nombreMinimo(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return {
          nombreInvalido: {
            mensaje: 'El nombre del producto no puede ser nulo.',
          },
        };
      }
      if (control.value.trim().length < 5) {
        return {
          nombreMinimo: {
            mensaje: 'El nombre del producto debe tener mínimo 5 caracteres.',
          },
        };
      }
      return null;
    };
  }

  // Validador para el costo: debe ser mayor a cero
  static costoMayorACero(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const costo = parseFloat(control.value);
      if (costo <= 0) {
        return { costoInvalido: { mensaje: 'Ingrese un costo válido.' } };
      }
      return null;
    };
  }
}
