// Datos de contacto. Reemplazar con los reales antes de publicar.
export const TELEFONO = '+56 9 0000 0000';
export const EMAIL = 'hola@pachecocontabilidad.cl';
export const DOMINIO = 'pachecocontabilidad.cl';

const telefonoDigitos = TELEFONO.replace(/\D/g, '');

export function whatsappUrl(mensaje?: string) {
	const base = `https://wa.me/${telefonoDigitos}`;
	return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}
