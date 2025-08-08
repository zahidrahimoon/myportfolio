  import { type ClassValue, clsx } from 'clsx';
  import { twMerge } from 'tailwind-merge';

  // Utility for merging Tailwind CSS classes
  export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
  }

  // Format date to localized string
  export function formatDate(
    date: string | Date,
    format: 'default' | 'short' | 'medium' | 'iso' = 'default',
    isoFormat: 'date' | 'datetime' | 'datetime-local' = 'date' // sub-option for ISO
  ): string {
    const d = new Date(date);
  
    switch (format) {
      case 'short':
        return d.toLocaleDateString('en-US', {
          month: 'numeric',
          day: 'numeric',
          year: '2-digit'
        });
      case 'medium':
        return d.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        });
      case 'iso':
        switch (isoFormat) {
          case 'date':
            return d.toISOString().split('T')[0]; // YYYY-MM-DD
          case 'datetime':
            return d.toISOString(); // Full ISO with timezone: YYYY-MM-DDTHH:mm:ss.sssZ
          case 'datetime-local':
            // Remove the 'Z' and keep only YYYY-MM-DDTHH:mm:ss
            return d.toISOString().slice(0, 19); // YYYY-MM-DDTHH:mm:ss
          default:
            return d.toISOString().split('T')[0]; // fallback to date
        }
      case 'default':
      default:
        return d.toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric'
        });
    }
  }  

  // Truncate text with ellipsis
  export function truncateText(text: string, length: number) {
    if (text.length <= length) return text;
    return text.slice(0, length) + '...';
  }

  // Format currency amount
  export function formatCurrency(amount: number) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  // Capitalize first letter of string
  export function capitalizeFirst(str: string) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // Generate random ID
  export function generateId(length: number = 8) {
    return Math.random().toString(36).substring(2, length + 2);
  }

  // Deep clone object
  export function deepClone<T>(obj: T): T {
    return JSON.parse(JSON.stringify(obj));
  }

  // Debounce function
  export function debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ) {
    let timeout: NodeJS.Timeout;
    return function executedFunction(...args: Parameters<T>) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  // Check if object is empty
  export function isEmpty(obj: object) {
    return Object.keys(obj).length === 0;
  }

  // Get query params from URL
  export function getQueryParams() {
    return Object.fromEntries(new URLSearchParams(window.location.search));
  }
