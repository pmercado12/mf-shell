import { Injectable } from '@angular/core';
import { NativeDateAdapter } from '@angular/material/core';

@Injectable()
export class CustomDateAdapter extends NativeDateAdapter {

  override parse(value: string): Date | null {
    if (!value) return null;

    const parts = value.split('/');
    if (parts.length === 3) {
      const day   = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const year  = parseInt(parts[2], 10);
      const date  = new Date(year, month, day);
      // Verificar que la fecha sea válida
      if (!isNaN(date.getTime())) return date;
    }
    return null;
  }

  override format(date: Date, displayFormat: string): string {
    if (!this.isValid(date)) return '';

    const day   = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year  = date.getFullYear();

    if (displayFormat === 'DD/MM/YYYY') return `${day}/${month}/${year}`;
    if (displayFormat === 'MMM YYYY') {
      return date.toLocaleDateString('es-BO', { month: 'short', year: 'numeric' });
    }
    return `${day}/${month}/${year}`;
  }
}