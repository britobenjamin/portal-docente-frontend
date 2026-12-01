// Descuentos para afiliados por localidad (los 17 departamentos de Tucumán).
// ⚠️ DATOS DE EJEMPLO: los comercios son inventados, para mostrar cómo quedaría la sección.
// Cuando ATEP tenga los convenios reales, se reemplaza COMERCIOS_DEMO por la lista real de cada departamento.

export const DEPARTAMENTOS = [
  'Burruyacú',
  'Capital',
  'Chicligasta',
  'Cruz Alta',
  'Famaillá',
  'Graneros',
  'Juan Bautista Alberdi',
  'La Cocha',
  'Leales',
  'Lules',
  'Monteros',
  'Río Chico',
  'Simoca',
  'Tafí del Valle',
  'Tafí Viejo',
  'Trancas',
  'Yerba Buena',
].map((nombre) => ({ nombre, slug: slugDepto(nombre) }));

function slugDepto(nombre) {
  return nombre
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-');
}

export const departamentoPorSlug = (slug) => DEPARTAMENTOS.find((d) => d.slug === slug);

// Rubros: ícono y color del logo de ejemplo + variantes de nombre (se elige una por departamento).
const RUBROS = [
  { rubro: 'Farmacia', icon: 'pill', color: '#15803D', nombres: ['Farmacia del Sol', 'Farmacia Central', 'Farmacia San Martín'], condicion: 'En perfumería y medicamentos de venta libre' },
  { rubro: 'Librería', icon: 'book', color: '#1D4ED8', nombres: ['Librería El Aula', 'Librería La Tiza', 'Librería Escolar'], condicion: 'En útiles escolares y artículos de oficina' },
  { rubro: 'Óptica', icon: 'eye', color: '#7C3AED', nombres: ['Óptica Visión Clara', 'Óptica Mirada', 'Óptica del Centro'], condicion: 'En anteojos recetados y lentes de sol' },
  { rubro: 'Supermercado', icon: 'cart', color: '#DC2626', nombres: ['Súper Don Pedro', 'Autoservicio La Familia', 'Mercadito El Ahorro'], condicion: 'Comprando en efectivo o débito' },
  { rubro: 'Indumentaria', icon: 'shirt', color: '#DB2777', nombres: ['Tienda Moda Norte', 'Ropa & Estilo', 'Boutique Azahar'], condicion: 'En toda la tienda, excepto liquidación' },
  { rubro: 'Gimnasio', icon: 'dumbbell', color: '#EA580C', nombres: ['Gimnasio Movimiento', 'Club Fitness', 'Gym Energía'], condicion: 'En la cuota mensual' },
  { rubro: 'Gastronomía', icon: 'utensils', color: '#B45309', nombres: ['Resto La Empanada', 'Parrilla El Fogón', 'Bodegón del Valle'], condicion: 'De lunes a jueves, en el total de la cuenta' },
  { rubro: 'Peluquería', icon: 'scissors', color: '#0E7490', nombres: ['Peluquería Estilo', 'Salón Belleza Total', 'Barbería Clásica'], condicion: 'En cortes y tratamientos' },
  { rubro: 'Ferretería', icon: 'wrench', color: '#4B5563', nombres: ['Ferretería El Tornillo', 'Corralón del Norte', 'Ferretería Industrial'], condicion: 'En herramientas y pinturería' },
  { rubro: 'Cafetería', icon: 'coffee', color: '#78350F', nombres: ['Café de la Plaza', 'Cafetería El Recreo', 'Café Docente'], condicion: 'En desayunos y meriendas' },
];

const DESCUENTOS = [10, 15, 20, 10, 15, 25, 10, 15, 20, 15];

/** 10 comercios de ejemplo para un departamento (siempre los mismos para el mismo departamento). */
export function comerciosDemo(depto) {
  const i = DEPARTAMENTOS.findIndex((d) => d.slug === depto.slug);
  return RUBROS.map((r, j) => {
    const nombre = r.nombres[(i + j) % r.nombres.length];
    return {
      id: `${depto.slug}-${j}`,
      nombre,
      rubro: r.rubro,
      icon: r.icon,
      color: r.color,
      iniciales: nombre
        .replace(/^(Farmacia|Librería|Óptica|Súper|Autoservicio|Mercadito|Tienda|Gimnasio|Club|Gym|Resto|Parrilla|Bodegón|Peluquería|Salón|Barbería|Ferretería|Corralón|Café|Cafetería|Ropa)\s+/i, '')
        .replace(/^(del|de la|de|el|la|los|las)\s+/i, '')
        .slice(0, 1)
        .toUpperCase(),
      descuento: DESCUENTOS[(i + j) % DESCUENTOS.length],
      condicion: r.condicion,
      direccion: `Dirección de ejemplo, ${depto.nombre}`,
    };
  });
}
